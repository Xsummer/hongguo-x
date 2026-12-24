const assert = require("assert");
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const zlib = require("zlib");

const rootDir = path.resolve(__dirname, "..");
const manifestPath = path.join(rootDir, "manifest.json");
const mainPath = path.join(rootDir, "main.js");

const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
const mainCode = fs.readFileSync(mainPath, "utf8");

// ---------------------------------------------------------------------------
// 1. Static & Manifest Compliance Checks
// ---------------------------------------------------------------------------
assert.strictEqual(manifest.id, "hongguo", "manifest.id must be hongguo");
const versionParts = String(manifest.version || "")
  .split(".")
  .map((part) => Number(part));
assert.strictEqual(versionParts.length, 3, "manifest.version must be 3-part semver");
assert.ok(
  versionParts.every((n) => Number.isInteger(n) && n >= 0),
  "manifest.version must contain non-negative integers"
);
assert.ok(versionParts[0] >= 2, "manifest.version major must be >= 2 to override builtin 1.x");
assert.strictEqual(manifest.runtime, "js", "manifest.runtime must be js");
assert.strictEqual(manifest.api, 1, "manifest.api must be 1");
assert.strictEqual(manifest.adult, false, "manifest.adult must be false");
assert.ok(Array.isArray(manifest.aliases), "manifest.aliases must be array");
assert.ok(manifest.aliases.includes("hongguoduanju.com"), "missing alias hongguoduanju.com");
assert.ok(manifest.aliases.includes("www.hongguoduanju.com"), "missing alias www.hongguoduanju.com");
assert.strictEqual(manifest.continuousFeed, true, "continuousFeed must be true");
assert.strictEqual(manifest.rankings.length, 4, "must define 4 ranking boards");

const lines = mainCode.split(/\r?\n/);
let maxLineLen = 0;
lines.forEach((line, idx) => {
  if (line.length > maxLineLen) {
    maxLineLen = line.length;
  }
  assert.ok(
    line.length <= 1000,
    `Line ${idx + 1} exceeds 1000 chars (${line.length})`
  );
});

for (const forbidden of [
  /\basync\s+function\b/,
  /\bnew\s+URL\s*\(/,
  /\bBuffer\./,
  /\batob\s*\(/,
  /\bTextEncoder\b/,
  /\bTextDecoder\b/,
]) {
  assert.ok(!forbidden.test(mainCode), `main.js contains forbidden pattern: ${forbidden}`);
}

// ---------------------------------------------------------------------------
// 2. Helpers to Build & Verify Synthetic Crypto / SDK Test Vectors
// ---------------------------------------------------------------------------
function toU8(input) {
  if (ArrayBuffer.isView(input)) {
    return new Uint8Array(input.buffer, input.byteOffset, input.byteLength);
  }
  if (Array.isArray(input)) return new Uint8Array(input);
  return new Uint8Array(Buffer.from(String(input), "utf8"));
}

function hostAllowed(hostname) {
  const hostLower = hostname.toLowerCase();
  return manifest.hosts.some((pattern) => {
    const p = pattern.toLowerCase();
    if (p.startsWith("*.")) {
      const suffix = p.slice(1);
      return hostLower.endsWith(suffix) && hostLower.length > suffix.length;
    }
    return hostLower === p;
  });
}

function preserveIntegersMock(text) {
  let out = "";
  let inString = false;
  let escaped = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inString) {
      out += ch;
      if (escaped) {
        escaped = false;
      } else if (ch === "\\") {
        escaped = true;
      } else if (ch === '"') {
        inString = false;
      }
      continue;
    }
    if (ch === '"') {
      inString = true;
      out += ch;
      continue;
    }
    if ((ch >= "0" && ch <= "9") || (ch === "-" && text[i + 1] >= "0" && text[i + 1] <= "9")) {
      let j = i + (ch === "-" ? 1 : 0);
      while (j < text.length && text[j] >= "0" && text[j] <= "9") j++;
      const token = text.slice(i, j);
      const isFloat = text[j] === "." || text[j] === "e" || text[j] === "E";
      if (!isFloat && token.replace(/^-/, "").length >= 16) {
        out += '"' + token + '"';
        i = j - 1;
        continue;
      }
      out += token;
      i = j - 1;
      continue;
    }
    out += ch;
  }
  return out;
}

function encodeVarint(out, val) {
  while (val >= 128) {
    out.push((val % 128) | 128);
    val = Math.floor(val / 128);
  }
  out.push(val);
}

function encodeVarintField(out, field, val) {
  encodeVarint(out, field * 8);
  encodeVarint(out, val);
}

function encodeBytesField(out, field, bytes) {
  encodeVarint(out, field * 8 + 2);
  encodeVarint(out, bytes.length);
  for (const b of bytes) out.push(b);
}

function popCountMock(v) {
  let c = 0;
  for (; v > 0; v >>>= 1) c += v & 1;
  return c;
}

function encodeContentKeyMock(hexKey32, tag = "app_v1") {
  const padLen = 2;
  const bodyChars = [String(padLen), ...hexKey32.split(""), "a", "b"];
  const contentLen = bodyChars.length;
  const raw = new Uint8Array(1 + contentLen + tag.length);
  raw[0] = 0x55;
  let prevEven = 250;
  let prevOdd = 85;
  for (let i = 0; i < contentLen; i++) {
    const d = bodyChars[i].charCodeAt(0);
    const prev = i % 2 === 0 ? prevEven : prevOdd;
    const cur = (prev ^ ((d + 21 + popCountMock(i)) & 255)) & 255;
    raw[1 + i] = cur;
    if (i % 2 === 0) prevEven = cur;
    else prevOdd = cur;
  }
  raw[0] = raw[1] ^ raw[2] ^ (tag.length + 48);
  const seed = raw[raw.length - tag.length - 2] ^ raw[raw.length - tag.length - 1];
  for (let i = 0; i < tag.length; i++) {
    raw[raw.length - tag.length + i] = tag.charCodeAt(i) ^ seed;
  }
  return Buffer.from(raw).toString("base64");
}

function encodeSpadeUrlMock(urlStr, seedBase64) {
  const salt = Buffer.from(
    "4dd4c2e6b83162090e52b3c7a6733ba41cb2462b829ab58a196b39db57177524" +
      "f49baf7f08e8d68d26a72e37c1a95a2f1f05a51892aef2949732b62a38aadd58",
    "hex"
  );
  const inner = crypto.createHash("sha512").update(Buffer.from(seedBase64, "base64")).digest();
  const material = crypto.createHash("sha512").update(Buffer.concat([inner, salt])).digest();
  const cipher = crypto.createCipheriv("aes-128-cbc", material.subarray(0, 16), material.subarray(16, 32));
  const enc = Buffer.concat([cipher.update(Buffer.from(urlStr, "utf8")), cipher.final()]);
  return Buffer.concat([Buffer.from([0xa8, 0x00, 0x01, 0x00]), enc]).toString("base64");
}

function xteaMock(data, nonce, decrypt) {
  const key = Buffer.from("782399bdfacedead3230313030343034", "hex");
  const words = [0, 1, 2, 3].map((i) => key.readUInt32BE(i * 4));
  const rounds = 32 + 8 * (nonce.readUInt32LE(0) % 5);
  const out = Buffer.alloc(data.length);
  let prev = Buffer.concat([nonce, Buffer.from([0x27, 0x04, 0x20, 0x20])]);
  const mix = (v, s, idx) => ((((v << 4) ^ (v >>> 5)) + v) >>> 0) ^ ((s + words[idx & 3]) >>> 0);
  for (let offset = 0; offset < data.length; offset += 8) {
    const block = Buffer.from(data.subarray(offset, offset + 8));
    if (!decrypt) {
      for (let i = 0; i < 8; i++) block[i] ^= prev[i];
    }
    let left = block.readUInt32BE(0);
    let right = block.readUInt32BE(4);
    let sum = decrypt ? Math.imul(rounds, 0x9e3779b9) >>> 0 : 0;
    for (let r = 0; r < rounds; r++) {
      if (decrypt) {
        right = (right - mix(left, sum, sum >>> 11)) >>> 0;
        sum = (sum - 0x9e3779b9) >>> 0;
        left = (left - mix(right, sum, sum)) >>> 0;
      } else {
        left = (left + mix(right, sum, sum)) >>> 0;
        sum = (sum + 0x9e3779b9) >>> 0;
        right = (right + mix(left, sum, sum >>> 11)) >>> 0;
      }
    }
    out.writeUInt32BE(left, offset);
    out.writeUInt32BE(right, offset + 4);
    if (decrypt) {
      for (let i = 0; i < 8; i++) out[offset + i] ^= prev[i];
      prev = Buffer.from(data.subarray(offset, offset + 8));
    } else {
      prev = Buffer.from(out.subarray(offset, offset + 8));
    }
  }
  return out;
}

function buildMockSdkTokenResponse(tokenText, zlibLevel = 6) {
  const plain = [];
  encodeBytesField(plain, 1, Buffer.from(tokenText, "utf8"));
  encodeVarintField(plain, 2, 200 * 2);
  const plainBuf = Buffer.from(plain);
  const compressed = zlib.deflateSync(plainBuf, { level: zlibLevel });
  const lenLe = Buffer.alloc(4);
  lenLe.writeUInt32LE(plainBuf.length, 0);
  const container = Buffer.concat([lenLe, compressed]);
  const pad = (8 - (container.length % 8)) & 7;
  const start = 1 + ((pad - 1) & 3);
  const frame = Buffer.alloc(container.length + 8 + pad);
  frame[0] = pad;
  container.copy(frame, start);
  const nonce = Buffer.from([1, 2, 3, 4]);
  const encFrame = xteaMock(frame, nonce, false);
  const outer = Buffer.concat([Buffer.from([encFrame[0] ^ 3]), encFrame, nonce]);
  const commonKey = Buffer.from("6fda42c82dc6084103cb078972edb06fa33ceb7a623b8a9d045c773a8602486c", "hex");
  const cipher = crypto.createCipheriv("aes-128-cbc", commonKey.subarray(0, 16), commonKey.subarray(16));
  const field6 = Buffer.concat([cipher.update(outer), cipher.final()]);
  const packet = [];
  encodeVarintField(packet, 1, 0x20120312 * 2);
  encodeVarintField(packet, 2, 2);
  encodeBytesField(packet, 6, field6);
  return new Uint8Array(packet);
}

// ---------------------------------------------------------------------------
// 3. Minimal Sandboxed `host` Mock & Synthetic Route Fixtures
// ---------------------------------------------------------------------------
const SID_A = "7000000000000000123";
const SID_B = "7000000000000000456";
const VID_1 = "7100000000000000001";
const VID_2 = "7100000000000000002";
const WEB_VID = "v0d00fg10000demo00000000000001";
const BOOK_ID = "7200000000000000999";
const AUDIO_ITEM = "7300000000000000011";
const AES_KEY_HEX = "00112233445566778899aabbccddeeff";
const SEED_B64 = Buffer.from("synthetic-seed-123456").toString("base64");

let forcePublicSdkFailure = false;
let forceAppDetailFailure = false;
let forceAppMediaFailure = false;
let forceWebCategoryFailure = false;
let sdkTokenLevel = 6;
let observedSeenFilter = "";
const memCache = new Map();
let inExclusive = false;

const routerHtml = (loaderDataObj, extraHtml = "") =>
  `<!doctype html><html><head></head><body>` +
  `<script>_ROUTER_DATA = ${JSON.stringify({ loaderData: loaderDataObj, errors: null })};</script>` +
  extraHtml +
  `</body></html>`;

function routeMockHttp(req) {
  const parsed = new URL(req.url);
  assert.ok(hostAllowed(parsed.hostname), `Host not in manifest.hosts: ${parsed.hostname}`);

  if (parsed.hostname === "log.snssdk.com") {
    return {
      status: 200,
      headers: { "content-type": ["application/json"] },
      body: JSON.stringify({ device_id_str: "8000000000000000101", install_id_str: "8000000000000000202" }),
    };
  }

  if (parsed.hostname === "mssdk.zijieapi.com" && parsed.pathname === "/sdi/get_token") {
    assert.ok(ArrayBuffer.isView(req.body), "SDK token body must be Uint8Array");
    assert.strictEqual(req.binary, true, "SDK token request must use binary: true");
    // Decrypt outer packet and verify zlib.inflateSync accepts zlibCompress() output
    const commonKey = Buffer.from("6fda42c82dc6084103cb078972edb06fa33ceb7a623b8a9d045c773a8602486c", "hex");
    // Skip varint header tags 1, 2, 3, 4 to locate ciphertext bytes (tag 4)
    const buf = Buffer.from(toU8(req.body));
    let pos = 0;
    let cipherBytes = null;
    while (pos < buf.length) {
      let tag = 0;
      let shift = 0;
      while (true) {
        const b = buf[pos++];
        tag += (b & 127) * (1 << shift);
        if (b < 128) break;
        shift += 7;
      }
      const field = Math.floor(tag / 8);
      const wire = tag & 7;
      if (wire === 0) {
        while (buf[pos++] >= 128) {}
      } else if (wire === 2) {
        let len = 0;
        let s = 0;
        while (true) {
          const b = buf[pos++];
          len += (b & 127) * (1 << s);
          if (b < 128) break;
          s += 7;
        }
        const slice = buf.subarray(pos, pos + len);
        pos += len;
        if (field === 4) cipherBytes = slice;
      }
    }
    assert.ok(cipherBytes && cipherBytes.length >= 16, "Missing field 4 ciphertext");
    const decipher = crypto.createDecipheriv("aes-128-cbc", commonKey.subarray(0, 16), commonKey.subarray(16));
    const outer = Buffer.concat([decipher.update(cipherBytes), decipher.final()]);
    const xteaFrame = xteaMock(outer.subarray(1, outer.length - 4), outer.subarray(outer.length - 4), true);
    const pad = xteaFrame[0] & 7;
    const start = 1 + ((pad - 1) & 3);
    const container = xteaFrame.subarray(start, start + xteaFrame.length - 8 - pad);
    const expectedLen = container.readUInt32LE(0);
    const uncompressed = zlib.inflateSync(container.subarray(4));
    assert.strictEqual(uncompressed.length, expectedLen, "zlibCompress length mismatch");

    return {
      status: 200,
      headers: {},
      body: buildMockSdkTokenResponse("mock-sdk-session-token", sdkTokenLevel),
    };
  }

  if (parsed.hostname === "hongguoduanju.com") {
    if (parsed.pathname === "/category/real-drama") {
      assert.ok(!forceWebCategoryFailure, "simulated web category error");
      return {
        status: 200,
        headers: { "content-type": ["text/html"] },
        body: routerHtml({
          category_$: {
            isSuccess: true,
            recommendList: [
              {
                series_id: "__RAW_SID_A__",
                series_name: "示例真人剧",
                series_cover: "https://p3-novel.byteimg.com/mock/cover1.jpg",
                series_intro: "示例简介",
                episode_cnt: 60,
                rating: 8.8,
                tags: ["都市", "甜宠"],
                series_episode_info: { episode_total_cnt: 60, series_status: 1 },
                hot_score_data: { score: 123456, text: "12.3万热度" },
              },
            ],
            pagination: { totalPages: 3, pageNum: 1 },
          },
        }).replace('"__RAW_SID_A__"', SID_A),
      };
    }

    if (parsed.pathname === "/rank/hot-drama") {
      return {
        status: 200,
        headers: { "content-type": ["text/html"] },
        body: routerHtml({
          "rank_hot-drama/page": {
            rankKey: "hongguo",
            pageNum: 1,
            updatedText: "2026-12-24 更新",
            content: {
              isSuccess: true,
              rankList: [
                {
                  id: SID_A,
                  seriesId: SID_A,
                  rank: 1,
                  title: "示例榜首剧",
                  heatText: "99.9万热度",
                  scoreText: "评分9.1",
                  description: "榜单简介",
                  episodeCount: 60,
                  cover: "https://p3-novel.byteimg.com/mock/rank1.jpg",
                  tags: ["言情"],
                },
              ],
              pagination: { pageNum: 1, totalPages: 2 },
            },
          },
        }),
      };
    }

    if (parsed.pathname === "/detail") {
      return {
        status: 200,
        headers: { "content-type": ["text/html"] },
        body: routerHtml({
          detail_page: {
            seriesDetail: {
              series_id: SID_A,
              series_name: "示例真人剧",
              series_cover: "https://p3-novel.byteimg.com/mock/cover1.jpg",
              series_intro: "网页详情简介",
              episode_cnt: 60,
              first_visible_time: "1760000000",
              vid_list: [WEB_VID],
            },
            seriesSocialInfo: { rating: 8.9 },
          },
        }),
      };
    }

    if (parsed.pathname.startsWith("/player/")) {
      const ld = {
        "@context": "https://schema.org",
        "@type": "VideoObject",
        contentUrl: `/video/public/${WEB_VID}/video.mp4`,
        duration: "PT1M30S",
        height: 720,
      };
      return {
        status: 200,
        headers: { "content-type": ["text/html"] },
        body:
          `<!doctype html><html><body>` +
          `<script type="application/ld+json">${JSON.stringify(ld)}</script>` +
          `</body></html>`,
      };
    }

    if (parsed.pathname === "/incent_resource/suggestion") {
      return {
        status: 200,
        headers: { "content-type": ["application/json"] },
        body: JSON.stringify({
          suggest_list: [
            {
              word_type: "short_play_name",
              name: "示例真人剧",
              keyword: "示例真人剧",
              video_data: { series_id: SID_A, series_name: "示例真人剧", episode_cnt: 60 },
            },
          ],
        }),
      };
    }
  }

  if (parsed.hostname.endsWith(".fqnovelvod.com") || parsed.hostname.endsWith(".qznovelvod.com")) {
    return {
      status: 206,
      headers: {},
      body: "\x00\x00\x00\x20ftypisom",
    };
  }

  if (parsed.pathname === "/reading/bookapi/new_category/landing/v/") {
    return {
      status: 200,
      headers: { "content-type": ["application/json"] },
      body: JSON.stringify({
        code: 0,
        data: {
          selector: {
            rows: [
              {
                type: "dialog_bottom",
                items: [{ selector_item_id: "cate_1001", show_name: "都市" }],
              },
            ],
          },
          video_info: [],
          has_more: false,
        },
      }),
    };
  }

  if (parsed.pathname === "/reading/distribution/category/landpage/v/") {
    const bodyObj = JSON.parse(req.body || "{}");
    if (bodyObj.filter_ids) {
      observedSeenFilter = bodyObj.filter_ids;
    }
    return {
      status: 200,
      headers: { "content-type": ["application/json"] },
      body: JSON.stringify({
        code: 0,
        data: {
          video_data: [
            {
              series_id: SID_A,
              series_name: "示例真人剧",
              episode_cnt: 60,
              series_status: 1,
            },
          ],
          has_more: true,
          next_offset: 54,
          session_id: "sess-1",
        },
      }),
    };
  }

  if (parsed.pathname === "/reading/distribution/book_pack_fields/inner_feed_detail/v1/") {
    return {
      status: 200,
      headers: { "content-type": ["application/json"] },
      body: JSON.stringify({
        code: 0,
        data: {
          [SID_A]: {
            base_info: {
              series_id: SID_A,
              series_title: "示例真人剧第一季",
              episode_cnt: 60,
              series_status: 1,
              publish_time: 1760000000,
            },
            stat_info: { series_play_cnt: "100万" },
            album_info: {
              album_id: "9001",
              album_serial_count: 2,
              series_in_album_order: 1,
              album_series_ids: [SID_A, SID_B],
            },
          },
          [SID_B]: {
            base_info: {
              series_id: SID_B,
              series_title: "示例真人剧第二季",
              episode_cnt: 50,
              series_status: 1,
              publish_time: 1761000000,
            },
            stat_info: { series_play_cnt: "80万" },
          },
        },
      }),
    };
  }

  if (parsed.pathname === "/novel/player/video_detail/v1/") {
    if (forceAppDetailFailure) {
      return { status: 500, headers: {}, body: "" };
    }
    return {
      status: 200,
      headers: { "content-type": ["application/json"] },
      body: JSON.stringify({
        code: 0,
        data: {
          video_data: {
            series_id: SID_A,
            series_name: "示例真人剧",
            episode_cnt: 2,
            video_list: [
              { vid: VID_1, vid_index: 1, series_id: SID_A, vertical: true },
              { vid: VID_2, vid_index: 2, series_id: SID_A, vertical: true },
            ],
          },
        },
      }),
    };
  }

  if (
    parsed.pathname === "/novel/player/video_model/v1/" ||
    parsed.pathname === "/novel/player/multi_video_model/v1/"
  ) {
    if (forcePublicSdkFailure && !req.headers["X-Argus"].includes("==") && req.headers["X-Gorgon"].length > 30) {
      // Public profile sends 4-byte base64 X-Argus ending with ==; native sends full X-Argus
    }
    const isPublicProfile = (req.headers["X-Argus"] || "").length <= 12;
    if (forcePublicSdkFailure && isPublicProfile) {
      return {
        status: 200,
        headers: {},
        body: JSON.stringify({ code: 100103, message: "session expired" }),
      };
    }
    const encMain = encodeSpadeUrlMock("https://v3-demo.fqnovelvod.com/stream/1080.mp4", SEED_B64);
    const spadeA = encodeContentKeyMock(AES_KEY_HEX);
    const model = {
      video_duration: 95.5,
      key_seed: SEED_B64,
      video_list: [
        {
          codec_type: "h264",
          vheight: 1080,
          definition: "1080p",
          main_url: encMain,
          encrypt: true,
          spade_a: spadeA,
        },
      ],
    };
    const data =
      parsed.pathname === "/novel/player/video_model/v1/"
        ? { video_model: model }
        : { "1004": { [VID_1]: { video_model: model }, [VID_2]: { video_model: model } } };
    return {
      status: 200,
      headers: { "content-type": ["application/json"] },
      body: JSON.stringify({ code: 0, data }),
    };
  }

  if (parsed.pathname === "/reading/bookapi/video_tab/multi_video_model/v1/") {
    if (forceAppMediaFailure) {
      return { status: 500, headers: {}, body: "" };
    }
    assert.ok(req.headers["X-Argus"], "video_tab must send V4 X-Argus");
    assert.ok(req.headers["X-Ladon"], "video_tab must send V4 X-Ladon");
    assert.ok(req.headers["X-Gorgon"], "video_tab must send V4 X-Gorgon");
    assert.ok(!req.headers["X-Medusa"], "video_tab must not send V5 X-Medusa");
    assert.ok(!req.headers["X-Helios"], "video_tab must not send V5 X-Helios");
    assert.ok(
      !String(req.headers["User-Agent"] || "").includes("PGT-AN10"),
      "video_tab must use appUserAgent rather than playbackUserAgent"
    );
    const spadeA = encodeContentKeyMock(AES_KEY_HEX);
    const tabModel = {
      video_duration: 60,
      video_list: [
        {
          codec_type: "bytevc2",
          vheight: 720,
          definition: "720p",
          main_url: "https://v3-demo.qznovelvod.com/tab/720_vc2.mp4",
          encrypt: true,
          spade_a: spadeA,
        },
        {
          codec_type: "bytevc1",
          vheight: 1080,
          definition: "1080p",
          main_url: "https://v3-demo.qznovelvod.com/tab/1080.mp4",
          encrypt: true,
          spade_a: spadeA,
        },
      ],
    };
    return {
      status: 200,
      headers: { "content-type": ["application/json"] },
      body: JSON.stringify({
        code: 0,
        data: {
          video_model_data: {
            [VID_1]: { video_model: JSON.stringify(tabModel) },
            [VID_2]: { video_model: JSON.stringify(tabModel) },
          },
        },
      }),
    };
  }

  if (parsed.pathname === "/reading/bookapi/search/tab/v/") {
    return {
      status: 200,
      headers: { "content-type": ["application/json"] },
      body: JSON.stringify({
        code: 0,
        search_tabs: [
          {
            tab_type: "29",
            search_id: "s-video-1",
            has_more: false,
            data: [{ video_data: [{ series_id: SID_A, series_name: "示例真人剧", score: "8.8" }] }],
          },
        ],
      }),
    };
  }

  if (parsed.pathname === "/reading/bookapi/search/tab/v1/") {
    return {
      status: 200,
      headers: { "content-type": ["application/json"] },
      body: JSON.stringify({
        code: 0,
        search_tabs: [
          {
            tab_type: "2",
            search_id: "s-audio-1",
            has_more: false,
            data: [
              {
                book_data: [
                  {
                    book_id: BOOK_ID,
                    book_name: "示例有声书",
                    chapter_number: 12,
                    genre: 4,
                    audio_thumb_url_hd: "https://p3-novel.byteimg.com/mock/audio.jpg",
                  },
                ],
              },
            ],
          },
        ],
      }),
    };
  }

  if (parsed.pathname === "/reading/bookapi/bookmall/tab/v1/") {
    const tabType = parsed.searchParams.get("tab_type");
    if (tabType === "5") {
      return {
        status: 200,
        headers: { "content-type": ["application/json"] },
        body: JSON.stringify({
          code: 0,
          data: {
            tab_item: [
              {
                tab_type: "5",
                book_data: [
                  {
                    book_id: BOOK_ID,
                    book_name: "示例有声书",
                    chapter_number: 12,
                    audio_thumb_url: "https://p3-novel.byteimg.com/mock/audio.jpg",
                  },
                ],
              },
            ],
          },
        }),
      };
    }
    return {
      status: 200,
      headers: { "content-type": ["application/json"] },
      body: JSON.stringify({
        code: 0,
        data: {
          tab_item: [
            {
              tab_type: tabType,
              session_id: "feed-sess-1",
              cell_data: [
                {
                  cell_data: [
                    { video_data: [{ series_id: SID_A, series_name: "示例真人剧" }] },
                  ],
                },
              ],
            },
          ],
        },
      }),
    };
  }

  if (parsed.pathname === "/reading/bookapi/detail/v1/") {
    return {
      status: 200,
      headers: { "content-type": ["application/json"] },
      body: JSON.stringify({
        code: 0,
        data: {
          book_id: BOOK_ID,
          book_name: "示例有声书",
          chapter_number: 1,
          audio_thumb_url: "https://p3-novel.byteimg.com/mock/audio.jpg",
        },
      }),
    };
  }

  if (parsed.pathname === "/reading/bookapi/directory/all_items/v1/") {
    return {
      status: 200,
      headers: { "content-type": ["application/json"] },
      body: JSON.stringify({
        code: 0,
        data: {
          item_data_list: [{ item_id: AUDIO_ITEM, title: "第1章 相遇" }],
        },
      }),
    };
  }

  if (parsed.pathname === "/reading/bookapi/audio/toneinfo/") {
    return {
      status: 200,
      headers: { "content-type": ["application/json"] },
      body: JSON.stringify({ code: 0, data: { tts_tones: [{ id: 101 }] } }),
    };
  }

  if (parsed.pathname === "/reading/reader/audio/playinfo/") {
    return {
      status: 200,
      headers: { "content-type": ["application/json"] },
      body: JSON.stringify({
        code: 0,
        data: [
          {
            main_url: "https://v3-demo.fqnovelvod.com/audio/ch1.m4a",
            duration: 120.5,
            is_encrypt: true,
            encryption_key: encodeContentKeyMock(AES_KEY_HEX),
          },
        ],
      }),
    };
  }

  if (parsed.pathname.startsWith("/novel/commentapi/comment/list/")) {
    return {
      status: 200,
      headers: { "content-type": ["application/json"] },
      body: JSON.stringify({
        code: 0,
        data: {
          extra: { next_query_danmaku_list_time: 10000 },
          common_list_info: { cursor: JSON.stringify({ danmaku_count: 1 }) },
          data_list: [
            {
              comment: {
                comment_id: "dm-1",
                common: {
                  group_id: VID_1,
                  status: 1,
                  content: { text: "测试弹幕" },
                },
                expand: { offset_time: 2500 },
              },
            },
          ],
        },
      }),
    };
  }

  throw new Error(`Unhandled mock URL: ${req.url}`);
}

const mockHost = {
  source: "hongguo",
  dramaId: (sourceId) => "hongguo:" + sourceId,
  chapterId: (sourceId, key) => "hongguo:" + sourceId + ":" + key,
  retries: () => 2,
  maxPages: () => 1,
  sleep: () => {},
  reserve: () => 1,
  catalogContext: () => ({ more: false, background: false }),
  isKnown: () => false,
  reportProgress: () => {},
  finishMedia: (m) => m,
  log: () => {},
  cacheGet: (k) => (memCache.has(k) ? memCache.get(k) : null),
  cacheSet: (k, v) => {
    if (v === null || v === undefined) memCache.delete(k);
    else memCache.set(k, String(v));
  },
  exclusive: (fn) => {
    assert.ok(!inExclusive, "exclusive() must NOT be re-entered!");
    inExclusive = true;
    try {
      return fn();
    } finally {
      inExclusive = false;
    }
  },
  preserveIntegers: preserveIntegersMock,
  parseUrl: (raw) => {
    const s = String(raw || "");
    if (/^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(s)) {
      const u = new URL(s);
      return {
        scheme: u.protocol.replace(":", ""),
        host: u.host,
        hostname: u.hostname,
        port: u.port,
        path: u.pathname,
        query: u.search.replace(/^\?/, ""),
        userInfo: Boolean(u.username || u.password),
      };
    }
    const qAt = s.indexOf("?");
    return {
      scheme: "",
      host: "",
      hostname: "",
      port: "",
      path: decodeURIComponent(qAt >= 0 ? s.slice(0, qAt) : s),
      query: qAt >= 0 ? s.slice(qAt + 1) : "",
      userInfo: false,
    };
  },
  resolveUrl: (base, ref) => new URL(ref, base).toString(),
  parseHtml: (text) => {
    const children = [];
    const mediaRe = /<(video|source)\b([^>]*)>/gi;
    let m;
    while ((m = mediaRe.exec(text)) !== null) {
      const attrs = {};
      const attrRe = /([a-zA-Z0-9_-]+)\s*=\s*["']([^"']*)["']/g;
      let am;
      while ((am = attrRe.exec(m[2])) !== null) {
        attrs[am[1].toLowerCase()] = am[2];
      }
      children.push({ tag: m[1].toLowerCase(), attrs, children: [] });
    }
    return { tag: "html", attrs: {}, children };
  },
  fetch: (req) => routeMockHttp(req),
  fetchText: (req) => {
    const res = routeMockHttp({ url: req.url, method: "GET", headers: {} });
    return { body: res.body, url: req.url };
  },
  utf8Encode: (s) => new Uint8Array(Buffer.from(String(s), "utf8")),
  utf8Decode: (b) => Buffer.from(toU8(b)).toString("utf8"),
  hexEncode: (b) => Buffer.from(toU8(b)).toString("hex"),
  hexDecode: (s) => new Uint8Array(Buffer.from(String(s).trim(), "hex")),
  base64Encode: (b) => Buffer.from(toU8(b)).toString("base64"),
  base64Decode: (s) => new Uint8Array(Buffer.from(String(s).trim(), "base64")),
  md5: (b) => new Uint8Array(crypto.createHash("md5").update(toU8(b)).digest()),
  sha256: (b) => new Uint8Array(crypto.createHash("sha256").update(toU8(b)).digest()),
  sha512: (b) => new Uint8Array(crypto.createHash("sha512").update(toU8(b)).digest()),
  randomBytes: (n) => new Uint8Array(crypto.randomBytes(n)),
  aesCbcEncrypt: (key, iv, data) => {
    const c = crypto.createCipheriv("aes-128-cbc", toU8(key), toU8(iv));
    c.setAutoPadding(false);
    return new Uint8Array(Buffer.concat([c.update(toU8(data)), c.final()]));
  },
  aesCbcDecrypt: (key, iv, data) => {
    const d = crypto.createDecipheriv("aes-128-cbc", toU8(key), toU8(iv));
    d.setAutoPadding(false);
    return new Uint8Array(Buffer.concat([d.update(toU8(data)), d.final()]));
  },
  gzip: (b) => new Uint8Array(zlib.gzipSync(toU8(b))),
  gunzip: (b) => new Uint8Array(zlib.gunzipSync(toU8(b))),
};

const moduleObj = { exports: {} };
const sandbox = {
  module: moduleObj,
  exports: moduleObj.exports,
  host: mockHost,
};
vm.createContext(sandbox);
vm.runInContext(
  `(function(module, exports, host) {\n${mainCode}\n})(module, exports, host);`,
  sandbox
);
const mod = moduleObj.exports;

const zlibObj = { exports: {} };
const zlibSandbox = { module: zlibObj, exports: zlibObj.exports, host: mockHost };
vm.createContext(zlibSandbox);
vm.runInContext(
  `(function(module, exports, host) {\n${mainCode}\n` +
    `module.exports.__zlib = { zlibCompress, zlibDecompress };\n})(module, exports, host);`,
  zlibSandbox
);
const { zlibCompress, zlibDecompress } = zlibObj.exports.__zlib;

// ---------------------------------------------------------------------------
// 4. Functional & Edge-Case Assertions Across All Capabilities
// ---------------------------------------------------------------------------

// Zlib / RFC 1951 direct test (stored block, fixed Huffman, dynamic Huffman, bad Adler32)
for (const sample of [
  Buffer.alloc(0),
  Buffer.from("hello hongguo-x zlib", "utf8"),
  Buffer.from(JSON.stringify({ repeated: "abc12345".repeat(200), list: Array(40).fill(99) })),
]) {
  const packed = zlibCompress(new Uint8Array(sample));
  assert.deepStrictEqual(zlib.inflateSync(packed), sample, "zlibCompress roundtrip failed");
  for (const level of [0, 1, 6]) {
    const deflated = new Uint8Array(zlib.deflateSync(sample, { level }));
    const unpacked = zlibDecompress(deflated, sample.length + 16);
    assert.deepStrictEqual(Buffer.from(unpacked), sample, `zlibDecompress level=${level} failed`);
  }
}
const corruptedZlib = new Uint8Array(zlib.deflateSync(Buffer.from("check-adler")));
corruptedZlib[corruptedZlib.length - 1] ^= 0xff;
assert.throws(() => zlibDecompress(corruptedZlib, 128), /Adler32/);

// Categories
const cats = mod.categories(false);
assert.ok(Array.isArray(cats) && cats.some((c) => c.id === "short_play"));
assert.ok(cats.some((c) => c.id === "listen"));
assert.ok(cats.some((c) => c.id === "tag:cate_1001"));
assert.strictEqual(mod.validCategory("short_play"), true);
assert.strictEqual(mod.validCategory("listen"), true);
assert.strictEqual(mod.validCategory("tag:cate_1001"), true);
assert.strictEqual(mod.validCategory("invalid_cat"), false);

// Web-first catalog & 19-digit precision check
const webCat = mod.catalogPage(1, "short_play");
assert.strictEqual(webCat.items.length, 1);
assert.strictEqual(webCat.items[0].id, `hongguo:${SID_A}`);
assert.strictEqual(webCat.items[0].sourceId, SID_A);
assert.strictEqual(webCat.items[0].score, "8.8");
assert.strictEqual(webCat.hasMore, true);

// App fallback catalog when Web fails + catalogState roundtrip
forceWebCategoryFailure = true;
const appCat = mod.catalogPage(1, "");
forceWebCategoryFailure = false;
assert.strictEqual(appCat.items.length, 1);
const savedState = mod.catalogState();
assert.ok(savedState && savedState.version === 1);
mod.restoreCatalogState(savedState);

// Audio catalog
const audioCat = mod.catalogPage(1, "listen");
assert.strictEqual(audioCat.items[0].sourceId, `book-${BOOK_ID}`);

// Rankings
const rankRes = mod.rankingPage("hongguo-hot", 1);
assert.strictEqual(rankRes.items.length, 1);
assert.strictEqual(rankRes.items[0].rank, 1);
assert.strictEqual(rankRes.items[0].drama.sourceId, SID_A);

// Suggestions & Search
const sugg = mod.suggestions("示例");
assert.deepStrictEqual(Array.from(sugg), ["示例真人剧"]);
const searchRes = mod.search(1, "示例");
assert.ok(searchRes.items.some((d) => d.sourceId === SID_A));
assert.ok(searchRes.items.some((d) => d.sourceId === `book-${BOOK_ID}`));

// Detail (Short Drama & Audio + Legacy Prefixes)
const videoDet = mod.detail(SID_A);
assert.strictEqual(videoDet.chapters.length, 2);
assert.strictEqual(videoDet.chapters[0].id, `hongguo:${SID_A}:${VID_1}`);
assert.strictEqual(videoDet.chapters[0].videoUrl, `hongguo-cenc://${VID_1}`);
assert.strictEqual(videoDet.chapters[0].mediaType, undefined);

const legacySeriesDet = mod.detail(`hg-series-v1:${SID_A}`);
assert.strictEqual(legacySeriesDet.drama.id, `hongguo:hg-series-v1:${SID_A}`);
assert.strictEqual(legacySeriesDet.chapters.length, 2);

const audioDet = mod.detail(`book-${BOOK_ID}`);
assert.strictEqual(audioDet.drama.sourceId, `book-${BOOK_ID}`);
assert.strictEqual(audioDet.chapters.length, 1);
assert.strictEqual(audioDet.chapters[0].mediaType, "audio");
assert.strictEqual(audioDet.chapters[0].id, `hongguo:book-${BOOK_ID}:${AUDIO_ITEM}`);
assert.strictEqual(audioDet.chapters[0].videoUrl, `hongguo-audio://${AUDIO_ITEM}`);

const legacyAudioDet = mod.detail(`audio:${BOOK_ID}`);
assert.strictEqual(legacyAudioDet.drama.sourceId, `book-${BOOK_ID}`);
assert.strictEqual(legacyAudioDet.chapters.length, 1);

// ResolveMedia (1: Primary video_tab V4 + JSON-string video_model + spade_a + cencKey)
const media1 = mod.resolveMedia({
  dramaId: `hongguo:${SID_A}`,
  dramaTitle: "示例真人剧",
  chapter: videoDet.chapters[0],
  index: 1,
});
assert.strictEqual(media1.url, "https://v3-demo.qznovelvod.com/tab/1080.mp4");
assert.strictEqual(media1.quality, 1080);
assert.strictEqual(
  media1.cencKey,
  Buffer.from(AES_KEY_HEX, "hex").toString("base64")
);

// ResolveMedia (1b: Legacy hongguo-x-cenc:// + hg-series-v1: compatibility)
const legacyMedia1 = mod.resolveMedia({
  dramaId: `hongguo:hg-series-v1:${SID_A}`,
  dramaTitle: "示例真人剧",
  chapter: Object.assign({}, videoDet.chapters[0], { videoUrl: `hongguo-x-cenc://${VID_1}` }),
  index: 1,
});
assert.strictEqual(legacyMedia1.url, "https://v3-demo.qznovelvod.com/tab/1080.mp4");

// ResolveMedia (2a: Fallback to Public SDK + spade_a + key_seed when video_tab/appMedia fails)
forceAppMediaFailure = true;
const media2a = mod.resolveMedia({
  dramaId: `hongguo:${SID_A}`,
  dramaTitle: "示例真人剧",
  chapter: videoDet.chapters[0],
  index: 1,
});
assert.strictEqual(media2a.url, "https://v3-demo.fqnovelvod.com/stream/1080.mp4");
assert.strictEqual(
  media2a.cencKey,
  Buffer.from(AES_KEY_HEX, "hex").toString("base64")
);

// ResolveMedia (2b: Force appMedia & public profile fail -> SDK native session + zlib token)
forcePublicSdkFailure = true;
sdkTokenLevel = 0; // Also verify stored block level 0 in sdkDecodeToken
const media2 = mod.resolveMedia({
  dramaId: `hongguo:${SID_A}`,
  dramaTitle: "示例真人剧",
  chapter: videoDet.chapters[1],
  index: 2,
});
forcePublicSdkFailure = false;
forceAppMediaFailure = false;
assert.strictEqual(media2.url, "https://v3-demo.fqnovelvod.com/stream/1080.mp4");

// ResolveMedia (3: Web fallback detail & Web VideoObject.contentUrl playback)
memCache.delete(`detail:${SID_A}`);
forceAppDetailFailure = true;
const webDet = mod.detail(SID_A);
forceAppDetailFailure = false;
assert.strictEqual(webDet.chapters.length, 1);
assert.ok(webDet.chapters[0].pageUrl.includes(`/player/${SID_A}/${WEB_VID}`));
const webMediaRes = mod.resolveMedia({
  dramaId: `hongguo:${SID_A}`,
  dramaTitle: "示例真人剧",
  chapter: webDet.chapters[0],
  index: 1,
});
assert.strictEqual(
  webMediaRes.url,
  `https://hongguoduanju.com/video/public/${WEB_VID}/video.mp4`
);
assert.strictEqual(webMediaRes.quality, 720);
assert.strictEqual(webMediaRes.durationMs, 90000);

// ResolveMedia (4: Audio + legacy audio schemes & prefixes)
const audioMedia = mod.resolveMedia({
  dramaId: `hongguo:book-${BOOK_ID}`,
  dramaTitle: "示例有声书",
  chapter: audioDet.chapters[0],
  index: 1,
});
assert.strictEqual(audioMedia.url, "https://v3-demo.fqnovelvod.com/audio/ch1.m4a");
assert.strictEqual(
  audioMedia.cencKey,
  Buffer.from(AES_KEY_HEX, "hex").toString("base64")
);
const legacyAudioMedia = mod.resolveMedia({
  dramaId: `hongguo:audio:${BOOK_ID}`,
  dramaTitle: "示例有声书",
  chapter: Object.assign({}, audioDet.chapters[0], {
    videoUrl: `hongguo-x-audio://${AUDIO_ITEM}`,
  }),
  index: 1,
});
assert.strictEqual(legacyAudioMedia.url, "https://v3-demo.fqnovelvod.com/audio/ch1.m4a");

// Recommendations (verifies dynamic prefix stripping `hongguo:`)
mod.validRecommendation("short_play", null);
const rec = mod.recommendations("short_play", null, [`hongguo:${SID_B}`]);
assert.strictEqual(observedSeenFilter, SID_B, "must strip hongguo: prefix");
assert.ok(rec.items.length >= 1);
const homeRec = mod.recommendations("home_feed", null, []);
assert.ok(homeRec.items.length >= 1);

// Seasons
const seasonList = mod.seasons(SID_A);
assert.strictEqual(seasonList.length, 2);
const legacySeasonList = mod.seasons(`hg-series-v1:${SID_A}`);
assert.strictEqual(legacySeasonList.length, 2);
assert.strictEqual(mod.seasons(`book-${BOOK_ID}`).length, 0);
assert.strictEqual(mod.seasons(`audio:${BOOK_ID}`).length, 0);

// Danmaku
assert.strictEqual(
  mod.danmakuIds({ dramaId: `hongguo:book-${BOOK_ID}`, chapter: audioDet.chapters[0] }),
  null
);
const dmIds = mod.danmakuIds({ dramaId: `hongguo:${SID_A}`, chapter: videoDet.chapters[0] });
assert.deepStrictEqual({ series: dmIds.series, video: dmIds.video }, { series: SID_A, video: VID_1 });
const legacyDmIds = mod.danmakuIds({
  dramaId: `hongguo:hg-series-v1:${SID_A}`,
  chapter: Object.assign({}, videoDet.chapters[0], { videoUrl: `hongguo-x-cenc://${VID_1}` }),
});
assert.deepStrictEqual(
  { series: legacyDmIds.series, video: legacyDmIds.video },
  { series: SID_A, video: VID_1 }
);
const dmPage = mod.danmaku(dmIds.series, dmIds.video, 0, 60000);
assert.strictEqual(dmPage.items.length, 1);
assert.strictEqual(dmPage.items[0].text, "测试弹幕");

// Devices, Cover, Metadata
assert.strictEqual(mod.devices(true), true);
assert.strictEqual(mod.devices(false), true);
assert.strictEqual(mod.needsExtraMetadata({ sourceId: `book-${BOOK_ID}` }), false);
assert.strictEqual(mod.needsExtraMetadata({ sourceId: `audio:${BOOK_ID}` }), false);
assert.strictEqual(mod.needsExtraMetadata({ sourceId: SID_A }), true);
const extraMeta = mod.extraMetadata({ id: `hongguo:${SID_A}`, sourceId: SID_A, title: "示例真人剧" }, SID_A);
assert.strictEqual(extraMeta.onlineDate, "2025-10-09");
const legacyExtraMeta = mod.extraMetadata(
  { id: `hongguo:hg-series-v1:${SID_A}`, sourceId: `hg-series-v1:${SID_A}`, title: "示例真人剧" },
  `hg-series-v1:${SID_A}`
);
assert.strictEqual(legacyExtraMeta.id, `hongguo:hg-series-v1:${SID_A}`);
assert.strictEqual(legacyExtraMeta.onlineDate, "2025-10-09");
assert.strictEqual(
  mod.coverAddress({}, `book-${BOOK_ID}`),
  "https://p3-novel.byteimg.com/mock/audio.jpg"
);
assert.strictEqual(
  mod.coverAddress({}, `audio:${BOOK_ID}`),
  "https://p3-novel.byteimg.com/mock/audio.jpg"
);

console.log(
  `ALL OFFLINE TESTS PASSED (lines=${lines.length}, maxLineLen=${maxLineLen})`
);

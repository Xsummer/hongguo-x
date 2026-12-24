// ============================================================================
// Section 1: Constants & Route Configuration
// ============================================================================

const siteBaseUrl = "https://hongguoduanju.com";
const appBaseUrl = "https://api5-normal-sinfonlineb.fqnovel.com";
const playbackBaseUrl = "https://api5-normal-sinfonlinea.fqnovel.com";
const deviceRegisterUrl = "https://log.snssdk.com/service/2/device_register/";
const mediaReferer = "https://novel.snssdk.com/";
const sdkOrigin = "https://mssdk.zijieapi.com";
const sdkTokenPath = "/sdi/get_token";
const sdkModelPath = "/novel/player/video_model/v1/";

const playbackUserAgent =
  "com.phoenix.read/74532 (Linux; U; Android 12; zh_CN_#Hans; " +
  "PGT-AN10; Build/V417IR;tt-ok/3.12.13.20)";
const appUserAgent =
  "com.phoenix.read/74532 (Linux; U; Android 16; zh_CN; 25053RT47C; " +
  "Build/BP2A.250605.031.A3; Cronet/TTNetVersion:04657795 2026-01-23 " +
  "QuicVersion:c67e9834 2025-09-08)";
const webUserAgent =
  "Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) " +
  "AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.6 Mobile/15E148 Safari/604.1";

const cencScheme = "hongguo-cenc://";
const legacyCencScheme = "hongguo-x-cenc://";
const audioScheme = "hongguo-audio://";
const legacyAudioScheme = "hongguo-x-audio://";
const bookPrefix = "book-";
const legacyAudioPrefix = "audio:";
const legacySeriesPrefix = "hg-series-v1:";
const tagPrefix = "tag:";
const tagPattern = /^tag:cate_[0-9]{1,9}$/;
const numericIdPattern = /^[0-9]{1,32}$/;
const rankingMetricPattern = /^[0-9]+(?:\.[0-9]+)?[万亿]?热度$/;
const seasonSuffixPattern = /第\s*([0-9零〇一二两兩三四五六七八九十百]+)\s*([季部])[\p{P}\s]*$/u;

const secondMs = 1000;
const minuteMs = 60 * secondMs;
const danmakuMaxDurationMs = 24 * 60 * minuteMs;
const defaultMaxPages = 50;
const deviceRotations = 3;
const registerPauseMs = 10 * minuteMs;
const appRequestTimeoutMs = 20 * secondMs;
const searchTimeoutMs = 40 * secondMs;
const searchPageTimeoutMs = 12 * secondMs;
const searchSeasonTimeoutMs = 25 * secondMs;
const audioSearchTimeoutMs = 10 * secondMs;
const suggestionTimeoutMs = 5 * secondMs;
const seasonTimeoutMs = 25 * secondMs;
const rankingTimeoutMs = 18 * secondMs;
const mediaProbeTimeoutMs = 1200;
const mediaProbeBudgetMs = 3000;
const mediaProbeLimit = 3;
const responseLimit = 20 * 1024 * 1024;
const sdkSessionTTL = 30 * minuteMs;
const sdkModelRouteTTL = 5 * minuteMs;
const coverSeasonTimeoutMs = 1500;
const coverSeasonCacheMs = 6 * 60 * minuteMs;
const coverSeasonRetryMs = 2 * minuteMs;

const searchPageSize = 10;
const searchNameCount = 50;
const suggestionLimit = 10;
const seasonLimit = 200;
const searchSeasonQueries = 32;
const seriesSeasonLimit = 60;
const tagPageSize = 12;
const cellPageSize = 6;
const audioSearchSize = 10;
const doubleColumnShowType = "506";
const searchSeriesTab = "29";
const audioSearchTab = "2";
const tagPanelCategory = "5000";

const paths = {
  videoDetail: "/novel/player/video_detail/v1/",
  videoModel: "/novel/player/multi_video_model/player/v1",
  videoModelLegacy: "/novel/player/multi_video_model/v1/",
  videoTab: "/reading/bookapi/video_tab/multi_video_model/v1/",
  landpage: "/reading/distribution/category/landpage/v/",
  seriesPack: "/reading/distribution/book_pack_fields/inner_feed_detail/v1/",
  searchTab: "/reading/bookapi/search/tab/v/",
  tagLanding: "/reading/bookapi/new_category/landing/v/",
  bookmallTab: "/reading/bookapi/bookmall/tab/v1/",
  bookmallCellChange: "/reading/bookapi/bookmall/cell/change/v1/",
  audioDetail: "/reading/bookapi/detail/v1/",
  audioTone: "/reading/bookapi/audio/toneinfo/",
  audioDirectory: "/reading/bookapi/directory/all_items/v1/",
  audioPlayInfo: "/reading/reader/audio/playinfo/",
  audioSearch: "/reading/bookapi/search/tab/v1/",
};

const genres = [
  { key: "short_play", scene: "default", name: "真人剧", webSlug: "real-drama" },
  { key: "comic_series", scene: "comic_series", name: "漫剧", webSlug: "comic-drama" },
  { key: "ai_series", scene: "ai_series", name: "AI剧", webSlug: "ai-drama" },
];

const audioCategories = [
  { key: "listen", tab: "5", name: "听书" },
  { key: "novel", tab: "2", name: "小说" },
];

const recommendationFeeds = [
  { key: "home_feed", tabType: "16", bottomTab: "7" },
  { key: "find_drama", tabType: "8", bottomTab: "" },
];

const rankingBoards = {
  "hongguo-hot": { path: "hot-drama", upstreamKey: "hongguo" },
  "hongguo-real": { path: "hot-real-drama", upstreamKey: "real" },
  "hongguo-comic": { path: "hot-comic-drama", upstreamKey: "comic" },
  "hongguo-ai": { path: "hot-ai-drama", upstreamKey: "ai" },
};

const sdkModelRoutes = [
  { id: "sinfonline-single", url: appBaseUrl + sdkModelPath, single: true, platform: 3 },
  { id: "sinfonline-multi", url: appBaseUrl + paths.videoModelLegacy, single: false, platform: 1024 },
  { id: "reading-multi", url: "https://reading.snssdk.com/novel/player/multi_video_model/v1/", single: false, platform: 1024 },
  { id: "reading-single", url: "https://reading.snssdk.com/novel/player/video_model/v1/", single: true, platform: 1024 },
  { id: "normal-multi", url: "https://api5-normal.fqnovel.com/novel/player/multi_video_model/v1/", single: false, platform: 1024 },
];

// ============================================================================
// Section 2: Pure Utilities & Safe Parsing Helpers
// ============================================================================

function failure(text, flags) {
  const error = new Error(text);
  if (flags) {
    Object.assign(error, flags);
  }
  return error;
}

function message(error) {
  if (error !== null && typeof error === "object" && error.message !== undefined) {
    return String(error.message);
  }
  return String(error);
}

function joinErrors(...errors) {
  return new Error(errors.filter((error) => error).map(message).join("\n"));
}

function isRecord(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function isEmptyRecord(value) {
  return !isRecord(value) || Object.keys(value).length === 0;
}

function numericId(value) {
  return typeof value === "string" && numericIdPattern.test(value);
}

function parseAudioBookId(sourceId) {
  const text = String(sourceId || "").trim();
  if (text.startsWith(bookPrefix)) {
    return text.slice(bookPrefix.length);
  }
  if (text.startsWith(legacyAudioPrefix)) {
    return text.slice(legacyAudioPrefix.length);
  }
  return "";
}

function isAudioSourceId(sourceId) {
  const text = String(sourceId || "").trim();
  return text.startsWith(bookPrefix) || text.startsWith(legacyAudioPrefix);
}

function stripLegacySeriesPrefix(sourceId) {
  const text = String(sourceId || "").trim();
  return text.startsWith(legacySeriesPrefix) ? text.slice(legacySeriesPrefix.length) : text;
}

function extractSchemePayload(value, primary, legacy) {
  const text = String(value || "");
  if (text.startsWith(primary)) {
    return text.slice(primary.length);
  }
  if (legacy && text.startsWith(legacy)) {
    return text.slice(legacy.length);
  }
  return "";
}

function stripSourcePrefix(id) {
  const text = String(id || "").trim();
  const prefix = host.source + ":";
  return text.startsWith(prefix) ? text.slice(prefix.length) : text;
}

function splitDramaId(id) {
  const trimmed = String(id || "").trim();
  const separator = trimmed.indexOf(":");
  if (separator < 0) {
    return ["", ""];
  }
  return [trimmed.slice(0, separator).trim().toLowerCase(), trimmed.slice(separator + 1).trim()];
}

function mapString(row, ...keys) {
  if (!isRecord(row)) {
    return "";
  }
  for (const key of keys) {
    const value = row[key];
    if (typeof value === "string") {
      const trimmed = value.trim();
      if (trimmed !== "") {
        return trimmed;
      }
    } else if (typeof value === "boolean" || typeof value === "number") {
      return String(value);
    }
  }
  return "";
}

function mapStringList(row, ...keys) {
  const found = [];
  const add = (value) => {
    const trimmed = value.trim();
    if (trimmed !== "" && !found.includes(trimmed)) {
      found.push(trimmed);
    }
  };
  if (!isRecord(row)) {
    return found;
  }
  for (const key of keys) {
    const value = row[key];
    if (typeof value === "string") {
      value.split(/[,/，、]/).forEach(add);
    } else if (Array.isArray(value)) {
      for (const item of value) {
        if (isRecord(item)) {
          add(mapString(item, "name", "title", "label", "tag"));
        } else if (item !== null && item !== undefined) {
          add(String(item));
        }
      }
    }
  }
  return found;
}

function firstNonEmpty(...values) {
  for (const value of values) {
    if (typeof value === "string" && value.trim() !== "") {
      return value.trim();
    }
  }
  return "";
}

function nested(value, ...keys) {
  let current = isRecord(value) ? value : null;
  for (const key of keys) {
    if (current === null) {
      break;
    }
    current = isRecord(current[key]) ? current[key] : null;
  }
  return current === null ? {} : current;
}

function anyList(value) {
  if (Array.isArray(value)) {
    return value;
  }
  if (isRecord(value)) {
    for (const key of ["list", "items", "data"]) {
      const found = anyList(value[key]);
      if (found.length > 0) {
        return found;
      }
    }
  }
  return [];
}

function parseInteger(text) {
  return typeof text === "string" && /^[+-]?\d+$/.test(text) ? parseInt(text, 10) : NaN;
}

function parseNumber(text) {
  return typeof text === "string" && /^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?$/.test(text)
    ? Number(text)
    : NaN;
}

function runeCount(text) {
  return Array.from(text).length;
}

function displayTitle(drama) {
  if (typeof drama.title === "string" && drama.title.trim() !== "") {
    return drama.title;
  }
  if (typeof drama.name === "string" && drama.name.trim() !== "") {
    return drama.name;
  }
  return "短剧";
}

function stableSort(list, less) {
  return list
    .map((value, index) => ({ value, index }))
    .sort((left, right) => {
      if (less(left.value, right.value)) return -1;
      if (less(right.value, left.value)) return 1;
      return left.index - right.index;
    })
    .map((entry) => entry.value);
}

function parseJson(text) {
  return JSON.parse(host.preserveIntegers(text));
}

function pad2(value) {
  return value < 10 ? "0" + value : String(value);
}

function chinaDate(ms) {
  const date = new Date(ms + 8 * 60 * minuteMs);
  return date.getUTCFullYear() + "-" + pad2(date.getUTCMonth() + 1) + "-" + pad2(date.getUTCDate());
}

function timestampDate(value) {
  let stamp = parseInteger(String(value).trim());
  if (!(stamp > 0)) {
    return "";
  }
  if (stamp > 100000000000) {
    stamp = Math.trunc(stamp / 1000);
  }
  const date = chinaDate(stamp * secondMs);
  const year = parseInt(date.slice(0, 4), 10);
  return year < 2000 || year > 2100 ? "" : date;
}

function validDate(year, month, day) {
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
}

function normalizeDate(text) {
  const matches = String(text).trim().match(/\d{4}-\d{1,2}-\d{1,2}/g) || [];
  for (const match of matches) {
    const [year, month, day] = match.split("-").map((part) => parseInt(part, 10));
    if (year >= 2000 && year <= 2100 && month >= 1 && month <= 12 && day >= 1 && day <= 31) {
      return year + "-" + pad2(month) + "-" + pad2(day);
    }
  }
  return "";
}

function parseTime(text) {
  return typeof text === "string" ? Date.parse(text.replace(/(\.\d{3})\d+/, "$1")) : NaN;
}

function releaseStatusFromRemark(remark) {
  if (remark.includes("未完结") || remark.includes("更新至") || remark.includes("连载")) {
    return "ongoing";
  }
  if (/(?:全\s*\d+\s*集|\d+\s*集全|已完结|大结局)/.test(remark) || remark.includes("完结")) {
    return "finished";
  }
  return "unknown";
}

function nativeScore(score) {
  const trimmed = String(score || "").trim().replace(/^评分/, "").replace(/分$/, "").trim();
  const value = parseNumber(trimmed);
  return value > 0 && value <= 10 ? value.toFixed(1) : "";
}

function parseAddress(raw) {
  try {
    return host.parseUrl(raw);
  } catch (error) {
    return null;
  }
}

function httpAddress(raw) {
  const parsed = parseAddress(String(raw).trim());
  return (
    parsed !== null &&
    (parsed.scheme === "http" || parsed.scheme === "https") &&
    parsed.hostname !== "" &&
    !parsed.userInfo
  );
}

function coverAddress(...values) {
  for (let value of values) {
    value = typeof value === "string" ? value.trim() : "";
    if (value === "" || value.length > 8192) {
      continue;
    }
    if (value.startsWith("//")) {
      value = "https:" + value;
    }
    if (httpAddress(value)) {
      return value;
    }
  }
  return "";
}

function coverPathFromAny(value) {
  if (typeof value === "string") {
    const trimmed = value.trim();
    if (trimmed === "") {
      return "";
    }
    if (trimmed.startsWith("//")) {
      return "https:" + trimmed;
    }
    if (trimmed.startsWith("/api/ui/image")) {
      const parsed = parseAddress(trimmed);
      const nestedUrl = parsed === null ? "" : queryValue(parsed.query, "url").trim();
      if (nestedUrl !== "") {
        return nestedUrl;
      }
    }
    const parsed = parseAddress(trimmed);
    if (parsed !== null && parsed.scheme !== "") {
      return trimmed;
    }
    return trimmed.replace(/^\/+/, "");
  }
  if (isRecord(value)) {
    for (const key of ["url", "src", "path", "cover", "coverUrl", "cover_url", "image", "pic", "poster"]) {
      const found = coverPathFromAny(value[key]);
      if (found !== "") {
        return found;
      }
    }
  } else if (Array.isArray(value)) {
    for (const entry of value) {
      const found = coverPathFromAny(entry);
      if (found !== "") {
        return found;
      }
    }
  }
  return "";
}

function decodeQueryComponent(text) {
  try {
    return decodeURIComponent(text.replace(/\+/g, " "));
  } catch (error) {
    return null;
  }
}

function queryValue(query, name) {
  for (const part of String(query || "").split("&")) {
    if (part === "") {
      continue;
    }
    const separator = part.indexOf("=");
    const key = decodeQueryComponent(separator < 0 ? part : part.slice(0, separator));
    if (key === name) {
      const value = decodeQueryComponent(separator < 0 ? "" : part.slice(separator + 1));
      return value === null ? "" : value;
    }
  }
  return "";
}

function queryEscape(text) {
  return encodeURIComponent(text)
    .replace(/[!'()*]/g, (character) => "%" + character.charCodeAt(0).toString(16).toUpperCase())
    .replace(/%20/g, "+");
}

function encodeQuery(params) {
  return Object.keys(params)
    .sort()
    .map((key) => queryEscape(key) + "=" + queryEscape(String(params[key])))
    .join("&");
}

function htmlUnescape(text) {
  const named = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: "\u00a0" };
  return text.replace(/&(#[xX][0-9a-fA-F]+|#[0-9]+|[a-zA-Z]+);/g, (entity, body) => {
    if (body[0] === "#") {
      const code =
        body[1] === "x" || body[1] === "X"
          ? parseInt(body.slice(2), 16)
          : parseInt(body.slice(1), 10);
      return code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : entity;
    }
    return Object.prototype.hasOwnProperty.call(named, body) ? named[body] : entity;
  });
}

function extractAttr(block, name) {
  const escaped = name.replace(/[.*+?^${}()|[\]\\-]/g, "\\$&");
  const match = new RegExp("\\b" + escaped + "\\s*=\\s*[\"']([^\"']+)[\"']", "i").exec(block);
  return match ? htmlUnescape(match[1]).trim() : "";
}

function searchText(text) {
  const normalized = text.normalize("NFKC").replace(/[\s\p{P}]/gu, "").toLowerCase();
  return normalized === "" ? text.trim().toLowerCase() : normalized;
}

function searchKeyword(keyword) {
  const normalized = String(keyword).trim().normalize("NFKC");
  if (normalized === "" || runeCount(normalized) > 80 || /\p{Cc}/u.test(normalized)) {
    throw new Error("请输入 1 至 80 个字符的搜索词");
  }
  return normalized;
}

function valueEmpty(value) {
  if (value === null || value === undefined) {
    return true;
  }
  const text = String(value).trim();
  return text === "" || text === "0";
}

function blank(value) {
  return typeof value !== "string" || value.trim() === "";
}

function remainingMs(deadline) {
  return deadline === undefined ? Infinity : deadline - Date.now();
}

function timeoutError() {
  return failure("红果请求超时", { timeout: true });
}

// ============================================================================
// Section 3: Cryptography, Signatures, Zlib & Media Key Decryption
// ============================================================================

function concatBytes(...parts) {
  let length = 0;
  for (const part of parts) {
    length += part.length;
  }
  const out = new Uint8Array(length);
  let offset = 0;
  for (const part of parts) {
    for (let index = 0; index < part.length; index++) {
      out[offset++] = part[index];
    }
  }
  return out;
}

function pad16(data) {
  const padding = 16 - (data.length % 16);
  const out = new Uint8Array(data.length + padding);
  for (let index = 0; index < out.length; index++) {
    out[index] = index < data.length ? data[index] : padding;
  }
  return out;
}

function sliceBytes(data, start, end) {
  const size = Math.max(0, end - start);
  const out = new Uint8Array(size);
  for (let index = 0; index < size; index++) {
    out[index] = data[start + index];
  }
  return out;
}

function appendUvarint(out, value) {
  while (value >= 128) {
    out.push((value % 128) | 128);
    value = Math.floor(value / 128);
  }
  out.push(value);
}

function varintField(out, field, value) {
  appendUvarint(out, field * 8);
  appendUvarint(out, value);
}

function bytesField(out, field, value) {
  appendUvarint(out, field * 8 + 2);
  appendUvarint(out, value.length);
  for (let index = 0; index < value.length; index++) {
    out.push(value[index]);
  }
}

function u32le(data, offset) {
  return (
    (data[offset] |
      (data[offset + 1] << 8) |
      (data[offset + 2] << 16) |
      (data[offset + 3] << 24)) >>>
    0
  );
}

function readU32BE(data, offset) {
  return (
    ((data[offset] << 24) |
      (data[offset + 1] << 16) |
      (data[offset + 2] << 8) |
      data[offset + 3]) >>>
    0
  );
}

function putUint32BE(data, offset, value) {
  for (let index = 0; index < 4; index++) {
    data[offset + index] = (value >>> (24 - 8 * index)) & 255;
  }
}

function le32(value) {
  return new Uint8Array([
    value & 255,
    (value >>> 8) & 255,
    (value >>> 16) & 255,
    (value >>> 24) & 255,
  ]);
}

function rotl32(value, bits) {
  bits &= 31;
  return bits === 0 ? value >>> 0 : ((value << bits) | (value >>> (32 - bits))) >>> 0;
}

const mask64 = (1n << 64n) - 1n;

function readU64(data, offset) {
  return BigInt(u32le(data, offset)) | (BigInt(u32le(data, offset + 4)) << 32n);
}

function writeU64(data, offset, value) {
  const low = Number(value & 0xffffffffn);
  const high = Number(value >> 32n);
  for (let index = 0; index < 4; index++) {
    data[offset + index] = (low >>> (8 * index)) & 255;
    data[offset + 4 + index] = (high >>> (8 * index)) & 255;
  }
}

function rotl64(value, bits) {
  const shift = ((bits % 64) + 64) % 64;
  if (shift === 0) return value;
  return ((value << BigInt(shift)) | (value >> BigInt(64 - shift))) & mask64;
}

function rotl8(value, bits) {
  return ((value << bits) | (value >>> (8 - bits))) & 255;
}

function reverse8(value) {
  let out = 0;
  for (let bit = 0; bit < 8; bit++) {
    out = (out << 1) | ((value >>> bit) & 1);
  }
  return out;
}

function popCount(value) {
  let count = 0;
  for (; value > 0; value >>>= 1) {
    count += value & 1;
  }
  return count;
}

function sm3(input) {
  const length = input.length;
  const blocks = Math.ceil((length + 9) / 64);
  const data = new Uint8Array(blocks * 64);
  for (let index = 0; index < length; index++) {
    data[index] = input[index];
  }
  data[length] = 0x80;
  const bits = length * 8;
  const high = Math.floor(bits / 0x100000000);
  const low = bits >>> 0;
  for (let index = 0; index < 4; index++) {
    data[data.length - 8 + index] = (high >>> (24 - 8 * index)) & 255;
    data[data.length - 4 + index] = (low >>> (24 - 8 * index)) & 255;
  }
  const state = [
    0x7380166f, 0x4914b2b9, 0x172442d7, 0xda8a0600,
    0xa96f30bc, 0x163138aa, 0xe38dee4d, 0xb0fb0e4e,
  ];
  const words = new Array(68);
  for (let offset = 0; offset < data.length; offset += 64) {
    for (let index = 0; index < 16; index++) {
      words[index] = readU32BE(data, offset + index * 4);
    }
    for (let index = 16; index < 68; index++) {
      const value = (words[index - 16] ^ words[index - 9] ^ rotl32(words[index - 3], 15)) >>> 0;
      words[index] =
        (value ^
          rotl32(value, 15) ^
          rotl32(value, 23) ^
          rotl32(words[index - 13], 7) ^
          words[index - 6]) >>>
        0;
    }
    let [a, b, c, d, e, f, g, h] = state;
    for (let index = 0; index < 64; index++) {
      const early = index < 16;
      const constant = early ? 0x79cc4519 : 0x7a879d8a;
      const ff = (early ? a ^ b ^ c : (a & b) | (a & c) | (b & c)) >>> 0;
      const gg = (early ? e ^ f ^ g : (e & f) | (~e & g)) >>> 0;
      const rotated = rotl32(a, 12);
      const ss1 = rotl32((rotated + e + rotl32(constant, index)) >>> 0, 7);
      const tt1 = (ff + d + ((ss1 ^ rotated) >>> 0) + ((words[index] ^ words[index + 4]) >>> 0)) >>> 0;
      const tt2 = (gg + h + ss1 + words[index]) >>> 0;
      d = c;
      c = rotl32(b, 9);
      b = a;
      a = tt1;
      h = g;
      g = rotl32(f, 19);
      f = e;
      e = (tt2 ^ rotl32(tt2, 9) ^ rotl32(tt2, 17)) >>> 0;
    }
    [a, b, c, d, e, f, g, h].forEach((value, index) => {
      state[index] = (state[index] ^ value) >>> 0;
    });
  }
  const out = new Uint8Array(32);
  state.forEach((value, index) => putUint32BE(out, index * 4, value));
  return out;
}

let argusMaterial = null;

function argusSetup() {
  if (argusMaterial !== null) {
    return argusMaterial;
  }
  const key = host.hexDecode("ac1adaae95a7af94a5114ab3b3a97dd80050aa0a39314c40528caec95256c28c");
  const derived = sm3(concatBytes(key, [0x3c, 0xcc, 0x56, 0x7b], key));
  const rounds = [];
  for (let index = 0; index < 4; index++) {
    rounds.push(readU64(derived, index * 8));
  }
  for (let index = 4; index < 72; index++) {
    let mixed = rotl64(rounds[index - 1], -3) ^ rounds[index - 3];
    mixed ^= rotl64(mixed, -1);
    const bit = (0x3dc94c3a046d678bn >> BigInt((index - 4) % 62)) & 1n;
    rounds.push((~rounds[index - 4] & mask64) ^ mixed ^ bit ^ 3n);
  }
  argusMaterial = {
    rounds,
    aesKey: host.md5(sliceBytes(key, 0, 16)),
    iv: host.md5(sliceBytes(key, 16, 32)),
  };
  return argusMaterial;
}

function argusSeal(messageBytes) {
  const { rounds, aesKey, iv } = argusSetup();
  const data = pad16(messageBytes);
  for (let offset = 0; offset < data.length; offset += 16) {
    let left = readU64(data, offset);
    let right = readU64(data, offset + 8);
    for (const round of rounds) {
      const next = left ^ (rotl64(right, 1) & rotl64(right, 8)) ^ rotl64(right, 2) ^ round;
      left = right;
      right = next;
    }
    writeU64(data, offset, left);
    writeU64(data, offset + 8, right);
  }
  const xor = [0xd0, 0x4f, 0xfd, 0xff, 0xd0, 0x4f, 0xfd, 0xff];
  for (let index = 0; index < data.length; index++) {
    data[index] ^= xor[index % 8];
  }
  const reversed = Array.from(concatBytes(xor, data)).reverse();
  const container = pad16(
    concatBytes([0xa6, 0xe7, 0x83, 0xee, 0x70, 0x01, 0x10, 0x09, 0x18], reversed, [0x56, 0x7b])
  );
  return host.base64Encode(concatBytes([0x3c, 0xcc], host.aesCbcEncrypt(aesKey, iv, container)));
}

function playerArgus(query, body, timestamp, deviceId, nonce) {
  const bodyHash = body === null ? sm3(new Uint8Array(16)) : sm3(host.md5(body));
  const queryHash = sm3(host.utf8Encode(query));
  const counters = [];
  varintField(counters, 1, 1);
  varintField(counters, 2, 1);
  varintField(counters, 3, 1);
  varintField(counters, 7, 3348294860);
  const environment = [];
  bytesField(environment, 1, host.utf8Encode("25053RT47C"));
  bytesField(environment, 2, host.utf8Encode("16"));
  bytesField(environment, 3, host.utf8Encode("update_64"));
  varintField(environment, 4, 2147483648);
  const msg = [];
  varintField(msg, 1, 0x20200929 * 2);
  varintField(msg, 2, 2);
  varintField(msg, 3, u32le(nonce, 6) & 0x7fffffff);
  bytesField(msg, 4, host.utf8Encode("8662"));
  bytesField(msg, 5, host.utf8Encode(deviceId));
  bytesField(msg, 6, host.utf8Encode("1611921764"));
  bytesField(msg, 7, host.utf8Encode("7.4.5.32"));
  bytesField(msg, 8, host.utf8Encode("v04.07.01-ml-android"));
  varintField(msg, 9, 135135744);
  bytesField(msg, 10, new Uint8Array(8));
  varintField(msg, 11, 0);
  varintField(msg, 12, timestamp * 2);
  bytesField(msg, 13, sliceBytes(bodyHash, 0, 6));
  bytesField(msg, 14, sliceBytes(queryHash, 0, 6));
  bytesField(msg, 15, counters);
  bytesField(msg, 16, []);
  bytesField(msg, 20, host.utf8Encode("none"));
  varintField(msg, 21, 738);
  bytesField(msg, 23, environment);
  varintField(msg, 25, 2);
  return argusSeal(msg);
}

function commentArgus(query, timestamp, nonce) {
  const msg = [];
  varintField(msg, 1, 0x20200929 * 2);
  varintField(msg, 2, 2);
  varintField(msg, 3, u32le(nonce, 6));
  bytesField(msg, 4, host.utf8Encode("3019"));
  bytesField(msg, 6, host.utf8Encode("1611921764"));
  bytesField(msg, 7, host.utf8Encode("6.8.1.32"));
  bytesField(msg, 8, host.utf8Encode("v04.07.01-ml-android"));
  varintField(msg, 9, 135135744);
  bytesField(msg, 10, new Uint8Array(8));
  varintField(msg, 12, timestamp * 2);
  bytesField(msg, 13, sliceBytes(sm3(new Uint8Array(16)), 0, 6));
  bytesField(msg, 14, sliceBytes(sm3(host.utf8Encode(query)), 0, 6));
  const counters = [8, 2 + (nonce[10] % 49) * 2];
  for (const field of [2, 3, 4]) {
    appendUvarint(counters, field * 8);
    appendUvarint(counters, 1388734);
  }
  bytesField(msg, 15, counters);
  bytesField(msg, 20, host.utf8Encode("none"));
  varintField(msg, 21, 738);
  return argusSeal(msg);
}

function ladon(aid, timestamp, prefix, suffix) {
  const digest = host.utf8Encode(host.hexEncode(host.md5(concatBytes(prefix, host.utf8Encode(aid)))));
  let left = readU64(digest, 0);
  let right = readU64(digest, 8);
  const queue = [readU64(digest, 16), readU64(digest, 24)];
  const keys = [];
  for (let index = 0; index < 34; index++) {
    keys.push(left);
    const mixed = ((rotl64(right, -8) + left) & mask64) ^ BigInt(index);
    queue.push(mixed);
    left = mixed ^ rotl64(left, 3);
    right = queue.shift();
  }
  const data = pad16(host.utf8Encode(timestamp + "-1611921764-" + suffix));
  for (let offset = 0; offset < data.length; offset += 16) {
    let blockLeft = readU64(data, offset);
    let blockRight = readU64(data, offset + 8);
    for (const key of keys) {
      blockRight = key ^ ((blockLeft + rotl64(blockRight, -8)) & mask64);
      blockLeft = blockRight ^ rotl64(blockLeft, 3);
    }
    writeU64(data, offset, blockLeft);
    writeU64(data, offset + 8, blockRight);
  }
  return host.base64Encode(concatBytes(prefix, data));
}

function signPlayer(rawQuery, body, aid, deviceId, nowMs, nonce) {
  const stamp = Math.floor(nowMs / secondMs) >>> 0;
  const headers = {};
  const queryHash = host.md5(rawQuery);
  const payload = new Array(20).fill(0);
  for (let index = 0; index < 4; index++) {
    payload[index] = queryHash[index];
  }
  if (body !== null) {
    const bodyHash = host.md5(body);
    for (let index = 0; index < 4; index++) {
      payload[4 + index] = bodyHash[index];
    }
    headers["X-SS-STUB"] = host.hexEncode(bodyHash).toUpperCase();
  }
  [0, 6, 11, 28].forEach((value, index) => {
    payload[12 + index] = value;
  });
  putUint32BE(payload, 16, stamp);
  const key = [
    0x44, 0xb9, 0xb9, 0xd9, 0xa4, 0xae, 0xf9, 0xfc, 0xa4, 0x93,
    0xaa, 0x75, 0x7c, 0xa3, 0xc2, 0xc4, 0xa4, 0x96, 0x93, 0x8f,
  ];
  for (let index = 0; index < 20; index++) {
    payload[index] ^= key[index];
  }
  for (let index = 0; index < 20; index++) {
    const mixed = rotl8(payload[index], 4) ^ payload[(index + 1) % 20];
    payload[index] = reverse8(mixed) ^ 0xff ^ 20;
  }
  headers["X-Khronos"] = String(stamp);
  headers["X-Gorgon"] = host.hexEncode(concatBytes([0x84, 0x04, 0x40, 0x1c, 0, 0], payload));
  headers["X-SS-Req-Ticket"] = String(nowMs);
  headers["X-Argus"] = playerArgus(rawQuery, body, stamp, deviceId, nonce);
  headers["X-Ladon"] = ladon(aid, stamp, sliceBytes(nonce, 2, 6), aid);
  return headers;
}

function signComment(rawQuery, aid, nowMs, nonce) {
  const stamp = Math.floor(nowMs / secondMs) >>> 0;
  const head2 = ((nonce[0] % 7) + 1) << 5;
  const head3 = 0xe0 | (nonce[1] & 15);
  const seed = new Array(20).fill(0);
  const hash = host.md5(rawQuery);
  for (let index = 0; index < 4; index++) {
    seed[index] = hash[index];
  }
  [0, 1, 7, 4].forEach((value, index) => {
    seed[12 + index] = value;
  });
  putUint32BE(seed, 16, stamp);
  const key = [0x4a, 0, 0x16, head3, 0x47, 0x6c, 0, head2];
  const box = [];
  for (let index = 0; index < 256; index++) {
    box.push(index);
  }
  let j = 0;
  for (let index = 0; index < 256; index++) {
    j = (j + box[index] + key[index & 7]) & 255;
    box[index] = box[j];
  }
  j = 0;
  for (let offset = 0; offset < 20; offset++) {
    const index = (offset + 1) & 255;
    j = (j + box[index]) & 255;
    box[index] = box[j];
    seed[offset] ^= box[(box[index] + box[j]) & 255];
  }
  for (let index = 0; index < 20; index++) {
    seed[index] = reverse8(rotl8(seed[index], 4) ^ seed[(index + 1) % 20]) ^ 0xeb;
  }
  return {
    "X-Gorgon": host.hexEncode(concatBytes([0x84, 4, head2, head3, 0, 0], seed)),
    "X-Khronos": String(stamp),
    "X-SS-Req-Ticket": String(nowMs),
    "X-SS-STUB": "",
    "X-Argus": commentArgus(rawQuery, stamp, nonce),
    "X-Ladon": ladon(aid, stamp, sliceBytes(nonce, 2, 6), "3019"),
  };
}

const playbackV5Magic = host.hexDecode("2d4b4fca49750d433fb5ae2c226dcc56");
const playbackV5SignKey = host.hexDecode(
  "b23c2a470a20d105dc3f8c4438f8272ed46d6c89ffdcdedd5108698d26e9489d"
);
const playbackV5Sbox = host.hexDecode(
  "53290fe9e51f316f90f74a7e034d367784ab49237cd0135cdc632c322fd3be0e" +
    "2624a417ecd9151a7ff64f60730a87f9445ec6ada2f865d22b696c4188f24c0d" +
    "f37b75510b939f6bc2fe6883e68bc8c722181ba0bdb08c9871b50c9a16b46eea" +
    "8eed20ba4b8a14e0fcf1468dbbef05a93e5a9d7dcf06898635c1fd99f5de287a" +
    "80c594daaab19b6279fbd75070cb52eb2555c456e39e7839853874e2f0013ac0" +
    "b64742d8ca10e4b79c955de8b843ce4ed464a6a72ed508091c92e7b3eedd1e1d" +
    "d12afac321618fa3d65f9167c982f43d66a53c6a1997585b346dbf9672ff37cd" +
    "bc073b2dae11453304df00815476b2a13fccdb30b957a8acafe1274002485912" +
    "38922563e36406d37a24100b7902a028044e218453c2a399199c9d13dc40c55b" +
    "a67e502273850ebdc1a2e2188b8f2d9e3cb909b8c46a2a9f4a6dd93007eafa65" +
    "b7b3a881aa908cc74f0ad76bbbb58617c37012ca05a469fd44e62eecf1e4272c" +
    "e860c0ae5eadf99b20d8f0234174006f3f110d7657d01645d4eff8f71471cbfe" +
    "1cb2f52648727bf3c9de55153e031b4d61757db63dbf7782eeafe9018a889136" +
    "2fb14759ac32bab03b349aeb5a377c5156be4c8dfbe13a684bda39cf836697c8" +
    "94545fe0f2491acea9fc6252f4ff1e0fe72bd2df6e67a7f635e5bcc6d1a5dd95" +
    "1d89960887a18eb40c785cdb1f80ed42299333ab98cdd67f316cd54346585dcc" +
    "d759fb722789b08807cc0fda293f7e5e1819bb0353517020b31d3d00374952be" +
    "a2c421e862040a9ec892a05b266b7a0d0cc316f483b81af39715657ffe32ad8d" +
    "e0c13077646035236ee5363e5f900e9a7cf850a81cd9960b6df73317226f99ea" +
    "a6fff15cec34acb98246639b918ab2851466a7cdfc4ad1b52c2ae95a58d3734e" +
    "47ddd5b7560193f644ef9c408b7dee39b4d6aabf4de761e3252d4c7ba3843187" +
    "745d55e6a5db05d42b45caed43c0c5d0b64bfa9d94a4a9d8f2f0e1a108dcfd28" +
    "8fd2bc1fc7bd675412138169cb09249875ba3b68cfb11180afae104fc9789571" +
    "c6dfce02413886796ae21e3c488cc21b9f423a066c2eabf98e2fdeeb5776e4f5" +
    "d09a515ba58cbbab3e37b09fd4f6d9244df80512e84cd7956be301cf64f1429d" +
    "58577cc241f3a2c655144f81aaf95a4e108da894b38970561ae9002619fbbac9" +
    "1fa922ed202bfc62cb08e0de2a7f3631435f8b47c8a3c563b4db4071ce74c46d" +
    "a6fa696a9e282d1e825d663b93bfd56c48dce1884bb10fccea063929f746443f" +
    "d830a4232e53da21a1f2d1bdfebc3a02c10a1b8ad31d04fd616590d272ac737e" +
    "98eb33af60528716bee78ec0ee8699031177277d9cff32542c67caf5f4459168" +
    "1335ae0e178f3409a7803db83892dde5b9b7f0c750e24aef077badd678a09b85" +
    "0b84ec1597e4963cb5e675df1c0d6fb618496ecd76c35c798325590c2fb27a5e"
);
const playbackV5HashTable = [
  0xebb64faf, 0x07aadcc2, 0xcf3187bf, 0xe01138ff, 0x6d0bfcff, 0x5a30a3be, 0xb41ad638, 0x34180eb8,
  0xf233eb6f, 0xb1a584cc, 0xccc30dc7, 0x47d1db51, 0xd55653de, 0x70a84fa1, 0x57473c12, 0xf76f0288,
  0x2c077f0a, 0xda0dcad0, 0xfbb86f6c, 0xfdc4cf00, 0x688a020d, 0xe676c6a6, 0x8cd6338b, 0x1a3c8d0e,
  0xcce8b06b, 0x6ad0ed0b, 0xa0522717, 0xdc71ac83, 0x2285db71, 0xd5b4dda6, 0x736f8650, 0x6560306c,
  0x617ce2a6, 0xe423417e, 0x0a40e143, 0x544e4032, 0x88dffb2a, 0x716c1ae0, 0x4c467a88, 0x05b23bb3,
  0xe1d0b866, 0xbaa3dcb8, 0xae3374d3, 0xc3381a50, 0x1702f75b, 0xfe6da368, 0xf0b4cf48, 0x4e0ffbb8,
  0x72aad10d, 0x26c53a3d, 0xf2bce0f6, 0xb4557581, 0x4a257fdd, 0x8c3182a2, 0xab0b3b86, 0x3d5dfb14,
  0x4f103634, 0xd37b52d7, 0x444eff16, 0xeb0a33d1, 0x6ca86f6e, 0x00284ba7, 0x08387cfa, 0x5fb37586,
];

let playbackV5Process = null;

function playbackV5IV(queryHashBytes, bodyMd5Bytes, ts) {
  let value = 0x20230928;
  for (const data of [queryHashBytes, bodyMd5Bytes, le32(ts)]) {
    for (let index = 0; index < data.length; index++) {
      value =
        (index & 1) === 0
          ? (value >>> 4) ^ value ^ (value << 6) ^ data[index]
          : ~((value >>> 7) ^ value ^ (data[index] | (value << 12)));
    }
  }
  return value;
}

function playbackV5Hash(queryHashBytes, bodyMd5Bytes, ts, publicProfile) {
  if (queryHashBytes.length !== 32 || bodyMd5Bytes.length !== 16) {
    throw new Error("V5 摘要参数长度无效");
  }
  if ((playbackV5IV(queryHashBytes, bodyMd5Bytes, ts) & 15) !== 12) {
    throw new Error("不支持的 V5 摘要分支");
  }
  const iv = 0x9d4a97c2;
  const count = (iv + ts) | 0;
  const table = playbackV5HashTable.map((value) => rotl32(value, -((count + 1) & 255)));
  const shift = (count + 2) & 7;
  const padding = [0xfa, 0x45, 0x61, 0xd7].map((value) => ((value | (value << 8)) >>> shift) & 255);
  const data = concatBytes(
    queryHashBytes,
    bodyMd5Bytes,
    le32(ts),
    padding,
    [0, 0, 0, 0, 0, 0, 1, 0xa0]
  );
  const words = [];
  for (let index = 0; index < data.length; index += 4) {
    words.push(
      (data[index] << 24) | (data[index + 1] << 16) | (data[index + 2] << 8) | data[index + 3]
    );
  }
  for (let index = 0; index < 112; index++) {
    const x = words[index + 1];
    const y = words[index + 14];
    words.push(
      (words[index] +
        words[index + 9] +
        (rotl32(x, 14) ^ rotl32(x, 25) ^ (x >>> 3)) +
        (rotl32(y, 13) ^ rotl32(y, 15) ^ (y >>> 10))) |
        0
    );
  }
  const initial = [
    0x7aba4fc8, 0x67166507, 0x6403fa00, 0x340f512f,
    984304912, 3005047866, 2874125293, 2152413264,
  ].map((value) => rotl32(value, -count));
  const state = initial.slice();
  for (let index = 0; index < 96; index++) {
    const base = (iv + index) | 0;
    const choose = ((state[4] ^ state[0]) & state[1]) ^ state[4];
    const sigma1 = rotl32(state[1], 26) ^ rotl32(state[1], 21) ^ rotl32(state[1], 7);
    const mixed = (words[base & 127] + choose + sigma1 + table[base & 63] + state[6]) | 0;
    const sigma0 = rotl32(state[3], 30) ^ rotl32(state[3], 19) ^ rotl32(state[3], 10);
    const majority = (state[3] & state[5]) | ((state[3] | state[5]) & state[2]);
    const old = state[7];
    state.unshift(state.pop());
    state[7] = (sigma0 + majority + mixed) | 0;
    state[0] = (old + mixed) | 0;
  }
  const digest = new Uint8Array(32);
  for (let index = 0; index < 8; index++) {
    putUint32BE(digest, index * 4, (state[index] + initial[index]) | 0);
  }
  const folded = new Uint8Array(16);
  for (let index = 0; index < 16; index++) {
    folded[index] = digest[index] ^ digest[index + 16];
  }
  let check = 0x20220420;
  for (let index = 0; index < (publicProfile ? 8 : 12); index++) {
    const even = (index & 1) === 0;
    const temp = (check >>> (even ? 3 : 5)) ^ check;
    check = (even ? folded[index] ^ (check << 7) : ~(folded[index] | (check << 11))) ^ temp;
  }
  const checksum = publicProfile
    ? (check & ~4 & ~32) ^ 0x1000000
    : ((check | 4) ^ 0x1000000) | 0x20;
  return concatBytes(folded, le32(checksum));
}

function playbackV5Carrier(keyBytes, ivBytes, sourceBytes, ts) {
  if (keyBytes.length !== 16 || ivBytes.length !== 16 || sourceBytes.length < 32) {
    throw new Error("V5 载体加密参数无效");
  }
  const variant = ts & 3;
  const box = sliceBytes(playbackV5Sbox, variant * 256, (variant + 1) * 256);
  const con = [
    [2, 0, 3, 1],
    [1, 3, 2, 0],
    [3, 2, 1, 0],
    [2, 3, 1, 0],
  ][variant];
  const order = [
    [0, 9, 14, 15, 4, 13, 2, 7, 8, 1, 6, 3, 12, 5, 10, 11],
    [0, 9, 14, 11, 4, 13, 2, 3, 8, 1, 6, 15, 12, 5, 10, 7],
    [0, 9, 14, 3, 4, 13, 2, 15, 8, 1, 6, 11, 12, 5, 10, 7],
    [0, 9, 14, 15, 4, 13, 2, 3, 8, 1, 6, 11, 12, 5, 10, 7],
  ][variant];
  const initial = [0xbbb5de72, 0xd4638d5b, 0x92a5f73b, 0x89f8a1c9][variant];
  const initialBytes = le32(initial);
  const expanded = new Uint8Array(48);
  for (let index = 0; index < 16; index++) {
    expanded[index] = initialBytes[index & 3] ^ keyBytes[index];
  }
  let rounds = 8;
  for (let index = 4; index < 12; index++) {
    const at = 4 * (index - 1);
    let a = expanded[at];
    let b = expanded[at + 1];
    let c = expanded[at + 2];
    let d = expanded[at + 3];
    if ((index & 3) === 0) {
      const next = ((initial >> (rounds & 24)) ^ box[b]) & 255;
      b = box[c];
      c = box[d];
      d = box[a];
      a = next;
    }
    rounds += 2;
    expanded[at + 4] = a ^ expanded[at - 12];
    expanded[at + 5] = b ^ expanded[at - 11];
    expanded[at + 6] = c ^ expanded[at - 10];
    expanded[at + 7] = d ^ expanded[at - 9];
  }
  const xt = (value) => ((value << 1) ^ ((value & 128) !== 0 ? 0x1b : 0)) & 255;
  const block = (value) => {
    let rows = [0, 1, 2, 3].map((index) => sliceBytes(value, index * 4, index * 4 + 4));
    const addCon = (offset) => {
      for (let i = 0; i < 4; i++) {
        for (let j = 0; j < 4; j++) {
          rows[i][j] ^= expanded[(offset + i) * 4 + con[j]];
        }
      }
    };
    addCon(0);
    for (let round = 1; round <= 2; round++) {
      for (let i = 0; i < 4; i++) {
        for (let j = 0; j < 4; j++) {
          rows[i][j] = box[rows[i][j]];
        }
      }
      const before = rows.map((row) => row.slice());
      rows = con.map((index) => before[index]);
      const flat = concatBytes(...rows);
      for (let index = 0; index < 16; index++) {
        rows[Math.floor(index / 4)][index % 4] = flat[order[index]];
      }
      if (round === 1) {
        rows = rows.map((row) => con.map((index) => row[index]));
        for (let index = 0; index < 4; index++) {
          const mixed = rows[0][index] ^ rows[1][index] ^ rows[2][index] ^ rows[3][index];
          const first = rows[0][index];
          rows[0][index] ^= mixed ^ xt(rows[0][index] ^ rows[1][index]);
          rows[1][index] ^= mixed ^ xt(rows[1][index] ^ rows[2][index]);
          rows[2][index] ^= mixed ^ xt(rows[2][index] ^ rows[3][index]);
          rows[3][index] ^= mixed ^ xt(rows[3][index] ^ first);
        }
      }
      addCon(round * 4);
    }
    for (let i = 0; i < 4; i++) {
      for (let j = 0; j < 4; j++) {
        rows[i][j] ^= expanded[(4 + i) * 4 + j];
      }
    }
    return concatBytes(...rows);
  };
  const wire = [6, 5, 3, 4, 2, 7, 1, 0];
  const compact = [1, 7, 3, 6, 2, 0, 4, 5];
  const plaintext = new Uint8Array(32);
  const groups = Math.floor(sourceBytes.length / 8);
  for (let index = 0; index < 31; index++) {
    const plane = Math.floor(index / groups);
    const offset = (index % groups) * 8;
    for (let slot = 0; slot < 8; slot++) {
      plaintext[index] |=
        ((sourceBytes[offset + slot] >>> ((wire[slot] + plane) & 7)) & 1) << compact[slot];
    }
  }
  plaintext[31] = 1;
  const input = new Uint8Array(16);
  for (let index = 0; index < 16; index++) {
    input[index] = plaintext[index] ^ ivBytes[index];
  }
  const first = block(input);
  for (let index = 0; index < 16; index++) {
    input[index] = plaintext[index + 16] ^ first[index];
  }
  const key = concatBytes(first, block(input));
  const out = concatBytes([key[31]], sourceBytes);
  for (let index = 0; index < 31; index++) {
    const plane = Math.floor(index / groups);
    const offset = 1 + (index % groups) * 8;
    for (let slot = 0; slot < 8; slot++) {
      const bit = (wire[slot] + plane) & 7;
      out[offset + slot] =
        (out[offset + slot] & ~(1 << bit)) | (((key[index] >>> compact[slot]) & 1) << bit);
    }
  }
  return out;
}

function playbackV5Proto(fields) {
  const out = [];
  for (const [tag, value] of fields) {
    if (typeof value === "number") {
      varintField(out, tag, value < 0 ? -value * 2 - 1 : value * 2);
    } else {
      const bytes = typeof value === "string" ? host.utf8Encode(value) : value;
      if (bytes.length !== 0) {
        bytesField(out, tag, bytes);
      }
    }
  }
  return new Uint8Array(out);
}

function playbackV5Xmxor(data, key) {
  const encoded = new Uint8Array(data.length);
  for (let index = 0; index < data.length; index++) {
    const at = (index * 4) & 28;
    const d0 = key[at];
    const d1 = key[at + 1];
    let mixed = rotl8(data[index], 4) + d0;
    mixed = ~mixed ^ d1;
    mixed = rotl8(mixed & 255, 3);
    mixed = (mixed + d1) & 255;
    mixed ^= d0;
    encoded[data.length - index - 1] = ~mixed & 255;
  }
  const lastIndex = encoded.length - 1;
  const last = encoded[lastIndex] ^ encoded[lastIndex - 1];
  const first = encoded[0];
  encoded[0] = (~last + first) & 255;
  encoded[1] = ((encoded[0] ^ encoded[lastIndex] ^ 254) + encoded[1]) & 255;
  encoded[2] = (encoded[2] + ((last - first) ^ rotl8(encoded[1], 3) ^ 2)) & 255;
  for (let index = 0; index < encoded.length - 4; index++) {
    const mixed = rotl8(encoded[index + 2], 3) ^ encoded[index + 1] ^ (index + 3);
    encoded[index + 3] = (~mixed + encoded[index + 3]) & 255;
  }
  encoded[lastIndex] ^= encoded[lastIndex - 1];
  let sum = 0;
  for (let index = 1; index < encoded.length; index++) {
    sum += encoded[index];
  }
  encoded[0] = ((encoded[0] ^ encoded[1]) + sum) & 255;
  return encoded;
}

function playbackV5Helios(ts) {
  const prefix = host.randomBytes(4);
  const ascii = host.utf8Encode(host.hexEncode(host.md5(concatBytes(prefix, host.utf8Encode("8662")))));
  let left = readU64(ascii, 0);
  let right = readU64(ascii, 8);
  const queue = [readU64(ascii, 16), readU64(ascii, 24)];
  const keys = [];
  for (let index = 0; index < 34; index++) {
    keys.push(left);
    const mixed = ((rotl64(right, -8) + left) & mask64) ^ BigInt(index);
    queue.push(mixed);
    left = mixed ^ rotl64(left, 3);
    right = queue.shift();
  }
  const data = pad16(host.utf8Encode(ts + "-646637794-8662"));
  for (let offset = 0; offset < data.length; offset += 16) {
    let a = readU64(data, offset);
    let b = readU64(data, offset + 8);
    for (const key of keys) {
      b = key ^ ((a + rotl64(b, -8)) & mask64);
      a = b ^ rotl64(a, 3);
    }
    writeU64(data, offset, a);
    writeU64(data, offset + 8, b);
  }
  return host.base64Encode(concatBytes(prefix, data));
}

function playbackV5Medusa(queryHash, f13, ts, who, nowMs, context) {
  if (playbackV5Process === null) {
    const rawNonce = host.base64Encode(host.randomBytes(18));
    playbackV5Process = {
      nonce: rawNonce.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""),
      started: nowMs,
    };
  }
  const flags = context ? context.flags : new Uint8Array(8);
  const deviceInfo = playbackV5Proto([
    [1, 1],
    [2, 2],
    [3, "8662"],
    [4, who.device_id],
    [5, playbackV5Process.nonce],
    [6, "!noperm!"],
    [12, "Asia/Shanghai,8"],
    [13, "zh_CN"],
    [22, who.os_version],
    [25, playbackV5Process.started],
    [30, who.device_type],
    [31, who.device_brand],
    [32, who.device_type],
    [34, who.device_brand],
  ]);
  const env = context
    ? context.environment
    : playbackV5Proto([
        [6, "v04.10.03.04-bugfix"],
        [8, who.channel],
        [12, deviceInfo],
        [14, who.version_name],
      ]);
  const runtimeInfo = JSON.stringify({
    cmr: 16777216,
    cmr2: 16777216,
    un_h: 11,
    vpn: 0,
    kd: 0,
    dyn: "",
    do: 1,
    tk: true,
  });
  const fields =
    context && context.publicProfile
      ? [
          [1, playbackV5Magic],
          [2, 5],
          [3, u32le(host.randomBytes(4), 0) & 0x7fffffff],
          [4, "8662"],
          [5, who.device_id],
          [6, "646637794"],
          [8, "v04.10.03-ml-android"],
          [9, 0x040a0300],
          [10, flags],
          [12, ts],
          [13, f13],
          [14, sliceBytes(queryHash, 0, 6)],
          [15, context.counters],
          [17, ts],
        ]
      : [
          [1, playbackV5Magic],
          [2, 5],
          [3, u32le(host.randomBytes(4), 0)],
          [4, "8662"],
          [5, who.device_id],
          [6, "646637794"],
          [7, who.version_name],
          [8, "v04.10.03-ml-android"],
          [9, 0x040a0300],
          [10, flags],
          [12, ts],
          [13, f13],
          [14, sliceBytes(queryHash, 0, 6)],
          [15, context ? context.counters : playbackV5Proto([[1, 1], [2, 1], [3, 1], [5, 1]])],
          [16, context ? context.token || "" : ""],
          [17, ts],
          [20, "none"],
          [21, context ? 369 : 377],
          [23, env],
          [24, context ? context.runtime : runtimeInfo],
        ];
  const msg = playbackV5Proto(fields);
  const nonce = u32le(host.randomBytes(4), 0);
  const hash = sm3(concatBytes(playbackV5SignKey, le32(nonce), playbackV5SignKey));
  const high = (nonce >>> 16) & 255;
  const seed = le32(~(((high << 11) | (nonce >>> 24)) ^ (high >>> 5) ^ high));
  const transformed = concatBytes(flags, playbackV5Xmxor(msg, hash)).reverse();
  for (let index = 0; index < transformed.length; index++) {
    transformed[index] ^= seed[(~index) & 3];
  }
  const check = 0x18000001 | ((queryHash[0] & 63) << 14) | ((f13[0] & 63) << 8);
  const packed = concatBytes(
    [0xca],
    host.randomBytes(4),
    le32(check),
    transformed,
    [(nonce >>> 16) & 255, (nonce >>> 24) & 255]
  );
  const encrypted = playbackV5Carrier(
    host.md5(sliceBytes(playbackV5SignKey, 0, 16)),
    host.md5(sliceBytes(playbackV5SignKey, 16, 32)),
    packed,
    ts
  );
  const prefix = concatBytes(le32(5), playbackV5Magic);
  const stamp = le32(ts);
  for (let index = 0; index < prefix.length; index++) {
    prefix[index] ^= stamp[index & 3];
  }
  return host.base64Encode(concatBytes(prefix, [nonce & 255, (nonce >>> 8) & 255, 0, 1], encrypted));
}

function playbackV5Gorgon(query, bodyMd5, stamp) {
  const nonce = host.randomBytes(2);
  const seed = concatBytes(
    sliceBytes(host.md5(query), 0, 4),
    sliceBytes(bodyMd5, 0, 4),
    [0, 0, 0, 0],
    le32(0x040a0300),
    [0, 0, 0, 0]
  );
  putUint32BE(seed, 16, stamp);
  const key = [0x4a, 0x40, 0x16, nonce[1], 0x47, 0x6c, 1, nonce[0]];
  const box = Array.from({ length: 256 }, (_, index) => index);
  let position = 0;
  for (let index = 0; index < 256; index++) {
    position = (position + box[index] + key[index & 7]) & 255;
    box[index] = box[position];
  }
  position = 0;
  for (let offset = 0; offset < seed.length; offset++) {
    const index = offset + 1;
    position = (position + box[index]) & 255;
    box[index] = box[position];
    seed[offset] ^= box[(box[index] * 2) & 255];
  }
  for (let index = 0; index < seed.length; index++) {
    seed[index] = reverse8(rotl8(seed[index], 4) ^ seed[(index + 1) % seed.length]) ^ 0xeb;
  }
  return host.hexEncode(concatBytes([0x84, 0x04], nonce, [0x40, 1], seed));
}

function signPlaybackV5(base, values, bodyBytes, nowMs, context) {
  const ts = Math.floor(nowMs / 1000) | 0;
  const hasBody = bodyBytes !== null && bodyBytes !== undefined;
  const bodyMd5 = hasBody ? host.md5(bodyBytes) : new Uint8Array(16);
  const params = Object.assign({}, values);
  for (let offset = 0; offset < 1024; offset++) {
    params._rticket = String(nowMs + offset);
    const query = encodeQuery(params);
    const queryHash = sm3(host.utf8Encode(query));
    if ((playbackV5IV(queryHash, bodyMd5, ts) & 15) !== 12) {
      continue;
    }
    const who = {};
    for (const name of ["device_id", "version_name", "os_version", "device_type", "channel"]) {
      who[name] = queryValue(query, name);
      if (who[name] === "") {
        throw new Error("播放签名缺少设备字段：" + name);
      }
    }
    who.device_brand = queryValue(query, "device_brand") || "HONOR";
    const f13 = playbackV5Hash(queryHash, bodyMd5, ts, !!(context && context.publicProfile));
    const headers = {
      "X-Khronos": String(ts),
      "X-Helios": playbackV5Helios(ts),
      "X-Medusa": playbackV5Medusa(queryHash, f13, ts, who, nowMs, context),
    };
    if (context && context.publicProfile) {
      headers["X-Argus"] = host.base64Encode(le32(ts));
      const ladonBytes = new Uint8Array(4);
      putUint32BE(ladonBytes, 0, ts);
      headers["X-Ladon"] = host.base64Encode(ladonBytes);
      headers["X-Gorgon"] = playbackV5Gorgon(query, bodyMd5, ts);
    }
    if (hasBody) {
      headers["X-SS-STUB"] = host.hexEncode(bodyMd5).toUpperCase();
      headers["Content-Type"] = "application/json; charset=utf-8";
    }
    return { url: base + "?" + query, headers };
  }
  throw new Error("无法在 1024 次 ticket 尝试内生成 V5 播放签名");
}

// ============================================================================
// Section 3c: Clean RFC 1950 Zlib / RFC 1951 Inflate Implementation
// ============================================================================

const deflateLenBase = [
  3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31,
  35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258,
];
const deflateLenExtra = [
  0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2,
  3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0,
];
const deflateDistBase = [
  1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193,
  257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577,
];
const deflateDistExtra = [
  0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6,
  7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13,
];
const deflateClOrder = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];

function sdkAdler32(data) {
  let low = 1;
  let high = 0;
  for (let index = 0; index < data.length; index++) {
    low = (low + data[index]) % 65521;
    high = (high + low) % 65521;
  }
  return ((high << 16) | low) >>> 0;
}

function zlibCompress(plain) {
  if (typeof host.zlibCompress === "function") {
    return host.zlibCompress(plain);
  }
  const gz = host.gzip(plain);
  if (gz.length < 18 || gz[0] !== 0x1f || gz[1] !== 0x8b || gz[2] !== 8) {
    throw new Error("宿主 gzip 输出格式无效");
  }
  const flags = gz[3];
  let pos = 10;
  if (flags & 4) {
    if (pos + 2 > gz.length - 8) throw new Error("gzip 扩展头无效");
    const extraLen = gz[pos] | (gz[pos + 1] << 8);
    pos += 2 + extraLen;
  }
  if (flags & 8) {
    while (pos < gz.length - 8 && gz[pos] !== 0) pos++;
    pos++;
  }
  if (flags & 16) {
    while (pos < gz.length - 8 && gz[pos] !== 0) pos++;
    pos++;
  }
  if (flags & 2) {
    pos += 2;
  }
  if (pos > gz.length - 8) {
    throw new Error("gzip 数据偏移无效");
  }
  const rawDeflate = gz.slice(pos, gz.length - 8);
  const trailer = new Uint8Array(4);
  putUint32BE(trailer, 0, sdkAdler32(plain));
  return concatBytes([0x78, 0x01], rawDeflate, trailer);
}

function buildHuffmanTable(lengths) {
  const maxBits = 15;
  const counts = new Int32Array(maxBits + 1);
  for (let index = 0; index < lengths.length; index++) {
    const len = lengths[index];
    if (len < 0 || len > maxBits) {
      throw new Error("无效的 Huffman 码长");
    }
    if (len > 0) {
      counts[len]++;
    }
  }
  const offsets = new Int32Array(maxBits + 1);
  for (let len = 1; len < maxBits; len++) {
    offsets[len + 1] = offsets[len] + counts[len];
  }
  const symbols = new Int32Array(lengths.length);
  for (let symbol = 0; symbol < lengths.length; symbol++) {
    const len = lengths[symbol];
    if (len > 0) {
      symbols[offsets[len]++] = symbol;
    }
  }
  return { counts, symbols };
}

function fixedHuffmanTables() {
  const litLengths = new Int32Array(288);
  for (let i = 0; i <= 143; i++) litLengths[i] = 8;
  for (let i = 144; i <= 255; i++) litLengths[i] = 9;
  for (let i = 256; i <= 279; i++) litLengths[i] = 7;
  for (let i = 280; i <= 287; i++) litLengths[i] = 8;
  const distLengths = new Int32Array(32);
  for (let i = 0; i < 32; i++) distLengths[i] = 5;
  return {
    lit: buildHuffmanTable(litLengths),
    dist: buildHuffmanTable(distLengths),
  };
}

function inflateRaw(data, startOffset, endOffset, maxLen) {
  let bytePos = startOffset;
  let bitBuf = 0;
  let bitCount = 0;
  const out = [];

  const readBits = (count) => {
    while (bitCount < count) {
      if (bytePos >= endOffset) {
        throw new Error("zlib 压缩流意外截断");
      }
      bitBuf |= data[bytePos++] << bitCount;
      bitCount += 8;
    }
    const result = bitBuf & ((1 << count) - 1);
    bitBuf >>>= count;
    bitCount -= count;
    return result;
  };

  const alignByte = () => {
    const drop = bitCount & 7;
    bitBuf >>>= drop;
    bitCount -= drop;
  };

  const decodeSymbol = (table) => {
    let code = 0;
    let first = 0;
    let index = 0;
    for (let len = 1; len <= 15; len++) {
      code |= readBits(1);
      const count = table.counts[len];
      if (code - count < first) {
        return table.symbols[index + (code - first)];
      }
      index += count;
      first += count;
      first <<= 1;
      code <<= 1;
    }
    throw new Error("无效的 DEFLATE Huffman 编码");
  };

  const decodeDynamicTables = () => {
    const hlit = readBits(5) + 257;
    const hdist = readBits(5) + 1;
    const hclen = readBits(4) + 4;
    if (hlit > 286 || hdist > 30) {
      throw new Error("DEFLATE 动态码表数量超出范围");
    }
    const clLengths = new Int32Array(19);
    for (let i = 0; i < hclen; i++) {
      clLengths[deflateClOrder[i]] = readBits(3);
    }
    const clTable = buildHuffmanTable(clLengths);
    const total = hlit + hdist;
    const allLengths = new Int32Array(total);
    let idx = 0;
    while (idx < total) {
      const sym = decodeSymbol(clTable);
      if (sym < 16) {
        allLengths[idx++] = sym;
      } else {
        let rep;
        let val = 0;
        if (sym === 16) {
          if (idx === 0) throw new Error("DEFLATE 码长重复位置无效");
          val = allLengths[idx - 1];
          rep = 3 + readBits(2);
        } else if (sym === 17) {
          rep = 3 + readBits(3);
        } else {
          rep = 11 + readBits(7);
        }
        if (idx + rep > total) {
          throw new Error("DEFLATE 码长表溢出");
        }
        while (rep-- > 0) {
          allLengths[idx++] = val;
        }
      }
    }
    return {
      lit: buildHuffmanTable(allLengths.subarray(0, hlit)),
      dist: buildHuffmanTable(allLengths.subarray(hlit)),
    };
  };

  const fixed = fixedHuffmanTables();
  let bfinal = 0;
  while (bfinal === 0) {
    bfinal = readBits(1);
    const btype = readBits(2);
    if (btype === 0) {
      alignByte();
      if (bytePos + 4 > endOffset) {
        throw new Error("DEFLATE 非压缩块头截断");
      }
      const len = data[bytePos] | (data[bytePos + 1] << 8);
      const nlen = data[bytePos + 2] | (data[bytePos + 3] << 8);
      bytePos += 4;
      if ((len ^ 0xffff) !== nlen || bytePos + len > endOffset) {
        throw new Error("DEFLATE 非压缩块长度校验失败");
      }
      if (maxLen > 0 && out.length + len > maxLen) {
        throw new Error("zlib 解压数据超出长度上限");
      }
      for (let i = 0; i < len; i++) {
        out.push(data[bytePos++]);
      }
    } else if (btype === 1 || btype === 2) {
      const tables = btype === 1 ? fixed : decodeDynamicTables();
      while (true) {
        const sym = decodeSymbol(tables.lit);
        if (sym < 256) {
          if (maxLen > 0 && out.length + 1 > maxLen) {
            throw new Error("zlib 解压数据超出长度上限");
          }
          out.push(sym);
        } else if (sym === 256) {
          break;
        } else {
          const lenIdx = sym - 257;
          if (lenIdx >= deflateLenBase.length) {
            throw new Error("无效的 DEFLATE 长度符号");
          }
          const copyLen = deflateLenBase[lenIdx] + readBits(deflateLenExtra[lenIdx]);
          const distSym = decodeSymbol(tables.dist);
          if (distSym >= deflateDistBase.length) {
            throw new Error("无效的 DEFLATE 距离符号");
          }
          const dist = deflateDistBase[distSym] + readBits(deflateDistExtra[distSym]);
          if (dist > out.length) {
            throw new Error("DEFLATE 回溯距离越界");
          }
          if (maxLen > 0 && out.length + copyLen > maxLen) {
            throw new Error("zlib 解压数据超出长度上限");
          }
          for (let i = 0; i < copyLen; i++) {
            out.push(out[out.length - dist]);
          }
        }
      }
    } else {
      throw new Error("不支持的 DEFLATE 块类型");
    }
  }
  return new Uint8Array(out);
}

function zlibDecompress(data, maxLen) {
  if (typeof host.zlibDecompress === "function") {
    return host.zlibDecompress(data);
  }
  if (data.length < 6) {
    throw new Error("zlib 数据长度不足");
  }
  const cmf = data[0];
  const flg = data[1];
  if ((cmf & 15) !== 8 || (cmf >>> 4) > 7 || (((cmf << 8) | flg) % 31) !== 0) {
    throw new Error("zlib 头校验无效");
  }
  const start = 2 + (flg & 32 ? 4 : 0);
  const plain = inflateRaw(data, start, data.length - 4, maxLen || 64 * 1024);
  const expectedAdler = readU32BE(data, data.length - 4);
  if (sdkAdler32(plain) !== expectedAdler) {
    throw new Error("zlib Adler32 校验失败");
  }
  return plain;
}

// ============================================================================
// Section 3d: Media Key Decryption & Stream Address Decoding
// ============================================================================

function contentKey(value) {
  if (value.length > 1024) {
    throw new Error("红果媒体密钥数据过长");
  }
  let raw;
  try {
    raw = host.base64Decode(value);
  } catch (error) {
    raw = null;
  }
  if (raw === null || raw.length < 3) {
    throw new Error("红果媒体密钥编码无效");
  }
  const tagLength = (raw[0] ^ raw[1] ^ raw[2]) - 48;
  const contentLength = raw.length - tagLength - 1;
  if (tagLength < 1 || contentLength < 33 || contentLength >= raw.length) {
    throw new Error("红果媒体密钥结构无效");
  }
  const seed = raw[raw.length - tagLength - 2] ^ raw[raw.length - tagLength - 1];
  let tag = "";
  for (let index = 0; index < tagLength; index++) {
    tag += String.fromCharCode(raw[raw.length - tagLength + index] ^ seed);
  }
  if (tag === "app_v2" || tag === "web_v2") {
    throw new Error("红果媒体密钥版本暂不支持");
  }
  const decoded = [];
  let previousEven = 250;
  let previousOdd = 85;
  for (let index = 0; index < contentLength; index++) {
    const current = raw[1 + index];
    let previous = previousEven;
    if (index % 2 === 0) {
      previousEven = current;
    } else {
      previous = previousOdd;
      previousOdd = current;
    }
    decoded.push(((previous ^ current) - 21 - popCount(index)) & 255);
  }
  const paddingCharacter = String.fromCharCode(decoded[0]);
  const padding = /^[0-9a-zA-Z]$/.test(paddingCharacter) ? parseInt(paddingCharacter, 36) : NaN;
  if (Number.isNaN(padding) || contentLength - padding - 1 !== 32) {
    throw new Error("红果媒体密钥内容无效");
  }
  const hex = String.fromCharCode.apply(null, decoded.slice(1, 33));
  let key;
  try {
    key = /^[0-9a-fA-F]{32}$/.test(hex) ? host.hexDecode(hex) : null;
  } catch (error) {
    key = null;
  }
  if (key === null || key.length !== 16) {
    throw new Error("红果媒体密钥不是有效的 AES-128 密钥");
  }
  return host.base64Encode(key);
}

function decodeBase64Text(value) {
  try {
    return host.utf8Decode(host.base64Decode(value)).trim();
  } catch (error) {
    return null;
  }
}

function decodeSpadeUrl(value, seed) {
  const raw = host.base64Decode(value);
  if (raw.length < 20 || raw[0] !== 0xa8 || raw[2] !== 1 || raw[3] !== 0) {
    throw new Error("红果备用媒体地址封装无效");
  }
  const salt = host.hexDecode(
    "4dd4c2e6b83162090e52b3c7a6733ba41cb2462b829ab58a196b39db57177524" +
      "f49baf7f08e8d68d26a72e37c1a95a2f1f05a51892aef2949732b62a38aadd58"
  );
  const material = host.sha512(concatBytes(host.sha512(host.base64Decode(seed)), salt));
  const size = Math.floor((raw.length - 4) / 16) * 16;
  let plain = host.aesCbcDecrypt(
    material.slice(0, 16),
    material.slice(16, 32),
    raw.slice(4, 4 + size)
  );
  const padding = plain[plain.length - 1];
  if (padding >= 1 && padding <= 16 && plain.slice(-padding).every((byte) => byte === padding)) {
    plain = plain.slice(0, -padding);
  }
  while (plain.length && plain[plain.length - 1] === 0) {
    plain = plain.slice(0, -1);
  }
  const address = host.utf8Decode(plain).trim();
  if (!httpAddress(address)) {
    throw new Error("红果备用媒体地址解码失败");
  }
  return address;
}

function mediaAddresses(info, seed) {
  const addresses = [];
  let decodeError = null;
  const add = (value) => {
    if (typeof value === "string") {
      let address = value.trim();
      if (address === "" || address.length > 8192) {
        return;
      }
      if (!httpAddress(address)) {
        try {
          address = seed ? decodeSpadeUrl(address, seed) : decodeBase64Text(address);
        } catch (error) {
          decodeError = error;
          return;
        }
        if (address === null) {
          return;
        }
      }
      if (httpAddress(address) && !addresses.includes(address)) {
        addresses.push(address);
      }
    } else if (Array.isArray(value)) {
      value.forEach(add);
    }
  };
  if (isRecord(info)) {
    const keys = [
      "main_url",
      "backup_url",
      "backup_url_1",
      "backup_url_2",
      "backup_urls",
      "backup_url_list",
      "url_list",
    ];
    for (const key of keys) {
      add(info[key]);
    }
  }
  if (addresses.length === 0 && decodeError !== null) {
    throw decodeError;
  }
  return addresses;
}

// ============================================================================
// Section 4: Persistent State, Cache, Device Registration & App Requests
// ============================================================================

function cacheRead(key) {
  const raw = host.cacheGet(key);
  return raw === null ? null : JSON.parse(raw);
}

function cacheWrite(key, value, ttlMs) {
  host.cacheSet(key, JSON.stringify(value), ttlMs);
}

function randomHex(size) {
  return host.hexEncode(host.randomBytes(size));
}

function uuidLike() {
  const raw = randomHex(16);
  return (
    raw.slice(0, 8) +
    "-" +
    raw.slice(8, 12) +
    "-" +
    raw.slice(12, 16) +
    "-" +
    raw.slice(16, 20) +
    "-" +
    raw.slice(20)
  );
}

function newDeviceId() {
  let value = 0n;
  for (const byte of host.randomBytes(8)) {
    value = (value << 8n) | BigInt(byte);
  }
  return (1000000000000000000n + (value % 8000000000000000000n)).toString();
}

function emptyCursor() {
  return {
    offset: 0,
    sessionId: "",
    lastId: "",
    pageSignature: "",
    initialized: false,
    exhausted: false,
    updatedAt: "0001-01-01T00:00:00Z",
  };
}

function freshState() {
  return {
    version: 1,
    deviceId: newDeviceId(),
    installId: newDeviceId(),
    helperDeviceId: newDeviceId(),
    helperInstallId: newDeviceId(),
    feeds: {},
  };
}

function readState() {
  return cacheRead("state");
}

function writeState(state) {
  cacheWrite("state", state, 0);
  return state;
}

function currentState() {
  return readState() || host.exclusive(() => readState() || writeState(freshState()));
}

function updateState(change) {
  return host.exclusive(() => {
    const state = readState() || freshState();
    change(state);
    return writeState(state);
  });
}

function deviceOf(state, helper) {
  if (helper) {
    return [state.helperDeviceId || "", state.helperInstallId || "", state.helperRegistered === true];
  }
  return [state.deviceId || "", state.installId || "", state.registered === true];
}

function appQuery(deviceId, installId) {
  return {
    aid: "8662",
    app_name: "novelread",
    version_code: "74532",
    version_name: "7.4.5.32",
    manifest_version_code: "74532",
    update_version_code: "74532",
    channel: "update_64",
    device_platform: "android",
    os: "android",
    ssmix: "a",
    device_type: "25053RT47C",
    device_brand: "Redmi",
    language: "zh",
    os_api: "36",
    os_version: "16",
    resolution: "1280*2772",
    dpi: "520",
    ac: "wifi",
    device_id: deviceId,
    iid: installId,
  };
}

function playbackQuery(deviceId, installId) {
  return {
    aid: "8662",
    app_name: "novelread",
    version_code: "74532",
    version_name: "7.4.5.32",
    channel: "vivo_8662_64",
    device_platform: "android",
    device_type: "PGT-AN10",
    os_version: "12",
    update_version_code: "74532",
    iid: installId,
    cdid: uuidLike(),
    device_id: deviceId,
  };
}

function registerDevice() {
  const header = {
    display_name: "红果免费短剧",
    aid: 8662,
    app_version: "7.4.5.32",
    version_code: 74532,
    manifest_version_code: 74532,
    update_version_code: 74532,
    channel: "update_64",
    package: "com.phoenix.read",
    app_language: "zh",
    os: "Android",
    os_version: "16",
    os_api: 36,
    device_model: "25053RT47C",
    device_brand: "Redmi",
    device_manufacturer: "Xiaomi",
    cpu_abi: "arm64-v8a",
    density_dpi: 520,
    display_density: "xxhdpi",
    resolution: "2772x1280",
    language: "zh",
    timezone: 8,
    access: "wifi",
    openudid: randomHex(8),
    clientudid: uuidLike(),
    cdid: uuidLike(),
    region: "CN",
    tz_name: "Asia/Shanghai",
    tz_offset: 28800,
    sim_region: "cn",
    device_platform: "android",
    not_request_sender: 0,
    is_system_app: 0,
    sdk_flavor: "china",
    rom: "OS2.0",
    rom_version: "BP2A.250605.031.A3",
  };
  const body = JSON.stringify({ magic_tag: "ss_app_log", header, _gen_time: Date.now() });
  const query = appQuery("", "");
  delete query.device_id;
  delete query.iid;
  query.req_id = uuidLike();
  const ticket = host.reserve({ url: deviceRegisterUrl });
  query._rticket = String(Date.now());
  const response = host.fetch({
    method: "POST",
    url: deviceRegisterUrl + "?" + encodeQuery(query),
    body,
    ticket,
    limit: 64 * 1024,
    timeoutMs: appRequestTimeoutMs,
    followRedirects: true,
    anyStatus: true,
    headers: {
      "User-Agent": appUserAgent,
      Accept: "application/json",
      "Content-Type": "application/json; charset=utf-8",
    },
  });
  if (response.status >= 500) {
    throw new Error("红果设备注册 HTTP " + response.status);
  }
  let result;
  try {
    result = parseJson(response.body);
  } catch (error) {
    result = undefined;
  }
  if (result === undefined) {
    throw new Error("红果设备注册收到的不是接口数据（HTTP " + response.status + "）");
  }
  if (response.status !== 200) {
    throw failure("红果设备注册 HTTP " + response.status, { rejection: true });
  }
  const deviceId = mapString(result, "device_id_str", "device_id");
  const installId = mapString(result, "install_id_str", "install_id");
  if (!numericId(deviceId) || !numericId(installId) || deviceId === "0" || installId === "0") {
    throw failure("红果设备注册未返回设备号", { rejection: true });
  }
  return { deviceId, installId };
}

function ensureDevice(helper, rejected) {
  const settled = (state) => {
    const [current, , registered] = deviceOf(state, helper);
    return rejected === "" ? registered : rejected !== current;
  };
  if (settled(currentState())) {
    return;
  }
  host.exclusive(() => {
    const state = readState() || freshState();
    if (settled(state)) {
      return;
    }
    const paused = host.cacheGet("registerPause");
    if (paused !== null) {
      throw new Error("红果设备注册暂不可用：" + paused);
    }
    let registered;
    try {
      registered = registerDevice();
    } catch (error) {
      if (error.rejection) {
        host.cacheSet("registerPause", message(error), registerPauseMs);
      }
      throw error;
    }
    if (helper) {
      state.helperDeviceId = registered.deviceId;
      state.helperInstallId = registered.installId;
      state.helperRegistered = true;
    } else {
      state.deviceId = registered.deviceId;
      state.installId = registered.installId;
      state.registered = true;
    }
    writeState(state);
  });
}

function appBusinessCode(result) {
  return firstNonEmpty(
    mapString(result, "code", "Code", "status_code"),
    mapString(nested(result, "BaseResp"), "StatusCode")
  );
}

function appBusinessFailure(result, scope, flags) {
  const rawCode = appBusinessCode(result);
  const code = /^[0-9A-Za-z_-]{1,24}$/.test(rawCode) ? rawCode : "unknown";
  const reason = firstNonEmpty(
    mapString(result, "message", "msg", "status_msg", "error_message"),
    mapString(nested(result, "BaseResp"), "StatusMessage")
  ).slice(0, 256);
  let kind = "unknown";
  let text;
  const removedRe =
    /^(?:(?:该|此|本)?(?:剧集|短剧|内容|作品|视频))?(?:已|已经|现已)下架(?:$|[，,。.!！；;\s])/;
  if (removedRe.test(reason)) {
    kind = "removed";
    text = scope === "detail" ? "该剧集已下架，暂时无法查看分集" : "该内容已下架，暂时无法播放";
  } else if (/登录(?:状态)?(?:已失效|已过期)|请先登录|用户未登录/.test(reason)) {
    kind = "login";
    text = "红果需要登录或登录已过期，请在应用中检查登录状态";
  } else if (/请求过于频繁|访问过于频繁|操作太频繁|请求次数过多|超出访问频率/.test(reason)) {
    kind = "rate_limit";
    text = "红果请求过于频繁，请稍后重试";
  } else if (/无权访问|暂无访问权限|没有访问权限|无权限访问/.test(reason)) {
    kind = "permission";
    text = "当前没有访问该内容的权限，请在官方 App 确认";
  } else {
    text =
      scope === "detail"
        ? "暂时无法获取剧集信息，请稍后重试"
        : scope === "playback"
          ? "暂时无法获取播放信息，请稍后重试"
          : "红果服务暂时不可用，请稍后重试";
    text += "（错误码：" + code + "）";
  }
  host.log(host.source + ".api.rejected " + JSON.stringify({ scope, code, reason: kind }));
  const extraFlags = {
    upstreamCode: code,
    businessReason: kind,
    directMessage: kind !== "unknown",
    sdkRouteNoRetry: kind !== "unknown" || !!(flags && flags.sdkRouteNoRetry),
  };
  if (kind === "login") {
    extraFlags.loginRequired = true;
  }
  return failure(text, Object.assign({}, flags || {}, extraFlags));
}

function logPlaybackResponse(method, path, extra, payload, helper, attempt, response) {
  if (path !== paths.videoTab && path !== paths.videoModel && path !== paths.videoModelLegacy) {
    return;
  }
  const ids = nested(payload, "mixed_video_id_map")["1004"];
  const videoId = firstNonEmpty(mapString(extra, "video_id"), Array.isArray(ids) ? ids[0] : "");
  const headerKey = Object.keys(response.headers || {}).find(
    (key) => key.toLowerCase() === "x-tt-logid"
  );
  const requestIds = headerKey === undefined ? [] : response.headers[headerKey];
  host.log(
    host.source +
      ".playback.response " +
      JSON.stringify({
        method,
        path,
        videoId,
        helper,
        attempt: attempt + 1,
        httpStatus: response.status,
        bodyLength: response.body.length,
        requestId: Array.isArray(requestIds) ? requestIds[0] || "" : String(requestIds || ""),
      })
  );
}

function appRequest(method, path, extra, payload, options) {
  options = options || {};
  const comment = options.comment === true;
  const helper = options.helper === true;
  const deadline = options.deadline;
  const isPlaybackPath =
    path === paths.videoModel || path === paths.videoModelLegacy || path === paths.videoTab;
  const playback = path === paths.videoModel;
  const signed = !comment && path !== paths.bookmallTab;
  let lane = "";
  let registerError = null;
  if (signed) {
    try {
      ensureDevice(helper, "");
    } catch (error) {
      registerError = error;
    }
  }
  let [deviceId, installId] = deviceOf(currentState(), helper);
  if (helper) {
    if (deviceId === "" || !signed) {
      throw new Error("红果辅助设备不可用");
    }
    lane = "hongguo-helper";
  }
  const usePlaybackQuery = path === paths.videoModel;
  const query = Object.assign(
    usePlaybackQuery ? playbackQuery(deviceId, installId) : appQuery(deviceId, installId),
    extra || {}
  );
  const body =
    payload === null || payload === undefined
      ? null
      : typeof payload === "string"
        ? payload
        : JSON.stringify(payload);
  const attempts = Math.min(Math.max(host.retries(), 1), 3);
  let lastError = null;
  let rotations = 0;
  for (let attempt = 0; attempt < attempts; attempt++) {
    if (attempt > 0) {
      if (remainingMs(deadline) <= attempt * secondMs) {
        throw lastError || timeoutError();
      }
      host.sleep(attempt * secondMs);
    }
    if (remainingMs(deadline) <= 0) {
      throw lastError || timeoutError();
    }
    const base =
      path === paths.videoModel || path === paths.videoModelLegacy ? playbackBaseUrl : appBaseUrl;
    const address = base + path;
    const nonce = comment ? host.randomBytes(11) : null;
    let ticket;
    try {
      ticket = host.reserve({ url: address, lane, background: options.background === true });
    } catch (error) {
      lastError = error;
      if (error.backoff) {
        throw error;
      }
      continue;
    }
    const now = Date.now();
    query._rticket = String(now);
    const rawQuery = encodeQuery(query);
    let requestUrl = address + "?" + rawQuery;
    const headers = playback
      ? { "User-Agent": playbackUserAgent, Accept: "application/json" }
      : {
          "User-Agent": appUserAgent,
          Accept: "application/json",
          "X-XS-From-Web": "0",
          "Sdk-Version": "2",
        };
    if (playback) {
      const bodyBytes = body === null ? null : host.utf8Encode(body);
      const prepared = signPlaybackV5(address, query, bodyBytes, now);
      requestUrl = prepared.url;
      Object.assign(headers, prepared.headers);
    } else if (comment) {
      headers["Comment-Source"] = "601";
      headers["Server-Channel"] = "1000";
      Object.assign(headers, signComment(rawQuery, query.aid, now, nonce));
    } else if (signed) {
      const sigHeaders = signPlayer(
        rawQuery,
        body,
        query.aid,
        query.device_id,
        now,
        host.randomBytes(11)
      );
      Object.assign(headers, sigHeaders);
    }
    if (body !== null) {
      headers["Content-Type"] = "application/json; charset=utf-8";
    }
    let response;
    try {
      response = host.fetch({
        method,
        url: requestUrl,
        headers,
        body: body === null ? "" : body,
        ticket,
        limit: responseLimit,
        timeoutMs: Math.min(appRequestTimeoutMs, remainingMs(deadline)),
        followRedirects: true,
        anyStatus: true,
        background: options.background === true,
      });
    } catch (error) {
      if (error.oversized) {
        throw new Error("红果 App 接口未返回有效数据");
      }
      lastError = error;
      if (error.backoff) {
        throw error;
      }
      continue;
    }
    logPlaybackResponse(method, path, extra, payload, helper, attempt, response);
    if (response.status !== 200) {
      lastError = new Error("红果 App 接口 HTTP " + response.status);
      if (response.status >= 400 && response.status < 500) {
        throw lastError;
      }
      continue;
    }
    if (response.body.length === 0) {
      lastError = failure("红果 App 接口返回空响应（HTTP 200）", { emptyResponse: true });
      if (signed && rotations < deviceRotations) {
        try {
          ensureDevice(helper, deviceId);
          registerError = null;
          rotations++;
          [deviceId, installId] = deviceOf(currentState(), helper);
          query.device_id = deviceId;
          query.iid = installId;
          attempt--;
        } catch (error) {
          registerError = error;
        }
      }
      if (registerError !== null) {
        lastError = failure(
          "红果 App 接口返回空响应（HTTP 200；设备注册失败：" + message(registerError) + "）",
          { emptyResponse: true }
        );
      }
      continue;
    }
    let result;
    try {
      result = parseJson(response.body);
    } catch (error) {
      result = null;
    }
    if (!isRecord(result)) {
      throw new Error("红果 App 接口返回格式异常");
    }
    const code = appBusinessCode(result);
    if (code !== "" && code !== "0") {
      const scope = path === paths.videoDetail ? "detail" : isPlaybackPath ? "playback" : "request";
      throw appBusinessFailure(result, scope);
    }
    return result;
  }
  throw lastError || new Error("红果 App 接口未返回有效数据");
}

// ============================================================================
// Section 5: Web Parsers, Normalization, Catalog & Tag Feeds
// ============================================================================

function fetchSiteText(address, noCache) {
  return host.fetchText({
    url: address,
    referer: siteBaseUrl + "/",
    noCache: noCache === true,
  }).body;
}

function leadingJson(text, start) {
  const end = text.indexOf("</script>", start);
  if (end > start) {
    try {
      const value = parseJson(text.slice(start, end).replace(/[\s;]+$/, ""));
      return isRecord(value) ? value : null;
    } catch (error) {}
  }
  let depth = 0;
  let inString = false;
  let escaped = false;
  for (let index = start; index < text.length; index++) {
    const code = text.charCodeAt(index);
    if (inString) {
      if (escaped) {
        escaped = false;
      } else if (code === 92) {
        escaped = true;
      } else if (code === 34) {
        inString = false;
      }
      continue;
    }
    if (code === 34) {
      inString = true;
    } else if (code === 123 || code === 91) {
      depth++;
    } else if (code === 125 || code === 93) {
      depth--;
      if (depth === 0) {
        try {
          const value = parseJson(text.slice(start, index + 1));
          return isRecord(value) ? value : null;
        } catch (error) {
          return null;
        }
      }
    } else if (depth === 0 && code > 32) {
      return null;
    }
  }
  return null;
}

function parseRouterData(raw) {
  const match = /(?:window\.)?_ROUTER_DATA\s*=\s*/.exec(raw);
  return match ? leadingJson(raw, match.index + match[0].length) : null;
}

function routerLoaderMap(data, ...names) {
  const loader = nested(data, "loaderData");
  for (const name of names) {
    if (!isEmptyRecord(loader[name])) {
      return loader[name];
    }
  }
  for (const key of Object.keys(loader)) {
    for (const name of names) {
      const prefix = name.replace(/\$$/, "");
      if (prefix !== "" && key.startsWith(prefix) && !isEmptyRecord(loader[key])) {
        return loader[key];
      }
    }
  }
  return null;
}

function extractJsonLdList(body) {
  const list = [];
  const pattern =
    /<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let match;
  while ((match = pattern.exec(body)) !== null) {
    try {
      const parsed = parseJson(match[1]);
      if (parsed !== null && parsed !== undefined) {
        list.push(parsed);
      }
    } catch (error) {}
  }
  return list;
}

function heat(row) {
  const hot = nested(row, "hot_score_data");
  const score = firstNonEmpty(mapString(hot, "score"), mapString(row, "hot_score"));
  if (score !== "") {
    const value = parseNumber(score);
    if (value >= 0 && Number.isFinite(value)) {
      return score;
    }
  }
  return mapString(hot, "text");
}

function onlineDate(row, now) {
  const date = timestampDate(mapString(row, "first_visible_time"));
  if (date !== "") {
    return date;
  }
  for (const value of anyList(row.sub_title_list)) {
    const label = mapString(nested(value), "content");
    if (label === "今日上新") {
      return chinaDate(now);
    }
    if (label === "昨日上新") {
      return chinaDate(now - 24 * 60 * minuteMs);
    }
    if (label.endsWith("上新")) {
      const found = normalizeDate(label);
      if (found !== "") {
        const [year, month, day] = found.split("-").map((part) => parseInt(part, 10));
        if (validDate(year, month, day)) {
          return found;
        }
      }
    }
  }
  return "";
}

function dramaFromRow(value, category) {
  if (!isRecord(value)) {
    return null;
  }
  const row = isEmptyRecord(value.video_data) ? value : value.video_data;
  const sourceId = firstNonEmpty(
    mapString(row, "series_id_str", "series_id"),
    mapString(value, "series_id_str", "series_id"),
    mapString(row, "keyword"),
    mapString(value, "keyword")
  );
  if (!numericId(sourceId)) {
    return null;
  }
  const title = firstNonEmpty(
    mapString(row, "series_title", "series_name", "title"),
    mapString(value, "series_name", "name"),
    sourceId
  );
  const cover = firstNonEmpty(
    mapString(row, "series_cover", "cover"),
    mapString(value, "series_cover")
  );
  const intro = firstNonEmpty(
    mapString(row, "series_intro", "video_desc"),
    mapString(value, "series_intro")
  );
  const episodeInfo = nested(row, "series_episode_info");
  const count = firstNonEmpty(
    mapString(row, "episode_cnt"),
    mapString(episodeInfo, "episode_total_cnt", "episode_cnt"),
    mapString(value, "episode_cnt")
  );
  let remark = firstNonEmpty(
    mapString(row, "episode_right_text"),
    mapString(value, "episode_right_text")
  );
  let releaseStatus = releaseStatusFromRemark(remark);
  const status = firstNonEmpty(mapString(row, "series_status"), mapString(episodeInfo, "series_status"));
  if (status === "1") {
    releaseStatus = "finished";
  } else if (status === "0") {
    releaseStatus = "ongoing";
  }
  if (remark === "" && count !== "") {
    remark = "共" + count + "集";
  }
  const tags = mapStringList(row, "tags");
  for (const item of anyList(row.category_list)) {
    const name = mapString(item, "name");
    if (name !== "" && !tags.includes(name)) {
      tags.push(name);
    }
  }
  try {
    const schema = JSON.parse(mapString(row, "category_schema"));
    if (Array.isArray(schema)) {
      for (const item of schema) {
        if (isRecord(item) && typeof item.name === "string" && item.name !== "" && !tags.includes(item.name)) {
          tags.push(item.name);
        }
      }
    }
  } catch (error) {}
  let genre = mapString(row, "category_name", "categoryName", "category");
  if (genre === "" && tags.length > 0) {
    genre = tags[0];
  }
  const score = firstNonEmpty(
    mapString(row, "score"),
    nativeScore(mapString(row, "rating"))
  );
  const drama = {
    id: host.dramaId(sourceId),
    source: host.source,
    sourceId,
    title,
    name: title,
    desc: intro,
    intro,
    cover,
    coverUrl: cover,
    categoryName: firstNonEmpty(genre, category),
    channelName: "红果",
    remark,
    totalEpisode: count,
    episodeCount: count,
    tags,
    releaseStatus,
    score,
    views: mapString(row, "series_play_cnt", "play_cnt"),
    heat: heat(row),
    onlineDate: onlineDate(row, Date.now()),
  };
  const album = isRecord(row.album_info) ? row.album_info : value.album_info;
  if (isRecord(album)) {
    rememberCoverSeasons(sourceId, album);
  }
  return coverSeasonBadge(drama);
}

function mergeDramaMetadata(base, extra) {
  const merged = Object.assign({}, base);
  if (
    (merged.vip === null || merged.vip === undefined) &&
    extra.vip !== null &&
    extra.vip !== undefined
  ) {
    merged.vip = extra.vip;
  }
  const textFields = [
    "id",
    "source",
    "sourceId",
    "title",
    "name",
    "desc",
    "intro",
    "channelName",
    "score",
    "views",
    "heat",
    "onlineDate",
  ];
  for (const key of textFields) {
    if (blank(merged[key])) {
      merged[key] = extra[key];
    }
  }
  for (const key of ["cover", "coverUrl"]) {
    if (coverPathFromAny(merged[key]) === "") {
      merged[key] = extra[key];
    }
  }
  for (const key of ["totalEpisode", "episodeCount"]) {
    if (valueEmpty(merged[key])) {
      merged[key] = extra[key];
    }
  }
  if (blank(merged.categoryName) || (merged.categoryName === "首页" && !blank(extra.categoryName))) {
    merged.categoryName = extra.categoryName;
  }
  if (blank(merged.remark) || merged.remark === "在线观看") {
    merged.remark = extra.remark;
  }
  if (!Array.isArray(merged.tags) || merged.tags.length === 0) {
    merged.tags = extra.tags;
  }
  if (!merged.releaseStatus || merged.releaseStatus === "unknown") {
    merged.releaseStatus = extra.releaseStatus;
  }
  return merged;
}

function validCategory(category) {
  return (
    genres.some((genre) => genre.key === category) ||
    audioCategories.some((item) => item.key === category) ||
    tagPattern.test(category)
  );
}

function categories(force) {
  const base = genres
    .map((genre) => ({ id: genre.key, name: genre.name }))
    .concat(audioCategories.map((item) => ({ id: item.key, name: item.name })));
  let tags;
  try {
    tags = fetchTagCategories();
  } catch (error) {
    return { items: base, incomplete: true };
  }
  return base.concat(tags);
}

function fetchWebCategory(route, category) {
  const body = fetchSiteText(siteBaseUrl + "/category/" + route);
  const page = routerLoaderMap(parseRouterData(body), "category_page", "category_$");
  if (page === null || page.isSuccess === false) {
    throw new Error("红果分类数据不可用，可能是页面结构或访问权限变化");
  }
  const items = anyList(page.recommendList)
    .map((item) => dramaFromRow(item, category))
    .filter((drama) => drama !== null);
  const pages = parseInteger(mapString(nested(page, "pagination"), "totalPages"));
  return { items, pages: Number.isNaN(pages) ? 0 : pages };
}

function catalogHasMore(state) {
  return genres.some((genre) => !state || !(state.feeds[genre.key] && state.feeds[genre.key].exhausted));
}

function catalogPayload(scene, genre, offset, sessionId, sort, filterIds) {
  return {
    req_scene: scene,
    offset,
    limit: 54,
    req_type: "only_content",
    need_selector_panel: false,
    client_req_type: offset > 0 ? 2 : 3,
    session_id: sessionId,
    filter_ids: filterIds,
    select_items: {
      genre: [genre],
      sort,
      gender: [],
      category_dim_theme: [],
      category_dim_role: [],
      category_dim_epoch: [],
      online_time: [],
      creation_status: [],
    },
  };
}

function appCatalog(category) {
  let selected = genres;
  if (category !== "") {
    selected = genres.filter((genre) => genre.key === category);
    if (selected.length === 0) {
      throw new Error("红果分类无效");
    }
  }
  const feedKey = (key) => (category !== "" ? "category:" + key : key);
  const context = host.catalogContext();
  const state = currentState();
  let pageLimit = host.maxPages();
  if (pageLimit < 1) {
    pageLimit = defaultMaxPages;
  }
  pageLimit = Math.min(pageLimit, 200);
  const headLimit = Math.min(pageLimit, 3);
  if (!context.background) {
    pageLimit = Math.min(pageLimit, Math.max(1, Math.floor(3 / selected.length)));
  }
  const roundLimit = Math.max(pageLimit, headLimit);
  const scans = selected.map((genre) => {
    const cursor = Object.assign(emptyCursor(), state.feeds[feedKey(genre.key)] || {});
    if (!context.more && cursor.initialized) {
      return { cursor: emptyCursor(), tail: cursor, head: true, done: false, pages: 0 };
    }
    return { cursor, tail: emptyCursor(), head: false, done: cursor.exhausted, pages: 0 };
  });
  const seen = new Map();
  let dramas = [];
  const failures = [];
  for (let round = 0; round < roundLimit; round++) {
    let active = false;
    selected.forEach((genre, index) => {
      const scan = scans[index];
      if (scan.done || (!scan.head && scan.pages >= pageLimit)) {
        return;
      }
      active = true;
      const cursor = Object.assign({}, scan.cursor);
      const age = Date.now() - parseTime(cursor.updatedAt);
      if (!(age >= 0 && age <= 30 * minuteMs)) {
        cursor.sessionId = "";
      }
      const payload = catalogPayload(
        genre.scene,
        genre.key,
        cursor.offset,
        cursor.sessionId,
        ["online_time"],
        ""
      );
      let items = [];
      let nextCursor = null;
      let pageError = null;
      let newItems = 0;
      for (let attempt = 0; attempt < 2; attempt++) {
        let result = null;
        let error = null;
        try {
          result = appRequest("POST", paths.landpage, null, payload);
        } catch (thrown) {
          error = thrown;
        }
        const retryable = error === null || cursor.sessionId !== "";
        items = [];
        if (error === null) {
          const parsed = parseCatalogPage(result, cursor, genre.name);
          items = parsed.items;
          nextCursor = parsed.cursor;
          error = parsed.error;
        }
        newItems = 0;
        for (const drama of items) {
          if (!host.isKnown(drama.id)) {
            newItems++;
          }
          if (seen.has(drama.id)) {
            const position = seen.get(drama.id);
            dramas[position] = mergeDramaMetadata(drama, dramas[position]);
          } else {
            seen.set(drama.id, dramas.length);
            dramas.push(drama);
          }
        }
        pageError = error;
        if (error === null) {
          break;
        }
        host.reportProgress(items);
        if (attempt > 0 || !retryable || error.backoff) {
          break;
        }
        payload.session_id = "";
      }
      if (pageError !== null) {
        failures.push(genre.name + ": " + message(pageError));
        scan.done = true;
        return;
      }
      scan.pages++;
      scan.cursor = nextCursor;
      scan.done = nextCursor.exhausted;
      let checkpoint = nextCursor;
      if (scan.head && newItems === 0 && !nextCursor.exhausted) {
        scan.done = true;
        if (scan.tail.exhausted || scan.tail.offset >= nextCursor.offset) {
          checkpoint = scan.tail;
        }
      }
      if (scan.head && (scan.done || scan.pages >= headLimit)) {
        scan.done = true;
      }
      updateState((saved) => {
        saved.feeds[feedKey(genre.key)] = checkpoint;
      });
      host.reportProgress(items);
    });
    if (!active) {
      break;
    }
  }
  dramas = stableSort(dramas, (left, right) => displayTitle(left) < displayTitle(right));
  return { items: dramas, failures: failures.join("\n") };
}

function parseCatalogPage(result, cursor, category) {
  const data = nested(result, "data");
  const rows = data.video_data;
  if (!Array.isArray(rows)) {
    return { items: [], cursor, error: new Error("App 分类数据格式异常") };
  }
  const items = [];
  const ids = [];
  for (const row of rows) {
    const drama = dramaFromRow(row, category);
    if (drama !== null) {
      items.push(drama);
      if (!ids.includes(drama.id)) {
        ids.push(drama.id);
      }
    }
  }
  const fail = (text) => ({ items, cursor, error: new Error(text) });
  if (rows.length > 0 && items.length === 0) {
    return fail("App 分类未返回可识别的剧集");
  }
  let next = parseInteger(mapString(data, "next_offset"));
  const hasMore = data.has_more;
  if (typeof hasMore !== "boolean" || (hasMore && Number.isNaN(next))) {
    return fail("App 分页标记无效，已保留上次位置");
  }
  if (Number.isNaN(next)) {
    next = cursor.offset + rows.length;
  }
  let lastId = "";
  let signature = "";
  if (items.length > 0) {
    lastId = items[items.length - 1].id;
    signature = host.hexEncode(host.sha256(ids.slice().sort().join("\n")));
  }
  const stalled =
    items.length === 0 ||
    next <= cursor.offset ||
    next > 1000000 ||
    signature === cursor.pageSignature;
  if (hasMore && stalled) {
    return fail("App 分页未前进，已保留上次位置");
  }
  if (!hasMore && (next < cursor.offset || next > 1000000)) {
    next = cursor.offset;
  }
  const session = mapString(data, "session_id");
  if (session.length > 4096 || /[\r\n\x00]/.test(session)) {
    return fail("App 分页会话无效，已保留上次位置");
  }
  const updated = Object.assign({}, cursor, {
    exhausted: !hasMore,
    initialized: true,
    offset: next,
    sessionId: session,
    lastId,
    pageSignature: signature,
    updatedAt: new Date().toISOString(),
  });
  return { items, cursor: updated, error: null };
}

function catalogPage(page, category) {
  page = Math.max(page || 1, 1);
  if (audioCategories.some((item) => item.key === category)) {
    return audioCatalogPage(page, category);
  }
  if (category.startsWith(tagPrefix)) {
    return tagPage(category, page);
  }
  const webGenre = genres.find((item) => item.key === category && item.webSlug);
  if (webGenre) {
    try {
      const route = webGenre.webSlug + (page > 1 ? "?page=" + page : "");
      const web = fetchWebCategory(route, webGenre.name);
      if (web.items.length > 0) {
        return { items: web.items, hasMore: page < web.pages };
      }
    } catch (webError) {
      host.log(host.source + ".web.catalog.fallback " + JSON.stringify({ category, page }));
    }
  }
  let items = [];
  let error = null;
  try {
    const result = appCatalog(category);
    items = result.items;
    if (result.failures !== "") {
      error = new Error(result.failures);
    }
  } catch (thrown) {
    error = thrown;
  }
  const state = currentState();
  let hasMore = catalogHasMore(state);
  if (category !== "") {
    const cursor = state.feeds["category:" + category];
    hasMore = !(cursor && cursor.exhausted);
  }
  if (items.length === 0 && error !== null && (category === "" || category === "short_play")) {
    const route = "real-drama" + (page > 1 ? "?page=" + page : "");
    const web = fetchWebCategory(route, "真人剧");
    return { items: web.items, hasMore: page < web.pages };
  }
  if (error !== null && items.length === 0) {
    throw error;
  }
  return { items, hasMore, warning: error === null ? "" : message(error) };
}

function tagQuery(offset, session) {
  const query = {
    genre_type: "130",
    query_gender: "1",
    category_type: "5",
    page_version: "2",
    source: "detail",
    limit: String(tagPageSize),
    offset: String(offset),
    client_req_type: offset > 0 ? "2" : "3",
  };
  if (session !== "") {
    query.session_id = session;
  }
  return query;
}

function fetchTagCategories() {
  const query = Object.assign(tagQuery(0, ""), {
    category_id: tagPanelCategory,
    selected_item_from_front_page: tagPanelCategory,
    is_merged_landing_page: "true",
    category_new_page_715: "1",
  });
  const result = appRequest("GET", paths.tagLanding, query, null);
  const found = [];
  const seen = new Set();
  for (const row of anyList(nested(result, "data", "selector").rows)) {
    if (mapString(row, "type") !== "dialog_bottom") {
      continue;
    }
    for (const item of anyList(isRecord(row) ? row.items : null)) {
      const id = tagPrefix + mapString(item, "selector_item_id");
      const name = mapString(item, "show_name");
      if (name === "" || seen.has(id) || !tagPattern.test(id)) {
        continue;
      }
      seen.add(id);
      found.push({ id, name });
    }
  }
  if (found.length === 0) {
    throw new Error("红果题材列表为空");
  }
  return found;
}

function tagPage(category, page) {
  let cursor = cacheRead("tagCursor:" + category) || { page: 0, offset: 0, session: "" };
  if (cursor.page !== page - 1) {
    cursor = { page: page - 1, offset: (page - 1) * tagPageSize, session: "" };
  }
  const query = Object.assign(tagQuery(cursor.offset, cursor.session), {
    category_id: "0",
    selected_items: category.slice(tagPrefix.length),
    selected_order: "new_sort_hot",
  });
  const result = appRequest("GET", paths.tagLanding, query, null);
  const data = nested(result, "data");
  const rows = anyList(data.video_info);
  const dramas = rows
    .map((row) => dramaFromRow(row, "真人剧"))
    .filter((drama) => drama !== null);
  if (rows.length > 0 && dramas.length === 0) {
    throw new Error("红果题材未返回可识别的剧集");
  }
  let more = data.has_more === true;
  let next = parseInteger(mapString(data, "offset"));
  if (Number.isNaN(next) || next <= cursor.offset) {
    next = cursor.offset + rows.length;
    more = more && rows.length > 0;
  }
  cacheWrite(
    "tagCursor:" + category,
    { page, offset: next, session: mapString(data, "session_id") },
    30 * minuteMs
  );
  return { items: dramas, hasMore: more };
}

// ============================================================================
// Section 6: Detail & Video Media Resolution (App + SDK + Web Fallback)
// ============================================================================

function chapterOf(seriesId, videoId, index, pageUrl) {
  const chapter = {
    id: host.chapterId(seriesId, videoId),
    source: host.source,
    title: "第" + index + "集",
    videoUrl: cencScheme + videoId,
    currentEpisode: index,
  };
  if (pageUrl) {
    chapter.pageUrl = pageUrl;
  }
  return chapter;
}

function parseAppDetail(result, seriesId) {
  const detailData = nested(result, "data", "video_data");
  if (mapString(detailData, "series_id_str", "series_id") !== seriesId) {
    throw new Error("红果 App 未返回所请求的剧集");
  }
  const drama = dramaFromRow(detailData, "短剧");
  const seenVideos = new Set();
  const seenEpisodes = new Set();
  let chapters = [];
  for (const video of anyList(detailData.video_list)) {
    const videoId = mapString(video, "vid");
    const index = parseInteger(mapString(video, "vid_index"));
    if (Number.isNaN(index) || index < 1 || !numericId(videoId)) {
      throw new Error("红果 App 分集编号或视频 ID 无效");
    }
    const identifier = mapString(video, "series_id");
    if (identifier !== "" && identifier !== seriesId) {
      throw new Error("红果 App 返回了其他剧集的分集");
    }
    if (seenVideos.has(videoId) || seenEpisodes.has(index)) {
      throw new Error("红果 App 返回了重复分集");
    }
    seenVideos.add(videoId);
    seenEpisodes.add(index);
    const chapter = chapterOf(seriesId, videoId, index, "");
    if (typeof video.vertical === "boolean") {
      chapter.vertical = video.vertical;
    }
    chapters.push(chapter);
  }
  chapters = stableSort(chapters, (left, right) => left.currentEpisode < right.currentEpisode);
  const total = parseInteger(mapString(detailData, "episode_cnt"));
  if (chapters.length === 0 || total > chapters.length) {
    throw new Error("红果 App 未返回完整分集，已尝试其他详情入口");
  }
  chapters.forEach((chapter, index) => {
    if (chapter.currentEpisode !== index + 1) {
      throw new Error("红果 App 分集列表不连续");
    }
  });
  return { drama, chapters };
}

function appDetail(seriesId) {
  if (!numericId(seriesId)) {
    throw new Error("红果剧集 ID 无效");
  }
  const cached = cacheRead("detail:" + seriesId);
  if (cached !== null) {
    return cached;
  }
  const result = appRequest("POST", paths.videoDetail, null, { series_id: seriesId });
  const entry = parseAppDetail(result, seriesId);
  cacheWrite("detail:" + seriesId, entry, 5 * minuteMs);
  return entry;
}

function webDetail(sourceId) {
  const body = fetchSiteText(siteBaseUrl + "/detail?series_id=" + queryEscape(sourceId));
  const page = routerLoaderMap(parseRouterData(body), "detail_page", "detail_");
  const detailData = nested(page, "seriesDetail");
  if (isEmptyRecord(detailData)) {
    throw new Error("红果网页详情数据为空");
  }
  const social = nested(page, "seriesSocialInfo");
  const enrichedRow = Object.assign({}, detailData, {
    score: firstNonEmpty(mapString(detailData, "score"), nativeScore(mapString(social, "rating"))),
    hot_score_data: !isEmptyRecord(social.hot_score_data)
      ? social.hot_score_data
      : detailData.hot_score_data,
  });
  const drama = dramaFromRow(enrichedRow, "短剧");
  const title = firstNonEmpty(
    mapString(detailData, "series_name", "series_title", "name"),
    sourceId
  );
  const chapters = [];
  anyList(detailData.vid_list).forEach((value, index) => {
    const videoId = value === null || value === undefined ? "" : String(value).trim();
    if (videoId !== "") {
      const pageUrl =
        siteBaseUrl + "/player/" + encodeURIComponent(sourceId) + "/" + encodeURIComponent(videoId);
      chapters.push(chapterOf(sourceId, videoId, index + 1, pageUrl));
    }
  });
  if (chapters.length === 0) {
    throw new Error("红果详情没有返回剧集 ID");
  }
  return { drama, title, chapters };
}

function detail(sourceId) {
  if (isAudioSourceId(sourceId)) {
    return audioDetail(parseAudioBookId(sourceId));
  }
  const trimmed = String(sourceId || "").trim();
  const seriesId = stripLegacySeriesPrefix(trimmed);
  if (seriesId === "") {
    throw new Error("红果剧集 ID 为空");
  }
  let title;
  let chapters;
  let webDrama = null;
  try {
    const entry = appDetail(seriesId);
    title = displayTitle(entry.drama || {});
    chapters = entry.chapters;
  } catch (appError) {
    if (appError.directMessage) {
      throw appError;
    }
    try {
      const web = webDetail(seriesId);
      title = web.title;
      chapters = web.chapters;
      webDrama = web.drama;
    } catch (webError) {
      host.log(
        host.source +
          ".detail.failed " +
          JSON.stringify({ seriesId, appError: message(appError), webError: message(webError) })
      );
      if (appError.upstreamCode) {
        throw appError;
      }
      throw new Error("暂时无法获取剧集信息，请检查网络或稍后重试");
    }
  }
  let drama = { id: host.dramaId(sourceId), title, source: host.source };
  const fresh = cacheRead("detail:" + stripLegacySeriesPrefix(splitDramaId(drama.id)[1]));
  if (fresh !== null && fresh.drama) {
    drama = mergeDramaMetadata(fresh.drama, drama);
    drama.id = host.dramaId(sourceId);
  } else if (webDrama !== null) {
    drama = mergeDramaMetadata(webDrama, drama);
    drama.id = host.dramaId(sourceId);
  }
  return { drama, chapters };
}

function selectAppMedia(model) {
  let variants = anyList(model.video_list);
  if (isRecord(model.video_list) && variants.length === 0) {
    variants = Object.keys(model.video_list).sort().map((key) => model.video_list[key]);
  }
  const duration = parseNumber(mapString(model, "video_duration", "duration"));
  const durationMs = Number.isFinite(duration) ? Math.trunc(duration * secondMs) : 0;
  let keyError = null;
  let addressError = null;
  let unsupported = 0;
  let unaddressed = 0;
  let choices = [];
  for (const variant of variants) {
    const meta = Object.assign({}, variant, nested(variant, "video_meta"));
    const codec = mapString(meta, "codec_type").toLowerCase();
    if (
      codec === "bytevc2" ||
      mapString(variant, "gear_des_key").toLowerCase().includes("bytevc2")
    ) {
      unsupported++;
      continue;
    }
    let addresses;
    try {
      addresses = mediaAddresses(variant, mapString(model, "key_seed"));
    } catch (error) {
      addressError = error;
      continue;
    }
    if (addresses.length === 0) {
      unaddressed++;
      continue;
    }
    const media = { referer: mediaReferer, durationMs };
    const encryption = Object.assign({}, variant, nested(variant, "encrypt_info"));
    const spade = mapString(encryption, "spade_a");
    if (
      spade !== "" ||
      encryption.encrypt === true ||
      mapString(encryption, "encryption_method") === "cenc-aes-ctr"
    ) {
      try {
        media.cencKey = contentKey(spade);
      } catch (error) {
        keyError = error;
        continue;
      }
    }
    let height = parseInteger(mapString(meta, "vheight"));
    if (Number.isNaN(height)) {
      height = 0;
    }
    const definitionMatch = mapString(meta, "definition").match(/[0-9]+/);
    const definition = definitionMatch ? parseInteger(definitionMatch[0]) : NaN;
    const width = parseInteger(mapString(meta, "vwidth"));
    if (definition > 0) {
      height = definition;
    } else if (width > 0 && (height === 0 || width < height)) {
      height = width;
    }
    media.quality = height;
    const score = height * 10 + (codec === "h264" || codec === "avc1" ? 1 : 0);
    for (const address of addresses) {
      choices.push({ media: Object.assign({}, media, { url: address }), score });
    }
  }
  if (choices.length > 0) {
    choices = stableSort(choices, (left, right) => left.score > right.score);
    return Object.assign({}, choices[0].media, { variants: choices.map((choice) => choice.media) });
  }
  if (keyError !== null) {
    throw new Error("红果 App 媒体密钥不可用: " + message(keyError));
  }
  if (addressError !== null) {
    throw new Error("红果 App 媒体地址不可用: " + message(addressError));
  }
  const noMedia = (detailText, extra) =>
    failure("红果 App 未返回兼容的媒体：" + detailText, Object.assign({ noCompatibleMedia: true }, extra));
  if (variants.length === 0) {
    throw noMedia("没有返回任何线路");
  }
  if (unsupported === 0) {
    throw noMedia("返回的线路都没有播放地址");
  }
  if (unaddressed === 0) {
    throw noMedia("已跳过不支持的编码", { unsupportedCodec: true });
  }
  throw noMedia("已跳过不支持的编码，其余线路没有播放地址", { unsupportedCodec: true });
}

function prepareVideoMedia(media) {
  const seen = new Set();
  let candidates = [];
  for (const candidate of [media].concat(media.variants || [])) {
    if (!candidate.url || seen.has(candidate.url)) continue;
    seen.add(candidate.url);
    const option = Object.assign({}, candidate);
    delete option.variants;
    candidates.push(option);
  }
  candidates = stableSort(candidates, (left, right) => (left.quality || 0) > (right.quality || 0));
  const deadline = Date.now() + mediaProbeBudgetMs;
  const rejected = new Set();
  const statuses = new Set();
  let attempts = 0;
  const allowedVodSuffixes = [".qznovelvod.com", ".fqnovelvod.com", ".douyinvod.com"];
  for (const candidate of candidates) {
    if (attempts >= mediaProbeLimit || remainingMs(deadline) <= 0) break;
    const address = parseAddress(candidate.url);
    if (
      address === null ||
      address.scheme !== "https" ||
      address.userInfo ||
      (address.port && address.port !== "443") ||
      !allowedVodSuffixes.some((suffix) => address.hostname.endsWith(suffix))
    ) {
      continue;
    }
    attempts++;
    const started = Date.now();
    let status = 0;
    let result = "unverified";
    try {
      const response = host.fetch({
        method: "GET",
        url: candidate.url,
        timeoutMs: Math.min(mediaProbeTimeoutMs, remainingMs(deadline)),
        limit: 64 * 1024,
        anyStatus: true,
        headers: {
          Range: "bytes=0-1023",
          "User-Agent": webUserAgent,
          Referer: candidate.referer || mediaReferer,
          Origin: mediaReferer.slice(0, -1),
          Accept: "*/*",
          "Accept-Language": "zh-CN,zh;q=0.9",
          "Sec-Fetch-Mode": "cors",
          "Sec-Fetch-Dest": "empty",
        },
      });
      status = response.status;
      if (status === 200 || status === 206) {
        const prefix = response.body.slice(0, 64);
        if (prefix.slice(4, 8) === "ftyp" || prefix.trimStart().startsWith("#EXTM3U")) {
          result = "ready";
        } else if (/^\s*(?:<!doctype\s+html|<html|\{)/i.test(prefix)) {
          result = "rejected";
        }
      } else if ([401, 403, 404, 410, 429, 451].includes(status) || status >= 500) {
        result = "rejected";
        statuses.add(status);
      }
    } catch (error) {
      if (error.backoff) result = "backoff";
    }
    host.log(
      host.source +
        ".media.probe " +
        JSON.stringify({
          host: address.hostname,
          status,
          result,
          durationMs: Date.now() - started,
          quality: candidate.quality || 0,
        })
    );
    if (result === "ready") {
      let variants = candidates.filter(
        (option) =>
          !rejected.has(option.url) && (option.quality || 0) <= (candidate.quality || 0)
      );
      variants = stableSort(variants, (left, right) => {
        if ((left.quality || 0) !== (right.quality || 0)) {
          return (left.quality || 0) > (right.quality || 0);
        }
        const leftAddress = parseAddress(left.url);
        const rightAddress = parseAddress(right.url);
        return (
          leftAddress !== null &&
          leftAddress.hostname === address.hostname &&
          (rightAddress === null || rightAddress.hostname !== address.hostname)
        );
      });
      const tail = variants.filter((option) => option !== candidate);
      return Object.assign({}, candidate, { variants: [candidate].concat(tail) });
    }
    if (result === "rejected" || result === "backoff") rejected.add(candidate.url);
  }
  const variants = candidates.filter((candidate) => !rejected.has(candidate.url));
  if (variants.length > 0) return Object.assign({}, variants[0], { variants });
  const detailText = statuses.size > 0 ? "（HTTP " + Array.from(statuses).join("/") + "）" : "";
  throw failure("红果视频地址暂时无法读取" + detailText + "，请重试以获取新地址", {
    directMessage: true,
  });
}

function decodeVideoModel(raw) {
  if (isRecord(raw)) {
    return raw;
  }
  if (typeof raw !== "string" || raw === "") {
    return null;
  }
  try {
    const parsed = parseJson(raw);
    if (isRecord(parsed)) {
      return parsed;
    }
  } catch (error) {}
  const decoded = decodeBase64Text(raw);
  if (decoded !== null && decoded !== "") {
    try {
      const parsed = parseJson(decoded);
      if (isRecord(parsed)) {
        return parsed;
      }
    } catch (error) {}
  }
  return undefined;
}

function resolveAppModelMedia(model) {
  if (
    isRecord(model.dynamic_video) &&
    (!model.video_list || Object.keys(model.video_list).length === 0)
  ) {
    return sdkFallbackMedia(model);
  }
  try {
    return selectAppMedia(model);
  } catch (error) {
    if (error && error.unsupportedCodec && model.fallback_api) {
      return sdkFallbackMedia(model, undefined, { compatibleCodec: true });
    }
    throw error;
  }
}

function fetchAppMedia(videoId, helper) {
  let lastError = null;
  const errors = [];

  try {
    const tabExtra = {
      video_id: videoId,
      video_id_type: "0",
      device_level: "1",
      need_all_video_definition: "1",
      need_mp4_align: "0",
      use_os_player: "0",
      video_platform: "1024",
      source: "0",
      from_video_id: "",
    };
    const result = appRequest("GET", paths.videoTab, tabExtra, null, { helper });
    let data = null;
    const root = nested(result, "data");
    if (isRecord(root)) {
      const modelData = nested(root, "video_model_data");
      if (isRecord(modelData) && isRecord(modelData[videoId])) {
        data = modelData[videoId];
      } else if (isRecord(root[videoId])) {
        data = root[videoId];
      } else if (isRecord(root.video_model) || anyList(root.video_list).length > 0) {
        data = root;
      }
    }
    if (!isEmptyRecord(data)) {
      let model = decodeVideoModel(data.video_model);
      if (isEmptyRecord(model) && anyList(data.video_list).length > 0) {
        model = {
          video_list: data.video_list,
          video_duration: data.video_duration,
          duration: data.duration,
        };
      }
      if (!isEmptyRecord(model)) {
        return resolveAppModelMedia(model);
      }
    }
    lastError = new Error("红果 App video_tab 未返回有效播放信息");
    errors.push("GET " + paths.videoTab + "：" + message(lastError));
  } catch (error) {
    lastError = error;
    errors.push("GET " + paths.videoTab + "：" + message(error));
  }

  const payload = {
    biz_param: {
      detail_page_version: 0,
      device_level: 1,
      disable_digg_stat: false,
      disable_video_relate_book: false,
      need_all_video_definition: true,
      need_mp4_align: false,
      use_os_player: false,
      use_server_dns: false,
      video_platform: 1024,
    },
    mixed_video_id_map: { "1004": [videoId] },
    dr_scene: "player",
  };
  for (const path of [paths.videoModel, paths.videoModelLegacy]) {
    try {
      const result = appRequest("POST", path, null, payload, { helper });
      const entries = nested(result, "data");
      const data = nested(isRecord(entries["1004"]) ? entries["1004"] : entries, videoId);
      if (isEmptyRecord(data)) {
        lastError = new Error("红果 App 未返回所请求的分集播放信息");
        errors.push("POST " + path + "：" + message(lastError));
        continue;
      }
      let model = decodeVideoModel(data.video_model);
      if (model === undefined) {
        throw new Error("红果 App 播放信息格式异常");
      }
      if (isEmptyRecord(model) && anyList(data.video_list).length > 0) {
        model = {
          video_list: data.video_list,
          video_duration: data.video_duration,
          duration: data.duration,
        };
      }
      return resolveAppModelMedia(model || {});
    } catch (error) {
      lastError = error;
      errors.push("POST " + path + "：" + message(error));
    }
  }

  throw failure(errors.join("；") || "红果 App 接口未返回有效数据", {
    noCompatibleMedia: lastError !== null && lastError.noCompatibleMedia === true,
    emptyResponse: lastError !== null && lastError.emptyResponse === true,
  });
}

function appMedia(videoId) {
  if (!numericId(videoId)) {
    throw new Error("红果视频 ID 无效");
  }
  let lastError;
  for (const helper of [false, true]) {
    try {
      return fetchAppMedia(videoId, helper);
    } catch (error) {
      if (!error.noCompatibleMedia) {
        throw error;
      }
      lastError = error;
    }
  }
  const [rejected] = deviceOf(currentState(), true);
  try {
    ensureDevice(true, rejected);
  } catch (rotateError) {
    throw new Error(message(lastError) + "；更换辅助设备也没有成功：" + message(rotateError));
  }
  return fetchAppMedia(videoId, true);
}

function parseIsoDurationMs(iso) {
  const match = /^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+(?:\.\d+)?)S)?$/i.exec(String(iso || "").trim());
  if (!match) {
    return 0;
  }
  const hours = match[1] ? Number(match[1]) : 0;
  const minutes = match[2] ? Number(match[2]) : 0;
  const seconds = match[3] ? Number(match[3]) : 0;
  return Math.trunc((hours * 3600 + minutes * 60 + seconds) * secondMs);
}

function webMedia(seriesId, videoId, pageUrl) {
  const targetUrl =
    httpAddress(pageUrl) && pageUrl.includes("hongguoduanju.com")
      ? pageUrl
      : siteBaseUrl + "/player/" + encodeURIComponent(seriesId) + "/" + encodeURIComponent(videoId);
  const body = fetchSiteText(targetUrl);
  const referer = siteBaseUrl + "/";
  const page = routerLoaderMap(
    parseRouterData(body),
    "player_(series_id)/(vid)/page",
    "player_(series_id)/page",
    "player_",
    "player_page"
  );
  if (page !== null && (mapString(page, "vid") === videoId || mapString(page, "series_id") === seriesId)) {
    const info = nested(page, "video_player_info");
    const addresses = mediaAddresses(info);
    if (addresses.length > 0) {
      const duration = parseNumber(mapString(info, "duration"));
      const durationMs = Number.isFinite(duration) ? Math.trunc(duration * secondMs) : 0;
      return {
        url: addresses[0],
        referer,
        durationMs,
        variants: addresses.map((address) => ({ url: address, referer, durationMs })),
      };
    }
  }
  for (const ld of extractJsonLdList(body)) {
    if (isRecord(ld) && ld["@type"] === "VideoObject" && typeof ld.contentUrl === "string") {
      const resolved = host.resolveUrl(siteBaseUrl + "/", ld.contentUrl.trim());
      if (httpAddress(resolved)) {
        const height = parseInteger(mapString(ld, "height"));
        const durationMs = parseIsoDurationMs(ld.duration);
        const media = { url: resolved, referer, durationMs };
        if (height > 0) {
          media.quality = height;
        }
        return Object.assign({}, media, { variants: [media] });
      }
    }
  }
  const tree = htmlTree(body);
  for (const node of htmlNodes(tree, (item) => item.tag === "video" || item.tag === "source")) {
    const src = htmlAttr(node, "src");
    if (src !== "") {
      const resolved = host.resolveUrl(siteBaseUrl + "/", src);
      if (httpAddress(resolved)) {
        return { url: resolved, referer, variants: [{ url: resolved, referer }] };
      }
    }
  }
  throw new Error("红果该集未提供公开播放地址，可能需要登录或 App 授权");
}

// ============================================================================
// Section 6b: App SDK Session & Signed Multi-Route Playback
// ============================================================================

function sdkFields(data) {
  const fields = {};
  let at = 0;
  const read = () => {
    let value = 0;
    let factor = 1;
    for (let count = 0; count < 8 && at < data.length; count++) {
      const byte = data[at++];
      value += (byte & 127) * factor;
      if (!Number.isSafeInteger(value)) break;
      if (byte < 128) return value;
      factor *= 128;
    }
    throw new Error("红果 SDK 返回的字段无效");
  };
  while (at < data.length) {
    const tag = read();
    const field = Math.floor(tag / 8);
    if (field === 0 || Object.prototype.hasOwnProperty.call(fields, field)) {
      throw new Error("红果 SDK 返回重复或无效字段");
    }
    if ((tag & 7) === 0) {
      fields[field] = read();
    } else if ((tag & 7) === 2) {
      const size = read();
      if (size > data.length - at) throw new Error("红果 SDK 返回的字段长度无效");
      fields[field] = data.slice(at, at + size);
      at += size;
    } else {
      throw new Error("红果 SDK 返回不支持的字段类型");
    }
  }
  return fields;
}

function sdkCrc16(data) {
  let value = 0;
  for (const byte of data) {
    value ^= byte << 8;
    for (let bit = 0; bit < 8; bit++) {
      value = ((value << 1) ^ ((value & 32768) !== 0 ? 0x1021 : 0)) & 65535;
    }
  }
  return value;
}

function sdkXtea(data, nonce, decrypt) {
  if (data.length % 8 !== 0 || nonce.length !== 4) {
    throw new Error("红果 SDK 加密分组无效");
  }
  const key = host.hexDecode("782399bdfacedead3230313030343034");
  const words = [0, 1, 2, 3].map((index) => readU32BE(key, index * 4));
  const rounds = 32 + 8 * (u32le(nonce, 0) % 5);
  const out = new Uint8Array(data.length);
  let previous = concatBytes(nonce, le32(0x20200427));
  const mix = (value, sum, index) =>
    ((((value << 4) ^ (value >>> 5)) + value) >>> 0) ^ ((sum + words[index & 3]) >>> 0);
  for (let offset = 0; offset < data.length; offset += 8) {
    const block = data.slice(offset, offset + 8);
    if (!decrypt) {
      for (let index = 0; index < 8; index++) block[index] ^= previous[index];
    }
    let left = readU32BE(block, 0);
    let right = readU32BE(block, 4);
    let sum = decrypt ? Math.imul(rounds, 0x9e3779b9) >>> 0 : 0;
    for (let round = 0; round < rounds; round++) {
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
    putUint32BE(out, offset, left);
    putUint32BE(out, offset + 4, right);
    if (decrypt) {
      for (let index = 0; index < 8; index++) out[offset + index] ^= previous[index];
      previous = data.slice(offset, offset + 8);
    } else {
      previous = out.slice(offset, offset + 8);
    }
  }
  return out;
}

const sdkCommonKeyHex = "6fda42c82dc6084103cb078972edb06fa33ceb7a623b8a9d045c773a8602486c";

function sdkEncodePacket(plain, now) {
  const compressed = zlibCompress(plain);
  compressed[1] = 1;
  const container = concatBytes(le32(plain.length), compressed);
  const padding = (8 - (container.length % 8)) & 7;
  const start = 1 + ((padding - 1) & 3);
  const end = start + container.length;
  const frame = new Uint8Array(container.length + 8 + padding);
  frame[0] = (host.randomBytes(1)[0] & 248) | padding;
  frame.set(container, start);
  const crc = sdkCrc16(container);
  const crcOffset = start >= 3 ? 1 : end;
  frame[crcOffset] = crc >>> 8;
  frame[crcOffset + 1] = crc & 255;
  const nonce = host.randomBytes(4);
  const encrypted = sdkXtea(frame, nonce, false);
  const outer = pad16(concatBytes([encrypted[0] ^ 3], encrypted, nonce));
  const key = host.hexDecode(sdkCommonKeyHex);
  const ciphertext = host.aesCbcEncrypt(key.slice(0, 16), key.slice(16), outer);
  const packet = [];
  varintField(packet, 1, 0x20200422 * 2);
  varintField(packet, 2, 2);
  varintField(packet, 3, 2);
  bytesField(packet, 4, ciphertext);
  varintField(packet, 5, now * 2);
  return new Uint8Array(packet);
}

function sdkDecodeToken(packet) {
  const fields = sdkFields(packet);
  if (fields[1] !== 0x20120312 * 2 || fields[2] !== 2 || !ArrayBuffer.isView(fields[6])) {
    const code =
      typeof fields[3] === "number"
        ? fields[3] % 2 === 0
          ? fields[3] / 2
          : -(fields[3] + 1) / 2
        : "unknown";
    throw failure("红果 SDK 未返回有效会话数据（" + code + "）", { sdkSessionRejected: true });
  }
  const key = host.hexDecode(sdkCommonKeyHex);
  const padded = host.aesCbcDecrypt(key.slice(0, 16), key.slice(16), fields[6]);
  const padding = padded[padded.length - 1];
  const validPad =
    padding >= 1 &&
    padding <= 16 &&
    padding <= padded.length &&
    padded.slice(-padding).every((byte) => byte === padding);
  if (!validPad) {
    throw new Error("红果 SDK 会话数据填充无效");
  }
  const outer = padded.slice(0, padded.length - padding);
  if (outer.length < 13 || (outer[0] ^ outer[1]) !== 3 || (outer.length - 5) % 8 !== 0) {
    throw new Error("红果 SDK 会话数据封装无效");
  }
  const frame = sdkXtea(outer.slice(1, -4), outer.slice(-4), true);
  const pad = frame[0] & 7;
  const start = 1 + ((pad - 1) & 3);
  const container = frame.slice(start, start + frame.length - 8 - pad);
  const expected = u32le(container, 0);
  if (container.length < 6 || expected > 64 * 1024) {
    throw new Error("红果 SDK 会话内容过大或无效");
  }
  const compressed = container.slice(4);
  const plain = zlibDecompress(compressed, expected);
  if (plain.length !== expected) {
    throw new Error("红果 SDK 会话内容长度无效");
  }
  const tokenFields = sdkFields(plain);
  const status = tokenFields[2] % 2 === 0 ? tokenFields[2] / 2 : -(tokenFields[2] + 1) / 2;
  const token = ArrayBuffer.isView(tokenFields[1]) ? host.utf8Decode(tokenFields[1]) : "";
  if ((status !== 200 && status !== 202) || token.length === 0 || token.length > 256) {
    throw new Error("红果 SDK 会话建立失败（" + status + "）");
  }
  return { token, status };
}

function sdkDevicePayload(profile, token) {
  const textFields = [
    1, 19, 20, 23, 28, 31, 32, 38, 39, 50, 53,
    93, 94, 95, 96, 109, 110, 111, 115, 135, 2000, 2001,
  ];
  const numberFields = [
    13, 29, 30, 36, 37, 41, 42, 43, 49, 51, 52, 56, 57, 58, 59, 60, 61, 62, 63,
    64, 66, 67, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84,
    85, 86, 87, 88, 97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 113, 114,
    116, 117, 118,
  ];
  const fields = textFields
    .map((field) => [field, "!notset!"])
    .concat(numberFields.map((field) => [field, -999999]), [
      [2, profile.device_brand],
      [3, profile.device_type],
      [5, "Android"],
      [6, profile.os_version],
      [7, profile.resolution],
      [8, parseInt(profile.dpi, 10)],
      [9, profile.rom_version],
      [12, "Asia/Shanghai,8"],
      [48, parseInt(profile.os_api, 10)],
    ])
    .sort((left, right) => left[0] - right[0]);
  return playbackV5Proto([
    [1, playbackV5Proto(fields)],
    [2, token || ""],
    [3, "android"],
    [4, "v04.10.03-ml-android"],
    [5, 0x040a0300],
    [6, "8662"],
    [7, profile.version_name],
    [8, profile.device_id],
    [11, -999999],
    [16, -999999],
    [17, "!notset!"],
  ]);
}

function sdkContext(session, profile, now, sdk) {
  if (!sdk && session.publicProfile) {
    session.sequence++;
    return {
      publicProfile: true,
      flags: new Uint8Array(8),
      counters: playbackV5Proto([
        [1, session.sequence],
        [2, 694367],
        [3, 694367],
        [5, 694367],
      ]),
    };
  }
  const flags = new Uint8Array(8);
  flags.set(le32(sdk ? 2 : 0x504));
  const device = playbackV5Proto([
    [1, 1],
    [2, 2],
    [3, "8662"],
    [4, profile.device_id],
    [5, session.nonce],
    [6, "!noperm!"],
    [12, "Asia/Shanghai,8"],
    [13, "zh_CN"],
    [22, profile.os_version],
    [25, session.started],
    [30, profile.device_type],
    [31, profile.device_brand],
    [32, profile.device_type],
    [34, "Xiaomi"],
  ]);
  session.sequence++;
  return {
    flags,
    token: session.token || "",
    counters: playbackV5Proto([
      [1, session.sequence],
      [2, 694367],
      [3, 694367],
      [5, 694367],
    ]),
    environment: playbackV5Proto([
      [1, sdk ? 1 : session.sequence],
      [6, "v04.10.03.04-bugfix"],
      [7, 1],
      [8, "seo_laxin_pc_android"],
      [12, device],
      [14, profile.version_name],
      [15, 2114],
      [19, now],
    ]),
    runtime: JSON.stringify({
      cmr: 16777216,
      cmr2: 16777216,
      vpn: 0,
      kd: 0,
      dyn: "",
      do: 0,
      tk: !!session.token,
    }),
  };
}

function sdkMP4FallbackUrl(value, options) {
  const codecType =
    options && options.codecType !== undefined ? String(options.codecType) : "";
  const dropEncodeTag = !!(options && options.dropEncodeTag);
  const fragment = value.indexOf("#");
  if (fragment >= 0) value = value.slice(0, fragment);
  const queryAt = value.indexOf("?");
  const base = queryAt >= 0 ? value.slice(0, queryAt) : value;
  const parts = queryAt >= 0 ? value.slice(queryAt + 1).split("&") : [];
  const query = [];
  let formatted = false;
  let coded = false;
  for (const part of parts) {
    if (part === "") continue;
    const equals = part.indexOf("=");
    const rawKey = equals >= 0 ? part.slice(0, equals) : part;
    let key = rawKey;
    try {
      key = decodeURIComponent(rawKey);
    } catch (error) {}
    if (key === "force_fids") continue;
    if (dropEncodeTag && key === "encode_user_tag") continue;
    if (key === "format_type") {
      if (!formatted) query.push("format_type=mp4");
      formatted = true;
    } else if (codecType !== "" && key === "codec_type") {
      if (!coded) query.push("codec_type=" + codecType);
      coded = true;
    } else {
      query.push(part);
    }
  }
  if (!formatted) query.push("format_type=mp4");
  if (codecType !== "" && !coded) query.push("codec_type=" + codecType);
  return base + "?" + query.join("&");
}

function sdkFallbackMediaOnce(model, fallback, address, deadline, options) {
  const url = sdkMP4FallbackUrl(fallback, options);
  const timeout = deadline ? Math.min(3500, remainingMs(deadline)) : appRequestTimeoutMs;
  if (timeout <= 0) throw new Error("红果备用播放入口请求超时");
  const response = host.fetch({
    method: "GET",
    url,
    timeoutMs: timeout,
    limit: responseLimit,
    anyStatus: true,
    headers: { "User-Agent": appUserAgent, Accept: "application/json" },
  });
  const logFields = {
    host: address.hostname,
    status: response.status,
    bodyLength: response.body.length,
  };
  if (options && options.codecType !== undefined) {
    logFields.codecType = String(options.codecType);
  }
  host.log(host.source + ".sdk.fallback " + JSON.stringify(logFields));
  if (response.status !== 200) {
    throw failure("红果备用播放入口 HTTP " + response.status, {
      sdkRouteNoRetry: [401, 403, 429, 451].includes(response.status),
    });
  }
  const result = parseJson(response.body);
  const topCode = appBusinessCode(result);
  if (topCode !== "" && topCode !== "0") {
    throw appBusinessFailure(result, "playback", { sdkRouteNoRetry: true });
  }
  const data = nested(result, "data");
  let videoInfo = data.video_info;
  if (typeof videoInfo === "string") {
    try {
      videoInfo = parseJson(videoInfo);
    } catch (error) {
      videoInfo = parseJson(decodeBase64Text(videoInfo) || "");
    }
  }
  for (const value of [data, videoInfo]) {
    const code = appBusinessCode(value);
    if (code !== "" && code !== "0") {
      throw appBusinessFailure(value, "playback", { sdkRouteNoRetry: true });
    }
  }
  const info = nested(videoInfo, "data");
  const originalDuration = parseNumber(mapString(model, "video_duration", "duration"));
  const duration = parseNumber(mapString(info, "video_duration", "duration"));
  const validDuration =
    Number.isFinite(originalDuration) &&
    Number.isFinite(duration) &&
    originalDuration > 0 &&
    duration > 0 &&
    Math.abs(originalDuration - duration) <= 0.5;
  if (
    !mapString(model, "video_id") ||
    mapString(info, "video_id") !== mapString(model, "video_id") ||
    !validDuration
  ) {
    throw new Error("红果备用片源编号或完整时长不匹配");
  }
  return selectAppMedia(info);
}

function sdkFallbackMedia(model, deadline, options) {
  let fallback = model.fallback_api;
  if (typeof fallback === "string") {
    try {
      fallback = parseJson(fallback);
    } catch (error) {}
  }
  if (isRecord(fallback)) fallback = mapString(fallback, "fallback_api");
  if (Array.isArray(fallback)) fallback = fallback[0];
  if (typeof fallback !== "string" || fallback.length > 8192) {
    throw new Error("红果未提供备用播放入口");
  }
  const address = host.parseUrl(fallback);
  if (
    address.scheme !== "https" ||
    address.hostname !== "vas-lf-x.snssdk.com" ||
    address.userInfo ||
    (address.port && address.port !== "443") ||
    !address.path.startsWith("/video/fplay/")
  ) {
    throw new Error("红果备用播放入口不受支持");
  }
  const compatibleOnly = !!(options && options.compatibleCodec);
  const attempts = compatibleOnly
    ? [{ codecType: "1" }, { codecType: "0", dropEncodeTag: true }]
    : [null, { codecType: "1" }, { codecType: "0", dropEncodeTag: true }];
  let lastError = null;
  for (let index = 0; index < attempts.length; index++) {
    try {
      return sdkFallbackMediaOnce(model, fallback, address, deadline, attempts[index]);
    } catch (error) {
      lastError = error;
      const retryable = compatibleOnly
        ? error && error.noCompatibleMedia
        : error && error.unsupportedCodec;
      if (!retryable || index === attempts.length - 1) throw error;
    }
  }
  throw lastError;
}

function sdkPlaybackPayload(videoId, route) {
  const biz =
    route.id === "sinfonline-single"
      ? { need_all_video_definition: true, video_platform: route.platform }
      : {
          detail_page_version: 0,
          device_level: 3,
          disable_digg_stat: false,
          need_all_video_definition: true,
          need_mp4_align: false,
          use_os_player: false,
          use_server_dns: false,
          video_platform: route.platform,
        };
  return route.single
    ? { biz_param: biz, content_type: 1, video_id: videoId }
    : { biz_param: biz, mixed_video_id_map: { "1004": [videoId] } };
}

function sdkExtractModel(result, videoId, single) {
  const code = appBusinessCode(result);
  if (code !== "" && code !== "0") {
    throw appBusinessFailure(result, "playback", {
      sdkSessionExpired: code === "100103",
      sdkRouteNoRetry: code !== "100103",
    });
  }
  const data = nested(result, "data");
  let entry = data;
  if (!single) {
    const entries = isRecord(data["1004"])
      ? data["1004"]
      : isRecord(data.video_model_data)
        ? data.video_model_data
        : data;
    entry = nested(entries, videoId);
  }
  let model = entry.video_model;
  if (typeof model === "string") {
    try {
      model = parseJson(model);
    } catch (error) {
      model = parseJson(decodeBase64Text(model) || "");
    }
  }
  if (!isRecord(model)) {
    throw new Error("红果 SDK 未返回所请求分集的播放模型");
  }
  return model;
}

function sdkRequest(session, profile, sdk, payload, route, deadline) {
  route = route || sdkModelRoutes[0];
  const base = sdk ? sdkOrigin + sdkTokenPath : route.url;
  const timeout = sdk
    ? appRequestTimeoutMs
    : deadline
      ? Math.min(3500, remainingMs(deadline))
      : appRequestTimeoutMs;
  if (timeout <= 0) throw new Error("红果播放接口请求超时");
  const videoId = sdk
    ? ""
    : payload.video_id || anyList(nested(payload, "mixed_video_id_map")["1004"])[0] || "";
  const ticket = host.reserve({ url: base });
  const now = Date.now();
  const body = sdk
    ? sdkEncodePacket(sdkDevicePayload(profile, session.token), now)
    : host.utf8Encode(JSON.stringify(payload));
  const query = Object.assign({}, profile);
  if (sdk) {
    Object.assign(query, {
      lc_id: "646637794",
      platform: "android",
      sdk_ver: "v04.10.03-ml-android",
      sdk_ver_code: String(0x040a0300),
      app_ver: profile.version_name,
      sdkid: "",
      subaid: "",
      did: profile.device_id,
      bd_did: "",
      client_type: "inhouse",
      region_type: "ml",
      mode: "2",
      full_update_version_code: profile.update_version_code,
    });
  }
  const prepared = signPlaybackV5(base, query, body, now, sdkContext(session, profile, now, sdk));
  const cookie = "install_id=" + profile.iid + "; store-region=cn; store-region-src=did";
  const fetchOptions = {
    method: "POST",
    url: prepared.url,
    ticket,
    body: sdk ? body : host.utf8Decode(body),
    binary: sdk,
    timeoutMs: timeout,
    limit: sdk ? 128 * 1024 : responseLimit,
    anyStatus: true,
    headers: Object.assign({}, prepared.headers, {
      "User-Agent": appUserAgent,
      Cookie: cookie,
      "X-SS-DP": "8662",
      "X-VC-Bdturing-Sdk-Version": "4.0.3.cn",
      "Content-Type": sdk ? "application/octet-stream" : "application/json; charset=utf-8",
      Accept: sdk ? "*/*" : "application/json; charset=utf-8,application/x-protobuf",
    }),
  };
  const response = host.fetch(fetchOptions);
  const binary = sdk
    ? response.body instanceof Uint8Array
      ? response.body
      : host.base64Decode(host.base64Encode(response.body))
    : null;
  const address = host.parseUrl(base);
  host.log(
    host.source +
      ".sdk.response " +
      JSON.stringify({
        host: address.hostname,
        path: address.path,
        status: response.status,
        bodyLength: sdk ? binary.length : response.body.length,
        videoId,
        profile: session.publicProfile ? "public" : "sdk",
      })
  );
  if (response.status !== 200) {
    throw failure("红果 SDK 接口 HTTP " + response.status, {
      sdkRouteNoRetry: [401, 403, 429, 451].includes(response.status),
    });
  }
  if (sdk) return sdkDecodeToken(binary);
  if (response.body.length === 0) {
    throw failure("红果 SDK 播放接口返回空响应，请重试以更新会话", { sdkSessionExpired: true });
  }
  const result = parseJson(response.body);
  const model = sdkExtractModel(result, videoId, route.single);
  if (
    isRecord(model.dynamic_video) &&
    (!model.video_list || Object.keys(model.video_list).length === 0)
  ) {
    return sdkFallbackMedia(model, deadline);
  }
  try {
    return selectAppMedia(model);
  } catch (error) {
    if (error && error.unsupportedCodec && model.fallback_api) {
      return sdkFallbackMedia(model, deadline, { compatibleCodec: true });
    }
    throw error;
  }
}

function sdkPlaybackMedia(session, profile, videoId) {
  const cacheKey = (session.publicProfile ? "sdk-public-route:" : "sdk-model-route:") + profile.device_id;
  const preferredId = cacheRead(cacheKey);
  const preferred = sdkModelRoutes.find((route) => route.id === preferredId);
  const routes = preferred
    ? [preferred].concat(sdkModelRoutes.filter((route) => route !== preferred))
    : sdkModelRoutes;
  const deadline = Date.now() + 20 * secondMs;
  const errors = [];
  let expired = false;
  for (const route of routes) {
    if (remainingMs(deadline) <= 0) break;
    try {
      const media = sdkRequest(
        session,
        profile,
        false,
        sdkPlaybackPayload(videoId, route),
        route,
        deadline
      );
      cacheWrite(cacheKey, route.id, sdkModelRouteTTL);
      if (errors.length > 0 || !preferred) {
        host.log(host.source + ".sdk.route.ready " + JSON.stringify({ route: route.id, videoId }));
      }
      return media;
    } catch (error) {
      if (route === preferred) host.cacheSet(cacheKey, null, 0);
      if (error.backoff || error.loginRequired || error.sdkRouteNoRetry) throw error;
      expired = expired || error.sdkSessionExpired === true;
      errors.push(route.id + "：" + message(error));
      host.log(host.source + ".sdk.route.failed " + JSON.stringify({ route: route.id, videoId }));
    }
  }
  throw failure("红果播放接口均未成功：" + errors.join("；"), { sdkSessionExpired: expired });
}

function sdkPlaybackProfile(state) {
  const [deviceId, installId] = deviceOf(state, false);
  if (!state.sdkCdid) {
    state.sdkCdid = uuidLike();
    writeState(state);
  }
  return Object.assign(appQuery(deviceId, installId), {
    cdid: state.sdkCdid,
    host_abi: "arm64-v8a",
    dragon_device_type: "phone",
    pv_player: "74532",
    compliance_status: "0",
    need_personal_recommend: "1",
    player_so_load: "1",
    is_android_pad_screen: "0",
    rom_version: "OS2.0",
    klink_egdi: "",
  });
}

function sdkPublicAppMedia(videoId) {
  ensureDevice(false, "");
  return host.exclusive(() => {
    const profile = sdkPlaybackProfile(readState());
    const cacheKey = "sdk-public-session:" + profile.device_id;
    const session = cacheRead(cacheKey) || { publicProfile: true, sequence: 0 };
    const media = sdkPlaybackMedia(session, profile, videoId);
    cacheWrite(cacheKey, session, sdkSessionTTL);
    return media;
  });
}

function sdkNativeAppMedia(videoId) {
  ensureDevice(false, "");
  return host.exclusive(() => {
    const state = readState();
    const profile = sdkPlaybackProfile(state);
    const cacheKey = "sdk-session:" + profile.device_id;
    let session = cacheRead(cacheKey);
    if (session === null) {
      for (let bootstrap = 0; bootstrap < 2; bootstrap++) {
        const rawNonce = host.base64Encode(host.randomBytes(18));
        session = {
          started: Date.now(),
          sequence: 0,
          nonce: rawNonce.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""),
          token: "",
        };
        try {
          for (let attempt = 0; attempt < 2; attempt++) {
            const result = sdkRequest(session, profile, true, null);
            session.token = result.token;
            host.log(host.source + ".sdk.session " + JSON.stringify({ status: result.status }));
            if (result.status === 200) break;
            if (attempt === 1) throw new Error("红果 SDK 会话尚未就绪，请稍后重试");
          }
          break;
        } catch (error) {
          if (!error.sdkSessionRejected || bootstrap === 1) throw error;
          host.log(host.source + ".sdk.session.retry");
        }
      }
    }
    try {
      const media = sdkPlaybackMedia(session, profile, videoId);
      cacheWrite(cacheKey, session, sdkSessionTTL);
      return media;
    } catch (error) {
      if (error.sdkSessionExpired) host.cacheSet(cacheKey, null, 0);
      throw error;
    }
  });
}

function sdkAppMedia(videoId) {
  let publicError;
  try {
    return sdkPublicAppMedia(videoId);
  } catch (error) {
    if (error.directMessage || error.backoff || error.loginRequired || error.sdkRouteNoRetry) {
      throw error;
    }
    publicError = error;
    host.log(host.source + ".sdk.profile.fallback");
  }
  try {
    return sdkNativeAppMedia(videoId);
  } catch (error) {
    if (error.directMessage) throw error;
    error.message = "兼容签名：" + message(publicError) + "；SDK 会话：" + message(error);
    throw error;
  }
}

function resolveVideoMedia(task) {
  const [source, rawSeriesId] = splitDramaId(task.dramaId);
  const seriesId = stripLegacySeriesPrefix(rawSeriesId);
  if (source !== host.source || seriesId === "") {
    throw new Error("红果章节缺少剧 ID，请刷新剧库后重新加入队列");
  }
  const videoId = extractSchemePayload(
    task.chapter && task.chapter.videoUrl,
    cencScheme,
    legacyCencScheme
  );
  if (videoId === "" || !numericId(seriesId)) {
    throw new Error("红果章节 ID 无效，请重新获取章节");
  }
  if (!numericId(videoId)) {
    return webMedia(seriesId, videoId, task.chapter.pageUrl || "");
  }
  host.log(host.source + ".playback.start " + JSON.stringify({ seriesId, videoId }));
  let nativeError;
  try {
    return prepareVideoMedia(appMedia(videoId));
  } catch (error) {
    nativeError = error;
  }
  if (nativeError.directMessage) throw nativeError;
  try {
    return prepareVideoMedia(sdkAppMedia(videoId));
  } catch (error) {
    if (error.directMessage) throw error;
    nativeError = joinErrors(nativeError, error);
  }
  try {
    return webMedia(seriesId, videoId, task.chapter.pageUrl || "");
  } catch (pageError) {
    const error = new Error(
      "红果 App 取流失败：" + message(nativeError) + "；网页备用取流失败：" + message(pageError)
    );
    host.log(
      host.source +
        ".playback.failed " +
        JSON.stringify({ seriesId, videoId, error: message(error) })
    );
    throw error;
  }
}

function resolveMedia(task) {
  const chapter = task.chapter || {};
  const videoUrl = String(chapter.videoUrl || "");
  if (videoUrl.startsWith(audioScheme) || videoUrl.startsWith(legacyAudioScheme)) {
    return resolveAudioMedia(task);
  }
  if (videoUrl.startsWith(cencScheme) || videoUrl.startsWith(legacyCencScheme)) {
    return resolveVideoMedia(task);
  }
  return host.finishMedia({
    url: videoUrl,
    referer: firstNonEmpty(chapter.referer, siteBaseUrl + "/"),
  });
}

// ============================================================================
// Section 7: Search, Seasons, Recommendations, Danmaku, Rankings, Audio & Exports
// ============================================================================

function fetchSuggestionRecords(query, count, deadline) {
  const timeout = Math.min(suggestionTimeoutMs, remainingMs(deadline));
  if (timeout <= 0) {
    throw timeoutError();
  }
  let response;
  try {
    response = host.fetch({
      method: "GET",
      url:
        siteBaseUrl +
        "/incent_resource/suggestion?" +
        encodeQuery({ app_id: "8662", query, count: String(count) }),
      limit: 256 * 1024,
      timeoutMs: timeout,
      followRedirects: true,
      headers: {
        "User-Agent": webUserAgent,
        Referer: siteBaseUrl + "/",
        Accept: "application/json",
        "Accept-Language": "zh-CN,zh;q=0.9",
      },
    });
  } catch (error) {
    if (error.oversized) {
      throw new Error("红果搜索联想响应过大");
    }
    throw error;
  }
  let result;
  try {
    result = parseJson(response.body);
  } catch (error) {
    result = null;
  }
  if (!isRecord(result)) {
    throw new Error("红果搜索联想未返回有效数据");
  }
  const items = Array.isArray(result.suggest_list)
    ? result.suggest_list
    : nested(result, "data").suggest_list;
  if (!Array.isArray(items)) {
    throw new Error("红果搜索联想未返回有效数据");
  }
  return items.filter(isRecord);
}

function fetchSearchNames(keyword, deadline) {
  const dramas = [];
  for (const record of fetchSuggestionRecords(keyword, searchNameCount, deadline)) {
    const videoData = isRecord(record.video_data) ? record.video_data : null;
    if (
      record.word_type !== "short_play_name" ||
      !numericId(mapString(videoData, "series_id_str", "series_id"))
    ) {
      continue;
    }
    const drama = dramaFromRow(
      { video_data: videoData, name: record.name, keyword: record.keyword },
      "短剧"
    );
    if (drama !== null && displayTitle(drama) !== drama.sourceId) {
      dramas.push(drama);
    }
  }
  return dramas;
}

function fetchSearchPage(keyword, page, deadline) {
  const offset = String((page - 1) * searchPageSize);
  const query = { query: keyword, offset, count: String(searchPageSize), tab_type: searchSeriesTab };
  if (page > 1) {
    query.passback = offset;
    const searchId = host.cacheGet("searchId:" + keyword);
    if (searchId !== null) {
      query.search_id = searchId;
    }
  }
  const result = appRequest("GET", paths.searchTab, query, null, { deadline });
  let tab = null;
  for (const item of anyList(result.search_tabs)) {
    if (mapString(item, "tab_type") === searchSeriesTab) {
      tab = item;
    }
  }
  if (tab === null) {
    throw new Error("红果搜索未返回有效结果");
  }
  const searchId = mapString(tab, "search_id");
  if (page === 1 && searchId !== "") {
    host.cacheSet("searchId:" + keyword, searchId, 30 * minuteMs);
  }
  const cells = anyList(tab.data);
  const items = [];
  const seen = new Set();
  for (const cell of cells) {
    for (const video of anyList(isRecord(cell) ? cell.video_data : null)) {
      const drama = dramaFromRow({ video_data: video }, "短剧");
      if (drama !== null && !seen.has(drama.id)) {
        seen.add(drama.id);
        items.push(drama);
      }
    }
  }
  if (cells.length > 0 && items.length === 0) {
    throw new Error("红果搜索结果中没有可识别的剧集");
  }
  return { items, hasMore: tab.has_more === true };
}

function mergeSearchDramas(dramas, batch) {
  const positions = new Map();
  dramas.forEach((drama, index) => positions.set(drama.id, index));
  for (const drama of batch) {
    if (!drama.id) {
      continue;
    }
    if (positions.has(drama.id)) {
      const index = positions.get(drama.id);
      dramas[index] = mergeDramaMetadata(dramas[index], drama);
    } else {
      positions.set(drama.id, dramas.length);
      dramas.push(drama);
    }
  }
  return dramas;
}

function titleSearchRank(title, query) {
  const words = query
    .normalize("NFKC")
    .split(/[\s\p{P}]+/u)
    .filter((word) => word !== "");
  query = searchText(query);
  title = searchText(title);
  if (title === query) {
    return 0;
  }
  if (title.startsWith(query)) {
    return 1;
  }
  if (title.includes(query)) {
    return 2;
  }
  const matches = words.filter((word) => title.includes(searchText(word))).length;
  return words.length > 0 && matches === words.length ? 3 : 4;
}

function parseSeason(title) {
  title = title.trim().normalize("NFKC");
  const match = seasonSuffixPattern.exec(title);
  if (!match) {
    return null;
  }
  const base = title.slice(0, match.index).replace(/[\s\p{P}]+$/u, "");
  const label = match[1];
  const unit = match[2];
  let number;
  if (/^[0-9]+$/.test(label)) {
    number = parseInt(label, 10);
  } else {
    const digits = {
      零: 0,
      〇: 0,
      一: 1,
      二: 2,
      两: 2,
      兩: 2,
      三: 3,
      四: 4,
      五: 5,
      六: 6,
      七: 7,
      八: 8,
      九: 9,
    };
    number = 0;
    if (!/[十百]/.test(label)) {
      for (const character of label) {
        if (!(character in digits)) {
          return null;
        }
        number = number * 10 + digits[character];
        if (number > seasonLimit) {
          return null;
        }
      }
    } else {
      let digit = 0;
      let previous = 1000;
      for (const character of label) {
        if (character in digits) {
          digit = digit * 10 + digits[character];
          continue;
        }
        const value = character === "百" ? 100 : 10;
        if (value >= previous || digit > 9) {
          return null;
        }
        number += Math.max(digit, 1) * value;
        digit = 0;
        previous = value;
      }
      number += digit;
    }
  }
  if (base === "" || number < 1 || number > seasonLimit) {
    return null;
  }
  return { base, number, unit, label };
}

function chineseSeason(number) {
  const digits = Array.from("零一二三四五六七八九");
  if (number < 10) {
    return digits[number];
  }
  if (number < 100) {
    let prefix = number >= 20 ? digits[Math.floor(number / 10)] : "";
    prefix += "十";
    if (number % 10 !== 0) {
      prefix += digits[number % 10];
    }
    return prefix;
  }
  let prefix = digits[Math.floor(number / 100)] + "百";
  const rest = number % 100;
  if (rest === 0) {
    return prefix;
  }
  if (rest < 10) {
    prefix += "零";
  } else if (rest < 20) {
    prefix += "一";
  }
  return prefix + chineseSeason(rest);
}

function addToSeries(series, drama) {
  const parsed = parseSeason(displayTitle(drama));
  let season = parsed === null ? 0 : parsed.number;
  if (season === 0 && searchText(displayTitle(drama)) === series.key) {
    season = 1;
  } else if (season === 0 || parsed.unit !== series.unit || searchText(parsed.base) !== series.key) {
    return false;
  }
  series.known.add(season);
  series.maximum = Math.max(series.maximum, season);
  if (parsed !== null && parsed.label !== "") {
    series.labels.set(season, parsed.label);
  }
  return true;
}

function seriesGroups(keyword, dramas) {
  if (parseSeason(keyword) !== null) {
    return [];
  }
  const query = searchText(keyword);
  const groups = [];
  const byKey = new Map();
  for (const drama of dramas) {
    const parsed = parseSeason(displayTitle(drama));
    if (parsed === null) {
      continue;
    }
    const key = searchText(parsed.base);
    if (!key.includes(query)) {
      continue;
    }
    const groupKey = key + ":" + parsed.unit;
    if (!byKey.has(groupKey)) {
      const series = {
        title: parsed.base,
        key,
        unit: parsed.unit,
        maximum: 0,
        known: new Set(),
        labels: new Map(),
      };
      byKey.set(groupKey, series);
      groups.push(series);
    }
  }
  let incomplete = [];
  for (const group of groups) {
    for (const drama of dramas) {
      addToSeries(group, drama);
    }
    if (group.known.size >= 2 && group.known.size < group.maximum) {
      incomplete.push(group);
    }
  }
  incomplete = stableSort(incomplete, (left, right) => {
    const leftRank = titleSearchRank(left.title, query);
    const rightRank = titleSearchRank(right.title, query);
    return leftRank !== rightRank ? leftRank < rightRank : left.known.size > right.known.size;
  });
  return incomplete;
}

function nextSeriesQuery(series, attempted) {
  for (let season = 1; season <= series.maximum; season++) {
    if (series.known.has(season)) {
      continue;
    }
    let nearest = 0;
    let distance = seasonLimit + 1;
    for (let known = 1; known <= series.maximum; known++) {
      const delta = Math.abs(known - season);
      if (series.labels.get(known) && delta < distance) {
        nearest = known;
        distance = delta;
      }
    }
    let labels = [chineseSeason(season), String(season)];
    if (/^[+-]?\d+$/.test(series.labels.get(nearest) || "")) {
      labels = [labels[1], labels[0]];
    }
    const queries = season === 1 ? [series.title] : [];
    for (const label of labels) {
      queries.push(series.title + "第" + label + series.unit);
    }
    for (const query of queries) {
      let valid = true;
      try {
        searchKeyword(query);
      } catch (error) {
        valid = false;
      }
      if (valid && !attempted.has(query)) {
        return query;
      }
    }
  }
  return "";
}

function completeSearchSeasons(keyword, entry, deadline) {
  const groups = seriesGroups(keyword, entry.items);
  if (groups.length === 0) {
    return false;
  }
  const budget = Math.min(searchSeasonTimeoutMs, remainingMs(deadline) - 100);
  if (budget <= 0) {
    return true;
  }
  const seasonDeadline = Date.now() + budget;
  const attempted = new Set([keyword]);
  let requests = 0;
  for (const group of groups) {
    while (requests < searchSeasonQueries) {
      const query = nextSeriesQuery(group, attempted);
      if (query === "") {
        break;
      }
      attempted.add(query);
      requests++;
      let names;
      try {
        names = fetchSearchNames(query, seasonDeadline);
      } catch (error) {
        return true;
      }
      const matches = names.filter((drama) => addToSeries(group, drama));
      if (matches.length > 0) {
        entry.items = mergeSearchDramas(entry.items, matches);
      }
    }
  }
  return groups.some((group) => group.known.size < group.maximum);
}

function fetchVideoSearch(keyword) {
  const deadline = Date.now() + searchTimeoutMs;
  let names = [];
  let namesError = null;
  try {
    names = fetchSearchNames(keyword, deadline);
  } catch (error) {
    namesError = error;
  }
  if (remainingMs(deadline) <= 0) {
    if (names.length > 0) {
      return { items: names, hasMore: false, warning: "搜索已到时限，已保留名称匹配结果，可重试" };
    }
    throw namesError || timeoutError();
  }
  let page = { items: [], hasMore: false };
  let pageError = null;
  try {
    page = fetchSearchPage(keyword, 1, Math.min(deadline, Date.now() + searchPageTimeoutMs));
  } catch (error) {
    pageError = error;
  }
  const noResults = page.items.length + names.length === 0;
  if ((pageError !== null && namesError !== null) || (noResults && (pageError !== null || namesError !== null))) {
    throw joinErrors(pageError, namesError);
  }
  const entry = {
    items: mergeSearchDramas(mergeSearchDramas([], page.items), names),
    hasMore: page.hasMore,
    warning: "",
  };
  const seasonsLimited = completeSearchSeasons(keyword, entry, deadline) || remainingMs(deadline) <= 0;
  entry.items = stableSort(entry.items, (left, right) => {
    const leftTitle = displayTitle(left);
    const rightTitle = displayTitle(right);
    const leftRank = titleSearchRank(leftTitle, keyword);
    const rightRank = titleSearchRank(rightTitle, keyword);
    if (leftRank !== rightRank) {
      return leftRank < rightRank;
    }
    const leftSeason = parseSeason(leftTitle);
    const rightSeason = parseSeason(rightTitle);
    const sameSeries =
      leftSeason !== null &&
      rightSeason !== null &&
      leftSeason.unit === rightSeason.unit &&
      searchText(leftSeason.base) === searchText(rightSeason.base);
    if (sameSeries) {
      return leftSeason.number < rightSeason.number;
    }
    return false;
  });
  if (pageError !== null) {
    entry.warning = "红果综合搜索暂不可用，已保留名称匹配结果，可重试";
  } else if (namesError !== null) {
    entry.warning = "红果名称检索暂不可用，结果可能缺少部分剧集，可重试";
  }
  if (seasonsLimited) {
    entry.warning += (entry.warning !== "" ? "；" : "") + "部分季数暂未补齐，已保留当前结果，可重试";
  }
  return entry;
}

function searchVideo(page, keyword) {
  if (page > 1) {
    return Object.assign(fetchSearchPage(keyword, page), { warning: "" });
  }
  const cached = cacheRead("search:" + keyword);
  if (cached !== null) {
    return cached;
  }
  const entry = fetchVideoSearch(keyword);
  if (entry.warning === "") {
    cacheWrite("search:" + keyword, entry, 5 * minuteMs);
  }
  return entry;
}

function search(page, query) {
  page = Math.max(page, 1);
  const keyword = searchKeyword(query);
  let audio = null;
  let audioError = null;
  try {
    audio = searchAudio(page, query, Date.now() + audioSearchTimeoutMs);
  } catch (error) {
    audioError = error;
  }
  let video = null;
  let videoError = null;
  try {
    video = searchVideo(page, keyword);
  } catch (error) {
    videoError = error;
  }
  if (video === null && audio === null) {
    throw videoError;
  }
  const warnings = [];
  if (video !== null && video.warning !== "") {
    warnings.push(video.warning);
  }
  if (videoError !== null) {
    warnings.push("红果短剧搜索暂不可用：" + message(videoError));
  }
  if (audioError !== null) {
    warnings.push("红果听书搜索暂不可用：" + message(audioError));
  }
  return {
    items: (video === null ? [] : video.items).concat(audio === null ? [] : audio.items),
    hasMore: (video !== null && video.hasMore) || (audio !== null && audio.hasMore),
    warning: warnings.join("；"),
  };
}

function suggestions(query) {
  const keyword = searchKeyword(query);
  const cached = cacheRead("suggest:" + keyword);
  if (cached !== null) {
    return cached;
  }
  const names = [];
  const seen = new Set();
  const records = fetchSuggestionRecords(keyword, suggestionLimit, Date.now() + suggestionTimeoutMs);
  for (const item of records) {
    let name;
    try {
      name = searchKeyword(typeof item.name === "string" ? item.name : "");
    } catch (error) {
      continue;
    }
    const key = name.toLowerCase();
    if (seen.has(key)) {
      continue;
    }
    seen.add(key);
    names.push(name);
    if (names.length === suggestionLimit) {
      break;
    }
  }
  cacheWrite("suggest:" + keyword, names, 2 * minuteMs);
  return names;
}

function searchScore(dramaId, title) {
  let keyword;
  try {
    keyword = searchKeyword(title);
  } catch (error) {
    return "";
  }
  try {
    const page = fetchSearchPage(keyword, 1, Date.now() + searchPageTimeoutMs);
    const targetId = stripLegacySeriesPrefix(splitDramaId(dramaId)[1] || dramaId);
    const found = page.items.find(
      (drama) =>
        drama.id === dramaId ||
        stripLegacySeriesPrefix(splitDramaId(drama.id)[1]) === targetId
    );
    return found ? found.score : "";
  } catch (error) {
    return "";
  }
}

function seasonPackBody(ids, fields) {
  return (
    '{"book_pack_channel":"inner_feed_detail","req_ids":[' +
    ids.join(",") +
    '],"req_fields":' +
    JSON.stringify(fields) +
    "}"
  );
}

function rememberCoverSeasons(sourceId, album) {
  const rawIds = anyList(album.album_series_ids);
  const ids = [];
  for (const value of rawIds) {
    const id = typeof value === "number" && Number.isSafeInteger(value) ? String(value) : value;
    if (!numericId(id) || ids.includes(id)) return null;
    ids.push(id);
  }
  if (ids.length > seriesSeasonLimit) return null;
  if (ids.length === 0) {
    const isZero =
      mapString(album, "album_id") === "0" &&
      mapString(album, "album_serial_count") === "0" &&
      mapString(album, "series_in_album_order") === "0";
    if (!isZero) return null;
    const info = { noAlbum: true };
    cacheWrite("cover-seasons:" + sourceId, info, coverSeasonCacheMs);
    return info;
  }
  if (!ids.includes(sourceId)) return null;
  const count = parseInteger(mapString(album, "album_serial_count"));
  const order = parseInteger(mapString(album, "series_in_album_order"));
  const complete = count === ids.length;
  for (const [index, id] of ids.entries()) {
    const number = id === sourceId && order > 0 && order <= seasonLimit ? order : index + 1;
    cacheWrite("cover-seasons:" + id, { number, count: ids.length, complete }, coverSeasonCacheMs);
  }
  return cacheRead("cover-seasons:" + sourceId);
}

function coverSeasonBadge(drama) {
  if (!numericId(drama.sourceId) || (drama.source && drama.source !== host.source)) {
    return drama;
  }
  const info = cacheRead("cover-seasons:" + drama.sourceId);
  const parsed = parseSeason(displayTitle(drama));
  const unit = parsed ? parsed.unit : "季";
  const number = (parsed && parsed.number) || (info && info.number) || 0;
  const labels = number > 0 ? ["第" + number + unit] : [];
  if (info && info.count > 0) {
    labels.push((info.complete && number <= info.count ? "共" : "已收录") + info.count + unit);
  } else if (labels.length === 0) {
    labels.push(info && info.noAlbum ? "未分季" : "季数待确认");
  }
  const previous = typeof drama.badge === "string" ? drama.badge.split("\n") : [];
  const badgeRe =
    /^(?:第[0-9]+[季部]|共[0-9]+[季部]|已收录[0-9]+[季部]|未分季|季数待确认)(?:\s*·[^\n]*)?$/;
  while (previous.length > 0 && badgeRe.test(previous[0].trim())) {
    previous.shift();
  }
  let original = previous.join("\n");
  if (!original) {
    const count = parseInteger(mapString(drama, "totalEpisode", "episodeCount", "episodes"));
    original = count > 0 ? "共 " + count + " 集" : mapString(drama, "remark");
  }
  return Object.assign({}, drama, { badge: labels.concat(original ? [original] : []).join("\n") });
}

function enrichCoverSeasons(dramas) {
  const pending = [];
  for (const drama of dramas) {
    const eligible =
      numericId(drama.sourceId) &&
      (!drama.source || drama.source === host.source) &&
      cacheRead("cover-seasons:" + drama.sourceId) === null &&
      !pending.includes(drama.sourceId);
    if (eligible) {
      pending.push(drama.sourceId);
    }
  }
  const deadline = Date.now() + coverSeasonTimeoutMs;
  for (
    let offset = 0;
    offset < pending.length && remainingMs(deadline) > 0;
    offset += seriesSeasonLimit
  ) {
    const ids = pending.slice(offset, offset + seriesSeasonLimit);
    let data;
    try {
      const fields = [
        "series_id",
        "album_id",
        "album_serial_count",
        "series_in_album_order",
        "album_series_ids",
      ];
      const result = appRequest("POST", paths.seriesPack, null, seasonPackBody(ids, fields), {
        deadline,
      });
      data = nested(result, "data");
    } catch (error) {
      for (const id of ids) {
        cacheWrite("cover-seasons:" + id, { unknown: true }, coverSeasonRetryMs);
      }
      host.log(host.source + ".cover.seasons.unavailable " + JSON.stringify({ count: ids.length }));
      break;
    }
    for (const id of ids) {
      const row = nested(data, id);
      const returnedId = mapString(nested(row, "base_info"), "series_id", "series_id_str");
      if (returnedId === id && isRecord(row.album_info) && rememberCoverSeasons(id, row.album_info)) {
        continue;
      }
      if (cacheRead("cover-seasons:" + id) === null) {
        cacheWrite("cover-seasons:" + id, { unknown: true }, coverSeasonRetryMs);
      }
    }
  }
  return dramas.map(coverSeasonBadge);
}

function coverSeasonPage(page) {
  return Object.assign({}, page, { items: enrichCoverSeasons(page.items) });
}

function coverSeasonDetail(sourceId) {
  const result = detail(sourceId);
  const drama = Object.assign({ sourceId: stripLegacySeriesPrefix(sourceId) }, result.drama);
  return Object.assign({}, result, { drama: enrichCoverSeasons([drama])[0] });
}

function seasonDrama(sourceId, deadline) {
  let entry;
  try {
    entry = appDetail(sourceId);
  } catch (error) {
    return null;
  }
  const drama = Object.assign({}, entry.drama);
  if (!drama.onlineDate && remainingMs(deadline) > 0) {
    try {
      const raw = fetchSiteText(siteBaseUrl + "/detail?series_id=" + queryEscape(sourceId));
      drama.onlineDate = parseSortDetail(raw, sourceId).onlineDate;
    } catch (error) {}
  }
  return drama;
}

function seasonPack(ids) {
  let result;
  try {
    const fields = [
      "series_id",
      "series_title",
      "series_cover",
      "series_intro",
      "episode_cnt",
      "series_status",
      "category_schema",
      "series_play_cnt",
      "publish_time",
    ];
    result = appRequest("POST", paths.seriesPack, null, seasonPackBody(ids, fields));
  } catch (error) {
    return {};
  }
  const dramas = {};
  for (const id of ids) {
    const row = nested(result, "data", id);
    const base = nested(row, "base_info");
    if (mapString(base, "series_id") !== id || mapString(base, "series_title") === "") {
      continue;
    }
    const fields = Object.assign({}, base, {
      series_play_cnt: nested(row, "stat_info").series_play_cnt,
    });
    const drama = dramaFromRow(fields, "短剧");
    if (drama !== null) {
      drama.onlineDate = timestampDate(mapString(base, "publish_time"));
      dramas[id] = drama;
    }
  }
  return dramas;
}

function seasons(sourceId) {
  if (isAudioSourceId(sourceId)) {
    return [];
  }
  const id = stripLegacySeriesPrefix(sourceId);
  if (!numericId(id) || BigInt(id) > 9223372036854775807n) {
    throw new Error("红果剧集 ID 无效");
  }
  const cached = cacheRead("seasons:" + id);
  if (cached !== null) {
    return cached;
  }
  const deadline = Date.now() + seasonTimeoutMs;
  const reqFields = [
    "album_id",
    "album_title",
    "album_serial_count",
    "series_in_album_order",
    "album_series_ids",
  ];
  const result = appRequest("POST", paths.seriesPack, null, seasonPackBody([id], reqFields), {
    deadline,
  });
  const ids = [];
  const album = nested(result, "data", id, "album_info");
  rememberCoverSeasons(id, album);
  for (const value of anyList(album.album_series_ids)) {
    const id = typeof value === "number" && Number.isInteger(value) ? String(value) : value;
    if (numericId(id)) {
      ids.push(id);
    }
  }
  if (ids.length < 2 || ids.length > seriesSeasonLimit) {
    return [];
  }
  const packed = seasonPack(ids);
  const found = [];
  ids.forEach((id, index) => {
    let drama = packed[id] || null;
    if (drama === null && remainingMs(deadline) > 0) {
      drama = seasonDrama(id, deadline);
    }
    if (drama !== null) {
      found.push({ number: index + 1, drama });
    }
  });
  if (found.length < 2) {
    return [];
  }
  if (found.length === ids.length) {
    for (const season of found) {
      cacheWrite("seasons:" + season.drama.sourceId, found, 30 * minuteMs);
    }
  }
  return found;
}

function recommendationError() {
  return new Error("推荐分类或分页参数无效，请重新获取");
}

function validateRecommendation(query) {
  const known =
    genres.some((genre) => genre.key === query.genre) ||
    recommendationFeeds.some((feed) => feed.key === query.genre);
  if (
    !known ||
    query.offset < 0 ||
    query.offset > 1000000 ||
    query.sessionId.length > 4096 ||
    /[\r\n\x00]/.test(query.sessionId) ||
    query.seen.length > 540 ||
    (query.cellId !== "" && !numericId(query.cellId)) ||
    (query.showType !== "" && !numericId(query.showType))
  ) {
    throw recommendationError();
  }
  for (const id of query.seen) {
    if (!numericId(stripSourcePrefix(id))) {
      throw new Error("推荐分页含无效剧集 ID");
    }
  }
}

function recommendationQuery(genre, cursor, seen) {
  const query = { genre, offset: 0, sessionId: "", cellId: "", showType: "", seen: [] };
  if (cursor !== null && cursor !== undefined) {
    if (!isRecord(cursor)) {
      throw recommendationError();
    }
    query.genre = "";
    for (const key of ["genre", "sessionId", "cellId", "showType"]) {
      if (cursor[key] !== undefined && cursor[key] !== null) {
        if (typeof cursor[key] !== "string") {
          throw recommendationError();
        }
        query[key] = cursor[key];
      }
    }
    if (cursor.offset !== undefined && cursor.offset !== null) {
      if (!Number.isInteger(cursor.offset)) {
        throw recommendationError();
      }
      query.offset = cursor.offset;
    }
    if (cursor.seen !== undefined && cursor.seen !== null) {
      if (!Array.isArray(cursor.seen) || cursor.seen.some((id) => typeof id !== "string")) {
        throw recommendationError();
      }
      query.seen = cursor.seen;
    }
    if (query.genre !== genre) {
      throw recommendationError();
    }
  }
  if (Array.isArray(seen)) {
    query.seen = seen;
  }
  validateRecommendation(query);
  return query;
}

function validRecommendation(genre, cursor) {
  recommendationQuery(genre, cursor, null);
  return null;
}

function fetchRecommendations(query) {
  const feed = recommendationFeeds.find((item) => item.key === query.genre);
  if (feed) {
    return feedRecommendations(query, feed.tabType, feed.bottomTab);
  }
  const genre = genres.find((item) => item.key === query.genre);
  const seen = new Set();
  const filterIds = [];
  for (const raw of query.seen) {
    const id = stripSourcePrefix(raw);
    if (!seen.has(id)) {
      filterIds.push(id);
      seen.add(id);
    }
  }
  const payload = catalogPayload(
    genre.scene,
    query.genre,
    query.offset,
    query.sessionId,
    [],
    filterIds.join(",")
  );
  const result = appRequest("POST", paths.landpage, null, payload);
  const data = nested(result, "data");
  const rows = data.video_data;
  const hasMore = data.has_more;
  const next = parseInteger(mapString(data, "next_offset"));
  if (!Array.isArray(rows) || typeof hasMore !== "boolean" || (hasMore && Number.isNaN(next))) {
    throw new Error("红果推荐数据格式异常，已保留上次位置");
  }
  const items = [];
  let validRows = 0;
  for (const row of rows) {
    const drama = dramaFromRow(row, genre.name);
    if (drama === null) {
      continue;
    }
    validRows++;
    if (!seen.has(drama.sourceId)) {
      seen.add(drama.sourceId);
      items.push(drama);
    }
  }
  if (rows.length > 0 && validRows === 0) {
    throw new Error("红果推荐未返回可识别的剧集");
  }
  if (hasMore && (next <= query.offset || next > 1000000 || items.length === 0)) {
    throw new Error("红果推荐分页未前进，可重试或重新获取");
  }
  let nextOffset = Number.isNaN(next) ? 0 : next;
  if (!hasMore && (nextOffset < query.offset || nextOffset > 1000000)) {
    nextOffset = query.offset;
  }
  const sessionId = mapString(data, "session_id");
  if (sessionId.length > 4096 || /[\r\n\x00]/.test(sessionId)) {
    throw new Error("红果推荐分页标记无效");
  }
  return { items, nextOffset, hasMore, sessionId, cellId: "", showType: "" };
}

function fetchCellPage(page, tabType, offset, helper) {
  const extra = {
    cell_id: page.cellId,
    change_type: "0",
    offset: String(offset),
    limit: "10",
    session_id: page.sessionId,
    tab_type: tabType,
    client_req_type: "2",
    show_type: page.showType,
  };
  const result = appRequest("GET", paths.bookmallCellChange, extra, null, { helper });
  const data = nested(result, "data");
  const hasMore = data.has_more;
  const next = parseInteger(mapString(data, "next_offset"));
  if (typeof hasMore !== "boolean" || (hasMore && (Number.isNaN(next) || next <= offset))) {
    throw new Error("红果推荐数据格式异常，已保留上次位置");
  }
  return {
    cards: anyList(nested(data, "cell_view").cell_data),
    next,
    hasMore,
    session: mapString(data, "session_id"),
  };
}

function feedRecommendations(query, tabType, bottomTab) {
  const seen = new Set(query.seen.map(stripSourcePrefix));
  const page = {
    items: [],
    nextOffset: query.offset,
    sessionId: query.sessionId,
    cellId: query.cellId,
    showType: query.showType,
    hasMore: true,
  };
  let validRows = 0;
  for (let attempt = 0; attempt < 3 && page.items.length === 0 && page.hasMore; attempt++) {
    let cards = [];
    if (page.cellId !== "") {
      const helperOffset = page.nextOffset + cellPageSize;
      const before = Object.assign({}, page);
      const primary = fetchCellPage(before, tabType, before.nextOffset, false);
      cards = primary.cards;
      page.hasMore = primary.hasMore;
      page.sessionId = firstNonEmpty(primary.session, page.sessionId);
      if (primary.hasMore) {
        page.nextOffset = primary.next;
      }
      if (primary.hasMore && primary.next === helperOffset) {
        let helperPage = null;
        try {
          helperPage = fetchCellPage(before, tabType, helperOffset, true);
        } catch (error) {}
        if (helperPage !== null) {
          cards = cards.concat(helperPage.cards);
          page.hasMore = helperPage.hasMore;
          if (helperPage.hasMore) {
            page.nextOffset = helperPage.next;
          }
        }
      }
    } else {
      const extra = { tab_type: tabType, offset: String(page.nextOffset), client_req_type: "1" };
      if (bottomTab !== "") {
        extra.bottom_tab_type = bottomTab;
        extra.landing_bottom_tab_type = bottomTab;
      }
      if (page.sessionId !== "") {
        extra.session_id = page.sessionId;
        extra.client_req_type = "2";
      }
      const result = appRequest("GET", paths.bookmallTab, extra, null);
      let tab = null;
      for (const item of anyList(nested(result, "data").tab_item)) {
        if (mapString(item, "tab_type") === tabType) {
          tab = item;
        }
      }
      if (tab === null) {
        throw new Error("红果推荐数据格式异常，已保留上次位置");
      }
      if (page.sessionId === "") {
        page.sessionId = mapString(tab, "session_id");
      }
      page.nextOffset++;
      for (const cell of anyList(tab.cell_data)) {
        cards = cards.concat(anyList(isRecord(cell) ? cell.cell_data : null));
        const id = mapString(cell, "cell_id");
        const offset = parseInteger(mapString(cell, "next_offset"));
        if (offset > 0 && mapString(cell, "show_type") === doubleColumnShowType && numericId(id)) {
          page.cellId = id;
          page.showType = doubleColumnShowType;
          page.nextOffset = offset;
        }
      }
    }
    for (const card of cards) {
      for (const video of anyList(isRecord(card) ? card.video_data : null)) {
        const row = isRecord(video) && !isEmptyRecord(video.video_detail) ? video.video_detail : video;
        const drama = dramaFromRow(row, "");
        if (drama === null) {
          continue;
        }
        validRows++;
        if (!seen.has(drama.sourceId)) {
          seen.add(drama.sourceId);
          page.items.push(drama);
        }
      }
    }
  }
  if (page.sessionId.length > 4096 || /[\r\n\x00]/.test(page.sessionId)) {
    throw new Error("红果推荐分页标记无效");
  }
  if (!page.hasMore) {
    return page;
  }
  if (validRows === 0) {
    throw new Error("红果推荐未返回可识别的剧集");
  }
  if (page.items.length === 0 || page.nextOffset > 1000000) {
    throw new Error("红果推荐分页未前进，可重试或重新获取");
  }
  return page;
}

function recommendations(genre, cursor, seen) {
  const query = recommendationQuery(genre, cursor, seen);
  const page = fetchRecommendations(query);
  return {
    items: page.items,
    cursor: {
      genre,
      offset: page.nextOffset,
      sessionId: page.sessionId || query.sessionId,
      cellId: page.cellId || "",
      showType: page.showType || "",
      seen: null,
    },
    hasMore: page.hasMore,
  };
}

function danmakuIds(task) {
  const [source, rawSeriesId] = splitDramaId(task.dramaId);
  const seriesId = stripLegacySeriesPrefix(rawSeriesId);
  const chapter = task.chapter || {};
  const videoId = extractSchemePayload(chapter.videoUrl, cencScheme, legacyCencScheme);
  if (source !== host.source || chapter.source !== host.source || videoId === "") {
    return null;
  }
  return numericId(seriesId) && numericId(videoId) ? { series: seriesId, video: videoId } : null;
}

function parseDanmaku(result, videoId, start, duration) {
  const data = nested(result, "data");
  const rows = data.data_list;
  const next = parseInteger(mapString(nested(data, "extra"), "next_query_danmaku_list_time"));
  if (!Array.isArray(rows) || Number.isNaN(next) || next <= start || next > danmakuMaxDurationMs) {
    throw new Error("红果弹幕时间段格式无效");
  }
  const page = {
    episodeId: videoId,
    items: [],
    startMs: start,
    nextMs: Math.min(next, duration),
    total: 0,
  };
  const rawCursor = mapString(nested(data, "common_list_info"), "cursor");
  if (rawCursor.length <= 8192) {
    try {
      const cursor = JSON.parse(rawCursor);
      if (isRecord(cursor) && Number.isInteger(cursor.danmaku_count) && cursor.danmaku_count >= 0) {
        page.total = cursor.danmaku_count;
      }
    } catch (error) {}
  }
  const seen = new Set();
  for (const row of rows) {
    const comment = nested(row, "comment");
    const common = nested(comment, "common");
    if (mapString(common, "group_id") !== videoId || mapString(common, "status") !== "1") {
      continue;
    }
    const position = parseInteger(mapString(nested(comment, "expand"), "offset_time"));
    let text = mapString(nested(common, "content"), "text")
      .replace(/[\p{Cc}\u2028\u2029]/gu, " ")
      .trim();
    const id = mapString(comment, "comment_id");
    const invalidItem =
      Number.isNaN(position) ||
      position < start ||
      position >= page.nextMs ||
      text === "" ||
      id === "" ||
      id.length > 120 ||
      seen.has(id);
    if (invalidItem) {
      continue;
    }
    const characters = Array.from(text);
    if (characters.length > 180) {
      text = characters.slice(0, 180).join("") + "…";
    }
    seen.add(id);
    page.items.push({ id, text, timeMs: position });
    if (page.items.length === 90) {
      break;
    }
  }
  page.items = stableSort(page.items, (left, right) => left.timeMs < right.timeMs);
  return page;
}

function danmaku(seriesId, videoId, start, duration) {
  if (
    !numericId(seriesId) ||
    !numericId(videoId) ||
    start < 0 ||
    duration <= start ||
    duration > danmakuMaxDurationMs
  ) {
    throw new Error("弹幕请求参数无效");
  }
  const key = "danmaku:" + seriesId + ":" + videoId + ":" + start + ":" + duration;
  const cached = cacheRead(key);
  if (cached !== null) {
    if (cached.error) {
      throw new Error(cached.error);
    }
    return cached.page;
  }
  const body = {
    comment_source: 601,
    server_channel: 1000,
    group_id: videoId,
    group_type: 30,
    comment_type: 20,
    sort: 1,
    count: 90,
    cursor: "",
    aid: 8662,
    compliance_status: 0,
    business_param: {
      book_id: seriesId,
      start_offset_time: start,
      playlet_item_duration: duration,
      need_danmaku_guide_type: [1, 3, 4, 2],
    },
  };
  let page;
  try {
    const result = appRequest(
      "POST",
      "/novel/commentapi/comment/list/" + videoId + "/v1/",
      null,
      body,
      { comment: true, background: true }
    );
    page = parseDanmaku(result, videoId, start, duration);
  } catch (error) {
    cacheWrite(key, { error: message(error) }, 15 * secondMs);
    throw error;
  }
  cacheWrite(key, { page }, 5 * minuteMs);
  return page;
}

function devices(register) {
  if (register) {
    host.cacheSet("registerPause", null, 0);
    for (const helper of [false, true]) {
      ensureDevice(helper, "");
    }
  }
  const state = currentState();
  return deviceOf(state, false)[2] && deviceOf(state, true)[2];
}

function rankingIncomplete() {
  return failure("红果榜单数据尚未完整返回，请稍后重试", { incomplete: true });
}

function rankingFormat() {
  return new Error("红果榜单格式或分页已变化，请稍后重试");
}

function siteHost(parsed) {
  return (
    parsed.host === "" ||
    parsed.hostname === "hongguoduanju.com" ||
    parsed.hostname === "www.hongguoduanju.com"
  );
}

function rankingUrlPage(address, board) {
  const parsed = parseAddress(address);
  if (
    parsed === null ||
    parsed.userInfo ||
    parsed.path.replace(/\/+$/, "") !== "/rank/" + board.path ||
    !siteHost(parsed)
  ) {
    return 0;
  }
  const value = queryValue(parsed.query, "page");
  if (value === "") {
    return 1;
  }
  const page = parseInteger(value);
  return page >= 1 && page <= 500 ? page : 0;
}

function rankingDramaId(address) {
  const parsed = parseAddress(address);
  if (parsed === null || parsed.userInfo || parsed.path !== "/detail" || !siteHost(parsed)) {
    return "";
  }
  const id = queryValue(parsed.query, "series_id");
  return numericId(id) ? id : "";
}

function stringField(value) {
  return value === undefined || value === null ? "" : typeof value === "string" ? value : undefined;
}

function integerField(value) {
  return value === undefined || value === null ? 0 : Number.isInteger(value) ? value : undefined;
}

function rankingContent(value) {
  const empty = { success: false, rows: null, page: 0, totalPages: 0 };
  if (value === null || value === undefined) {
    return empty;
  }
  if (!isRecord(value)) {
    return null;
  }
  if (value.isSuccess !== undefined && value.isSuccess !== null && typeof value.isSuccess !== "boolean") {
    return null;
  }
  const content = { success: value.isSuccess === true, rows: null, page: 0, totalPages: 0 };
  if (value.rankList !== undefined && value.rankList !== null) {
    if (!Array.isArray(value.rankList)) {
      return null;
    }
    content.rows = [];
    for (const raw of value.rankList) {
      const row = raw === null ? {} : raw;
      if (!isRecord(row)) {
        return null;
      }
      const parsed = {
        id: stringField(row.id),
        seriesId: stringField(row.seriesId),
        rank: integerField(row.rank),
        title: stringField(row.title),
        heat: stringField(row.heatText),
        score: stringField(row.scoreText),
        description: stringField(row.description),
        episodeCount: integerField(row.episodeCount),
        cover: row.cover,
        tags: null,
      };
      if (Object.keys(parsed).some((key) => parsed[key] === undefined && key !== "cover")) {
        return null;
      }
      if (row.tags !== undefined && row.tags !== null) {
        if (!Array.isArray(row.tags) || row.tags.some((tag) => tag !== null && typeof tag !== "string")) {
          return null;
        }
        parsed.tags = row.tags.map((tag) => (tag === null ? "" : tag));
      }
      content.rows.push(parsed);
    }
  }
  if (value.pagination !== undefined && value.pagination !== null) {
    if (!isRecord(value.pagination)) {
      return null;
    }
    content.page = integerField(value.pagination.pageNum);
    content.totalPages = integerField(value.pagination.totalPages);
    if (content.page === undefined || content.totalPages === undefined) {
      return null;
    }
  }
  return content;
}

function scriptTags(body) {
  return body.match(/<script\b[^>]*>/gi) || [];
}

function parseMergeLoader(body, loaderKey) {
  for (const tag of scriptTags(body)) {
    const fnName = extractAttr(tag, "data-fn-name");
    const src = extractAttr(tag, "data-script-src");
    if (fnName !== "mergeLoaderData" || src !== "modern-run-window-fn") {
      continue;
    }
    let args;
    try {
      args = JSON.parse(extractAttr(tag, "data-fn-args"));
    } catch (error) {
      continue;
    }
    const validArgs =
      Array.isArray(args) &&
      args.length === 2 &&
      args[0] === loaderKey &&
      Array.isArray(args[1]) &&
      !args[1].some((field) => field !== null && !isRecord(field));
    if (!validArgs) {
      continue;
    }
    for (const field of args[1]) {
      if (!isRecord(field) || field.key !== "content" || field.routerDataFnName !== "p") {
        continue;
      }
      const fieldArgs = field.routerDataFnArgs;
      if (!Array.isArray(fieldArgs) || fieldArgs.length !== 1 || typeof fieldArgs[0] !== "string") {
        return { content: rankingContent(null), found: true };
      }
      let content;
      try {
        content = rankingContent(parseJson(fieldArgs[0]));
      } catch (error) {
        content = null;
      }
      return { content: content || rankingContent(null), found: true };
    }
  }
  return { content: null, found: false };
}

function htmlTree(body) {
  const root = host.parseHtml(body);
  const pending = [root];
  while (pending.length > 0) {
    const node = pending.pop();
    for (const child of node.children || []) {
      child.parent = node;
      pending.push(child);
    }
  }
  return root;
}

function htmlNodes(root, match) {
  const found = [];
  const pending = [root];
  while (pending.length > 0) {
    const node = pending.pop();
    if (match(node)) {
      found.push(node);
    }
    const children = node.children || [];
    for (let index = children.length - 1; index >= 0; index--) {
      pending.push(children[index]);
    }
  }
  return found;
}

function isTextNode(node) {
  return node.tag === undefined && typeof node.text === "string";
}

function htmlAttr(node, name) {
  return node && node.attrs && typeof node.attrs[name] === "string" ? node.attrs[name] : "";
}

function htmlText(root) {
  const parts = [];
  for (const node of htmlNodes(root, isTextNode)) {
    if (node.parent && (node.parent.tag === "script" || node.parent.tag === "style")) {
      continue;
    }
    parts.push(node.text);
  }
  return parts
    .join(" ")
    .split(/\s+/)
    .filter((part) => part !== "")
    .join(" ");
}

function rankingJsonLd(body, board, page) {
  for (const value of extractJsonLdList(body)) {
    if (
      !isRecord(value) ||
      value["@type"] !== "ItemList" ||
      typeof value.url !== "string" ||
      !Array.isArray(value.itemListElement)
    ) {
      continue;
    }
    const rows = value.itemListElement;
    const invalidRow = rows.some(
      (row) =>
        !isRecord(row) ||
        integerField(row.position) === undefined ||
        stringField(row.name) === undefined ||
        stringField(row.url) === undefined
    );
    if (invalidRow || rankingUrlPage(value.url, board) !== page || rows.length === 0 || rows.length > 20) {
      continue;
    }
    return rows.map((row) => {
      const id = rankingDramaId(stringField(row.url));
      const title = stringField(row.name).trim();
      const drama = {
        id: host.dramaId(id),
        source: host.source,
        sourceId: id,
        title,
        name: title,
        channelName: "红果",
      };
      const cover = coverAddress(coverPathFromAny(row.image));
      if (cover !== "") {
        drama.cover = cover;
        drama.coverUrl = cover;
      }
      return { rank: integerField(row.position), drama };
    });
  }
  return null;
}

function rankingArticle(article) {
  const label = htmlAttr(article, "aria-labelledby");
  const id = label.slice("rank-title-".length);
  if (!numericId(id)) {
    return null;
  }
  const headings = htmlNodes(
    article,
    (node) => (node.tag === "h2" || node.tag === "h3") && htmlAttr(node, "id") === label
  );
  if (headings.length !== 1 || !headings[0].parent || rankingDramaId(htmlAttr(headings[0].parent, "href")) !== id) {
    return null;
  }
  const title = htmlText(headings[0]);
  if (title === "" || runeCount(title) > 200) {
    return null;
  }
  const drama = {
    id: host.dramaId(id),
    source: host.source,
    sourceId: id,
    title,
    name: title,
    channelName: "红果",
  };
  let rank = 0;
  for (const link of htmlNodes(article, (node) => node.tag === "a" && htmlAttr(node, "aria-label").startsWith("查看"))) {
    if (rankingDramaId(htmlAttr(link, "href")) !== id) {
      return null;
    }
    const value = parseInteger(htmlText(link));
    if (value > 0 && (rank === 0 || rank === value)) {
      rank = value;
    }
    for (const image of htmlNodes(link, (node) => node.tag === "img")) {
      const cover = coverAddress(htmlAttr(image, "src"));
      if (cover !== "") {
        drama.cover = cover;
        drama.coverUrl = cover;
        break;
      }
    }
  }
  for (const node of htmlNodes(article, isTextNode)) {
    const text = node.text.trim();
    if (rankingMetricPattern.test(text)) {
      drama.heat = text;
    }
    if (text.startsWith("评分")) {
      drama.score = text.slice(2).trim();
    }
  }
  for (const paragraph of htmlNodes(article, (node) => node.tag === "p")) {
    const children = paragraph.children || [];
    const tags = [];
    for (const child of children) {
      if (child.tag === "span" && child.children && child.children.length === 1 && isTextNode(child.children[0])) {
        const value = htmlText(child);
        if (value !== "" && runeCount(value) <= 20 && !value.includes("热度")) {
          tags.push(value);
        }
      }
    }
    if (tags.length > 0) {
      drama.tags = tags;
      drama.categoryName = tags[0];
    } else if (children.length === 1 && isTextNode(children[0])) {
      drama.desc = htmlText(paragraph);
      drama.intro = drama.desc;
    }
  }
  return rank > 0 ? { rank, drama, metric: drama.heat || "" } : null;
}

function parseRankingDocument(body, boardId, board, page, loader) {
  if (body.length > 4 * 1024 * 1024) {
    throw rankingFormat();
  }
  let document;
  try {
    document = htmlTree(body);
  } catch (error) {
    throw rankingIncomplete();
  }
  let identified = !isEmptyRecord(loader);
  for (const node of htmlNodes(document, (item) => item.tag === "link" && htmlAttr(item, "rel") === "canonical")) {
    if (rankingUrlPage(htmlAttr(node, "href"), board) !== page) {
      throw rankingFormat();
    }
    identified = true;
  }
  if (!identified) {
    throw rankingIncomplete();
  }
  const pagination = htmlNodes(
    document,
    (node) => node.tag === "nav" && htmlAttr(node, "aria-label") === "榜单分页"
  );
  if (pagination.length !== 1) {
    throw rankingIncomplete();
  }
  const current = htmlNodes(pagination[0], (node) => htmlAttr(node, "aria-current") === "page");
  if (current.length !== 1 || htmlText(current[0]) !== String(page)) {
    throw rankingFormat();
  }
  const result = {
    boardId,
    page,
    items: [],
    hasMore: false,
    totalPages: 0,
    updatedText: mapString(loader, "updatedText"),
  };
  let maximumPage = page;
  for (const link of htmlNodes(pagination[0], (node) => node.tag === "a")) {
    const actual = rankingUrlPage(htmlAttr(link, "href"), board);
    if (actual === 0) {
      throw rankingFormat();
    }
    maximumPage = Math.max(maximumPage, actual);
    if (htmlAttr(link, "rel") === "next") {
      if (actual !== page + 1) {
        throw rankingFormat();
      }
      result.hasMore = true;
    }
  }
  if (!result.hasMore) {
    if (maximumPage !== page) {
      throw rankingFormat();
    }
    result.totalPages = page;
  }
  const linked = rankingJsonLd(body, board, page);
  if (linked !== null) {
    result.items = linked;
  } else {
    for (const list of htmlNodes(document, (node) => node.tag === "ol" && htmlAttr(node, "aria-label") !== "")) {
      const articles = htmlNodes(
        list,
        (node) => node.tag === "article" && htmlAttr(node, "aria-labelledby").startsWith("rank-title-")
      );
      if (articles.length === 0) {
        continue;
      }
      if (result.items.length !== 0 || articles.length > 20) {
        throw rankingFormat();
      }
      for (const article of articles) {
        const item = rankingArticle(article);
        if (item === null) {
          throw rankingIncomplete();
        }
        result.items.push(item);
      }
    }
  }
  if (result.items.length === 0) {
    throw rankingIncomplete();
  }
  const seen = new Set();
  let previous = (page - 1) * 20;
  for (const item of result.items) {
    const bad =
      !numericId(item.drama.sourceId) ||
      item.drama.title === "" ||
      item.rank <= previous ||
      item.rank > page * 20 ||
      seen.has(item.drama.sourceId);
    if (bad) {
      throw rankingFormat();
    }
    seen.add(item.drama.sourceId);
    previous = item.rank;
  }
  if (result.hasMore && result.items.length !== 20) {
    throw rankingIncomplete();
  }
  return result;
}

function parseRanking(body, boardId, board, page) {
  const loaderKey = "rank_" + board.path + "/page";
  const loader = nested(parseRouterData(body), "loaderData", loaderKey);
  if (!isEmptyRecord(loader) && (mapString(loader, "rankKey") !== board.upstreamKey || mapString(loader, "pageNum") !== String(page))) {
    throw rankingFormat();
  }
  let content = null;
  if (!isEmptyRecord(loader.content)) {
    content = rankingContent(loader.content);
    if (content === null) {
      throw rankingFormat();
    }
  } else {
    const merged = parseMergeLoader(body, loaderKey);
    if (merged.found) {
      content = merged.content;
    } else {
      for (const tag of scriptTags(body)) {
        if (extractAttr(tag, "data-fn-name") !== "r" || extractAttr(tag, "data-script-src") !== "modern-run-router-data-fn") {
          continue;
        }
        let args;
        try {
          args = parseJson(extractAttr(tag, "data-fn-args"));
        } catch (error) {
          continue;
        }
        if (!Array.isArray(args) || args.length !== 3 || args[0] !== loaderKey || args[1] !== "content") {
          continue;
        }
        content = rankingContent(args[2]);
        if (content === null) {
          throw rankingFormat();
        }
        break;
      }
    }
  }
  if (content === null || !content.success || content.rows === null) {
    return parseRankingDocument(body, boardId, board, page, loader);
  }
  if (content.page !== page || content.totalPages < page || content.totalPages > 500) {
    throw rankingFormat();
  }
  const result = {
    boardId,
    page,
    items: [],
    totalPages: content.totalPages,
    hasMore: page < content.totalPages,
    updatedText: mapString(loader, "updatedText"),
  };
  const seen = new Set();
  let previous = (page - 1) * 20;
  for (const row of content.rows) {
    const id = firstNonEmpty(row.seriesId, row.id);
    const bad =
      !numericId(id) ||
      (row.id !== "" && row.seriesId !== "" && row.id !== row.seriesId) ||
      row.title.trim() === "" ||
      row.rank <= previous ||
      row.rank > page * 20 ||
      seen.has(id);
    if (bad) {
      throw rankingFormat();
    }
    seen.add(id);
    previous = row.rank;
    const drama = {
      id: host.dramaId(id),
      source: host.source,
      sourceId: id,
      title: row.title,
      name: row.title,
      desc: row.description,
      intro: row.description,
      tags: row.tags,
      heat: row.heat,
      score: row.score.replace(/^评分/, ""),
      channelName: "红果",
    };
    const cover = coverAddress(coverPathFromAny(row.cover));
    if (cover !== "") {
      drama.cover = cover;
      drama.coverUrl = cover;
    }
    if (row.tags !== null && row.tags.length > 0) {
      drama.categoryName = row.tags[0];
    }
    if (row.episodeCount > 0) {
      drama.totalEpisode = row.episodeCount;
      drama.episodeCount = row.episodeCount;
    }
    result.items.push({ rank: row.rank, drama, metric: row.heat });
  }
  if (result.items.length === 0 && result.hasMore) {
    throw rankingFormat();
  }
  return result;
}

function rankingPage(boardId, page) {
  const board = rankingBoards[boardId];
  if (!board) {
    throw new Error("未知的红果榜单");
  }
  const deadline = Date.now() + rankingTimeoutMs;
  let lastError = null;
  for (let attempt = 0; attempt < 3; attempt++) {
    if (attempt > 0) {
      const wait = attempt * attempt * 300;
      if (remainingMs(deadline) <= wait) {
        throw lastError;
      }
      host.sleep(wait);
    }
    const address = siteBaseUrl + "/rank/" + board.path + (page > 1 ? "?page=" + page : "");
    const body = fetchSiteText(address, attempt > 0);
    try {
      return parseRanking(body, boardId, board, page);
    } catch (error) {
      if (!error.incomplete) {
        throw error;
      }
      lastError = error;
    }
  }
  throw lastError;
}

function parseSortDetail(body, id) {
  const loader = routerLoaderMap(parseRouterData(body), "detail_page", "detail_");
  const row = nested(loader, "seriesDetail");
  if (mapString(row, "series_id", "series_id_str") !== id || mapString(row, "series_name", "series_title") === "") {
    throw new Error("红果网页详情与请求剧集不符");
  }
  const social = nested(loader, "seriesSocialInfo");
  const patch = dramaFromRow(row, "") || {};
  patch.title = mapString(row, "series_name", "series_title");
  patch.name = patch.title;
  patch.onlineDate = timestampDate(mapString(row, "first_visible_time"));
  if (!patch.score) {
    patch.score = nativeScore(mapString(social, "rating"));
  }
  const cover = coverAddress(mapString(row, "series_cover", "cover"));
  if (cover !== "") {
    patch.cover = cover;
    patch.coverUrl = cover;
  }
  return patch;
}

function coverAddressFor(drama, id) {
  if (isAudioSourceId(id)) {
    const bookId = parseAudioBookId(id);
    if (!numericId(bookId)) {
      throw new Error("无效的红果听书 ID");
    }
    const result = appRequest("GET", paths.audioDetail, { book_id: bookId }, null);
    const detailData = nested(result, "data");
    return coverAddress(
      firstNonEmpty(
        mapString(detailData, "audio_thumb_url_hd", "audio_thumb_url"),
        mapString(detailData, "thumb_url", "horiz_thumb_url")
      )
    );
  }
  const seriesId = stripLegacySeriesPrefix(id);
  if (!numericId(seriesId)) {
    throw new Error("无效的红果剧集 ID");
  }
  const result = appRequest("POST", paths.videoDetail, null, { series_id: seriesId });
  const row = nested(result, "data", "video_data");
  if (mapString(row, "series_id_str", "series_id") !== seriesId) {
    throw new Error("红果详情与请求剧集不符");
  }
  return coverAddress(mapString(row, "series_cover", "cover"));
}

function needsExtraMetadata(drama) {
  if (isAudioSourceId(String(drama.sourceId || ""))) {
    return false;
  }
  return !drama.onlineDate || !drama.score;
}

function extraMetadata(drama, id) {
  if (isAudioSourceId(id)) {
    return null;
  }
  const seriesId = stripLegacySeriesPrefix(id);
  if (!numericId(seriesId)) {
    throw new Error("红果剧集 ID 无效");
  }
  let patch = null;
  if (!drama.onlineDate) {
    const raw = parseSortDetail(
      fetchSiteText(siteBaseUrl + "/detail?series_id=" + queryEscape(seriesId)),
      seriesId
    );
    if (raw.id === drama.id || raw.id === host.dramaId(seriesId)) {
      patch = Object.assign({}, raw, { id: drama.id });
    }
  }
  if (!drama.score && !(patch !== null && nativeScore(patch.score) !== "")) {
    const score = searchScore(drama.id, drama.title);
    if (score !== "") {
      patch = patch || { id: drama.id };
      patch.score = score;
    }
  }
  return patch;
}

function catalogState() {
  return currentState();
}

function restoredCursor(raw) {
  if (!isRecord(raw)) {
    return null;
  }
  const cursor = emptyCursor();
  for (const key of ["sessionId", "lastId", "pageSignature", "updatedAt"]) {
    if (raw[key] !== undefined && raw[key] !== null) {
      if (typeof raw[key] !== "string") {
        return null;
      }
      cursor[key] = raw[key];
    }
  }
  for (const key of ["initialized", "exhausted"]) {
    if (raw[key] !== undefined && raw[key] !== null) {
      if (typeof raw[key] !== "boolean") {
        return null;
      }
      cursor[key] = raw[key];
    }
  }
  if (raw.offset !== undefined && raw.offset !== null) {
    if (!Number.isInteger(raw.offset)) {
      return null;
    }
    cursor.offset = raw.offset;
  }
  return cursor;
}

function restoreCatalogState(raw) {
  if (!isRecord(raw) || raw.version !== 1 || !numericId(raw.deviceId) || !numericId(raw.installId)) {
    return null;
  }
  const state = {
    version: 1,
    deviceId: raw.deviceId,
    installId: raw.installId,
    registered: raw.registered === true,
    helperDeviceId: typeof raw.helperDeviceId === "string" ? raw.helperDeviceId : "",
    helperInstallId: typeof raw.helperInstallId === "string" ? raw.helperInstallId : "",
    helperRegistered: raw.helperRegistered === true,
    feeds: {},
  };
  if (!numericId(state.helperDeviceId) || !numericId(state.helperInstallId)) {
    state.helperDeviceId = newDeviceId();
    state.helperInstallId = newDeviceId();
    state.helperRegistered = false;
  }
  for (const name of Object.keys(isRecord(raw.feeds) ? raw.feeds : {})) {
    const known = genres.some((genre) => name === genre.key || name === "category:" + genre.key);
    const cursor = restoredCursor(raw.feeds[name]);
    const validCursor =
      known &&
      cursor !== null &&
      cursor.initialized &&
      cursor.offset >= 0 &&
      cursor.offset <= 1000000 &&
      cursor.sessionId.length <= 4096 &&
      cursor.lastId.length <= 256 &&
      cursor.pageSignature.length <= 64;
    if (!validCursor) {
      continue;
    }
    state.feeds[name] = cursor;
  }
  host.exclusive(() => {
    const current = readState();
    if (current === null || Object.keys(current.feeds || {}).length === 0) {
      writeState(state);
    }
  });
  return null;
}

// ============================================================================
// Audio (听书 / 小说) Support
// ============================================================================

function audioTab(category) {
  const found = audioCategories.find((item) => item.key === category);
  return found ? found.tab : audioCategories[0].tab;
}

function audioBooks(value) {
  const books = [];
  const walk = (node, depth) => {
    if (depth > 8) {
      return;
    }
    if (Array.isArray(node)) {
      node.forEach((item) => walk(item, depth + 1));
    } else if (isRecord(node)) {
      if (Array.isArray(node.book_data)) {
        books.push(...node.book_data.filter(isRecord));
      }
      for (const key of Object.keys(node)) {
        if (key !== "book_data" && (Array.isArray(node[key]) || isRecord(node[key]))) {
          walk(node[key], depth + 1);
        }
      }
    }
  };
  walk(value, 0);
  return books;
}

function audioDrama(book, category) {
  const bookId = mapString(book, "book_id", "bookId");
  if (!numericId(bookId)) {
    return null;
  }
  const sourceId = bookPrefix + bookId;
  const title = mapString(book, "book_name", "bookName", "original_book_name") || bookId;
  const cover = firstNonEmpty(
    mapString(book, "audio_thumb_url_hd", "audio_thumb_url"),
    mapString(book, "thumb_url", "horiz_thumb_url")
  );
  const intro = mapString(book, "abstract", "book_abstract");
  const genre = mapString(book, "category", "genre_name");
  const count = mapString(book, "chapter_number", "serial_count", "chapterNumber");
  const tags = [];
  const kind = mapString(book, "genre");
  if (kind === "4") {
    tags.push("真人录音");
  } else if (kind === "0" || kind === "6") {
    tags.push("AI 朗读");
  }
  tags.push(...mapStringList(book, "tags"));
  return {
    id: host.dramaId(sourceId),
    source: host.source,
    sourceId,
    title,
    name: title,
    desc: intro,
    intro,
    cover,
    coverUrl: cover,
    categoryName: firstNonEmpty(genre, category),
    channelName: "红果听书",
    remark: count !== "" ? "共" + count + "章" : "",
    badge: count !== "" ? category + " · 共 " + count + " 章" : category,
    totalEpisode: count,
    episodeCount: count,
    tags,
  };
}

function audioFeed(tab, first) {
  const extra = { tab_type: tab, offset: "0", client_req_type: first ? "1" : "2" };
  const result = appRequest("GET", paths.bookmallTab, extra, null);
  for (const item of anyList(nested(result, "data").tab_item)) {
    if (mapString(item, "tab_type") === tab) {
      return audioBooks(item);
    }
  }
  throw new Error("红果听书频道数据格式异常");
}

function audioCatalogPage(page, category) {
  page = Math.max(page, 1);
  const attempts = page > 1 ? 3 : 1;
  const items = [];
  const seen = new Set();
  for (let attempt = 0; attempt < attempts && items.length === 0; attempt++) {
    for (const book of audioFeed(audioTab(category), page === 1)) {
      const drama = audioDrama(book, "听书");
      if (drama === null || seen.has(drama.id) || (page > 1 && host.isKnown(drama.id))) {
        continue;
      }
      seen.add(drama.id);
      items.push(drama);
    }
  }
  return { items, hasMore: items.length > 0 && page < 200 };
}

function searchAudio(page, query, deadline) {
  const offset = String((page - 1) * audioSearchSize);
  const extra = { query, offset, count: String(audioSearchSize), tab_type: audioSearchTab };
  if (page > 1) {
    extra.passback = offset;
    const searchId = host.cacheGet("audioSearchId:" + query);
    if (searchId !== null) {
      extra.search_id = searchId;
    }
  }
  const result = appRequest("GET", paths.audioSearch, extra, null, { deadline });
  let tab = null;
  for (const item of anyList(result.search_tabs)) {
    if (mapString(item, "tab_type") === audioSearchTab) {
      tab = item;
    }
  }
  if (tab === null) {
    throw new Error("红果听书搜索未返回有效结果");
  }
  const searchId = mapString(tab, "search_id");
  if (page === 1 && searchId !== "") {
    host.cacheSet("audioSearchId:" + query, searchId, 30 * minuteMs);
  }
  const items = [];
  const seen = new Set();
  for (const cell of anyList(tab.data)) {
    for (const book of anyList(isRecord(cell) ? cell.book_data : null)) {
      const drama = audioDrama(book, "听书");
      if (drama !== null && !seen.has(drama.sourceId)) {
        seen.add(drama.sourceId);
        items.push(drama);
      }
    }
  }
  return { items, hasMore: tab.has_more === true };
}

function audioTone(bookId) {
  const result = appRequest("GET", paths.audioTone, { book_id: bookId }, null);
  for (const item of anyList(nested(result, "data").tts_tones)) {
    const id = parseInteger(mapString(item, "id", "tone_id"));
    if (id > 0) {
      return id;
    }
  }
  return 0;
}

function audioEntry(bookId) {
  if (!numericId(bookId)) {
    throw new Error("红果听书 ID 无效");
  }
  const cached = cacheRead("book:" + bookId);
  if (cached !== null) {
    return cached;
  }
  const result = appRequest("GET", paths.audioDetail, { book_id: bookId }, null);
  const detailData = nested(result, "data");
  if (mapString(detailData, "book_id") !== bookId) {
    throw new Error("红果听书未返回所请求的书籍");
  }
  const drama = audioDrama(detailData, "听书");
  if (drama === null) {
    throw new Error("红果听书详情无效");
  }
  const directory = appRequest("GET", paths.audioDirectory, { book_id: bookId }, null);
  let items = anyList(nested(directory, "data").item_data_list);
  if (items.length === 0) {
    items = anyList(nested(directory, "data").item_list);
  }
  const chapters = [];
  items.forEach((item, index) => {
    const itemId = mapString(item, "item_id", "chapter_id");
    if (!numericId(itemId)) {
      return;
    }
    chapters.push({
      id: host.chapterId(drama.sourceId, itemId),
      source: host.source,
      title: mapString(item, "title") || "第" + (index + 1) + "章",
      videoUrl: audioScheme + itemId,
      currentEpisode: index + 1,
      mediaType: "audio",
    });
  });
  if (chapters.length === 0) {
    throw new Error("红果听书未返回章节");
  }
  if (drama.totalEpisode === "") {
    drama.totalEpisode = chapters.length;
    drama.episodeCount = chapters.length;
  }
  let tone = 0;
  try {
    tone = audioTone(bookId);
  } catch (error) {}
  const entry = { drama, chapters, tone };
  cacheWrite("book:" + bookId, entry, 5 * minuteMs);
  return entry;
}

function audioDetail(bookId) {
  const entry = audioEntry(bookId);
  return { drama: entry.drama, chapters: entry.chapters };
}

function resolveAudioMedia(task) {
  const [source, sourceId] = splitDramaId(task.dramaId);
  const bookId = parseAudioBookId(sourceId);
  if (source !== host.source || !numericId(bookId)) {
    throw new Error("红果听书任务无效");
  }
  const chapterId = extractSchemePayload(
    task.chapter && task.chapter.videoUrl,
    audioScheme,
    legacyAudioScheme
  );
  if (!numericId(chapterId)) {
    throw new Error("红果听书章节无效");
  }
  const cached = cacheRead("book:" + bookId);
  let tone = cached !== null ? cached.tone : 0;
  if (cached === null) {
    try {
      tone = audioTone(bookId);
    } catch (error) {}
  }
  const extra = { book_id: bookId, item_ids: chapterId, req_type: "0" };
  if (tone > 0) {
    extra.tone_id = String(tone);
  }
  const result = appRequest("GET", paths.audioPlayInfo, extra, null);
  for (const item of anyList(result.data)) {
    const address = mapString(item, "main_url", "backup_url");
    if (address === "") {
      continue;
    }
    const seconds = parseNumber(mapString(item, "duration"));
    const media = {
      url: address,
      referer: mediaReferer,
      durationMs: seconds > 0 ? Math.trunc(seconds * secondMs) : 0,
    };
    const keyText = mapString(item, "encryption_key");
    if (keyText !== "" || mapString(item, "is_encrypt") === "true") {
      media.cencKey = contentKey(keyText);
    }
    return media;
  }
  throw new Error("红果听书未返回播放地址");
}

module.exports = {
  categories,
  validCategory,
  catalogPage: (page, category) => coverSeasonPage(catalogPage(page, category)),
  search: (page, query) => coverSeasonPage(search(page, query)),
  detail: coverSeasonDetail,
  resolveMedia,
  suggestions,
  validRecommendation,
  recommendations: (genre, cursor, seen) => coverSeasonPage(recommendations(genre, cursor, seen)),
  danmakuIds,
  danmaku,
  devices,
  rankingPage: (boardId, page) => coverSeasonPage(rankingPage(boardId, page)),
  seasons,
  coverAddress: coverAddressFor,
  needsExtraMetadata,
  extraMetadata,
  catalogState,
  restoreCatalogState,
};

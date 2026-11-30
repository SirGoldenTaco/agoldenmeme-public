/* aGoldenMeme: "Sharper copy" finds the biggest, sharpest copy of the picture you're editing on the web.
 * The picture is handed to reverse image search engines, each in its own hidden browser view
 * inside the app; every web address on their results pages is collected; addresses that look like pictures are
 * downloaded and compared with yours (a small fingerprint of light and dark, so size and file type don't matter); the
 * pages that show it are opened and their pictures checked the same way. Matches are listed biggest first.
 * Nothing is uploaded anywhere except to the search engines switched on in Settings. */
"use strict";
const BIG = (() => {
const enc = encodeURIComponent;
const DEPTH = { quick: { imgs: 70, pages: 8, per: 8, label: "Quick" }, normal: { imgs: 240, pages: 30, per: 12, label: "Normal" }, deep: { imgs: 700, pages: 90, per: 20, label: "Deep" } };
const ENGINES = [
  { id: "yandex", name: "Yandex", hint: "Often the best at listing other sizes of the same picture.",
    byUrl: (u) => "https://yandex.com/images/search?rpt=imageview&url=" + enc(u),
    post: () => ({ action: "https://yandex.com/images/search?rpt=imageview", fileField: "upfile" }) },
  { id: "google", name: "Google Lens", hint: "The widest index; good at finding the pages a picture sits on.",
    byUrl: (u) => "https://lens.google.com/uploadbyurl?url=" + enc(u),
    post: () => ({ action: "https://lens.google.com/v3/upload", fileField: "encoded_image" }) },
  { id: "bing", name: "Bing", hint: "Lists pages that hold the picture, with their sizes.",
    byUrl: (u) => "https://www.bing.com/images/search?view=detailv2&iss=sbi&form=SBIVSP&sbisrc=UrlPaste&q=imgurl:" + enc(u),
    post: () => ({ action: "https://www.bing.com/images/search?view=detailv2&iss=sbiupload&FORM=SBIVSP&sbisrc=ImgDropper", fields: { imgurl: "", cbir: "sbi", imageBin: "@b64" } }) },
  { id: "tineye", name: "TinEye", hint: "Exact copies only, sorted by size.",
    // TinEye's search page no longer takes a picture sent to it (it answers 405): its own results address does, and lists the matches
    byUrl: (u) => "https://tineye.com/api/v1/result_json/?sort=size&order=desc&url=" + enc(u),
    post: () => ({ action: "https://tineye.com/api/v1/result_json/?sort=size&order=desc", fileField: "image" }) },
  { id: "saucenao", name: "SauceNAO", hint: "Drawings, anime and game art.", art: true,
    byUrl: (u) => "https://saucenao.com/search.php?db=999&url=" + enc(u),
    post: () => ({ action: "https://saucenao.com/search.php", fileField: "file", fields: { db: "999" } }) },
  { id: "iqdb", name: "IQDB", hint: "Anime and art boards.", art: true,
    byUrl: (u) => "https://iqdb.org/?url=" + enc(u),
    post: () => ({ action: "https://iqdb.org/", fileField: "file" }) },
];

/* ---------------------------------------------------------------- the app around the page */
async function grab(url, o) {
  o = o || {};
  try {
    if (DESK) { const r = (await window.native.grab(url, o)) || { ok: false }; if (r.ok) { r.bytes = r.data instanceof Uint8Array ? r.data : new Uint8Array(r.data); delete r.data; } return r; }
    const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), o.timeout || 20000), max = o.max || 30e6;
    try {
      const res = await fetch(PHONE ? "https://agolden.fetch/?web=1&u=" + enc(url) + (o.referer ? "&r=" + enc(o.referer) : "") + (o.accept ? "&a=" + enc(o.accept) : "") : url, { signal: ctl.signal });
      const type = (res.headers.get("content-type") || "").split(";")[0].trim().toLowerCase(), final = (PHONE && res.headers.get("X-Final-Url")) || (!PHONE && res.url) || url;
      if (!res.ok) return { ok: false, status: res.status, type, url: final };
      const reader = res.body.getReader(), parts = []; let got = 0;
      for (;;) { const { done, value } = await reader.read(); if (done) break; got += value.length; parts.push(value); if (got > max) { try { await reader.cancel(); } catch (e) {} if (!o.cut) return { ok: false, error: "too-big", type, url: final }; break; } }
      const bytes = new Uint8Array(got); let at = 0; for (const p of parts) { bytes.set(p, at); at += p.length; }
      return { ok: true, status: res.status, type, url: final, bytes };
    } finally { clearTimeout(timer); }
  } catch (e) { return { ok: false, error: "network" }; }
}
function engineSearch(id, job) {
  if (DESK) return window.native.engineSearch(id, job).catch((e) => ({ ok: false, error: plain(e) }));
  if (PHONE && window.AndroidNative.engineSearch) return callAndroid("engineSearch", [id, JSON.stringify(job)], 75000).then((r) => r || { ok: false, error: "no answer" });
  return Promise.resolve({ ok: false, error: "Searching works in the Windows and Android apps." });
}
function engineShow(id) { if (DESK) window.native.engineShow(id); else if (PHONE && window.AndroidNative.engineShow) window.AndroidNative.engineShow(id); }
/* ---------------------------------------------------------------- pictures: decode, shrink, fingerprint */
async function decode(blob) {
  try { return await createImageBitmap(blob); }
  catch (e) {
    const url = URL.createObjectURL(blob);
    try { return await new Promise((res, rej) => { const im = new Image(); im.onload = () => res(im); im.onerror = () => rej(new Error("not a picture")); im.src = url; }); }
    finally { setTimeout(() => URL.revokeObjectURL(url), 30000); }
  }
}
const dimsOf = (im) => ({ w: im.naturalWidth || im.width, h: im.naturalHeight || im.height });
function shrink(im, long) {
  const { w, h } = dimsOf(im), k = Math.min(1, long / Math.max(w, h)), c = document.createElement("canvas");
  c.width = Math.max(1, Math.round(w * k)); c.height = Math.max(1, Math.round(h * k));
  const g = c.getContext("2d", { willReadFrequently: true }); g.imageSmoothingQuality = "high";
  if (k < 0.5) {                                 // big pictures: halve in steps, so fine patterns don't turn into noise
    let cur = im, cw = w, ch = h;
    while (cw * 0.5 > c.width * 1.2) { const t = document.createElement("canvas"); cw = Math.round(cw / 2); ch = Math.round(ch / 2); t.width = cw; t.height = ch; const tg = t.getContext("2d"); tg.imageSmoothingQuality = "high"; tg.drawImage(cur, 0, 0, cw, ch); cur = t; }
    g.drawImage(cur, 0, 0, c.width, c.height);
  } else g.drawImage(im, 0, 0, c.width, c.height);
  return c;
}
/** A small grey copy (long side 96) with a summed table, so any window of it can be averaged at once. */
function mini(im) {
  const c = shrink(im, 96), w = c.width, h = c.height, d = c.getContext("2d").getImageData(0, 0, w, h).data;
  const sat = new Float64Array((w + 1) * (h + 1));
  for (let y = 0; y < h; y++) { let row = 0; for (let x = 0; x < w; x++) { const i = (y * w + x) * 4, a = d[i + 3] / 255; row += (d[i] * 0.299 + d[i + 1] * 0.587 + d[i + 2] * 0.114) * a + 255 * (1 - a); sat[(y + 1) * (w + 1) + x + 1] = sat[y * (w + 1) + x + 1] + row; } }
  return { w, h, sat };
}
const HW = 16, HH = 16;
/** Fingerprint of a window of a mini: 16 x 16 "is this cell darker than the one to its right" answers (256 bits). */
function hashOf(m, x0, y0, ww, hh, flip) {
  x0 = x0 || 0; y0 = y0 || 0; ww = ww || m.w; hh = hh || m.h;
  const W1 = m.w + 1, cells = new Float64Array((HW + 1) * HH), cw = ww / (HW + 1), ch = hh / HH;
  for (let r = 0; r < HH; r++) for (let c = 0; c <= HW; c++) {
    const cc = flip ? HW - c : c;
    let xa = Math.floor(x0 + cc * cw), xb = Math.ceil(x0 + (cc + 1) * cw), ya = Math.floor(y0 + r * ch), yb = Math.ceil(y0 + (r + 1) * ch);
    xa = Math.max(0, Math.min(m.w - 1, xa)); xb = Math.max(xa + 1, Math.min(m.w, xb)); ya = Math.max(0, Math.min(m.h - 1, ya)); yb = Math.max(ya + 1, Math.min(m.h, yb));
    cells[r * (HW + 1) + c] = (m.sat[yb * W1 + xb] - m.sat[ya * W1 + xb] - m.sat[yb * W1 + xa] + m.sat[ya * W1 + xa]) / ((xb - xa) * (yb - ya));
  }
  const out = new Uint32Array(8);
  for (let r = 0; r < HH; r++) for (let c = 0; c < HW; c++) if (cells[r * (HW + 1) + c] < cells[r * (HW + 1) + c + 1]) { const b = r * HW + c; out[b >> 5] |= 1 << (b & 31); }
  return out;
}
function ham(a, b) { let n = 0; for (let i = 0; i < 8; i++) { let v = a[i] ^ b[i]; v -= (v >>> 1) & 0x55555555; v = (v & 0x33333333) + ((v >>> 2) & 0x33333333); n += (((v + (v >>> 4)) & 0x0f0f0f0f) * 0x01010101) >>> 24; } return n; }
/** Best window of `big` (shape ar = w/h) matching hash `h`: a coarse sweep of sizes and places, then two finer passes. */
function findWindow(big, ar, h) {
  const fullW = Math.min(big.w, big.h * ar);
  let best = { d: 999 };
  const tryAt = (s, fx, fy) => { const ww = fullW * s, hh = ww / ar; if (ww < 14 || hh < 14) return; const x = (big.w - ww) * fx, y = (big.h - hh) * fy, d = ham(h, hashOf(big, x, y, ww, hh)); if (d < best.d) best = { d, s, fx, fy }; };
  for (const s of [1, 0.92, 0.84, 0.76, 0.68, 0.6, 0.52, 0.45, 0.38]) for (let i = 0; i <= 6; i++) for (let j = 0; j <= 6; j++) tryAt(s, i / 6, j / 6);
  for (let pass = 0, step = 1 / 12, ss = 0.04; pass < 2 && best.d < 110; pass++, step /= 2, ss /= 2) {
    const b = best;
    for (const ds of [-ss, 0, ss]) for (const dx of [-step, 0, step]) for (const dy of [-step, 0, step]) { const s = b.s + ds, fx = b.fx + dx, fy = b.fy + dy; if (s > 0.3 && s <= 1 && fx >= 0 && fx <= 1 && fy >= 0 && fy <= 1) tryAt(s, fx, fy); }
  }
  return best;
}
const T_SAME = 30, T_CROP = 42, T_EDIT = 62;    // of 256: unrelated pictures land around 110 to 130
/** How candidate `c` relates to the input `a` (both minis): null when it isn't the same picture. */
function relate(a, c) {
  const arA = a.w / a.h, arC = c.w / c.h, close = Math.abs(arA - arC) / arA < 0.045;
  const hc = hashOf(c), d0 = ham(a.hash, hc);
  if (close && d0 <= T_SAME) return { kind: "same", d: d0 };
  const d1 = ham(a.flip, hc);
  if (close && d1 <= T_SAME) return { kind: "mirror", d: d1 };
  if (!BIG.opt().loose) return null;
  const wide = findWindow(c, arA, a.hash);          // yours is a part of this one
  if (wide.d <= T_CROP && (wide.s < 0.97 || !close)) return { kind: "wider", d: wide.d, part: wide.s };
  const part = findWindow(a, arC, hc);              // this one is a part of yours
  if (part.d <= T_CROP && (part.s < 0.97 || !close)) return { kind: "part", d: part.d, part: part.s };
  if (Math.abs(arA - arC) / arA < 0.13 && Math.min(d0, wide.d, part.d) <= T_EDIT) return { kind: "edited", d: Math.min(d0, wide.d, part.d) };
  return null;
}
/** Was this bigger copy blown up from a small one? A real picture keeps detail at every scale; an enlarged one has
 *  almost none at its finest scales. Measured on a 512 px piece from the middle: how much is lost by halving it
 *  (e1), by halving that again (e2) and again (e3). A hint, not proof (sharpened or AI-enlarged copies pass). */
function enlarged(im) {
  try {
    const { w, h } = dimsOf(im), n = Math.min(512, w, h) & ~7; if (n < 96) return null;
    const mk = (src, sx, sy, sw, sh, size) => { const c = document.createElement("canvas"); c.width = c.height = size; const g = c.getContext("2d", { willReadFrequently: true }); g.imageSmoothingQuality = "high"; g.drawImage(src, sx, sy, sw, sh, 0, 0, size, size); return c; };
    const lum = (c) => { const d = c.getContext("2d").getImageData(0, 0, c.width, c.height).data, o = new Float32Array(d.length / 4); for (let i = 0; i < o.length; i++) o[i] = d[i * 4] * 0.299 + d[i * 4 + 1] * 0.587 + d[i * 4 + 2] * 0.114; return o; };
    const band = (c) => { const s = c.width, half = mk(c, 0, 0, s, s, s / 2), back = mk(half, 0, 0, s / 2, s / 2, s), A = lum(c), B = lum(back); let t = 0; for (let i = 0; i < A.length; i++) t += Math.abs(A[i] - B[i]); return [t / A.length, half]; };
    const [e1, h1] = band(mk(im, (w - n) >> 1, (h - n) >> 1, n, n, n)), [e2, h2] = band(h1), [e3] = band(h2);
    const fall = (e1 / Math.max(e2, 0.01)) * (e2 / Math.max(e3, 0.01));
    return { e1, fall, soft: fall < 0.42 && e1 < 0.75 };
  } catch (e) { return null; }
}
function thumbUrl(im, long) { try { return shrink(im, long || 420).toDataURL("image/jpeg", 0.82); } catch (e) { return ""; } }

/* ---------------------------------------------------------------- web addresses: which are pictures, and their bigger versions */
const SKIP_HOST = /(^|\.)(google\.[a-z.]{2,6}|gstatic\.com|googleapis\.com|googletagmanager\.com|google-analytics\.com|doubleclick\.net|yandex\.[a-z.]{2,6}|yandex\.net|yastatic\.net|ya\.ru|bing\.com|bing\.net|microsoft\.com|msn\.com|live\.com|tineye\.com|saucenao\.com|iqdb\.org|w3\.org|schema\.org|gravatar\.com|youtube\.com|youtu\.be|apple\.com|mozilla\.org|cloudflare\.com|cloudflareinsights\.com|facebook\.net|recaptcha\.net|hcaptcha\.com|adobe\.com|amazon-adsystem\.com|scorecardresearch\.com)$/i;
const IMG_EXT = /\.(jpe?g|jfif|png|webp|gif|avif|bmp|tiff?)(?:$|[?#:!&])/i;
const IMG_HOST = /(^|\.)(pbs\.twimg\.com|i\.redd\.it|preview\.redd\.it|i\.imgur\.com|i\.pinimg\.com|media\.tumblr\.com|upload\.wikimedia\.org|live\.staticflickr\.com|cdn\.discordapp\.com|media\.discordapp\.net|images-wixmp-[a-z0-9]+\.wixmp\.com|cdn[ab]?\.artstation\.com|img\.ifunny\.co|img-9gag-fun\.9cache\.com|i\.ytimg\.com|images\.unsplash\.com|[a-z0-9-]+\.googleusercontent\.com|blogger\.googleusercontent\.com|[a-z0-9]+\.bp\.blogspot\.com)$/i;
const JUNK = /favicon|sprite|\/emoji|\/emote|\/icons?\/|avatar|logo|badge|placeholder|spacer|pixel\.gif|blank\.gif|loading|\/flags?\/|smil(e|ies)|\.svg(?:$|\?)|\.ico(?:$|\?)|\/ads?\/|banner/i;
function hostOf(u) { try { return new URL(u).hostname.replace(/^www\./, ""); } catch (e) { return ""; } }
function looksImage(u) { try { const x = new URL(u); return IMG_EXT.test(x.pathname) || IMG_HOST.test(x.hostname) || /[?&](format|fm)=(jpe?g|png|webp)/i.test(x.search); } catch (e) { return false; } }
function skipped(u) { try { const x = new URL(u); return SKIP_HOST.test(x.hostname) && !/googleusercontent\.com$|blogspot\.com$/i.test(x.hostname); } catch (e) { return true; } }
/** Bigger versions of a picture's address that the site is known to serve (best guess first); the address itself last. */
function upgrades(u) {
  const out = []; let x; try { x = new URL(u); } catch (e) { return [u]; }
  const h = x.hostname, p = x.pathname, add = (v) => { if (v && v !== u && !out.includes(v)) out.push(v); };
  const set = (fn) => { try { const y = new URL(u); fn(y); add(y.href); } catch (e) {} };
  if (/pbs\.twimg\.com$/.test(h) && /^\/media\//.test(p)) { set((y) => { const m = /^(\/media\/[^.:?]+)(?:\.(\w+))?(?::\w+)?$/.exec(y.pathname); if (m) { y.pathname = m[1]; y.searchParams.set("format", (m[2] || y.searchParams.get("format") || "jpg").replace("jpeg", "jpg")); } y.searchParams.set("name", "orig"); }); set((y) => { y.searchParams.set("name", "4096x4096"); }); }
  if (/^(external-)?preview\.redd\.it$/.test(h) && h === "preview.redd.it") add("https://i.redd.it" + p);
  if (/^i\.imgur\.com$/.test(h)) { const m = /^\/([A-Za-z0-9]{7})[sbtmlh]\.(\w+)$/.exec(p); if (m) add("https://i.imgur.com/" + m[1] + "." + m[2]); }
  if (/pinimg\.com$/.test(h)) { const m = /^\/(?:\d+x(?:\d+)?(?:_RS)?|\d+x)\/(.+)$/.exec(p); if (m) add("https://i.pinimg.com/originals/" + m[1]); }
  if (/discordapp\.(net|com)$/.test(h)) set((y) => { for (const k of ["width", "height", "format", "quality"]) y.searchParams.delete(k); });
  if (/wikimedia\.org$/.test(h)) { const m = /^(\/wikipedia\/[^/]+)\/thumb\/(.+?)\/[^/]+$/.exec(p); if (m) add("https://upload.wikimedia.org" + m[1] + "/" + m[2]); }
  if (/tumblr\.com$/.test(h)) { const m = /^(.*_)(\d{2,4})(\.\w+)$/.exec(p); if (m && +m[2] < 1280) add(x.origin + m[1] + "1280" + m[3]); }
  if (/googleusercontent\.com$|ggpht\.com$/.test(h)) { const m = /^(.*?)=[swh]\d[^/]*$/.exec(p); if (m) add(x.origin + m[1] + "=s0"); }
  if (/blogspot\.com$|googleusercontent\.com$/.test(h)) { const m = /^(.*\/)(?:s\d+(?:-[a-z0-9-]+)?|w\d+-h\d+(?:-[a-z0-9-]+)?)(\/[^/]+)$/.exec(p); if (m) add(x.origin + m[1] + "s0" + m[2]); }
  if (/staticflickr\.com$/.test(h)) { const m = /^(.*_[0-9a-f]+)(?:_[a-z0-9]{1,2})?(\.\w+)$/.exec(p); if (m) add(x.origin + m[1] + "_b" + m[2]); }
  if (/ytimg\.com$/.test(h)) { const m = /^(\/vi(?:_webp)?\/[^/]+\/)[a-z0-9]+(\.\w+)$/.exec(p); if (m) add(x.origin + m[1] + "maxresdefault" + m[2]); }
  if (/artstation\.com$/.test(h)) { const m = /^(.*\/)(?:small|smaller_square|medium|large)(\/[^/]+)$/.exec(p); if (m) { add(x.origin + m[1] + "4k" + m[2] + x.search); add(x.origin + m[1] + "large" + m[2] + x.search); } }
  if (/9cache\.com$/.test(h)) { const m = /^(\/photo\/[A-Za-z0-9]+)_(?:460s|460swp|700b)(?:v\d)?\.\w+$/.exec(p); if (m) add(x.origin + m[1] + "_700b.jpg"); }
  if (/cloudinary\.com$/.test(h) || /\/image\/upload\//.test(p)) { const m = /^(.*\/upload\/)(?:[a-z]{1,3}_[^/]+\/)+(.*)$/.exec(p); if (m) add(x.origin + m[1] + m[2]); }
  { const m = /^(.*)-\d{2,4}x\d{2,4}(\.(?:jpe?g|png|webp|gif))$/i.exec(p); if (m) add(x.origin + m[1] + m[2]); }                    // WordPress sizes
  { const m = /^(.*)-scaled(\.(?:jpe?g|png|webp))$/i.exec(p); if (m) add(x.origin + m[1] + m[2]); }
  { const m = /^(.*)_(?:\d{2,4}x\d{0,4}|small|medium|large|grande|compact|thumb|pico|icon)(\.(?:jpe?g|png|webp|gif))$/i.exec(p); if (m && /shopify/.test(h + p)) add(x.origin + m[1] + m[2] + x.search); }
  if (x.search) set((y) => { let n = 0; for (const k of [...y.searchParams.keys()]) if (/^(w|h|width|height|size|resize|fit|crop|quality|q|dpr|auto|scale|maxwidth|maxheight|max-w|max-h|tr|imwidth|sw|sh|impolicy|downsize|thumb|thumbnail|strip)$/i.test(k)) { y.searchParams.delete(k); n++; } if (!n) y.href = u; });
  return out.slice(0, 3).concat([u]);
}
/** Pictures named on a web page, the likeliest full-size ones first. */
function pageImages(html, base, per) {
  const found = new Map(), put = (u, score) => { try { u = new URL(String(u).replace(/&amp;/g, "&").trim(), base).href; } catch (e) { return; } if (!/^https?:/.test(u) || u.length > 1500 || JUNK.test(u) || skipped(u)) return; found.set(u, Math.max(found.get(u) || 0, score)); };
  let m;
  const meta = /<meta[^>]+(?:property|name)=["'](?:og:image(?::secure_url|:url)?|twitter:image(?::src)?)["'][^>]*>/gi;
  while ((m = meta.exec(html))) { const c = /content=["']([^"']+)["']/i.exec(m[0]); if (c) put(c[1], 9); }
  const meta2 = /<meta[^>]+content=["']([^"']+)["'][^>]+(?:property|name)=["'](?:og:image(?::secure_url|:url)?|twitter:image(?::src)?)["']/gi;
  while ((m = meta2.exec(html))) put(m[1], 9);
  const link = /<link[^>]+rel=["']image_src["'][^>]*href=["']([^"']+)["']/gi; while ((m = link.exec(html))) put(m[1], 8);
  const json = /"(?:contentUrl|image|url|src|original|full|large|hd_url|file_url|large_file_url|source)"\s*:\s*"(https?:[^"]+?\.(?:jpe?g|png|webp|gif|avif)[^"]*)"/gi; while ((m = json.exec(html))) put(m[1].replace(/\\\//g, "/").replace(/\\u002[fF]/g, "/").replace(/\\u0026/g, "&"), 7);
  const a = /<a[^>]+href=["']([^"']+\.(?:jpe?g|png|webp|gif|avif|bmp)(?:\?[^"']*)?)["']/gi; while ((m = a.exec(html))) put(m[1], 7);
  const img = /<(?:img|source)[^>]+>/gi;
  while ((m = img.exec(html))) {
    const t = m[0], w = +((/\bwidth=["']?(\d+)/i.exec(t) || [])[1] || 0);
    for (const at of ["data-full", "data-original", "data-orig-file", "data-large-file", "data-zoom-src", "data-src", "data-lazy-src", "src"]) { const v = new RegExp("\\b" + at + "=[\"']([^\"']+)[\"']", "i").exec(t); if (v && !/^data:/.test(v[1])) put(v[1], at === "src" ? (w && w < 120 ? 1 : 4) : 6); }
    const ss = /\bsrcset=["']([^"']+)["']/i.exec(t) || /\bdata-srcset=["']([^"']+)["']/i.exec(t);
    if (ss) { let top = null, tw = -1; for (const part of ss[1].split(",")) { const [u, d] = part.trim().split(/\s+/); const n = parseFloat(d) || 0; if (u && n >= tw) { tw = n; top = u; } } if (top) put(top, 6); }
  }
  const loose = /https?:\\?\/\\?\/[^\s"'<>\\)]+?\.(?:jpe?g|png|webp)(?:\?[^\s"'<>\\)]*)?/gi; let n = 0;
  while ((m = loose.exec(html)) && n++ < 400) put(m[0].replace(/\\\//g, "/"), 3);
  const list = [...found].map(([url, score]) => ({ url, score: score + (/orig|full|large|max|raw|source|[^a-z]hd[^a-z]|4k|2048|1920|3840/i.test(url) ? 1.5 : 0) - (/thumb|small|tiny|preview|[^a-z]\d{2,3}x\d{2,3}[^0-9]|[_-]s\.|[_-]t\./i.test(url) ? 2 : 0) }));
  list.sort((x, y) => y.score - x.score);
  return list.slice(0, per);
}


/* ---------------------------------------------------------------- the search */
let IN = null, RUN = null, onChange = () => {};
const changed = () => { try { onChange(RUN); } catch (e) {} };
const opt = () => { const o = Object.assign({ depth: "normal", pages: false, loose: false }, OPT.big || {}); o.eng = Object.assign({ yandex: false, google: false, bing: false, tineye: false, saucenao: false, iqdb: false }, o.eng || {}); return o; };

/** Look for bigger copies of the picture in `blob`. url: where it came from (a public address helps the engines). */
async function start(blob, url, cb) {
  stop(); onChange = cb || (() => {});
  let im; try { im = await decode(blob); } catch (e) { throw new Error("That picture couldn't be read."); }
  const { w, h } = dimsOf(im);
  if (w < 24 || h < 24) { if (im.close) im.close(); throw new Error("That picture is too small to look up."); }
  const m = mini(im); m.hash = hashOf(m); m.flip = hashOf(m, 0, 0, m.w, m.h, true);
  IN = { w, h, mini: m, b64: shrink(im, 1400).toDataURL("image/jpeg", 0.9).split(",")[1], url: url && /^https:\/\//.test(url) ? url : "" };
  if (im.close) im.close();
  const o = opt(), lim = DEPTH[o.depth] || DEPTH.normal;
  const run = RUN = { on: true, lim, o, imgs: [], pages: [], seen: new Set(), seenPage: new Set(), res: [], keys: new Set(), doneImgs: 0, donePages: 0, active: 0, engines: {}, enginesLeft: 0, t0: Date.now(), inW: w, inH: h };
  if (DESK && window.native.engineClose) window.native.engineClose();
  if (IN.url) for (const v of upgrades(IN.url)) queueImage(run, v, 20, "where it came from", "");
  for (const e of ENGINES) if (o.eng[e.id]) runEngine(run, e);
  if (!run.enginesLeft && !run.imgs.length) { run.on = false; run.note = "Every search engine is switched off in Settings."; }
  alog("sharper copy: search started " + w + "x" + h + " · " + Object.keys(run.engines).join(", ") + " · " + lim.label);
  changed(); pump(run);
  return run;
}
function stop() { if (RUN && RUN.on) { RUN.on = false; RUN.stopped = true; changed(); } }
function retry(id) { const e = ENGINES.find((x) => x.id === id); if (RUN && e) { RUN.stopped = false; RUN.on = true; runEngine(RUN, e, RUN.engines[id] && RUN.engines[id].state === "bad"); changed(); } }
function queueImage(run, url, pri, from, page) {
  if (run.seen.has(url) || run.seen.size > 6000) return; run.seen.add(url);
  run.imgs.push({ url, pri, from, page: page || "" });
}
function feed(run, urls, from) {
  let ni = 0, np = 0;
  for (const u of urls) {
    if (skipped(u) || JUNK.test(u)) continue;
    if (looksImage(u)) { const ups = upgrades(u); ups.forEach((v, i) => queueImage(run, v, (v === u ? 5 : 8 - i) + (/orig|full|large|max|raw|4k/i.test(v) ? 1 : 0) - (/thumb|small|preview|[^a-z]\d{2,3}x\d{2,3}[^0-9]/i.test(v) ? 3 : 0), from, "")); ni++; }
    else if (run.o.pages) { let key; try { const x = new URL(u); if (x.pathname === "/" && !x.search) continue; key = x.origin + x.pathname + x.search; } catch (e) { continue; } if (!run.seenPage.has(key) && run.seenPage.size < 3000) { run.seenPage.add(key); run.pages.push({ url: u, from }); np++; } }
  }
  return [ni, np];
}
async function runEngine(run, e, forcePost) {
  const st = run.engines[e.id] = { state: "run", note: "" }; run.enginesLeft++; changed();
  try {
    let r, usedUrl = false;
    if (IN.url && !forcePost) { usedUrl = true; r = await engineSearch(e.id, { url: e.byUrl(IN.url), wait: 18000 }); }
    if (!usedUrl || (r && r.ok && !r.blocked && (r.urls || []).length < 30 && run.on && RUN === run)) {       // the engine couldn't read the address (or there is none): hand it the picture itself
      const p = e.post(); r = await engineSearch(e.id, { post: { action: p.action, fields: p.fields || {}, fileField: p.fileField || "", name: "picture.jpg", mime: "image/jpeg", b64: IN.b64 }, wait: 20000 });
    }
    if (RUN !== run) return;
    if (!r || !r.ok) { st.state = "bad"; st.note = r && r.error === "no-page" ? "didn't answer" : r && r.error ? "couldn't be reached (" + String(r.error).slice(0, 60) + ")" : "didn't answer"; alog("sharper copy: engine " + e.id + " failed: " + st.note); }
    else {
      const [ni, np] = feed(run, r.urls || [], e.name);
      const refused = r.status >= 400 && !(ni + np);
      st.state = r.blocked ? "ask" : ni + np ? "ok" : "bad";
      st.note = r.blocked ? "asks for a robot check (press Open to answer it)" : refused ? "refused the search (error " + r.status + ")" : ni + np ? (ni + " pictures, " + np + " pages") : "nothing found";
      alog("sharper copy: engine " + e.id + ": " + (r.urls || []).length + " addresses -> " + ni + " pictures, " + np + " pages" + (r.blocked ? " (blocked)" : ""));
    }
  } catch (x) { st.state = "bad"; st.note = plain(x).slice(0, 80); }
  finally { if (RUN === run) { run.enginesLeft--; changed(); if (!run.on && !run.stopped && (run.imgs.length || run.pages.length)) run.on = true; pump(run); } }
}
function pump(run) {
  if (RUN !== run || !run.on) return;
  const workers = PHONE ? 4 : 7;
  while (run.active < workers) {
    let job = null;
    if (run.imgs.length && run.doneImgs + run.active < run.lim.imgs + 40) { let bi = 0; for (let i = 1; i < run.imgs.length; i++) if (run.imgs[i].pri > run.imgs[bi].pri) bi = i; job = { img: run.imgs.splice(bi, 1)[0] }; }
    else if (run.o.pages && run.pages.length && run.donePages < run.lim.pages && run.doneImgs < run.lim.imgs) job = { page: run.pages.shift() };
    if (!job) break;
    run.active++;
    (job.img ? checkImage(run, job.img) : readPage(run, job.page)).catch(() => {}).then(() => { run.active--; changed(); pump(run); });
  }
  if (!run.active && !run.enginesLeft) finish(run);
}
async function checkImage(run, c) {
  if (run.doneImgs >= run.lim.imgs && c.pri < 15) return;
  run.doneImgs++;
  const r = await grab(c.url, { max: 45e6, referer: c.page || "" });
  if (RUN !== run || !run.on || !r.ok || /html|json|text\//.test(r.type || "")) return;
  let im; const blob = new Blob([r.bytes], { type: /^image\//.test(r.type || "") ? r.type : "image/jpeg" });
  try { im = await decode(blob); } catch (e) { return; }
  try {
    const { w, h } = dimsOf(im);
    if (w < 64 || h < 64) return;
    if (w * h < IN.w * IN.h * 0.9 && !(run.o.loose && (w > IN.w * 1.05 || h > IN.h * 1.05))) return;     // only bigger copies (or wider ones)
    const m = mini(im), rel = relate(IN.mini, m);
    if (!rel) return;
    const key = w + "x" + h + ":" + r.bytes.length; if (run.keys.has(key)) return; run.keys.add(key);
    const k = Math.sqrt((w * h) / (IN.w * IN.h));
    const o = { url: r.url || c.url, w, h, bytes: r.bytes.length, type: (r.type || "").replace("image/", "").replace("jpeg", "jpg"), kind: rel.kind, d: rel.d, part: rel.part || 0, from: c.from, page: c.page, host: hostOf(r.url || c.url), ratio: k, thumb: thumbUrl(im, 220), blob };
    if ((rel.kind === "same" || rel.kind === "mirror") && k >= 1.25) { const q = enlarged(im); if (q) { o.e1 = q.e1; o.fall = q.fall; o.soft = q.soft; } }
    run.res.push(o); changed();
  } finally { if (im.close) im.close(); }
}
async function readPage(run, p) {
  run.donePages++;
  const r = await grab(p.url, { max: 3e6, cut: true, accept: "text/html,application/xhtml+xml,*/*;q=0.8", timeout: 15000 });
  if (RUN !== run || !run.on || !r.ok) return;
  if (/^image\//.test(r.type || "")) { queueImage(run, r.url || p.url, 6, p.from, ""); return; }
  const html = new TextDecoder().decode(r.bytes);
  for (const c of pageImages(html, r.url || p.url, run.lim.per)) for (const [i, v] of upgrades(c.url).entries()) queueImage(run, v, Math.min(7, c.score * 0.6) + (v === c.url ? 0 : 1 - i * 0.2), p.from, r.url || p.url);
}
function finish(run) {
  if (!run.on) return; run.on = false; run.took = Date.now() - run.t0;
  const best = bestOf(run);
  alog("sharper copy: done, " + run.res.length + " copies, " + run.doneImgs + " pictures checked, " + run.donePages + " pages, " + Math.round(run.took / 1000) + " s" + (best ? " · best " + best.w + "x" + best.h + " " + best.host : ""));
  changed();
}
const KIND_RANK = { same: 0, mirror: 0, wider: 1, edited: 2, part: 3 };
/** Same picture first (biggest first), then wider and edited copies. */
function sorted(run) { return run.res.slice().sort((a, b) => (KIND_RANK[a.kind] > 0) - (KIND_RANK[b.kind] > 0) || b.w * b.h - a.w * a.h || b.bytes - a.bytes); }
/** The pick: the biggest copy of the same picture that isn't just an enlarged small one. */
function bestOf(run) {
  const same = run.res.filter((r) => KIND_RANK[r.kind] === 0).sort((a, b) => b.w * b.h - a.w * a.h || b.bytes - a.bytes);
  if (!same.length) return null;
  const real = same.find((r) => !r.soft);
  return same[0].soft && real && real.w >= same[0].w * 0.6 ? real : same[0];
}
return { ENGINES, DEPTH, opt, start, stop, retry, engineShow, sorted, bestOf, get run() { return RUN; } };
})();

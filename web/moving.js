/* Moving memes (12-30): GIF, animated WebP and animated PNG keep moving. Everything runs on this device.
 *   MOV.read(blob, maxSide)  -> a canvas of the first frame with .mv = { src, ops }, or null when the picture doesn't move
 *   MOV.op(canvas, op)       -> the canvas after a crop, a turn, a mirror or an added strip; a moving one stays moving
 *   MOV.at(canvas, ms)       -> what to draw at that moment (the canvas itself when it doesn't move)
 *   MOV.gif(opts)            -> a GIF file from frames drawn one after the other
 * The original file is kept, and what was done to it is a short list (ops): a draft holds the small GIF, not every frame. */
"use strict";
const MOV = (() => {
  const phone = typeof PHONE !== "undefined" && PHONE;
  const CAP = phone ? 24e6 : 80e6, MOST = 500;          // pixels of all frames together (4 bytes each), and frames

  /* ---------------------------------------------------------------- reading */
  async function sniff(blob) {                          // the kind of a picture that can move, "" for any other
    const b = new Uint8Array(await blob.slice(0, 4096).arrayBuffer()), s = (i, n) => String.fromCharCode(...b.slice(i, i + n));
    if (s(0, 4) === "GIF8") return "image/gif";
    if (s(0, 4) === "RIFF" && s(8, 4) === "WEBP") return s(12, 4) === "VP8X" && (b[20] & 2) ? "image/webp" : "";
    if (b[0] === 0x89 && s(1, 3) === "PNG") { let t = ""; for (const x of b) t += String.fromCharCode(x); return t.includes("acTL") ? "image/png" : ""; }
    return "";
  }
  const moves = async (blob) => !!(await sniff(blob));
  async function read(blob, maxSide) {
    const type = await sniff(blob); if (!type || !("ImageDecoder" in window)) return null;
    const dec = new ImageDecoder({ data: await blob.arrayBuffer(), type });
    try {
      await dec.tracks.ready; await dec.completed.catch(() => {});
      const tr = dec.tracks.selectedTrack; if (!tr || tr.frameCount < 2) return null;
      const n = tr.frameCount, step = Math.ceil(n / MOST), fr = []; let t = 0, k = 0, w = 0, h = 0;
      for (let i = 0; i < n; i++) {
        let image; try { image = (await dec.decode({ frameIndex: i })).image; } catch (e) { if (i) break; throw e; }      // a file cut short: what there is
        const us = image.duration == null ? 100000 : image.duration, d = us <= 10000 ? 100 : us / 1000;                   // 0 and 10 ms play as 100 ms, like in a browser
        if (!k) {
          const W0 = image.displayWidth, H0 = image.displayHeight, kept = Math.ceil(n / step);
          k = Math.min(1, (maxSide || 1280) / Math.max(W0, H0), Math.sqrt(CAP / (kept * W0 * H0))); w = Math.max(1, Math.round(W0 * k)); h = Math.max(1, Math.round(H0 * k));
        }
        if (i % step === 0) fr.push({ b: await createImageBitmap(image, k < 1 ? { resizeWidth: w, resizeHeight: h, resizeQuality: "high" } : {}), t, d }); else fr[fr.length - 1].d += d;
        t += d; image.close();
      }
      if (fr.length < 2) return null;
      return wear({ fr, dur: t, w, h, blob }, []);
    } finally { try { dec.close(); } catch (e) {} }
  }

  /* ---------------------------------------------------------------- crop, turn, mirror, strip */
  function run(im, op) {
    const c = document.createElement("canvas"), x = c.getContext("2d"), w = im.width, h = im.height;
    if (op.k === "space") { c.width = op.w; c.height = op.h; x.fillStyle = op.color; x.fillRect(0, 0, op.w, op.h); x.drawImage(im, op.x, op.y); }
    else if (op.k === "crop") { c.width = op.w; c.height = op.h; x.drawImage(im, -op.x, -op.y); }
    else if (op.k === "flip") { c.width = w; c.height = h; x.translate(w, 0); x.scale(-1, 1); x.drawImage(im, 0, 0); }
    else { c.width = h; c.height = w; x.translate(h / 2, w / 2); x.rotate(op.k === "left" ? -Math.PI / 2 : Math.PI / 2); x.drawImage(im, -w / 2, -h / 2); }
    return c;
  }
  function wear(src, ops) {                             // the canvas the editor holds: the first frame, with the moving part on it
    let c = document.createElement("canvas"); c.width = src.w; c.height = src.h; c.getContext("2d").drawImage(src.fr[0].b, 0, 0);
    for (const o of ops) c = run(c, o);
    c.mv = { src, ops, ci: -1, cc: null }; return c;
  }
  function op(c, o) { const r = run(c, o); if (c.mv) r.mv = { src: c.mv.src, ops: c.mv.ops.concat(o), ci: -1, cc: null }; return r; }
  function index(src, ms) { const f = src.fr, m = ((ms % src.dur) + src.dur) % src.dur; let lo = 0, hi = f.length - 1; while (lo < hi) { const x = (lo + hi + 1) >> 1; if (f[x].t <= m) lo = x; else hi = x - 1; } return lo; }
  function at(c, ms) {
    const m = c && c.mv; if (!m) return c;
    const i = index(m.src, ms); if (m.ci === i) return m.cc;
    let im = m.src.fr[i].b; for (const o of m.ops) im = run(im, o);
    m.ci = i; m.cc = im; return im;
  }
  const still = (c, ms) => { const im = at(c, ms), o = document.createElement("canvas"); o.width = im.width; o.height = im.height; o.getContext("2d").drawImage(im, 0, 0); return o; };
  /** What a draft or a saved meme keeps of a moving picture, and back. */
  const pack = (c) => (c.mv ? { moving: c.mv.src.blob, ops: c.mv.ops } : null);
  async function unpack(o) { const c = await read(o.moving); if (!c) throw new Error("That moving picture couldn't be opened."); return o.ops && o.ops.length ? wear(c.mv.src, o.ops) : c; }

  /* ---------------------------------------------------------------- writing a GIF */
  // LZW: the table is kept between frames; a round number in each cell says whether it's from this round
  let T = null, round = 1;
  function lzw(px, bits, out) {
    if (!T) T = new Int32Array(1 << 20);
    const CLR = 1 << bits, EOI = CLR + 1, buf = new Uint8Array(px.length + (px.length >> 1) + 1024); let n = 0;      // grows below when needed
    let B = buf, next = EOI + 1, size = bits + 1, acc = 0, nb = 0;
    const put = (code) => { acc |= code << nb; nb += size; while (nb >= 8) { if (n >= B.length) { const b2 = new Uint8Array(B.length * 2); b2.set(B); B = b2; } B[n++] = acc & 255; acc >>>= 8; nb -= 8; } };
    const fresh = () => { if (++round >= 1 << 19) { T.fill(0); round = 1; } next = EOI + 1; size = bits + 1; };
    fresh(); put(CLR); let p = px[0];
    for (let i = 1; i < px.length; i++) {
      const key = (p << 8) | px[i], v = T[key];
      if (v >>> 12 === round) { p = v & 4095; continue; }
      put(p);
      if (next === 4096) { put(CLR); fresh(); }
      else { if (next >= 1 << size) size++; T[key] = (round << 12) | next++; }
      p = px[i];
    }
    put(p); if (next < 4096 && next >= 1 << size) size++;
    put(EOI); if (nb > 0) { if (n >= B.length) { const b2 = new Uint8Array(n + 8); b2.set(B); B = b2; } B[n++] = acc & 255; }
    const o = new Uint8Array(1 + n + Math.ceil(n / 255) + 1); let q = 0; o[q++] = bits;
    for (let i = 0; i < n; i += 255) { const l = Math.min(255, n - i); o[q++] = l; o.set(B.subarray(i, i + l), q); q += l; }
    o[q++] = 0; out.push(o.subarray(0, q));
  }
  /** Up to `most` colours for the pixels that change (use[i]), and each pixel's number in that list, counted from `first`. */
  const HN = new Uint32Array(32768), HR = new Float64Array(32768), HG = new Float64Array(32768), HB = new Float64Array(32768), HI = new Uint8Array(32768);
  function colours(d32, use, most, first, ix) {
    const seen = new Map(), N = d32.length; let last = -1, li = 0, ok = true;
    for (let i = 0; i < N; i++) {                       // few enough colours: every one kept exactly
      if (!use[i]) continue; const c = d32[i] & 0xffffff;
      if (c !== last) { let v = seen.get(c); if (v === undefined) { if (seen.size >= most) { ok = false; break; } v = seen.size; seen.set(c, v); } last = c; li = v; }
      ix[i] = li + first;
    }
    if (ok) return [...seen.keys()].map((c) => [c & 255, (c >> 8) & 255, (c >> 16) & 255]);
    HN.fill(0); HR.fill(0); HG.fill(0); HB.fill(0);
    for (let i = 0; i < N; i++) { if (!use[i]) continue; const c = d32[i], r = c & 255, g = (c >> 8) & 255, b = (c >> 16) & 255, k = ((r >> 3) << 10) | ((g >> 3) << 5) | (b >> 3); HN[k]++; HR[k] += r; HG[k] += g; HB[k] += b; }
    const bins = []; for (let k = 0; k < 32768; k++) if (HN[k]) bins.push({ k, n: HN[k], v: [HR[k] / HN[k], HG[k] / HN[k], HB[k] / HN[k]] });
    const box = (l) => {                                // how much a group of colours is off from its middle, and along which channel
      let n = 0; const s = [0, 0, 0], q = [0, 0, 0]; for (const b of l) { n += b.n; for (let c = 0; c < 3; c++) { s[c] += b.v[c] * b.n; q[c] += b.v[c] * b.v[c] * b.n; } }
      const e = [0, 1, 2].map((c) => q[c] - (s[c] * s[c]) / n), ch = e[0] >= e[1] && e[0] >= e[2] ? 0 : e[1] >= e[2] ? 1 : 2; return { l, n, m: s.map((x) => x / n), ch, e: l.length > 1 ? e[ch] : 0 };
    };
    const boxes = [box(bins)];
    while (boxes.length < most) {
      let bi = 0; for (let i = 1; i < boxes.length; i++) if (boxes[i].e > boxes[bi].e) bi = i;
      const b = boxes[bi]; if (!(b.e > 0)) break;
      const lo = [], hi = []; for (const x of b.l) (x.v[b.ch] <= b.m[b.ch] ? lo : hi).push(x); if (!lo.length || !hi.length) { b.e = 0; continue; }
      boxes[bi] = box(lo); boxes.push(box(hi));
    }
    const pal = boxes.map((b) => b.m.map((x) => Math.max(0, Math.min(255, Math.round(x)))));
    for (const b of bins) { let best = 0, bd = Infinity; for (let i = 0; i < pal.length; i++) { const p = pal[i], a = p[0] - b.v[0], c = p[1] - b.v[1], e = p[2] - b.v[2], q = a * a * 3 + c * c * 4 + e * e * 2; if (q < bd) { bd = q; best = i; } } HI[b.k] = best; }
    for (let i = 0; i < N; i++) { if (!use[i]) continue; const c = d32[i]; ix[i] = HI[(((c & 255) >> 3) << 10) | (((c >> 11) & 31) << 5) | ((c >> 19) & 31)] + first; }
    return pal;
  }
  /** opts: { w, h, frames: [ms each], draw(ctx, i), clear (parts are see-through), step(done), stop() }. Only what changed is written. */
  async function gif(o) {
    const { w, h } = o, N = w * h, out = [], c = document.createElement("canvas"); c.width = w; c.height = h; const x = c.getContext("2d", { willReadFrequently: true });
    const u16 = (v) => [v & 255, v >> 8];
    out.push(new Uint8Array([71, 73, 70, 56, 57, 97, ...u16(w), ...u16(h), 0x70, 0, 0]), new Uint8Array([0x21, 0xff, 11, 78, 69, 84, 83, 67, 65, 80, 69, 50, 46, 48, 3, 1, 0, 0, 0]));
    const use = new Uint8Array(N), ix = new Uint8Array(N); let prev = null, gce = null, cs = 0, owed = 0, bytes = 0, t0 = performance.now();
    for (let i = 0; i < o.frames.length; i++) {
      if (performance.now() - t0 > 30) { if (o.step) o.step(i / o.frames.length); await new Promise((r) => setTimeout(r, 0)); t0 = performance.now(); if (o.stop && o.stop()) return null; }
      x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, w, h); o.draw(x, i);
      const im = x.getImageData(0, 0, w, h), d = new Uint32Array(im.data.buffer);
      owed += o.frames[i] / 10; const delay = Math.max(2, Math.round(owed)); owed -= delay;                                // hundredths of a second, without drifting
      let l = w, r = -1, t = h, b = -1;
      if (o.clear) { for (let k = 0; k < N; k++) use[k] = d[k] >>> 24 >= 128 ? 1 : 0; l = 0; t = 0; r = w - 1; b = h - 1; }
      else for (let y = 0, k = 0; y < h; y++) for (let q = 0; q < w; q++, k++) { const n = !prev || d[k] !== prev[k]; use[k] = n ? 1 : 0; if (n) { if (q < l) l = q; if (q > r) r = q; if (y < t) t = y; b = y; } }
      if (r < 0) { cs = Math.min(65535, cs + delay); gce[4] = cs & 255; gce[5] = cs >> 8; prev = d; continue; }             // nothing moved: the last picture stays longer
      ix.fill(0); const pal = colours(d, use, 255, 1, ix);                                                                  // number 0 = left as it was, or see-through
      let bits = 2; while (1 << bits < pal.length + 1) bits++;
      const ct = new Uint8Array(3 << bits); pal.forEach((p, k) => ct.set(p, (k + 1) * 3));
      const bw = r - l + 1, bh = b - t + 1; let part = ix; if (bw !== w || bh !== h) { part = new Uint8Array(bw * bh); for (let y = 0; y < bh; y++) part.set(ix.subarray((t + y) * w + l, (t + y) * w + l + bw), y * bw); }
      cs = delay; gce = new Uint8Array([0x21, 0xf9, 4, ((o.clear ? 2 : 1) << 2) | 1, cs & 255, cs >> 8, 0, 0]);
      out.push(gce, new Uint8Array([0x2c, ...u16(l), ...u16(t), ...u16(bw), ...u16(bh), 0x80 | (bits - 1)]), ct); lzw(part, bits, out);
      bytes = out.reduce((a, q) => a + q.length, 0); if (o.most && bytes > o.most) return { over: bytes / ((i + 1) / o.frames.length) };      // too big already: how big it would get
      prev = d;
    }
    out.push(new Uint8Array([0x3b])); return new Blob(out, { type: "image/gif" });
  }
  return { read, moves, op, at, index, still, pack, unpack, gif };
})();

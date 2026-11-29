/* aGoldenMeme: AI picture edits that run on this device (nothing is uploaded):
 *  - Remove the background: BRIA's RMBG-1.4 model (the quantized one, about 44 MB) finds the subject; everything else
 *    turns see-through.
 *  - Erase marked parts: MI-GAN (Picsart AI Research, about 28 MB) fills in what you painted over, from what's around it.
 * The models (about 72 MB together) are downloaded from huggingface.co only after you say yes, once, and kept on this device (they're free to use for this;
 * RMBG-1.4 is for non-commercial use, which this is). The engine that runs them is ONNX Runtime for the web (MIT licence), built into the app. */
"use strict";
const AIM = (() => {
  const ORT = /android_asset/.test(location.href) ? "https://agolden.fetch/ort/" : new URL("ort/", location.href).href;   // the engine is part of the app (web/ort, MIT licence): nothing is downloaded for it
  const MODELS = {
    rmbg: { url: "https://huggingface.co/briaai/RMBG-1.4/resolve/main/onnx/model_quantized.onnx", label: "the background remover", mb: 44 },
    migan: { url: "https://huggingface.co/andraniksargsyan/migan/resolve/main/migan_pipeline_v2.onnx", label: "the eraser", mb: 28 },
  };
  let ortP = null; const sessions = {};
  const OK_KEY = "agm-ai-download-ok";
  function askDownload() {
    try { if (localStorage.getItem(OK_KEY) === "1") return Promise.resolve(); } catch (e) {}
    return new Promise((res, rej) => {
      const bg = document.createElement("div");
      bg.style.cssText = "position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;padding:16px";
      bg.innerHTML = '<div role="dialog" aria-modal="true" style="max-width:420px;width:100%;background:var(--card,#1b1c20);color:var(--text,#eee);border:1px solid var(--line,#333);border-radius:14px;padding:18px">' +
        '<div style="font-size:15px;line-height:1.45;margin-bottom:14px">This downloads about 72 MB once, from huggingface.co. Continue?</div>' +
        '<div style="display:flex;gap:8px;justify-content:flex-end"><button class="ghost" data-a="no">Cancel</button><button data-a="yes">Download</button></div></div>';
      const done = (yes) => {
        bg.remove();
        if (!yes) { const e = new Error("Nothing was downloaded."); e.cancel = true; return rej(e); }
        try { localStorage.setItem(OK_KEY, "1"); } catch (e) {}
        res();
      };
      bg.addEventListener("click", (e) => { const a = e.target.closest && e.target.closest("[data-a]"); if (a) done(a.dataset.a === "yes"); else if (e.target === bg) done(false); });
      document.body.appendChild(bg); bg.querySelector('[data-a="yes"]').focus();
    });
  }
  // after a yes, the other model comes down too (quietly), so the yes covers both
  function fetchOther(k) {
    for (const o of Object.keys(MODELS)) if (o !== k) kept(o).then((b) => b || fetch(MODELS[o].url).then((r) => (r.ok ? r.arrayBuffer() : null)).then((b2) => b2 && keep(o, b2))).catch(() => {});
  }
  function loadOrt() {
    if (window.ort) return Promise.resolve(window.ort);
    return ortP || (ortP = new Promise((res, rej) => {
      const s = document.createElement("script"); s.src = ORT + "ort.min.js";
      s.onload = () => { try { ort.env.wasm.wasmPaths = ORT; ort.env.wasm.numThreads = self.crossOriginIsolated ? Math.min(4, navigator.hardwareConcurrency || 2) : 1; } catch (e) {} res(window.ort); };
      s.onerror = () => { ortP = null; rej(new Error("The AI engine couldn't be downloaded. Check the internet connection.")); };
      document.head.appendChild(s);
    }));
  }
  // the models, kept in this device's own database after the first download
  const db = () => new Promise((res, rej) => { const r = indexedDB.open("agm-models", 1); r.onupgradeneeded = () => r.result.createObjectStore("m"); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
  async function kept(k) { try { const d = await db(); return await new Promise((res) => { const q = d.transaction("m").objectStore("m").get(k); q.onsuccess = () => res(q.result || null); q.onerror = () => res(null); }); } catch (e) { return null; } }
  async function keep(k, v) { try { const d = await db(); await new Promise((res) => { const t = d.transaction("m", "readwrite"); t.objectStore("m").put(v, k); t.oncomplete = res; t.onerror = res; }); } catch (e) {} }
  async function model(k, onPct) {
    if (sessions[k]) return sessions[k];
    const ort = await loadOrt(), m = MODELS[k];
    let buf = await kept(k);
    if (!buf) {
      await askDownload();
      let r; try { r = await fetch(m.url); } catch (e) { throw new Error("Couldn't download " + m.label + ". Check the internet connection."); }
      if (!r.ok) throw new Error("Couldn't download " + m.label + " (" + r.status + ").");
      const total = +r.headers.get("content-length") || m.mb * 1048576, rd = r.body.getReader(), parts = []; let got = 0;
      for (;;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); got += value.length; if (onPct) onPct(Math.min(99, Math.round((got / total) * 100))); }
      const u = new Uint8Array(got); let at = 0; for (const p of parts) { u.set(p, at); at += p.length; } buf = u.buffer;
      await keep(k, buf); fetchOther(k);
    }
    sessions[k] = await ort.InferenceSession.create(buf, { executionProviders: ["wasm"] });
    return sessions[k];
  }
  const canvasOf = (w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; };

  /** A copy of `src` (a canvas) with the background see-through. */
  async function removeBackground(src, onPct) {
    const s = await model("rmbg", onPct), ort = window.ort, N = 1024, W = src.width, H = src.height;
    const sm = canvasOf(N, N), g = sm.getContext("2d", { willReadFrequently: true }); g.drawImage(src, 0, 0, N, N);
    const px = g.getImageData(0, 0, N, N).data, inp = new Float32Array(3 * N * N);
    for (let i = 0; i < N * N; i++) { inp[i] = px[i * 4] / 255 - 0.5; inp[N * N + i] = px[i * 4 + 1] / 255 - 0.5; inp[2 * N * N + i] = px[i * 4 + 2] / 255 - 0.5; }
    const out = await s.run({ [s.inputNames[0]]: new ort.Tensor("float32", inp, [1, 3, N, N]) });
    const m = out[s.outputNames[0]].data; let lo = Infinity, hi = -Infinity; for (let i = 0; i < m.length; i++) { if (m[i] < lo) lo = m[i]; if (m[i] > hi) hi = m[i]; }
    const mk = canvasOf(N, N), mg = mk.getContext("2d"), md = mg.createImageData(N, N), span = hi - lo || 1;
    for (let i = 0; i < N * N; i++) { const v = Math.round(((m[i] - lo) / span) * 255); md.data[i * 4] = md.data[i * 4 + 1] = md.data[i * 4 + 2] = 255; md.data[i * 4 + 3] = v; }
    mg.putImageData(md, 0, 0);
    const outC = canvasOf(W, H), og = outC.getContext("2d"); og.drawImage(src, 0, 0);
    og.globalCompositeOperation = "destination-in"; og.imageSmoothingQuality = "high"; og.drawImage(mk, 0, 0, W, H); og.globalCompositeOperation = "source-over";
    return outC;
  }

  /** A copy of `src` with the parts painted in `mask` (any drawn pixel) filled in from their surroundings. Big pictures are
   *  worked on at up to 2048 px and only the filled-in parts are put back, so the rest keeps its full sharpness. */
  async function erase(src, mask, onPct) {
    const s = await model("migan", onPct), ort = window.ort, k = Math.min(1, 2048 / Math.max(src.width, src.height));
    const w = Math.max(8, Math.round(src.width * k)), h = Math.max(8, Math.round(src.height * k));
    const ic = canvasOf(w, h), ig = ic.getContext("2d", { willReadFrequently: true }); ig.fillStyle = "#fff"; ig.fillRect(0, 0, w, h); ig.drawImage(src, 0, 0, w, h);
    const mc = canvasOf(w, h), mg = mc.getContext("2d", { willReadFrequently: true }); mg.drawImage(mask, 0, 0, w, h);
    const px = ig.getImageData(0, 0, w, h).data, mp = mg.getImageData(0, 0, w, h).data, img = new Uint8Array(3 * w * h), msk = new Uint8Array(w * h);
    for (let i = 0; i < w * h; i++) { img[i] = px[i * 4]; img[w * h + i] = px[i * 4 + 1]; img[2 * w * h + i] = px[i * 4 + 2]; msk[i] = mp[i * 4 + 3] > 20 ? 0 : 255; }   // 0 = fill this in, 255 = keep
    const out = await s.run({ [s.inputNames[0]]: new ort.Tensor("uint8", img, [1, 3, h, w]), [s.inputNames[1]]: new ort.Tensor("uint8", msk, [1, 1, h, w]) });
    const o = out[s.outputNames[0]].data, rc = canvasOf(w, h), rg = rc.getContext("2d"), rd = rg.createImageData(w, h);
    for (let i = 0; i < w * h; i++) { rd.data[i * 4] = o[i]; rd.data[i * 4 + 1] = o[w * h + i]; rd.data[i * 4 + 2] = o[2 * w * h + i]; rd.data[i * 4 + 3] = 255; }
    rg.putImageData(rd, 0, 0);
    // only the marked parts (a little wider, softly) take the filled-in picture
    const res = canvasOf(src.width, src.height), g = res.getContext("2d"); g.drawImage(src, 0, 0);
    const patch = canvasOf(src.width, src.height), pg = patch.getContext("2d"); pg.imageSmoothingQuality = "high"; pg.drawImage(rc, 0, 0, src.width, src.height);
    pg.globalCompositeOperation = "destination-in"; pg.filter = "blur(" + Math.max(1, Math.round(2 / k)) + "px)"; pg.drawImage(mask, 0, 0, src.width, src.height); pg.drawImage(mask, 0, 0, src.width, src.height);
    g.drawImage(patch, 0, 0);
    return res;
  }
  return { removeBackground, erase, MODELS };
})();

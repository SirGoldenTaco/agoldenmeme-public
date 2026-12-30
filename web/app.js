/* aGoldenMeme: pick a template (or your own picture), put text and pictures on it, save / share it.
 * Everything is drawn at the picture's real size on one canvas; the screen shows it scaled to fit. */
"use strict";
const DESK = NATIVE.kind === "e", PHONE = NATIVE.kind === "a";
// phone + tablet round (owner 12-19, pick B): the phone's width classes; text size zooms the page, and a page wider than the screen widens innerWidth, so the screen's width counts too
function mFit() { if (!PHONE) return; const z = parseFloat(document.documentElement.style.zoom) || 1, w = Math.min(innerWidth, screen.width || innerWidth) / z, c = document.documentElement.classList; c.toggle("mN", w < 360); c.toggle("mT", w >= 700); }
mFit(); addEventListener("resize", mFit); setTimeout(mFit, 500); new MutationObserver(mFit).observe(document.documentElement, { attributes: true, attributeFilter: ["style"] });
if (DESK) { const wc = document.getElementById("winCard"); if (wc) wc.hidden = false; }      // Settings → Window: the tray, start and quit switches (computer only)

/* ------------------------------------------------------------------ small helpers */
let toastTimer = 0;
function toast(text, bad, ms) { const t = $("toast"); t.textContent = text; t.className = bad ? "bad" : ""; t.hidden = false; clearTimeout(toastTimer); toastTimer = setTimeout(() => (t.hidden = true), ms || 3500); }
const plain = (e) => (e && e.message) || String(e);
const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
function loadImage(src) { return new Promise((res, rej) => { const im = new Image(); im.onload = () => res(im); im.onerror = () => rej(new Error("That picture couldn't be opened.")); im.src = src; }); }
async function blobToCanvas(blob, maxSide) {
  const url = URL.createObjectURL(blob);
  try {
    const im = await loadImage(url);
    let w = im.naturalWidth, h = im.naturalHeight;
    const k = maxSide && Math.max(w, h) > maxSide ? maxSide / Math.max(w, h) : 1;
    const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w * k)); c.height = Math.max(1, Math.round(h * k));
    c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
    return c;
  } finally { URL.revokeObjectURL(url); }
}
/* "Made with" line (owner 12-06): pictures and texts made to share can carry a small line saying which app made them, with
   its public page. Chosen before sharing with the "Add a 'Made with' link" tick box beside the share buttons (remembered).
   Your copy: ticked at first; public copies: not ticked (MADE_DEFAULT false). */
const MADE = { app: "aGoldenMeme", link: "github.com/SirGoldenTaco/agoldenmeme-public" }, MADE_DEFAULT = false;
const madeOn = () => { try { const v = localStorage.getItem("agMadeWith"); return v == null ? MADE_DEFAULT : v === "1"; } catch (e) { return MADE_DEFAULT; } };
const madeSet = (on) => { try { localStorage.setItem("agMadeWith", on ? "1" : "0"); } catch (e) {}      // Settings → Sharing and the tick box stay the same
  const s = document.getElementById("sMadeWith"); if (s) s.checked = on; const bx = document.querySelector("#agMadeBox input"); if (bx) bx.checked = on; };
const madeLine = () => "Made with " + MADE.app + " · " + MADE.link;
/* the line on a small plate in the bottom-right corner of a picture, in the app's own look */
async function madeStamp(blob, type) {
  if (!madeOn() || !blob || (blob.type && !/^image\/(png|jpeg|webp)$/.test(blob.type))) return blob;   // pictures only (an animated GIF or a video is left as it is)
  const bm = await createImageBitmap(blob), c = document.createElement("canvas"); c.width = bm.width; c.height = bm.height;
  const g = c.getContext("2d"); g.drawImage(bm, 0, 0);
  // In the app's own look (owner 12-09): a dark plate with a gold edge, the app's icon, its name in white and gold as in the
  // top bar, then the link, dimmer.
  const m = /^a(Golden)(.*)$/.exec(MADE.app), GOLD = "#e3b341", F = "system-ui,'Segoe UI',Roboto,sans-serif";
  const parts = (fs) => [["Made with ", "500 " + fs + "px " + F, "rgba(255,255,255,.78)"]].concat(m ? [["a", "800 " + fs + "px " + F, "#fff"], [m[1], "800 " + fs + "px " + F, GOLD], [m[2], "800 " + fs + "px " + F, "#fff"]] : [[MADE.app, "800 " + fs + "px " + F, "#fff"]], [["  ·  ", "500 " + fs + "px " + F, "rgba(227,179,65,.75)"], [MADE.link, "500 " + Math.round(fs * 0.92) + "px " + F, "rgba(255,255,255,.72)"]]);
  let fs = Math.max(10, Math.round(Math.min(c.width, c.height) * 0.024)), P, w;
  const set = () => { P = parts(fs); w = 0; for (const p of P) { g.font = p[1]; p[3] = g.measureText(p[0]).width; w += p[3]; } };
  set(); while (w + fs * 4 > c.width && fs > 7) { fs--; set(); }
  // the app's icon from the top bar when the page has one; else a small gold-edged tile
  let ic = null; try { const el = document.querySelector("#agname img, #agname svg"); if (el) { const src = el.tagName === "IMG" ? el.src : "data:image/svg+xml;charset=utf-8," + encodeURIComponent(new XMLSerializer().serializeToString(el)); const im = new Image(); im.src = src; await im.decode(); ic = im; } } catch (e) { ic = null; }
  const pad = Math.round(fs * 0.55), isz = Math.round(fs * 1.35), gap = Math.round(fs * 0.45), h = isz + pad * 2, W = pad + isz + gap + w + pad * 1.4, mrg = Math.round(fs * 0.7);
  const x = c.width - W - mrg, y = c.height - h - mrg, r = Math.round(h * 0.28);
  const rr = (X, Y, Wd, Ht, R) => { g.beginPath(); g.moveTo(X + R, Y); g.arcTo(X + Wd, Y, X + Wd, Y + Ht, R); g.arcTo(X + Wd, Y + Ht, X, Y + Ht, R); g.arcTo(X, Y + Ht, X, Y, R); g.arcTo(X, Y, X + Wd, Y, R); g.closePath(); };
  rr(x, y, W, h, r); g.fillStyle = "rgba(12,13,16,.86)"; g.fill(); g.lineWidth = Math.max(1, fs / 12); g.strokeStyle = "rgba(227,179,65,.85)"; g.stroke();
  const ix = x + pad, iy = y + pad;
  if (ic) { try { g.drawImage(ic, ix, iy, isz, isz); } catch (e) { ic = null; } }
  if (!ic) { rr(ix, iy, isz, isz, isz * 0.24); g.fillStyle = "#1a150c"; g.fill(); g.lineWidth = Math.max(1, fs / 10); g.strokeStyle = GOLD; g.stroke(); g.fillStyle = GOLD; g.font = "800 " + Math.round(isz * 0.62) + "px " + F; g.textBaseline = "middle"; g.textAlign = "center"; g.fillText("a", ix + isz / 2, iy + isz / 2 + 1); g.textAlign = "left"; }
  let tx = ix + isz + gap; g.textBaseline = "middle"; g.textAlign = "left";
  for (const p of P) { g.font = p[1]; g.fillStyle = p[2]; g.fillText(p[0], tx, y + h / 2 + 1); tx += p[3]; }
  const out = type || blob.type || "image/png";
  return await new Promise((r2) => c.toBlob((b) => r2(b || blob), out, 0.92));
}
/* the tick box, put after a row of share buttons */
function madeBox(after) {
  if (!after) return; const old = document.getElementById("agMadeBox"); if (old) old.remove();
  const l = document.createElement("label"); l.id = "agMadeBox"; l.title = "Adds \"" + madeLine() + "\" to what you save, copy or share";
  l.style.cssText = "display:inline-flex;align-items:center;gap:6px;font-size:12.5px;color:var(--dim,#9aa1ad);cursor:pointer;user-select:none;margin:0 4px";
  l.innerHTML = '<input type="checkbox" style="accent-color:#e3b341;width:15px;height:15px;margin:0"> Add a "Made with" link';
  const i = l.querySelector("input"); i.checked = madeOn(); i.onchange = () => madeSet(i.checked);
  after.insertAdjacentElement("afterend", l);
}
const canvasBlob = (c, type, q) => new Promise((res) => c.toBlob(res, type || "image/png", q));
const blobDataUrl = (b) => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = () => rej(r.error); r.readAsDataURL(b); });
async function copyText(t) {
  if (DESK && window.native.copyText) { await window.native.copyText(t); return; }
  if (PHONE && window.AndroidNative.copyText) { window.AndroidNative.copyText(t); return; }
  await navigator.clipboard.writeText(t);
}

/* ------------------------------------------------------------------ settings (all on/off options live in Settings) */
const OPT = Object.assign({ caps: false, outline: false, shadow: false, jpg: false, keep: false, upMain: false, popular: false, sharp: false, related: false, ai: false }, store.get("opt", {}));
const saveOpt = () => store.set("opt", OPT);

/* ------------------------------------------------------------------ storage: the draft, My memes, My templates */
const DB = (() => {
  let dbp = null;
  const open = () => dbp || (dbp = new Promise((res, rej) => { const r = indexedDB.open("agoldenmeme", 1); r.onupgradeneeded = () => { for (const s of ["kv", "memes", "tpl"]) if (!r.result.objectStoreNames.contains(s)) r.result.createObjectStore(s); }; r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); }));
  const tx = (st, mode, fn) => open().then((d) => new Promise((res, rej) => { const t = d.transaction(st, mode), q = fn(t.objectStore(st)); t.oncomplete = () => res(q && q.result); t.onerror = () => rej(t.error); t.onabort = () => rej(t.error); }));
  return {
    put: (st, k, v) => tx(st, "readwrite", (s) => s.put(v, k)), get: (st, k) => tx(st, "readonly", (s) => s.get(k)),
    del: (st, k) => tx(st, "readwrite", (s) => s.delete(k)), all: (st) => tx(st, "readonly", (s) => s.getAll()),
  };
})();

/* ------------------------------------------------------------------ fonts and looks */
const FONTS = [
  { id: "impact", name: "Impact", css: '"Anton","Impact","Haettenschweiler","Arial Narrow",sans-serif', w: 400 },
  { id: "arial", name: "Arial", css: 'Arial,"Helvetica Neue",Roboto,sans-serif', w: 700 },
  { id: "oswald", name: "Oswald", css: '"Oswald","Arial Narrow",sans-serif', w: 700 },
  { id: "comic", name: "Comic", css: '"Comic Neue","Comic Sans MS",cursive', w: 700 },
  { id: "serif", name: "Times", css: '"Times New Roman",Georgia,serif', w: 700 },
  { id: "mono", name: "Typewriter", css: '"Courier New",ui-monospace,monospace', w: 700 },
];
const fontOf = (id) => FONTS.find((f) => f.id === id) || FONTS[0];
const COLORS = ["#ffffff", "#000000", "#e3b341", "#ff3b30", "#34c759", "#0a84ff", "#ff9f0a", "#bf5af2"];

/* ------------------------------------------------------------------ the project being edited */
let P = null;                 // { id, name, base: canvas, layers: [], imgs: {id: canvas}, sel, tplName }
let undo = [], redo = [], dirty = false, tool = "", drag = null, openStyle = null, pen = { color: "#ff3b30", size: 2 };
const cv = $("cv"); let g = cv.getContext("2d");      // g is lent to another canvas while a GIF is made (paintOn)
const W = () => P.base.width, H = () => P.base.height;
const unit = () => Math.max(1, Math.max(W(), H()) / 700);

function newText(o) {
  const w = W() * 0.94, h = H() * 0.2;
  return Object.assign({ t: "text", id: uid(), x: (W() - w) / 2, y: (H() - h) / 2, w, h, rot: 0, text: "", font: "impact", max: Math.round(Math.max(18, H() / 7)),
    color: OPT.outline ? "#ffffff" : "#000000", stroke: "#000000", sw: OPT.outline ? 5 : 0, caps: OPT.caps, align: "center", valign: "middle", bold: false, italic: false, shadow: OPT.shadow, op: 1 }, o || {});
}
/** The usual boxes for a template with n text boxes: top and bottom for two, stacked rows for more. */
function defaultBoxes(n) {
  n = Math.max(1, Math.min(8, n || 2));
  const w = W() * 0.94, x = (W() - w) / 2, out = [];
  if (n === 1) return [newText({ x, y: H() * 0.76, w, h: H() * 0.2 })];
  if (n === 2) { const h = H() * 0.22; return [newText({ x, y: H() * 0.03, w, h }), newText({ x, y: H() * 0.97 - h, w, h })]; }
  const h = (H() * 0.94) / n * 0.82;
  for (let i = 0; i < n; i++) out.push(newText({ x, y: H() * 0.03 + ((H() * 0.94) / n) * i + ((H() * 0.94) / n - h) / 2, w, h, max: Math.round(Math.max(16, H() / (n * 2.6))) }));
  return out;
}

/* ---- undo ---- */
const snap = () => ({ base: P.base, layers: JSON.parse(JSON.stringify(P.layers)), tl: Object.assign({}, P.tl) });
function push() { undo.push(snap()); if (undo.length > 80) undo.shift(); redo = []; touch(); }
function touch() { dirty = true; draftSoon(); keepSoon(); edButtons(); }
function restore(s) { P.base = s.base; P.layers = s.layers; P.tl = s.tl; P.sel = -1; openStyle = null; if (tool === "crop") { CR = { x: 0, y: 0, w: W(), h: H() }; cropRatio = 0; drawCropOpts(); } fit(); drawBoxes(); draw(); touch(); if (tool === "gif") drawGifOpts(); }
function edButtons() { $("eUndo").disabled = !undo.length; $("eRedo").disabled = !redo.length; }

/* ------------------------------------------------------------------ drawing */
/* The canvas holds more pixels than the picture when that looks better: a small template (most are about 500 px wide)
   used to be drawn, and saved, at exactly that size, so the text and the pictures you added came out blocky.
   RK = how many canvas pixels per picture pixel right now. On screen it follows the zoom (sharp when zoomed in);
   for saving it's exportK(): small pictures are saved 2-4x larger (about 1600 px on the long side). */
let RK = 1, Z = 1, TX = 0, TY = 0;              // Z: zoom of the picture in the editor (1 = fits the stage); TX, TY: how far it's been dragged
function place() {                               // the zoomed picture can be dragged anywhere, but never right out of view
  const st = $("edStage"), mx = Math.max(0, (parseFloat(cv.style.width) + st.clientWidth) / 2 - 80), my = Math.max(0, (parseFloat(cv.style.height) + st.clientHeight) / 2 - 80);
  if (Z <= 1.001) TX = TY = 0;
  TX = Math.max(-mx, Math.min(mx, TX)); TY = Math.max(-my, Math.min(my, TY));
  cv.style.transform = TX || TY ? "translate(" + Math.round(TX) + "px," + Math.round(TY) + "px)" : "";
}
const capK = (k) => { k = Math.max(1, Math.min(4, k)); while (k > 1 && W() * k * H() * k > 20e6) k--; return k; };
const exportK = () => (OPT.sharp === false ? 1 : capK(Math.ceil(1600 / Math.max(W(), H()))));
function setRender(k) { RK = k; cv.width = Math.round(W() * k); cv.height = Math.round(H() * k); }
function fit() {
  // as large as fits: the stage is sticky, so it never takes more than about half of a phone screen
  // wide windows: the picture has the whole left side to itself (the editing column is on the right)
  // a tablet (html.mT) has the picture beside the editing column too; when the top row takes more than a fifth of the screen
  // (big text on a small phone; phones only, the computer keeps its picked look) the picture keeps to about half of what is left under it, so the tools and text boxes can still be reached (12-19)
  const st0 = $("edStage"), wide = (innerWidth / (parseFloat(document.documentElement.style.zoom) || 1) >= 900 || document.documentElement.classList.contains("mT")) && st0.clientHeight > 100;
  const availW = wide ? st0.clientWidth - 20 : Math.min(document.documentElement.clientWidth - 20, st0.clientWidth > 120 ? st0.clientWidth - 20 : 1100, 1100), sh = $("edScroll").clientHeight || innerHeight, availH = wide ? st0.clientHeight - 20 : Math.max(120, Math.min(innerHeight * (innerWidth < 700 ? 0.46 : 0.62), PHONE && sh < innerHeight * 0.8 ? sh * 0.55 : Infinity));
  const k = Math.min(availW / W(), availH / H(), wide ? 4 : 1.6);
  const cw = Math.round(W() * k * Z), ch = Math.round(H() * k * Z);
  cv.style.width = cw + "px"; cv.style.height = ch + "px";
  const st = $("edStage"); st.style.maxHeight = Math.round(availH + 20) + "px"; st.classList.toggle("zoomed", Z > 1.001);
  setRender(capK(Math.ceil((cw * (window.devicePixelRatio || 1)) / W() - 0.05)));
  const zl = $("eZoom"); if (zl) zl.textContent = Math.round(Z * 100) + "%";
  place();
}
/* Zoom in on the picture (Ctrl + wheel, Ctrl + / -, the − 100% + buttons, or two fingers). The point under the mouse
   or between the fingers stays where it is; when it's bigger than the stage, scroll or drag with two fingers to move around. */
function zoomTo(z, cx, cy) {
  z = Math.max(1, Math.min(8, z)); if (!P || Math.abs(z - Z) < 0.001) return;
  const st = $("edStage"), r = cv.getBoundingClientRect(), sr = st.getBoundingClientRect();
  if (cx == null) { cx = sr.left + sr.width / 2; cy = sr.top + sr.height / 2; }
  const fx = (cx - r.left) / r.width, fy = (cy - r.top) / r.height;
  Z = z; fit(); draw();
  const r2 = cv.getBoundingClientRect();                    // put the same spot of the picture back under the pointer
  TX += cx - (r2.left + fx * r2.width); TY += cy - (r2.top + fy * r2.height); place();
}
const ZSTEPS = [1, 1.25, 1.5, 2, 3, 4, 6, 8];
function zoomStep(d, cx, cy) {
  if (d === 0) return zoomTo(1);
  let i = 0; ZSTEPS.forEach((v, j) => { if (Math.abs(v - Z) < Math.abs(ZSTEPS[i] - Z)) i = j; });
  if (d > 0 && ZSTEPS[i] <= Z + 0.001) i++; else if (d < 0 && ZSTEPS[i] >= Z - 0.001) i--;
  zoomTo(ZSTEPS[Math.max(0, Math.min(ZSTEPS.length - 1, i))], cx, cy);
}
const editing = () => !!P && !$("editor").hidden && !$("editor").classList.contains("away");
// while a meme is open, the zoom keys and Ctrl + wheel zoom the picture instead of changing the text size
window.agZoomWheel = (e) => { if (!editing()) return false; zoomTo(Z * (e.deltaY < 0 ? 1.2 : 1 / 1.2), e.clientX, e.clientY); return true; };
// the wheel alone zooms too, right where the pointer is, when the picture has its own side of the window (wide windows)
$("edStage").addEventListener("wheel", (e) => { if (e.ctrlKey || !editing() || innerWidth < 900) return; e.preventDefault(); zoomTo(Z * (e.deltaY < 0 ? 1.2 : 1 / 1.2), e.clientX, e.clientY); }, { passive: false });
window.agZoomKey = (d) => { if (!editing()) return false; zoomStep(d); return true; };
const scale = () => { const r = cv.getBoundingClientRect(); return r.width ? W() / r.width : 1; };
function fontStr(L, size) { const f = fontOf(L.font); return (L.italic ? "italic " : "") + (L.bold ? 900 : f.w) + " " + size + "px " + f.css; }
function wrap(L, size) {
  g.font = fontStr(L, size);
  const lines = []; let over = false;
  for (const para of (L.caps ? L.text.toUpperCase() : L.text).split("\n")) {
    let cur = "";
    for (const word of para.split(/\s+/).filter(Boolean)) {
      const tryLine = cur ? cur + " " + word : word;
      if (g.measureText(tryLine).width <= L.w || !cur) { cur = tryLine; if (g.measureText(cur).width > L.w) over = true; }
      else { lines.push(cur); cur = word; if (g.measureText(cur).width > L.w) over = true; }
    }
    lines.push(cur);
  }
  return { lines, over };
}
/** The biggest size (up to the box's own maximum) at which the text fits its box. */
function layout(L) {
  if (!L.text.trim()) return null;
  let lo = 6, hi = Math.max(6, Math.round(Math.min(L.max, L.h))), best = null;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1, r = wrap(L, mid);
    if (!r.over && r.lines.length * mid * 1.14 <= L.h + 0.5) { best = { size: mid, lines: r.lines }; lo = mid + 1; } else hi = mid - 1;
  }
  return best || { size: 6, lines: wrap(L, 6).lines };
}
function drawLayer(L) {
  g.save();
  if (L.t === "pen") {
    g.lineCap = "round"; g.lineJoin = "round"; g.strokeStyle = L.color; g.lineWidth = L.size * 2.5 * unit();
    g.beginPath(); L.pts.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); if (L.pts.length === 1) g.lineTo(L.pts[0][0] + 0.1, L.pts[0][1]); g.stroke();
    g.restore(); return;
  }
  g.translate(L.x + L.w / 2, L.y + L.h / 2); g.rotate(L.rot || 0); g.globalAlpha = L.op == null ? 1 : L.op;
  if (L.fx || L.fy) g.scale(L.fx ? -1 : 1, L.fy ? -1 : 1);          // flipped side to side / upside down
  if (L.t === "img") {
    const im = P.imgs[L.img];
    if (im) {
      const f = picFilter(L), r = ((L.round || 0) / 100) * Math.min(L.w, L.h) / 2;
      const shape = () => { g.beginPath(); if (r > 0 && g.roundRect) g.roundRect(-L.w / 2, -L.h / 2, L.w, L.h, r); else g.rect(-L.w / 2, -L.h / 2, L.w, L.h); };
      g.save(); if (r > 0) { shape(); g.clip(); } if (f) g.filter = f; g.drawImage(MOV.at(im, NOW), -L.w / 2, -L.h / 2, L.w, L.h); g.restore();
      if (L.bw > 0) { g.lineWidth = L.bw * 1.5 * unit(); g.strokeStyle = L.bc || "#ffffff"; g.lineJoin = "round"; shape(); g.stroke(); }
    }
    g.restore(); return;
  }
  const lay = layout(L);
  if (lay) {
    const { size, lines } = lay, lh = size * 1.14, total = lines.length * lh;
    g.font = fontStr(L, size); g.textAlign = L.align; g.textBaseline = "middle"; g.lineJoin = "round"; g.miterLimit = 2;
    const x = L.align === "left" ? -L.w / 2 : L.align === "right" ? L.w / 2 : 0;
    let y = (L.valign === "top" ? -L.h / 2 : L.valign === "bottom" ? L.h / 2 - total : -total / 2) + lh / 2;
    if (L.shadow) { g.shadowColor = "rgba(0,0,0,.85)"; g.shadowBlur = size * 0.14; g.shadowOffsetX = size * 0.04; g.shadowOffsetY = size * 0.05; }
    for (const line of lines) {
      if (L.sw > 0) { g.strokeStyle = L.stroke; g.lineWidth = size * L.sw * 0.032; g.strokeText(line, x, y); }
      if (L.sw > 0 && L.shadow) { g.save(); g.shadowColor = "transparent"; g.fillStyle = L.color; g.fillText(line, x, y); g.restore(); }
      else { g.fillStyle = L.color; g.fillText(line, x, y); }
      y += lh;
    }
  }
  g.restore();
}
/** A picture's colour settings as a canvas filter ("" when it's untouched). */
function picFilter(L) {
  const p = [];
  if (L.bri != null && L.bri !== 1) p.push("brightness(" + L.bri + ")");
  if (L.con != null && L.con !== 1) p.push("contrast(" + L.con + ")");
  if (L.sat != null && L.sat !== 1) p.push("saturate(" + L.sat + ")");
  if (L.fxl === "bw") p.push("grayscale(1)"); else if (L.fxl === "sepia") p.push("sepia(1)"); else if (L.fxl === "invert") p.push("invert(1)");
  if (L.blur > 0) p.push("blur(" + (L.blur * unit()).toFixed(1) + "px)");
  return p.join(" ");
}
const HANDLES = [[-1, -1], [0, -1], [1, -1], [1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0]];
/** The round turning handle sits above the box, or below it when the box touches the top of the picture. */
const rotSide = (L) => (L.y - 34 * scale() < 0 && Math.abs(Math.sin(L.rot || 0)) < 0.5 && Math.cos(L.rot || 0) > 0 ? 1 : -1);
function draw(forExport) {
  if (!P) return;
  g.setTransform(RK, 0, 0, RK, 0, 0); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = "high";
  g.clearRect(0, 0, W(), H()); g.drawImage(MOV.at(P.base, NOW), 0, 0);
  // erase marks never go into the meme; in a moving one, a text shows for its own part only (faint while it is picked)
  P.layers.forEach((L, i) => { if (forExport && L.mask) return; if (shows(L)) drawLayer(L); else if (!forExport && i === P.sel) drawLayer(Object.assign({}, L, { op: (L.op == null ? 1 : L.op) * 0.3 })); });
  if (forExport) return;
  wake();
  if (tool === "crop" && CR) { drawCrop(); return; }
  const s = scale();
  // empty text boxes show where they are
  P.layers.forEach((L, i) => {
    if (L.t !== "text" || (L.text.trim() && i !== P.sel)) return;
    g.save(); g.translate(L.x + L.w / 2, L.y + L.h / 2); g.rotate(L.rot || 0);
    g.strokeStyle = i === P.sel ? "#e3b341" : "rgba(255,255,255,.75)"; g.lineWidth = 1.5 * s; g.setLineDash([7 * s, 5 * s]); g.strokeRect(-L.w / 2, -L.h / 2, L.w, L.h);
    if (!L.text.trim()) { g.setLineDash([]); g.font = "600 " + Math.round(13 * s) + "px system-ui,sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.lineWidth = 3 * s; g.strokeStyle = "rgba(0,0,0,.7)"; g.fillStyle = "#fff"; g.strokeText("Text " + (textIndex(i) + 1), 0, 0); g.fillText("Text " + (textIndex(i) + 1), 0, 0); }
    g.restore();
  });
  const L = P.layers[P.sel];
  if (L && L.t !== "pen") {
    g.save(); g.translate(L.x + L.w / 2, L.y + L.h / 2); g.rotate(L.rot || 0);
    g.strokeStyle = "#e3b341"; g.lineWidth = 1.5 * s; g.setLineDash([7 * s, 5 * s]); g.strokeRect(-L.w / 2, -L.h / 2, L.w, L.h); g.setLineDash([]);
    const hs = 12 * s; g.fillStyle = "#e3b341"; g.strokeStyle = "#14161a"; g.lineWidth = s;
    for (const [hx, hy] of HANDLES) { g.beginPath(); g.rect((hx * L.w) / 2 - hs / 2, (hy * L.h) / 2 - hs / 2, hs, hs); g.fill(); g.stroke(); }
    const rs = rotSide(L), ry = rs * (L.h / 2 + 26 * s);
    g.beginPath(); g.moveTo(0, (rs * L.h) / 2); g.lineTo(0, ry); g.strokeStyle = "#e3b341"; g.lineWidth = 1.5 * s; g.stroke();
    g.beginPath(); g.arc(0, ry, 8 * s, 0, Math.PI * 2); g.fill(); g.strokeStyle = "#14161a"; g.lineWidth = s; g.stroke();
    g.restore();
  }
}
const textIndex = (i) => P.layers.slice(0, i).filter((x) => x.t === "text").length;

/* ------------------------------------------------------------------ moving memes (12-30, owner: "agoldenmeme should let you make memes with gif")
   A GIF, animated WebP or animated PNG keeps moving (moving.js), as the picture itself or as one added on top. NOW is the moment
   shown; P.tl holds what the GIF tool sets: the part that's kept (a, b: 0 to 1), the speed, the size and what Save makes. A text
   or an added picture can show for a part of it only (L.a, L.b). */
let NOW = 0, PLAY = true, playRaf = 0, playLast = 0, playKey = "", making = false;
const TL = () => ({ a: 0, b: 1, sp: 1, size: "auto", out: "gif" });
const picMoves = (L) => L.t === "img" && !!P.imgs[L.img] && !!P.imgs[L.img].mv;
/** What sets the time: the main picture when it moves, else the longest moving picture on it; null when nothing moves. */
function clock() { if (!P) return null; if (P.base.mv) return P.base.mv.src; let m = null; for (const L of P.layers) if (picMoves(L) && (!m || P.imgs[L.img].mv.src.dur > m.dur)) m = P.imgs[L.img].mv.src; return m; }
const gifOut = () => !!clock() && P.tl.out !== "still";
const shows = (L) => { const c = L.a > 0 || L.b < 1 ? clock() : null; if (!c) return true; const x = (NOW % c.dur) / c.dur; return x >= (L.a || 0) && (L.b == null || L.b >= 1 || x < L.b); };
const secs = (ms) => (ms / 1000).toFixed(1) + " s";
function wake() { if (!playRaf && PLAY && !making && clock()) { playLast = 0; playRaf = requestAnimationFrame(tick); } }
function tick(ts) {
  playRaf = 0; const c = clock(); if (!c || !PLAY || making || !editing()) return;
  playRaf = requestAnimationFrame(tick);
  const dt = playLast ? Math.min(250, ts - playLast) : 0, a = P.tl.a * c.dur, b = Math.max(a + 20, P.tl.b * c.dur); playLast = ts;
  NOW += dt * P.tl.sp; if (NOW < a || NOW >= b) NOW = a + (Math.max(0, NOW - a) % (b - a));
  const key = [P.base].concat(P.layers.filter(picMoves).map((L) => P.imgs[L.img])).map((m) => (m.mv ? MOV.index(m.mv.src, NOW) : 0)).join() + P.layers.map((L) => (shows(L) ? 1 : 0)).join("");
  if (key !== playKey) { playKey = key; draw(); }
  gifClock();
}
/** The seek bar and the time in the GIF tool follow what's playing. */
function gifClock() { const r = $("gfAt"), c = clock(); if (tool !== "gif" || !r || !c) return; if (document.activeElement !== r || PLAY) r.value = NOW / c.dur; $("gfSec").textContent = secs(NOW) + " / " + secs(c.dur); }
function setPlay(on) { PLAY = on; const b = $("gfPlay"); if (b) { b.textContent = on ? "⏸ Pause" : "▶ Play"; } wake(); }
/** The GIF button and the word on Save, whenever pictures came or went. */
function gifSync() {
  const on = !!clock(); $("tGif").hidden = !on; $("eSave").textContent = gifOut() ? "Save GIF" : "Save"; $("eSave").title = gifOut() ? "Saves the moving meme as a GIF" : "";
  if (!on && tool === "gif") setTool("gif"); if (!on) NOW = 0;
}
function drawGifOpts() {
  const b = $("gifOpts"), c = clock(); b.textContent = ""; if (!c) return;
  const lab = (t, v) => { const l = el("div", "lbl", t); l.style.cssText = "font-size:12px;color:var(--dim);margin:10px 0 4px"; if (v != null) { const s = el("span", "gfV", v); s.setAttribute("data-no-t", ""); l.append(" ", s); } b.appendChild(l); return l; };
  b.appendChild(el("div", "kv", "This picture moves. Text and pictures stay on it while it plays, and Save makes a GIF."));
  const row = el("div", "gfRow"), p = el("button", "ghost small"); p.type = "button"; p.id = "gfPlay"; p.title = "Play or pause (Space)"; p.onclick = () => setPlay(!PLAY);
  const at = el("input"); at.type = "range"; at.id = "gfAt"; at.min = 0; at.max = 0.999; at.step = 0.001; at.setAttribute("aria-label", "Moment"); at.oninput = () => { setPlay(false); NOW = at.value * c.dur; draw(); gifClock(); };
  const s = el("span", "gfV"); s.id = "gfSec"; s.setAttribute("data-no-t", ""); row.append(p, at, s); b.appendChild(row); setPlay(PLAY);
  const cut = (name, k) => { const l = lab(name, secs(P.tl[k] * c.dur)), r = slider(0, 1, 0.005, P.tl[k], (v) => { P.tl[k] = k === "a" ? Math.min(v, P.tl.b - 0.02) : Math.max(v, P.tl.a + 0.02); l.lastChild.textContent = secs(P.tl[k] * c.dur); NOW = (k === "a" ? P.tl.a : Math.max(P.tl.a, P.tl.b - 0.01)) * c.dur; }); r.setAttribute("aria-label", name); b.appendChild(r); };
  cut("Start at", "a"); cut("End at", "b");
  const pick = (name, k, list) => { lab(name); b.appendChild(chips(list, P.tl[k], (v) => { push(); P.tl[k] = v; drawGifOpts(); gifSync(); })); };
  pick("Speed", "sp", [[0.5, "0.5×"], [0.75, "0.75×"], [1, "1×"], [1.5, "1.5×"], [2, "2×"]]);
  pick("Save makes", "out", [["gif", "A GIF"], ["still", "A picture of this moment"]]);
  if (P.tl.out !== "still") { pick("Size", "size", [["auto", "Under 10 MB"], [480, "480 px"], [640, "640 px"], ["full", "Same as the original"]]); b.appendChild(el("div", "kv gfNote", "Under 10 MB fits every chat, Discord too: a long GIF is made smaller until it does.")); }
  const st = el("div", "chips"); st.style.marginTop = "12px"; const f = el("button", "", "Make it a still picture"); f.type = "button"; f.title = "Keeps this moment only; every tool works on it then. Undo (↶) brings the movement back."; f.onclick = () => freeze(null); st.appendChild(f); b.appendChild(st);
  gifClock();
}
/** One moment of a moving picture as an ordinary one (the main picture, or an added one). */
function freeze(L) {
  push(); const L2 = L ? [L] : P.base.mv ? [] : P.layers.filter(picMoves);
  if (!L && P.base.mv) P.base = MOV.still(P.base, NOW);
  for (const x of L2) { const id = uid(); P.imgs[id] = MOV.still(P.imgs[x.img], NOW); x.img = id; }
  drawBoxes(); draw(); if (tool === "erase") drawEraseOpts(); toast("Now a still picture. Undo (↶) brings the movement back.", false, 5000);
}
/** The tools that change the picture's own dots work on a still one: says so, true when it moves. */
function stillFirst(L) { const c = L ? P.imgs[L.img] : P.base; if (!c || !c.mv) return false; toast("That picture moves: press “Make it a still picture” first, or pick another one.", true, 6000); return true; }
/** Draws one moment of a meme on any canvas, without touching what's on screen. */
function paintOn(ctx, F, k, ms) { const was = [P, g, RK, NOW]; try { P = F; g = ctx; RK = k; NOW = ms; draw(true); } finally { [P, g, RK, NOW] = was; } }
async function makeGif() {
  const c = clock(), t = P.tl, D = c.dur, A = t.a * D, B = Math.max(A + 20, t.b * D), F = Object.assign({}, P, { layers: JSON.parse(JSON.stringify(P.layers)), sel: -1 }), w0 = W(), h0 = H(), long = Math.max(w0, h0), fr = [];
  for (const f of c.fr) { const s = Math.max(f.t, A), e = Math.min(f.t + f.d, B), d = (e - s) / t.sp; if (e - s < 0.5) continue; const last = fr[fr.length - 1]; if (last && last.d < 19.9) last.d += d; else fr.push({ at: s + 0.01, d }); }      // no frame under 20 ms: browsers slow those down
  let side = t.size === "full" ? long : t.size === "auto" ? Math.min(800, Math.max(long, Math.min(480, long * 2))) : +t.size; const most = t.size === "auto" ? 9.7e6 : 0;
  const tiny = document.createElement("canvas"), tk = Math.min(1, 96 / long); tiny.width = Math.max(1, Math.round(w0 * tk)); tiny.height = Math.max(1, Math.round(h0 * tk)); const tx = tiny.getContext("2d", { willReadFrequently: true });
  making = true;
  try {
    let clear = false; for (let i = 0; i < fr.length && !clear; i += Math.max(1, Math.floor(fr.length / 40))) { paintOn(tx, F, tk, fr[i].at); const d = tx.getImageData(1, 1, Math.max(1, tiny.width - 2), Math.max(1, tiny.height - 2)).data; for (let q = 3; q < d.length; q += 4) if (d[q] < 128) { clear = true; break; } }
    for (let go = 0; ; go++) {
      const k = side / long, w = Math.max(1, Math.round(w0 * k)), h = Math.max(1, Math.round(h0 * k)); let plate = null;
      if (madeOn()) { const e = document.createElement("canvas"); e.width = w; e.height = h; plate = await createImageBitmap(await madeStamp(await canvasBlob(e, "image/png"), "image/png")); }
      const r = await MOV.gif({ w, h, clear, frames: fr.map((f) => f.d), most: go < 6 && side > 160 ? most : 0, step: (x) => toast("Making the GIF… " + Math.round(x * 100) + "%", false, 120000),
        draw: (ctx, i) => { paintOn(ctx, F, k, fr[i].at); if (plate) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(plate, 0, 0); } } });
      if (!r.over) { return r; }
      side = Math.max(160, Math.round(side * Math.max(0.5, Math.min(0.92, Math.sqrt(9e6 / r.over)))));
    }
  } finally { making = false; $("toast").hidden = true; wake(); }
}
/** What a draft, My memes or a template keeps of a picture (a moving one: its file and what was done to it), and back. */
const keepPic = async (c) => MOV.pack(c) || (await canvasBlob(c));
const backPic = (o) => (o && o.moving ? MOV.unpack(o) : blobToCanvas(o));
/** Opens a picture; one that moves stays moving. */
async function openPic(blob, maxSide, maxMoving) {
  if (await MOV.moves(blob)) { toast("Opening the GIF…", false, 60000); try { const c = await MOV.read(blob, maxMoving || 1280); if (c) return c; } catch (e) { } finally { $("toast").hidden = true; }
    if (!("ImageDecoder" in window)) toast("This device can't play moving pictures here, so it opened as a still one.", false, 6000); }
  return blobToCanvas(blob, maxSide);
}
/* A GIF copied in a browser arrives on the clipboard as one still picture, with the address of the real one beside it: that one is
   fetched (Internet on only). A pasted or dropped link to a GIF, or to its page on Tenor or Giphy, works too. */
const LINK = /^https?:\/\/[^\s"'<>]+$/i, MAYBE = /\.(gif|webp|png)(\?|#|$)|tenor\.com|giphy\.com|\/\/(cdn|media)\.discordapp\./i;
function gifLink(html, text) { const m = /<img[^>]+src=["'](https?:[^"']+)["']/i.exec(html || ""), u = m ? m[1].replace(/&amp;/g, "&") : (text || "").trim(); return LINK.test(u) && MAYBE.test(u) ? u : ""; }
async function fromLink(u) {
  if (!u || !AGC.net()) return null; toast("Fetching the picture…", false, 40000);
  try {
    let r = await BIG.grab(u, { max: 40e6, timeout: 30000 });
    if (r.ok && /html/.test(r.type)) { const t = new TextDecoder().decode(r.bytes), m = /<meta[^>]+property=["']og:image["'][^>]*content=["']([^"']+)/i.exec(t) || /<meta[^>]+content=["']([^"']+)["'][^>]*property=["']og:image["']/i.exec(t); if (!m) return null; r = await BIG.grab(m[1].replace(/&amp;/g, "&"), { max: 40e6, timeout: 30000 }); }
    return r.ok && r.bytes && r.bytes.length > 100 && /^image\//.test(r.type) ? new Blob([r.bytes], { type: r.type }) : null;
  } catch (e) { return null; } finally { $("toast").hidden = true; }
}
/** Something pasted or dropped: the moving original when there is one, else the still picture that came with it. */
async function openGiven(file, html, text, name) {
  if (file && (await MOV.moves(file))) return openBlob(file, name);
  const b = await fromLink(gifLink(html, file ? "" : text)); if (b && (!file || (await MOV.moves(b)))) return openBlob(b, name);
  if (file) return openBlob(file, name); throw new Error(AGC.net() ? "There's no picture at that link." : "Internet is off in this app (Settings → AI/Internet).");
}

/* ------------------------------------------------------------------ pointer: select, move, resize, turn, draw */
function pos(e) { const r = cv.getBoundingClientRect(); return { x: ((e.clientX - r.left) / r.width) * W(), y: ((e.clientY - r.top) / r.height) * H() }; }
function local(L, p) { const cx = L.x + L.w / 2, cy = L.y + L.h / 2, c = Math.cos(-(L.rot || 0)), s = Math.sin(-(L.rot || 0)), dx = p.x - cx, dy = p.y - cy; return { x: dx * c - dy * s, y: dx * s + dy * c }; }
function hitHandle(L, p) {
  const q = local(L, p), reach = 20 * scale();
  if (Math.hypot(q.x, q.y - rotSide(L) * (L.h / 2 + 26 * scale())) < reach) return "rot";
  let best = null, bd = reach;
  for (const h of HANDLES) { const d = Math.hypot(q.x - (h[0] * L.w) / 2, q.y - (h[1] * L.h) / 2); if (d < bd) { bd = d; best = h; } }
  return best;
}
const inside = (L, p) => { const q = local(L, p); return Math.abs(q.x) <= L.w / 2 && Math.abs(q.y) <= L.h / 2; };
function select(i) { if (P.sel === i) return; P.sel = i; if (openStyle && (!P.layers[i] || P.layers[i].id !== openStyle)) openStyle = null; drawBoxes(); }
function start(e) {
  if (!P || (e.button != null && e.button !== 0)) return;
  const p = pos(e);
  try { cv.setPointerCapture(e.pointerId); } catch (x) {}
  if (tool === "draw") { push(); const L = { t: "pen", id: uid(), pts: [[p.x, p.y]], color: pen.color, size: pen.size }; P.layers.push(L); drag = { type: "pen", L }; draw(); return; }
  if (tool === "erase" && eraseMode === "wand") { wandAt(p); return; }
  if (tool === "crop") { cropStart(p); return; }
  if (tool === "erase") { const L = { t: "pen", mask: true, id: uid(), pts: [[p.x, p.y]], color: "rgba(255,59,48,.55)", size: eraseSize }; P.layers.push(L); drag = { type: "pen", L }; draw(); return; }
  const S = P.layers[P.sel];
  if (S && S.t !== "pen") {
    const h = hitHandle(S, p);
    if (h) { drag = { type: h === "rot" ? "rot" : "size", h, L: S, from: Object.assign({}, S), at: p, moved: false, side: rotSide(S) }; return; }
  }
  for (let i = P.layers.length - 1; i >= 0; i--) {
    const L = P.layers[i];
    if (L.t === "pen" || !inside(L, p)) continue;
    select(i); drag = { type: "move", L, from: Object.assign({}, L), at: p, moved: false }; draw(); return;
  }
  select(-1); draw();
  if (Z > 1.001) { drag = { type: "pan", x: e.clientX, y: e.clientY, tx: TX, ty: TY }; cv.style.cursor = "grabbing"; }      // nothing there: hold and drag to move the zoomed picture
}
function move(e) {
  if (!drag) return;
  const p = pos(e), L = drag.L, f = drag.from;
  if (drag.type === "pen") { L.pts.push([p.x, p.y]); draw(); return; }
  if (drag.type === "crop") { cropDrag(p); const z = $("cropSize"); if (z) z.textContent = Math.round(CR.w) + " × " + Math.round(CR.h) + " px"; return; }
  if (!drag.moved) { if (Math.hypot(p.x - drag.at.x, p.y - drag.at.y) < 3 * scale()) return; push(); drag.moved = true; }
  if (drag.type === "move") {
    L.x = f.x + p.x - drag.at.x; L.y = f.y + p.y - drag.at.y;
    // a light snap to the middle of the picture
    const cx = L.x + L.w / 2, snapD = 6 * scale(); if (Math.abs(cx - W() / 2) < snapD) L.x = W() / 2 - L.w / 2;
  } else if (drag.type === "rot") {
    const cx = f.x + f.w / 2, cy = f.y + f.h / 2;
    let a = Math.atan2(p.y - cy, p.x - cx) - (drag.side * Math.PI) / 2;
    const step = Math.PI / 12, near = Math.round(a / step) * step; if (Math.abs(a - near) < 0.05) a = near;      // snaps every 15°
    L.rot = a;
  } else {
    const [sx, sy] = drag.h, min = 24 * scale(), q = local(f, p);
    const ax = (-sx * f.w) / 2, ay = (-sy * f.h) / 2;                         // the corner or side that stays put
    let nw = sx ? Math.max(min, Math.abs(q.x - ax)) : f.w, nh = sy ? Math.max(min, Math.abs(q.y - ay)) : f.h;
    if (L.t === "img" && sx && sy) { const r = f.w / f.h; if (nw / nh > r) nh = nw / r; else nw = nh * r; }   // pictures keep their shape from a corner
    const lx = sx ? ax + (sx * nw) / 2 : 0, ly = sy ? ay + (sy * nh) / 2 : 0;
    const c = Math.cos(f.rot || 0), s = Math.sin(f.rot || 0), cx = f.x + f.w / 2 + lx * c - ly * s, cy = f.y + f.h / 2 + lx * s + ly * c;
    L.w = nw; L.h = nh; L.x = cx - nw / 2; L.y = cy - nh / 2;
  }
  draw();
}
function end() {
  if (!drag) return;
  const d = drag; drag = null;
  if (d.type === "pen") touch();
  else if (d.moved) touch();
  draw();
}
/* two fingers: pinch to zoom, drag to move around (whatever the first finger had started is taken back) */
const touches = new Map(); let pinch = null;
function pinchStart() {
  if (drag) {
    if (drag.type === "pen") { P.layers.pop(); undo.pop(); edButtons(); }
    else if (drag.moved) { Object.assign(drag.L, drag.from); undo.pop(); edButtons(); }
    drag = null; draw();
  }
  const [a, b] = [...touches.values()];
  pinch = { d: Math.hypot(a.x - b.x, a.y - b.y) || 1, z: Z, mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2 };
}
function pinchMove() {
  const [a, b] = [...touches.values()], mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2, st = $("edStage");
  TX += mx - pinch.mx; TY += my - pinch.my; pinch.mx = mx; pinch.my = my; place();
  zoomTo(pinch.z * (Math.hypot(a.x - b.x, a.y - b.y) / pinch.d), mx, my);
}
cv.addEventListener("pointerdown", (e) => {
  if (e.pointerType === "touch") { touches.set(e.pointerId, { x: e.clientX, y: e.clientY }); if (touches.size === 2) { pinchStart(); return; } if (touches.size > 2) return; }
  if (e.button === 1) { e.preventDefault(); drag = { type: "pan", x: e.clientX, y: e.clientY, tx: TX, ty: TY }; try { cv.setPointerCapture(e.pointerId); } catch (x) {} return; }   // middle button: drag the zoomed picture around
  start(e);
});
cv.addEventListener("pointermove", (e) => {
  if (touches.has(e.pointerId)) { touches.set(e.pointerId, { x: e.clientX, y: e.clientY }); if (pinch && touches.size >= 2) { pinchMove(); return; } }
  if (pinch) return;
  if (drag && drag.type === "pan") { TX = drag.tx + e.clientX - drag.x; TY = drag.ty + e.clientY - drag.y; place(); return; }
  move(e);
});
const lift = (e) => {
  touches.delete(e.pointerId);
  if (pinch) { if (touches.size < 2) pinch = touches.size ? pinch : null; return; }
  if (drag && drag.type === "pan") { drag = null; cv.style.cursor = tool === "draw" ? "crosshair" : "default"; return; }
  end(e);
};
cv.addEventListener("pointerup", lift); cv.addEventListener("pointercancel", lift);
cv.addEventListener("auxclick", (e) => e.preventDefault());
$("eZoomIn").onclick = () => zoomStep(1); $("eZoomOut").onclick = () => zoomStep(-1); $("eZoom").onclick = () => zoomStep(0);

/* ------------------------------------------------------------------ the list of text boxes and their looks */
function chips(list, cur, pick) { const d = el("div", "chips"); for (const [v, label] of list) { const b = el("button", v === cur ? "on" : "", label); b.type = "button"; b.onclick = () => pick(v); d.appendChild(b); } return d; }
function swatches(cur, pick) {
  const d = el("div", "sws");
  for (const c of COLORS) { const b = el("button", c === cur ? "on" : ""); b.type = "button"; b.style.background = c; b.title = c; b.onclick = () => pick(c); d.appendChild(b); }
  const p = el("input"); p.type = "color"; p.value = /^#[0-9a-f]{6}$/i.test(cur) ? cur : "#ffffff"; p.title = "Another colour"; p.oninput = () => pick(p.value, true); d.appendChild(p);
  return d;
}
function slider(min, max, step, val, onIn) { const r = el("input"); r.type = "range"; r.min = min; r.max = max; r.step = step; r.value = val; let pushed = false; r.oninput = () => { if (!pushed) { push(); pushed = true; } onIn(+r.value); draw(); touch(); }; r.onchange = () => (pushed = false); return r; }
/** Rows every element has: flip, turn, see-through, order, duplicate. */
function commonRows(s, L, set) {
  const lbl = (t) => s.appendChild(el("div", "lbl", t));
  lbl("Flip and turn");
  const ft = el("div", "chips");
  const tog = (k, label) => { const b = el("button", L[k] ? "on" : "", label); b.type = "button"; b.onclick = () => set(k, !L[k]); ft.appendChild(b); };
  tog("fx", "⇋ Flip sideways"); tog("fy", "⇵ Flip upside down");
  const turn = (label, d) => { const b = el("button", "", label); b.type = "button"; b.onclick = () => set("rot", (L.rot || 0) + d); ft.appendChild(b); };
  turn("↺ 90°", -Math.PI / 2); turn("↻ 90°", Math.PI / 2);
  const level = el("button", "", "Straighten"); level.type = "button"; level.onclick = () => set("rot", 0); ft.appendChild(level);
  s.appendChild(ft);
  lbl("See-through"); s.appendChild(slider(0.1, 1, 0.05, L.op == null ? 1 : L.op, (v) => (L.op = v)));
  const ck = clock();
  if (ck) for (const [name, k, d] of [["Shows from", "a", 0], ["Shows until", "b", 1]]) {      // in a moving meme: the part it shows for
    const v0 = L[k] == null ? d : L[k], l = el("div", "lbl", name), v = el("span", "gfV", secs(v0 * ck.dur)); v.setAttribute("data-no-t", ""); l.append(" ", v); s.appendChild(l);
    const r = slider(0, 1, 0.01, v0, (x) => { L[k] = k === "a" ? Math.min(x, (L.b == null ? 1 : L.b) - 0.02) : Math.max(x, (L.a || 0) + 0.02); v.textContent = secs(L[k] * ck.dur); if (!PLAY) { NOW = (k === "a" ? L.a : L.b - 0.01) * ck.dur; gifClock(); } }); r.setAttribute("aria-label", name); s.appendChild(r);
  }
  const more = el("div", "chips"); more.style.marginTop = "12px";
  const dup = el("button", "", "Duplicate"); dup.type = "button"; dup.onclick = () => { push(); const c = Object.assign({}, L, { id: uid(), x: L.x + 14 * unit(), y: L.y + 14 * unit() }); P.layers.push(c); P.sel = P.layers.length - 1; openStyle = null; drawBoxes(); draw(); }; more.appendChild(dup);
  const front = el("button", "", "Bring to front"); front.type = "button"; front.onclick = () => { push(); const i = P.layers.indexOf(L); P.layers.splice(i, 1); P.layers.push(L); P.sel = P.layers.length - 1; drawBoxes(); draw(); }; more.appendChild(front);
  const back = el("button", "", "Send to back"); back.type = "button"; back.onclick = () => { push(); const i = P.layers.indexOf(L); P.layers.splice(i, 1); P.layers.unshift(L); P.sel = 0; drawBoxes(); draw(); }; more.appendChild(back);
  s.appendChild(more);
}
/** A picture's own settings: colours, border, corners, plus the rows every element has. */
function picPanel(L) {
  const s = el("div", "style");
  const set = (k, v, keepOpen) => { push(); L[k] = v; draw(); if (!keepOpen) drawBoxes(); };
  const lbl = (t) => s.appendChild(el("div", "lbl", t));
  // first in the list: remove parts of this picture (a white background, say) with the magic wand, a brush or AI
  const cutRow = el("div", "chips");
  const open = (mode) => { if (tool !== "erase") setTool("erase"); eraseTarget = L.id; eraseMode = mode; drawEraseOpts(); $("eraseOpts").scrollIntoView({ block: "nearest", behavior: "smooth" }); };
  for (const [mode, label] of [["wand", "🪄 Magic wand"], ["brush", "🖌️ Erase with a brush"]]) { const b2 = el("button", "", label); b2.type = "button"; b2.onclick = () => open(mode); cutRow.appendChild(b2); }
  const bgB = el("button", "", "✂️ Remove its background (AI)"); bgB.type = "button"; bgB.onclick = () => { open("wand"); aiRemoveBg(); }; cutRow.appendChild(bgB);
  lbl("Remove parts of it"); s.appendChild(cutRow);
  lbl("Colours"); s.appendChild(chips([["", "Normal"], ["bw", "Black & white"], ["sepia", "Sepia"], ["invert", "Inverted"]], L.fxl || "", (v) => set("fxl", v)));
  lbl("Brightness"); s.appendChild(slider(0.3, 2, 0.05, L.bri == null ? 1 : L.bri, (v) => (L.bri = v)));
  lbl("Contrast"); s.appendChild(slider(0.3, 2, 0.05, L.con == null ? 1 : L.con, (v) => (L.con = v)));
  lbl("Colour strength"); s.appendChild(slider(0, 2, 0.05, L.sat == null ? 1 : L.sat, (v) => (L.sat = v)));
  lbl("Blur"); s.appendChild(slider(0, 12, 0.5, L.blur || 0, (v) => (L.blur = v)));
  lbl("Border thickness"); s.appendChild(slider(0, 12, 1, L.bw || 0, (v) => (L.bw = v)));
  lbl("Border colour"); s.appendChild(swatches(L.bc || "#ffffff", (v, live) => { if (!L.bw) L.bw = 3; set("bc", v, live); }));
  lbl("Round corners"); s.appendChild(slider(0, 100, 5, L.round || 0, (v) => (L.round = v)));
  commonRows(s, L, set);
  const reset = el("div", "chips"); reset.style.marginTop = "8px";
  const rb = el("button", "", "Back to the original look"); rb.type = "button"; rb.onclick = () => { push(); for (const k of ["fxl", "bri", "con", "sat", "blur", "bw", "bc", "round", "fx", "fy"]) delete L[k]; L.op = 1; L.rot = 0; draw(); drawBoxes(); }; reset.appendChild(rb);
  s.appendChild(reset);
  return s;
}
function stylePanel(L) {
  const s = el("div", "style");
  const set = (k, v, keepOpen) => { push(); L[k] = v; draw(); if (!keepOpen) drawBoxes(); };
  const lbl = (t) => s.appendChild(el("div", "lbl", t));
  lbl("Font"); s.appendChild(chips(FONTS.map((f) => [f.id, f.name]), L.font, (v) => set("font", v)));
  lbl("Biggest size (it shrinks by itself to fit the box)"); s.appendChild(slider(8, Math.round(Math.max(60, H() / 2)), 1, L.max, (v) => (L.max = v)));
  lbl("Colour"); s.appendChild(swatches(L.color, (v, live) => set("color", v, live)));
  lbl("Outline"); s.appendChild(swatches(L.stroke, (v, live) => set("stroke", v, live)));
  lbl("Outline thickness"); s.appendChild(slider(0, 10, 1, L.sw, (v) => (L.sw = v)));
  lbl("Style");
  const st = el("div", "chips");
  for (const [k, label] of [["caps", "ALL CAPS"], ["bold", "Bolder"], ["italic", "Italic"], ["shadow", "Shadow"]]) { const b = el("button", L[k] ? "on" : "", label); b.type = "button"; b.onclick = () => set(k, !L[k]); st.appendChild(b); }
  s.appendChild(st);
  lbl("Side to side"); s.appendChild(chips([["left", "Left"], ["center", "Centre"], ["right", "Right"]], L.align, (v) => set("align", v)));
  lbl("Up and down"); s.appendChild(chips([["top", "Top"], ["middle", "Middle"], ["bottom", "Bottom"]], L.valign, (v) => set("valign", v)));
  commonRows(s, L, set);
  return s;
}
function drawBoxes() {
  const box = $("boxes"); box.textContent = "";
  if (!P) return;
  gifSync();
  P.layers.forEach((L, i) => {
    if (L.t === "pen") return;
    const b = el("div", "box" + (i === P.sel ? " sel" : "")); const line = el("div", "line");
    if (L.t === "text") {
      const ta = el("textarea"); ta.rows = 1; ta.placeholder = "Text " + (textIndex(i) + 1); ta.value = L.text; ta.spellcheck = false;
      let pushed = false;
      ta.oninput = () => { if (!pushed) { push(); pushed = true; } L.text = ta.value; draw(); touch(); };
      ta.onchange = () => (pushed = false);
      ta.onfocus = () => { if (P.sel !== i) { P.sel = i; box.querySelectorAll(".box").forEach((x) => x.classList.remove("sel")); b.classList.add("sel"); draw(); } };
      line.appendChild(ta);
      const gear = el("button", "ic" + (openStyle === L.id ? " on" : ""), "⚙"); gear.type = "button"; gear.title = "Font, colour, outline, flip, turn…"; gear.onclick = () => { openStyle = openStyle === L.id ? null : L.id; P.sel = i; drawBoxes(); draw(); }; line.appendChild(gear);
    } else {
      const name = el("div", "kv"); name.style.cssText = "flex:1;display:flex;align-items:center;gap:10px;padding:2px 4px;cursor:pointer;min-width:0"; name.onclick = () => { select(i); draw(); };
      const im = P.imgs[L.img];
      if (im) { const t = document.createElement("canvas"), k = 40 / Math.max(im.width, im.height); t.width = Math.max(1, Math.round(im.width * k * 2)); t.height = Math.max(1, Math.round(im.height * k * 2)); t.getContext("2d").drawImage(im, 0, 0, t.width, t.height); t.style.cssText = "width:" + t.width / 2 + "px;height:" + t.height / 2 + "px;border-radius:6px;flex:none;background:#0b0c0f"; name.appendChild(t); }   // which picture this row is
      name.appendChild(el("span", "", "Picture " + (P.layers.slice(0, i).filter((x) => x.t === "img").length + 1)));
      if (picMoves(L)) { const gf = el("span", "gfTag", "GIF"); gf.setAttribute("data-no-t", ""); name.appendChild(gf); }
      line.appendChild(name);
      const gear = el("button", "ic" + (openStyle === L.id ? " on" : ""), "⚙"); gear.type = "button"; gear.title = "Flip, turn, colours, border…"; gear.onclick = () => { openStyle = openStyle === L.id ? null : L.id; P.sel = i; drawBoxes(); draw(); }; line.appendChild(gear);
    }
    const del = el("button", "ic", "🗑"); del.type = "button"; del.title = "Remove"; del.onclick = () => { push(); P.layers.splice(i, 1); P.sel = -1; openStyle = null; drawBoxes(); draw(); }; line.appendChild(del);
    b.appendChild(line);
    if (openStyle === L.id) b.appendChild(L.t === "text" ? stylePanel(L) : picPanel(L));
    box.appendChild(b);
  });
  const pens = P.layers.filter((x) => x.t === "pen").length;
  if (pens) { const b = el("div", "box"); const line = el("div", "line"); const n = el("div", "kv", pens + " drawn line" + (pens > 1 ? "s" : "")); n.style.cssText = "flex:1;padding:11px 4px"; line.appendChild(n); const del = el("button", "ic", "🗑"); del.type = "button"; del.title = "Remove the drawing"; del.onclick = () => { push(); P.layers = P.layers.filter((x) => x.t !== "pen"); P.sel = -1; drawBoxes(); draw(); }; line.appendChild(del); b.appendChild(line); box.appendChild(b); }
}

/* ------------------------------------------------------------------ tools */
function setTool(t) {
  tool = tool === t ? "" : t;
  if (tool !== "erase" && P && P.layers.some((L) => L.mask)) { P.layers = P.layers.filter((L) => !L.mask); draw(); }      // leaving the eraser drops unused marks
  const was = cropWas; cropWas = tool === "crop";
  for (const [id, k] of [["tDraw", "draw"], ["tSpace", "space"], ["tTurn", "turn"], ["tCrop", "crop"], ["tBig", "big"], ["tErase", "erase"], ["tGif", "gif"]]) $(id).classList.toggle("on", tool === k);
  $("drawOpts").hidden = tool !== "draw"; $("spaceOpts").hidden = tool !== "space"; $("turnOpts").hidden = tool !== "turn"; $("cropOpts").hidden = tool !== "crop"; $("bigOpts").hidden = tool !== "big"; $("eraseOpts").hidden = tool !== "erase"; $("gifOpts").hidden = tool !== "gif";
  cv.style.cursor = tool === "draw" || tool === "erase" ? "crosshair" : "default";
  if (tool === "erase") { const L0 = P.layers[P.sel]; eraseTarget = L0 && L0.t === "img" ? L0.id : ""; select(-1); drawEraseOpts(); draw(); }
  if (tool === "draw") { select(-1); drawDrawOpts(); draw(); }
  if (tool === "space") drawSpaceOpts();
  if (tool === "turn") drawTurnOpts();
  if (tool === "gif") drawGifOpts();
  if (tool === "crop") { CR = { x: 0, y: 0, w: W(), h: H() }; cropRatio = 0; cropMsg = ""; select(-1); drawCropOpts(); draw(); }
  else if (was && P) draw();                      // the crop frame goes away
  if (tool === "big") bigOpen();
}
function drawDrawOpts() {
  const b = $("drawOpts"); b.textContent = "";
  b.appendChild(el("div", "kv", "Draw on the picture with your finger or the mouse."));
  const l1 = el("div", "lbl", "Colour"); l1.style.cssText = "font-size:12px;color:var(--dim);margin:8px 0 4px"; b.appendChild(l1);
  b.appendChild(swatches(pen.color, (v, live) => { pen.color = v; if (!live) drawDrawOpts(); }));
  const l2 = el("div", "lbl", "Thickness"); l2.style.cssText = "font-size:12px;color:var(--dim);margin:8px 0 4px"; b.appendChild(l2);
  b.appendChild(chips([[1, "Thin"], [2, "Medium"], [4, "Thick"], [8, "Marker"]], pen.size, (v) => { pen.size = v; drawDrawOpts(); }));
}
let spaceColor = "#ffffff";
function addSpace(side, frac) {
  push();
  const add = Math.round((side === "top" || side === "bottom" ? H() : W()) * frac);
  const vert = side === "top" || side === "bottom", ox = side === "left" ? add : 0, oy = side === "top" ? add : 0;
  const c = MOV.op(P.base, { k: "space", w: W() + (vert ? 0 : add), h: H() + (vert ? add : 0), x: ox, y: oy, color: spaceColor });
  for (const L of P.layers) { if (L.pts) L.pts = L.pts.map((p) => [p[0] + ox, p[1] + oy]); else { L.x += ox; L.y += oy; } }
  const oldW = W(), oldH = H();
  P.base = c;
  if (vert) {                                // a text box ready in the new strip (the "caption above the picture" look)
    const dark = spaceColor === "#000000";
    P.layers.push(newText({ x: oldW * 0.03, y: side === "top" ? add * 0.08 : oldH + add * 0.08, w: oldW * 0.94, h: add * 0.84, font: "arial", color: dark ? "#ffffff" : "#000000", sw: 0, caps: false, shadow: false, max: Math.round(add * 0.5) }));
    P.sel = P.layers.length - 1;
  }
  fit(); drawBoxes(); draw();
}
function drawSpaceOpts() {
  const b = $("spaceOpts"); b.textContent = "";
  b.appendChild(el("div", "kv", "Adds an empty strip around the picture, with a text box in it."));
  const l = el("div", "lbl", "Strip colour"); l.style.cssText = "font-size:12px;color:var(--dim);margin:8px 0 4px"; b.appendChild(l);
  b.appendChild(chips([["#ffffff", "White"], ["#000000", "Black"]], spaceColor, (v) => { spaceColor = v; drawSpaceOpts(); }));
  const l2 = el("div", "lbl", "Where"); l2.style.cssText = "font-size:12px;color:var(--dim);margin:8px 0 4px"; b.appendChild(l2);
  const c = el("div", "chips");
  for (const [side, label] of [["top", "Above"], ["bottom", "Below"], ["left", "Left"], ["right", "Right"]]) { const x = el("button", "", label); x.type = "button"; x.onclick = () => addSpace(side, side === "top" || side === "bottom" ? 0.22 : 0.15); c.appendChild(x); }
  b.appendChild(c);
}
function turnBase(how) {
  push();
  const w = W(), h = H(), c = MOV.op(P.base, { k: how });
  if (how !== "flip") {
    for (const L of P.layers) {                                   // text and pictures keep their place relative to the frame
      if (L.pts) { L.pts = L.pts.map((p) => [(p[0] / w) * h, (p[1] / h) * w]); continue; }
      const cx = ((L.x + L.w / 2) / w) * h, cy = ((L.y + L.h / 2) / h) * w; L.w = Math.min(L.w, h * 0.98); L.h = Math.min(L.h, w * 0.98); L.x = cx - L.w / 2; L.y = cy - L.h / 2;
    }
  }
  P.base = c; fit(); drawBoxes(); draw();
}
function drawTurnOpts() {
  const b = $("turnOpts"); b.textContent = "";
  b.appendChild(el("div", "kv", "Turns or mirrors the picture underneath. Text stays readable."));
  const c = el("div", "chips"); c.style.marginTop = "8px";
  for (const [how, label] of [["left", "↺ Turn left"], ["right", "↻ Turn right"], ["flip", "⇋ Mirror"]]) { const x = el("button", "", label); x.type = "button"; x.onclick = () => turnBase(how); c.appendChild(x); }
  b.appendChild(c);
}
/* ---- Crop: a frame on the picture (drag its corners or sides, drag inside to move it, drag outside for a new one) */
let CR = null, cropRatio = 0, cropMsg = "", cropWas = false;
const CROP_SHAPES = [[0, "Free"], [1, "1:1"], [4 / 3, "4:3"], [16 / 9, "16:9"], [9 / 16, "9:16"]];
function cropShape(r) {                              // the biggest frame of that shape around the current frame's middle
  cropRatio = r; if (!r) return;
  const cx = CR.x + CR.w / 2, cy = CR.y + CR.h / 2;
  let w = CR.w, h = w / r; if (h > CR.h) { h = CR.h; w = h * r; }
  if (w < 16) { w = Math.min(W(), H() * r); h = w / r; }
  CR = cropFit({ x: cx - w / 2, y: cy - h / 2, w, h });
}
function cropFit(c) {                                // keeps the frame on the picture (and its shape, by shrinking)
  let { x, y, w, h } = c;
  if (w > W()) { const k = W() / w; w *= k; h *= k; } if (h > H()) { const k = H() / h; w *= k; h *= k; }
  x = Math.max(0, Math.min(W() - w, x)); y = Math.max(0, Math.min(H() - h, y));
  return { x, y, w, h };
}
function cropDrag(p) {
  const d = drag, f = d.from, dx = p.x - d.at.x, dy = p.y - d.at.y, min = Math.max(8, 24 * scale());
  if (d.h === "move") { CR = cropFit({ x: f.x + dx, y: f.y + dy, w: f.w, h: f.h }); draw(); return; }
  const [sx, sy] = d.h;
  let l = f.x, t = f.y, r = f.x + f.w, b = f.y + f.h;
  if (sx < 0) l += dx; if (sx > 0) r += dx; if (sy < 0) t += dy; if (sy > 0) b += dy;
  l = Math.max(0, Math.min(W(), l)); r = Math.max(0, Math.min(W(), r)); t = Math.max(0, Math.min(H(), t)); b = Math.max(0, Math.min(H(), b));
  if (r - l < min) { if (sx < 0) l = r - min; else r = l + min; } if (b - t < min) { if (sy < 0) t = b - min; else b = t + min; }
  let w = r - l, h = b - t;
  if (cropRatio) {
    if (sx && (!sy || w / h > cropRatio)) h = w / cropRatio; else w = h * cropRatio;
    if (sx < 0) l = r - w; else if (!sx) l = (f.x + f.w / 2) - w / 2;
    if (sy < 0) t = b - h; else if (!sy) t = (f.y + f.h / 2) - h / 2;
  }
  CR = cropFit({ x: l, y: t, w, h }); draw();
}
function cropStart(p) {
  const reach = 16 * scale();
  const pts = HANDLES.map((h) => [h, CR.x + ((h[0] + 1) / 2) * CR.w, CR.y + ((h[1] + 1) / 2) * CR.h]);
  let best = null, bd = reach;
  for (const [h, x, y] of pts) { const d = Math.hypot(p.x - x, p.y - y); if (d < bd) { bd = d; best = h; } }
  if (!best && p.x > CR.x && p.x < CR.x + CR.w && p.y > CR.y && p.y < CR.y + CR.h) best = "move";
  if (!best) { CR = { x: p.x, y: p.y, w: 0, h: 0 }; best = [1, 1]; }        // outside: a new frame from here
  drag = { type: "crop", h: best, from: Object.assign({}, CR), at: p };
}
function drawCrop() {
  const s = scale(), c = CR;
  g.save(); g.fillStyle = "rgba(0,0,0,.55)";
  g.fillRect(0, 0, W(), c.y); g.fillRect(0, c.y + c.h, W(), H() - c.y - c.h); g.fillRect(0, c.y, c.x, c.h); g.fillRect(c.x + c.w, c.y, W() - c.x - c.w, c.h);
  g.strokeStyle = "rgba(255,255,255,.35)"; g.lineWidth = s;
  for (const k of [1, 2]) { g.beginPath(); g.moveTo(c.x + (c.w * k) / 3, c.y); g.lineTo(c.x + (c.w * k) / 3, c.y + c.h); g.moveTo(c.x, c.y + (c.h * k) / 3); g.lineTo(c.x + c.w, c.y + (c.h * k) / 3); g.stroke(); }
  g.strokeStyle = "#e3b341"; g.lineWidth = 2 * s; g.strokeRect(c.x, c.y, c.w, c.h);
  const hs = 12 * s; g.fillStyle = "#e3b341"; g.strokeStyle = "#14161a"; g.lineWidth = s;
  for (const [hx, hy] of HANDLES) { const x = c.x + ((hx + 1) / 2) * c.w, y = c.y + ((hy + 1) / 2) * c.h; g.beginPath(); g.rect(x - hs / 2, y - hs / 2, hs, hs); g.fill(); g.stroke(); }
  g.restore();
}
/** Cut off plain edges: the borders of one colour around a screenshot or a pasted picture. */
function cropTrim() {
  const w = W(), h = H(); let d;
  try { d = P.base.getContext("2d").getImageData(0, 0, w, h).data; } catch (e) { cropMsg = "This picture can't be read for that; drag the frame instead."; return; }
  const at = (x, y) => (y * w + x) * 4, bg = [d[0], d[1], d[2]], tol = 26;
  const plain = (x, y) => { const i = at(x, y); return Math.abs(d[i] - bg[0]) <= tol && Math.abs(d[i + 1] - bg[1]) <= tol && Math.abs(d[i + 2] - bg[2]) <= tol; };
  const rowPlain = (y) => { let n = 0; for (let x = 0; x < w; x++) if (!plain(x, y) && ++n > w * 0.01) return false; return true; };
  const colPlain = (x, t, b) => { let n = 0; for (let y = t; y < b; y++) if (!plain(x, y) && ++n > (b - t) * 0.01) return false; return true; };
  let t = 0, b = h; while (t < b - 1 && rowPlain(t)) t++; while (b - 1 > t && rowPlain(b - 1)) b--;
  let l = 0, r = w; while (l < r - 1 && colPlain(l, t, b)) l++; while (r - 1 > l && colPlain(r - 1, t, b)) r--;
  if (r - l < 8 || b - t < 8 || (l === 0 && t === 0 && r === w && b === h)) { cropMsg = "No plain edges found around this picture."; return; }
  cropRatio = 0; CR = { x: l, y: t, w: r - l, h: b - t }; cropMsg = "";
}
function cropApply() {
  const x = Math.round(CR.x), y = Math.round(CR.y), w = Math.max(1, Math.round(CR.w)), h = Math.max(1, Math.round(CR.h));
  if (x <= 0 && y <= 0 && w >= W() && h >= H()) { setTool("crop"); return; }       // nothing cut: just close
  push();
  const c = MOV.op(P.base, { k: "crop", x, y, w, h });
  const before = P.layers.length;
  P.layers = P.layers.filter((L) => {                                   // text, pictures and drawings keep their place on the picture
    if (L.pts) { L.pts = L.pts.map((q) => [q[0] - x, q[1] - y]); return L.pts.some((q) => q[0] > 0 && q[0] < w && q[1] > 0 && q[1] < h); }
    L.x -= x; L.y -= y; return L.x + L.w > 0 && L.y + L.h > 0 && L.x < w && L.y < h;
  });
  P.base = c; P.sel = -1;
  setTool("crop"); fit(); drawBoxes(); draw();
  if (P.layers.length < before) toast("What was outside the frame was removed (Undo brings it back).");
}
function drawCropOpts() {
  const b = $("cropOpts"); b.textContent = "";
  b.appendChild(el("div", "kv", "Drag the corners or sides of the frame on the picture, drag inside it to move it, or drag across the picture for a new one."));
  const l = el("div", "lbl", "Shape"); l.style.cssText = "font-size:12px;color:var(--dim);margin:8px 0 4px"; b.appendChild(l);
  b.appendChild(chips(CROP_SHAPES, cropRatio, (v) => { cropShape(v); drawCropOpts(); draw(); }));
  const r = el("div", "chips"); r.style.marginTop = "8px";
  const trim = el("button", "", "Cut off plain edges"); trim.type = "button"; trim.title = "Finds the borders of one colour around a screenshot or a pasted picture";
  trim.onclick = () => { cropTrim(); drawCropOpts(); draw(); };
  const all = el("button", "", "Whole picture"); all.type = "button"; all.onclick = () => { CR = { x: 0, y: 0, w: W(), h: H() }; cropRatio = 0; cropMsg = ""; drawCropOpts(); draw(); };
  r.append(trim, all); b.appendChild(r);
  if (cropMsg) { const m = el("div", "kv", cropMsg); m.style.marginTop = "6px"; b.appendChild(m); }
  const a = el("div", "chips"); a.style.marginTop = "10px";
  const ok = el("button", "on", "✂ Crop"); ok.type = "button"; ok.onclick = cropApply;
  const no = el("button", "", "Cancel"); no.type = "button"; no.onclick = () => setTool("crop");
  a.append(ok, no); b.appendChild(a);
  const sz = el("div", "kv", Math.round(CR.w) + " × " + Math.round(CR.h) + " px"); sz.id = "cropSize"; sz.style.cssText = "margin-top:6px;opacity:.75"; b.appendChild(sz);
}
$("tCrop").onclick = () => setTool("crop");
$("tText").onclick = () => { if (tool === "draw") setTool("draw"); push(); const n = P.layers.filter((x) => x.t === "text").length; const L = newText({ y: Math.min(H() * 0.78, H() * (0.1 + 0.2 * (n % 4))) }); P.layers.push(L); P.sel = P.layers.length - 1; drawBoxes(); draw(); const ta = $("boxes").querySelectorAll("textarea"); if (ta.length && !PHONE) ta[ta.length - 1].focus(); };
$("tImg").onclick = () => $("pickLayer").click();
/* ---- 🔍 Sharper copy: the biggest, sharpest copy of the picture on the web (bigfind.js). "Use this" swaps it in under
   your text and pictures, which keep their place (they're scaled with it). Undo puts the old picture back. */
let bigFor = null, bigFoldOpen = false;             // the picture the last search was for; the search part folded open or not
const BIG_KIND = { same: "Same picture", mirror: "Mirrored", wider: "Wider (yours is cut from it)", edited: "Edited copy", part: "A part of yours" };
function bigOpen() {
  if (!NATIVE.kind) { bigDraw(); return; }
  if (bigFor !== P.base || !BIG.run) bigStart(); else bigDraw();
}
async function bigStart() {
  bigFor = P.base;
  try { await BIG.start(await canvasBlob(P.base, "image/png"), P.tpl && P.tpl.url, () => { if (tool === "big") bigDraw(); }); }
  catch (e) { toast(plain(e), true, 6000); }
  bigDraw();
}
function bigDraw() {
  const b = $("bigOpts"); b.textContent = "";
  if (!NATIVE.kind) { b.appendChild(el("div", "kv", "Looking for a sharper copy works in the Windows and Android apps.")); return; }
  if (!AGC.net()) { b.appendChild(el("div", "kv", "Internet is off in this app (Settings → AI/Internet): Sharper copy looks on the web.")); return; }
  const run = BIG.run, cur = run && bigFor === P.base;
  b.appendChild(el("div", "kv", "Looks on the web (Yandex, Google Lens, Bing, TinEye… as chosen in Settings) for bigger copies of this picture. Yours is " + W() + " × " + H() + "."));
  if (!cur) { const go = el("button", "", "Look again"); go.type = "button"; go.onclick = bigStart; b.appendChild(go); return; }
  const fold = el("details", "bigFold"); fold.open = run.on || bigFoldOpen; fold.ontoggle = () => { if (!run.on) bigFoldOpen = fold.open; };
  fold.appendChild(el("summary", null, run.on ? "Searching…" : "Search: " + run.doneImgs + " pictures checked"));
  const engs = el("div", "engs");
  for (const e of BIG.ENGINES) {
    const st = run.engines[e.id]; if (!st) continue;
    const d = el("div", "eng " + st.state); d.appendChild(el("b", null, e.name)); d.appendChild(el("span", null, st.state === "run" ? "…" : st.note));
    if (st.state !== "run") { const o = el("button", "ghost", st.state === "ask" ? "Open to answer" : "Open"); o.type = "button"; o.title = "Shows this engine's own page (answer an \"are you a robot\" check there)"; o.onclick = () => BIG.engineShow(e.id); d.appendChild(o); }
    if (st.state === "ask" || st.state === "bad") { const r = el("button", "ghost", "Retry"); r.type = "button"; r.onclick = () => BIG.retry(e.id); d.appendChild(r); }
    engs.appendChild(d);
  }
  fold.appendChild(engs); b.appendChild(fold);
  const area = W() * H(), list = BIG.sorted(run).filter((r) => r.kind !== "same" && r.kind !== "mirror" || r.w * r.h > area * 1.02);
  const n = list.length;
  if (run.on) { const pg = el("div", "prog"), i = el("i"); i.style.width = Math.max(4, Math.min(97, Math.round((run.doneImgs / Math.max(1, Math.min(run.lim.imgs, run.doneImgs + run.imgs.length))) * 100))) + "%"; pg.appendChild(i); b.appendChild(pg); }
  fold.appendChild(el("div", "kv", (run.note ? run.note + " " : "") + (run.on ? (run.enginesLeft ? "Asking the search engines… " : "") + run.doneImgs + " pictures checked · " : (run.stopped ? "Stopped. " : "Done. ") + run.doneImgs + " pictures checked · ") + n + " bigger cop" + (n === 1 ? "y" : "ies") + " found."));
  const acts = el("div", "chips"); acts.style.margin = "6px 0";
  if (run.on) { const s = el("button", "ghost", "Stop"); s.type = "button"; s.onclick = () => { BIG.stop(); bigDraw(); }; acts.appendChild(s); }
  else { const a = el("button", "ghost", "Search again"); a.type = "button"; a.onclick = bigStart; acts.appendChild(a); }
  fold.appendChild(acts);
  const best = BIG.bestOf(run);
  if (!list.length && !run.on) b.appendChild(el("div", "kv", "No copy bigger than yours (" + W() + " × " + H() + ") was found."));
  for (const r of list.slice(0, 30)) {
    const row = el("div", "bres"), im = el("img"); im.src = r.thumb; im.alt = ""; row.appendChild(im);
    const t = el("div", "t"); const top = el("div"); top.appendChild(el("b", null, r.w + " × " + r.h)); const kk = Math.sqrt((r.w * r.h) / area); top.appendChild(document.createTextNode(kk >= 1.05 ? " · " + kk.toFixed(1) + "× yours" : ""));
    if (r === best) top.appendChild(el("span", "tag", "Best")); if (r.soft) top.appendChild(el("span", "tag warn", "Enlarged?"));
    t.appendChild(top); t.appendChild(el("small", null, BIG_KIND[r.kind] + " · " + fmtSize(r.bytes) + " · " + r.host)); row.appendChild(t);
    const a = el("div", "a");
    if (r.kind === "same" || r.kind === "mirror") { const u = el("button", r === best ? "" : "ghost", "Use this"); u.type = "button"; u.title = "Put this copy under your text and pictures"; u.onclick = guard(() => bigUse(r)); a.appendChild(u); }
    else { const u = el("button", "ghost", "Open as new"); u.type = "button"; u.title = "Start a new meme from this picture"; u.onclick = guard(async () => { await openProject(await blobToCanvas(r.blob, 6000), P.name, { boxes: 2, kind: "sharper copy" }); }); a.appendChild(u); }
    const o = el("button", "ghost", "Open page"); o.type = "button"; o.onclick = () => openOut(r.page || r.url); a.appendChild(o);
    row.appendChild(a); b.appendChild(row);
  }
}
function openOut(u) { if (DESK && window.native.openUrl) window.native.openUrl(u); else if (PHONE && window.AndroidNative.openUrl) window.AndroidNative.openUrl(u); else window.open(u, "_blank"); }
async function bigUse(r) {
  let c = await blobToCanvas(r.blob, 6000);
  if (r.kind === "mirror") { const m = document.createElement("canvas"); m.width = c.width; m.height = c.height; const x = m.getContext("2d"); x.translate(c.width, 0); x.scale(-1, 1); x.drawImage(c, 0, 0); c = m; }
  push();
  const kx = c.width / W(), ky = c.height / H(), k = (kx + ky) / 2;
  for (const L of P.layers) {
    if (L.pts) { L.pts = L.pts.map((p) => [p[0] * kx, p[1] * ky]); continue; }
    L.x *= kx; L.y *= ky; L.w *= kx; L.h *= ky; if (L.max) L.max = Math.round(L.max * k);
  }
  P.base = c; bigFor = c; fit(); drawBoxes(); draw();

  toast("Now using the " + c.width + " × " + c.height + " copy. Undo (↶) puts the old one back.", false, 6000);
  bigDraw();
}
$("tBig").onclick = () => { if (tool === "big" || !stillFirst(null)) setTool("big"); };      // a sharper copy is a still one: it would take the movement away
/* ---- ✨ Erase & cut out (aimodels.js, runs on this device): remove the background of the picture (or of the selected
   added picture), or paint over parts and have them filled in from what's around them. Undo puts it back. */
let eraseSize = 6, aiBusy = false, eraseMode = "wand", eraseTarget = "", wandTol = 30, wandNear = true;
const eraseLayer = () => (eraseTarget ? P.layers.find((L) => L.id === eraseTarget && L.t === "img") || null : null);
function drawEraseOpts() {
  const b = $("eraseOpts"); b.textContent = "";
  const lab = (t) => { const l = el("div", "lbl", t); l.style.cssText = "font-size:12px;color:var(--dim);margin:8px 0 4px"; b.appendChild(l); };
  // which picture: the main one or one of the added ones
  const pics = P.layers.filter((L) => L.t === "img"); if (eraseTarget && !eraseLayer()) eraseTarget = "";
  lab("Works on");
  b.appendChild(chips([["", "Main picture"]].concat(pics.map((L) => [L.id, "Picture " + (pics.indexOf(L) + 1)])), eraseTarget, (v) => { eraseTarget = v; drawEraseOpts(); }));
  { const L = eraseLayer(), src = L ? P.imgs[L.img] : P.base; if (src && src.mv) {      // a moving picture: these tools change one picture's dots
    b.appendChild(el("div", "kv", "That picture moves, and these tools work on a still one. Keep this moment only, or pick another picture above."));
    const r = el("div", "chips"); r.style.marginTop = "8px"; const f = el("button", "", "Make it a still picture"); f.type = "button"; f.onclick = () => freeze(L); r.appendChild(f); b.appendChild(r); return; } }
  lab("Tool");
  b.appendChild(chips([["wand", "🪄 Magic wand"], ["brush", "🖌️ Brush"]], eraseMode, (v) => { eraseMode = v; if (v === "wand") { P.layers = P.layers.filter((L) => !L.mask); draw(); } drawEraseOpts(); }));
  if (eraseMode === "wand") {
    b.appendChild(el("div", "kv", "Click a colour on " + (eraseTarget ? "that picture" : "the main picture") + " (a white background, say): it turns see-through. Click again for more. Undo (↶) takes a click back."));
    lab("How alike the colours must be");
    b.appendChild(chips([[12, "Exact"], [30, "Close"], [55, "Loose"], [85, "Very loose"]], wandTol, (v) => { wandTol = v; drawEraseOpts(); }));
    lab("Which parts");
    b.appendChild(chips([[true, "Only the touching area"], [false, "That colour everywhere"]], wandNear, (v) => { wandNear = v; drawEraseOpts(); }));
  } else {
    b.appendChild(el("div", "kv", "Paint over what to remove, then: make it see-through, or have it filled in from what's around it (AI, main picture only)."));
    lab("Brush");
    b.appendChild(chips([[3, "Small"], [6, "Medium"], [12, "Large"], [24, "Huge"]], eraseSize, (v) => { eraseSize = v; drawEraseOpts(); }));
    const r2 = el("div", "chips"); r2.style.margin = "8px 0";
    const n = P.layers.filter((L) => L.mask).length;
    const cut = el("button", "", "🧽 Make it see-through"); cut.type = "button"; cut.disabled = !n; cut.onclick = () => brushCut(); r2.appendChild(cut);
    if (!eraseTarget) { const er = el("button", "", aiBusy === "erase" ? "Working…" : "🩹 Fill it in (AI)"); er.type = "button"; er.disabled = !!aiBusy || !n; er.onclick = () => aiErase(); r2.appendChild(er); }
    const cl = el("button", "ghost", "Clear the marks"); cl.type = "button"; cl.disabled = !n; cl.onclick = () => { P.layers = P.layers.filter((L) => !L.mask); draw(); drawEraseOpts(); }; r2.appendChild(cl);
    b.appendChild(r2);
  }
  lab("AI");
  const r1 = el("div", "chips");
  const bg = el("button", "", aiBusy === "bg" ? "Working…" : "✂️ Remove the background"); bg.type = "button"; bg.disabled = !!aiBusy; bg.onclick = () => aiRemoveBg(); r1.appendChild(bg); b.appendChild(r1);
  b.appendChild(el("div", "hint", "The AI tools run on this device: nothing is uploaded. The first time, the app asks before it downloads their two models once from huggingface.co (about 44 MB and 28 MB, 72 MB together)."));
}
/* where a point of the meme falls on a picture: the main one, or an added one (moved, resized, turned or mirrored) */
function pixelOn(p) {
  const L = eraseLayer();
  if (!L) return { c: P.base, x: Math.floor(p.x), y: Math.floor(p.y) };
  const c = P.imgs[L.img]; if (!c) return null;
  const q = local(L, p); let u = (q.x + L.w / 2) / L.w, v = (q.y + L.h / 2) / L.h;
  if (u < 0 || u > 1 || v < 0 || v > 1) return null;
  if (L.fx) u = 1 - u; if (L.fy) v = 1 - v;
  return { c, L, x: Math.floor(u * c.width), y: Math.floor(v * c.height) };
}
/** A copy of the picture, set back in place (Undo keeps the old one) */
function swapPicture(hit, out) {
  push();
  if (hit.L) { const id = uid(); P.imgs[id] = out; hit.L.img = id; } else P.base = out;
  draw();
}
function editable(c) { const o = document.createElement("canvas"); o.width = c.width; o.height = c.height; o.getContext("2d").drawImage(c, 0, 0); return o; }
// 🪄 the magic wand: the clicked colour (and the colours close to it) turn see-through, softly at the edges
function wandAt(p) {
  if (stillFirst(eraseLayer())) return;
  const hit = pixelOn(p); if (!hit || hit.x < 0 || hit.y < 0 || hit.x >= hit.c.width || hit.y >= hit.c.height) { toast("Click on " + (eraseTarget ? "that picture." : "the picture.")); return; }
  const out = editable(hit.c), g = out.getContext("2d", { willReadFrequently: true }), w = out.width, h = out.height;
  const im = g.getImageData(0, 0, w, h), d = im.data, i0 = (hit.y * w + hit.x) * 4;
  if (d[i0 + 3] === 0) { toast("That spot is already see-through."); return; }
  const r0 = d[i0], g0 = d[i0 + 1], b0 = d[i0 + 2], tol = wandTol * 4.42, soft = tol * 1.5;     // 0-255 per channel -> distance in RGB
  const dist = (i) => Math.sqrt((d[i] - r0) ** 2 + (d[i + 1] - g0) ** 2 + (d[i + 2] - b0) ** 2);
  const a = new Float32Array(w * h).fill(-1);          // new alpha share for the pixels that change
  if (wandNear) {
    const seen = new Uint8Array(w * h), st = [hit.y * w + hit.x]; seen[st[0]] = 1;
    while (st.length) {
      const k = st.pop(), i = k * 4; if (d[i + 3] === 0) { a[k] = 0; } else { const dd = dist(i); if (dd > soft) continue; a[k] = dd <= tol ? 0 : (dd - tol) / (soft - tol); if (dd > tol) continue; }
      const x = k % w, y = (k - x) / w;
      if (x > 0 && !seen[k - 1]) { seen[k - 1] = 1; st.push(k - 1); } if (x < w - 1 && !seen[k + 1]) { seen[k + 1] = 1; st.push(k + 1); }
      if (y > 0 && !seen[k - w]) { seen[k - w] = 1; st.push(k - w); } if (y < h - 1 && !seen[k + w]) { seen[k + w] = 1; st.push(k + w); }
    }
  } else for (let k = 0; k < w * h; k++) { const dd = dist(k * 4); if (dd <= soft) a[k] = dd <= tol ? 0 : (dd - tol) / (soft - tol); }
  let n = 0; for (let k = 0; k < w * h; k++) if (a[k] >= 0) { d[k * 4 + 3] = Math.round(d[k * 4 + 3] * a[k]); n++; }
  if (!n) return;
  g.putImageData(im, 0, 0); swapPicture(hit, out);

}
// 🧽 the brush marks turn see-through on the chosen picture
function brushCut() {
  const marks = P.layers.filter((L) => L.mask); if (!marks.length) return;
  const L = eraseLayer(), src = L ? P.imgs[L.img] : P.base; if (!src || stillFirst(L)) return;
  const out = editable(src), g = out.getContext("2d");
  g.globalCompositeOperation = "destination-out"; g.lineCap = "round"; g.lineJoin = "round"; g.strokeStyle = "#000";
  if (L) {   // the meme's points into that picture's own pixels (it may be moved, resized, turned or mirrored)
    const sx = src.width / L.w, sy = src.height / L.h, c = Math.cos(-(L.rot || 0)), s = Math.sin(-(L.rot || 0)), cx = L.x + L.w / 2, cy = L.y + L.h / 2;
    g.translate(src.width / 2, src.height / 2); g.scale((L.fx ? -1 : 1) * sx, (L.fy ? -1 : 1) * sy); g.transform(c, s, -s, c, 0, 0); g.translate(-cx, -cy);
  }
  for (const m of marks) { g.lineWidth = m.size * 2.5 * unit(); g.beginPath(); m.pts.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); if (m.pts.length === 1) g.lineTo(m.pts[0][0] + 0.1, m.pts[0][1]); g.stroke(); }
  P.layers = P.layers.filter((x) => !x.mask);
  swapPicture({ L }, out); drawEraseOpts();
}
async function aiRemoveBg() {
  if (aiBusy) return;
  const L = eraseLayer() || (P.layers[P.sel] && P.layers[P.sel].t === "img" ? P.layers[P.sel] : null), src = L ? P.imgs[L.img] : P.base;
  if (stillFirst(L)) return;
  aiBusy = "bg"; drawEraseOpts(); toast("✂️ Removing the background…", false, 120000);
  try {
    const out = await AIM.removeBackground(src, (p) => toast("Downloading the background remover (once)… " + p + "%", false, 120000));
    push();
    if (L) { const id = uid(); P.imgs[id] = out; L.img = id; } else P.base = out;
    drawBoxes(); draw(); toast("Background removed. Undo (↶) puts it back." + (!L && OPT.jpg ? " Save as PNG (Settings) to keep it see-through." : ""), false, 6000);

  } catch (e) { if (e && e.cancel) toast("Nothing was downloaded.", false, 4000); else toast("Couldn't remove it: " + plain(e), true, 7000); }
  aiBusy = false; if (tool === "erase") drawEraseOpts();
}
async function aiErase() {
  const marks = P.layers.filter((L) => L.mask); if (aiBusy || !marks.length || stillFirst(null)) return;
  aiBusy = "erase"; drawEraseOpts(); toast("🩹 Erasing…", false, 120000);
  try {
    const m = document.createElement("canvas"); m.width = W(); m.height = H(); const g2 = m.getContext("2d");
    g2.lineCap = "round"; g2.lineJoin = "round"; g2.strokeStyle = "#000";
    for (const L of marks) { g2.lineWidth = L.size * 2.5 * unit() * 1.15; g2.beginPath(); L.pts.forEach((p, i) => (i ? g2.lineTo(p[0], p[1]) : g2.moveTo(p[0], p[1]))); if (L.pts.length === 1) g2.lineTo(L.pts[0][0] + 0.1, L.pts[0][1]); g2.stroke(); }
    const out = await AIM.erase(P.base, m, (p) => toast("Downloading the eraser (once)… " + p + "%", false, 120000));
    push(); P.layers = P.layers.filter((L) => !L.mask); P.base = out;
    drawBoxes(); draw(); toast("Erased. Undo (↶) puts it back.", false, 5000);

  } catch (e) { if (e && e.cancel) toast("Nothing was downloaded.", false, 4000); else toast("Couldn't erase it: " + plain(e), true, 7000); }
  aiBusy = false; if (tool === "erase") drawEraseOpts();
}
$("tErase").onclick = () => setTool("erase");
$("tDraw").onclick = () => setTool("draw"); $("tSpace").onclick = () => setTool("space"); $("tGif").onclick = () => setTool("gif"); $("tTurn").onclick = () => setTool("turn");
async function addPicture(blob) {
  const c = await openPic(blob, 2000, 800);
  if (tool === "draw") setTool("draw");
  push();
  const id = uid(); P.imgs[id] = c;
  const w = W() * 0.4, h = (w * c.height) / c.width;
  P.layers.push({ t: "img", id: uid(), img: id, x: (W() - w) / 2, y: (H() - h) / 2, w, h, rot: 0, op: 1 }); P.sel = P.layers.length - 1;
  drawBoxes(); draw();
}
$("pickLayer").onchange = async () => { const f = $("pickLayer").files[0]; $("pickLayer").value = ""; if (f) try { await addPicture(f); } catch (e) { toast(plain(e), true); } };

/* ------------------------------------------------------------------ opening and closing the editor */
async function openProject(base, name, opts) {
  opts = opts || {};
  if (P && !$("editor").hidden && dirty && !swapping) { await keepMeme(true); toast("Your last meme is kept as a draft in My memes.", false, 4000); }      // starting another one from the left column (Make A)
  P = { id: opts.id || uid(), name: name || "meme", base, layers: [], imgs: opts.imgs || {}, sel: -1, tl: Object.assign(TL(), opts.tl) }; NOW = P.tl.a * (base.mv ? base.mv.src.dur : 0); PLAY = true; playKey = "";
  favButtons();                                 // the editor's ☆ only shows for a template (set right after by useTemplate)
  relatedDraw();
  P.layers = opts.layers || defaultBoxes(opts.boxes == null ? 2 : opts.boxes);
  undo = []; redo = []; dirty = !!opts.dirty; drag = null; openStyle = null; tool = ""; setTool(""); Z = 1; TX = TY = 0;
  { const me = P; DB.get("memes", me.id).then((o) => { if (me.orig === undefined) me.orig = o || null; }).catch(() => { if (me.orig === undefined) me.orig = null; }); }   // how My memes had it before this edit
  $("editor").hidden = false; $("eRandom").hidden = true;
  fit(); drawBoxes(); draw(); edButtons(); if (clock() && mkWide()) setTool("gif");      // a moving picture: its tool is open at first where there's room
  try { await document.fonts.load('40px "Anton"'); await document.fonts.load('700 40px "Oswald"'); await document.fonts.load('700 40px "Comic Neue"'); } catch (e) {}
  draw();

}
/* "Your edits will be lost": asked before leaving an editor with unsaved changes (Close, Back, Esc, the window's X). */
function leaveAsk(what, withDraft) {
  return new Promise((res) => {
    let m = document.getElementById("leaveAsk");
    if (!m) {
      m = document.createElement("div"); m.id = "leaveAsk";
      m.style.cssText = "position:fixed;inset:0;z-index:2147483000;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;padding:20px";
      m.innerHTML = '<div style="background:var(--card,#1c1f25);border:1px solid #e3b341;border-radius:14px;max-width:420px;width:100%;padding:18px 18px 14px;color:var(--text,#eceef2);font:15px/1.45 system-ui,sans-serif">' +
        '<b class="la-h" style="font-size:17px;color:#e3b341"></b><p class="la-t" style="margin:8px 0 16px;opacity:.85"></p>' +
        '<div style="display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap"><button type="button" class="la-no ghost">Keep editing</button><button type="button" class="la-yes ghost" style="color:#ff7b72">Leave without saving</button>' +
        '<button type="button" class="la-draft" style="background:#e3b341;color:#17120b;border:0;border-radius:9px;padding:8px 14px;font-weight:700;cursor:pointer">Save as draft</button></div></div>';
      document.body.appendChild(m);
    }
    m.querySelector(".la-h").textContent = withDraft ? "Leave this meme?" : "Leave without saving?";
    m.querySelector(".la-draft").hidden = !withDraft; m.querySelector(".la-draft").style.display = withDraft ? "" : "none";
    m.querySelector(".la-t").textContent = withDraft ? "Your last changes to " + (what || "this") + " aren't saved. Keep them as a draft to finish later (My memes), or leave without them."
      : "Your edits to " + (what || "this") + " will be lost if you leave now.";
    m.hidden = false; m.style.display = "flex";
    const done = (v) => { m.style.display = "none"; document.removeEventListener("keydown", key, true); res(v); };
    const key = (e) => { if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); done(false); } else if (e.key === "Enter") { e.preventDefault(); e.stopPropagation(); done(withDraft ? "draft" : true); } };
    document.addEventListener("keydown", key, true);
    m.querySelector(".la-no").onclick = () => done(false); m.querySelector(".la-yes").onclick = () => done(true); m.querySelector(".la-draft").onclick = () => done("draft");
    m.onclick = (e) => { if (e.target === m) done(false); };
    setTimeout(() => m.querySelector(withDraft ? ".la-draft" : ".la-no").focus(), 30);
  });
}
/* Leaving with changes that aren't saved asks: Keep editing, Save as draft (kept in My memes with every text box,
   picture and drawing still editable) or Leave without saving (My memes goes back to how this meme was before). */
let closing = false;
async function closeEditor() {
  if ($("editor").hidden || closing) return;
  closing = true;
  try {
    if (dirty && P) {
      const how = await leaveAsk("this meme", true);
      if (!how) return;
      clearTimeout(keepTimer);
      if (how === "draft") { await keepMeme(true); toast("Saved as a draft in My memes.", false, 4500); }
      else {
        while (keepBusy) await new Promise((r) => setTimeout(r, 40));     // an automatic copy that's being written finishes first
        try { if (P.orig) await DB.put("memes", P.id, P.orig); else if (P.orig === null) await DB.del("memes", P.id); } catch (e) {}
      }
    }
    dirty = false; $("editor").hidden = true; P = null; draftClear(); await drawMine();
  } finally { closing = false; }
}
window.__agBack = () => { if ($("editor").hidden) return false; closeEditor(false); return true; };
$("eBack").onclick = () => closeEditor(false);
$("eUndo").onclick = () => { if (!undo.length) return; redo.push(snap()); restore(undo.pop()); };
$("eRedo").onclick = () => { if (!redo.length) return; undo.push(snap()); restore(redo.pop()); };
addEventListener("resize", () => { if (P) { fit(); draw(); } });

/* ------------------------------------------------------------------ the draft (survives the app or the phone closing) */
let draftTimer = 0, draftBase = null, draftBusy = false, draftAgain = false;
async function packProject(withThumb) {
  const imgs = {};
  for (const L of P.layers) if (L.t === "img" && P.imgs[L.img] && !imgs[L.img]) imgs[L.img] = await keepPic(P.imgs[L.img]);
  const o = { id: P.id, name: P.name, at: Date.now(), layers: JSON.parse(JSON.stringify(P.layers)), imgs, tl: Object.assign({}, P.tl), gif: gifOut(), tplName: P.tplName || (P.tpl ? P.tpl.name : "") };
  if (withThumb) { const k = 480 / Math.max(W(), H()), t = document.createElement("canvas"); t.width = Math.max(1, Math.round(W() * k)); t.height = Math.max(1, Math.round(H() * k)); const sel = P.sel; P.sel = -1; draw(true); t.getContext("2d").drawImage(cv, 0, 0, t.width, t.height); P.sel = sel; draw(); o.thumb = t.toDataURL("image/jpeg", 0.8); }
  return o;
}
function draftSoon() { if (!P) return; clearTimeout(draftTimer); draftTimer = setTimeout(draftSave, 700); }
async function draftSave() {
  if (!P || $("editor").hidden) return;
  if (draftBusy) { draftAgain = true; return; }
  draftBusy = true;
  try {
    const me = P;
    if (me.base !== draftBase) { await DB.put("kv", "draftBase", await keepPic(me.base)); draftBase = me.base; }
    const o = await packProject(false); if (P === me) await DB.put("kv", "draft", o);
  } catch (e) {}
  draftBusy = false;
  if (draftAgain) { draftAgain = false; draftSoon(); }
}
function draftClear() { clearTimeout(draftTimer); draftBase = null; DB.del("kv", "draft").catch(() => {}); DB.del("kv", "draftBase").catch(() => {}); }
async function unpack(o, baseBlob) {
  const base = await backPic(baseBlob), imgs = {};
  for (const k of Object.keys(o.imgs || {})) imgs[k] = await backPic(o.imgs[k]);
  return { base, imgs };
}
async function draftRestore() {
  try {
    const o = await DB.get("kv", "draft"), b = await DB.get("kv", "draftBase");
    if (!o || !b || !$("editor").hidden) return;
    const u = await unpack(o, b);
    await openProject(u.base, o.name, { id: o.id, layers: o.layers, imgs: u.imgs, tl: o.tl, dirty: true, kind: "draft" }); P.tplName = o.tplName || "";
    draftBase = P.base;
    toast("Your unfinished meme is back.", false, 5000);
  } catch (e) {}
}

/* ------------------------------------------------------------------ My memes */
/* The editable copy in My memes: written a few seconds after every change while you edit (marked Draft), and when you
   save, copy or leave with "Save as draft". The template picture is only stored again when it changed. */
let keepTimer = 0, keepBusy = false, keepAgain = false, keepRef = null, keepBlob = null;
function keepSoon() { if (!P) return; clearTimeout(keepTimer); keepTimer = setTimeout(() => keepMeme(true, true), 2500); }
async function keepMeme(draft, auto) {
  if (!P) return;
  if (keepBusy) { if (auto) { keepAgain = true; return; } while (keepBusy) await new Promise((r) => setTimeout(r, 40)); if (!P) return; }
  keepBusy = true; clearTimeout(keepTimer);
  try {
    const me = P;
    if (auto && drag) { keepAgain = true; return; }                 // not in the middle of a drag: after it
    if (me.base !== keepRef) { keepBlob = await keepPic(me.base); keepRef = me.base; }
    if (P !== me) return;
    const o = await packProject(true); o.base = keepBlob; if (draft) o.draft = true;
    if (P !== me) return;
    await DB.put("memes", o.id, o);
    if (!draft) me.orig = o;                                        // saved for real: what "Leave without saving" goes back to
    if (!auto) { const all = (await DB.all("memes")).sort((a, b) => b.at - a.at); for (const old of all.slice(80)) await DB.del("memes", old.id); }
  } catch (e) { }
  finally { keepBusy = false; if (keepAgain) { keepAgain = false; keepSoon(); } }
}
/* New versions: "⧉ New version" in the editor (or ⧉ on a meme in My memes) keeps a separate copy, so you can make
   another version of a meme without saving over the first. Its name gets the next free number: "name (2)", "name (3)"… */
async function nextName(name) {
  const base = String(name || "meme").replace(/\s*\(\d+\)$/, ""), used = new Set(); try { for (const m of await DB.all("memes")) used.add(String(m.name || "")); } catch (e) {}
  for (let n = 2; ; n++) if (!used.has(base + " (" + n + ")")) return base + " (" + n + ")";
}
async function newVersion() {
  if (!P) return;
  clearTimeout(keepTimer); while (keepBusy) await new Promise((r) => setTimeout(r, 40));
  const oldId = P.id, orig = P.orig;
  P.id = uid(); P.name = await nextName(P.name); P.orig = null;                       // from here on this is the new version
  try { if (orig) await DB.put("memes", oldId, orig); else if (orig === null) await DB.del("memes", oldId); } catch (e) {}   // the one you opened goes back to how it was
  await keepMeme(true);
  dirty = true;
  toast("Now editing a new version: “" + P.name + "”. The one you opened stays as it was.", false, 6000);
}
$("eNew").onclick = (e) => guard(newVersion)(e);
async function duplicateMeme(m) {
  const o = Object.assign({}, m, { id: uid(), name: await nextName(m.name), at: Date.now() });
  await DB.put("memes", o.id, o); await drawMine(); toast("Copied as “" + o.name + "”.");
}
async function drawMine() {
  let all = []; try { all = (await DB.all("memes")).sort((a, b) => b.at - a.at); } catch (e) {}
  const wideD = mkWide(); $("mineD").hidden = !wideD; $("mine").hidden = wideD; if (wideD) { $("mineMsg").hidden = true; mineTable(all); return; }
  const box = $("mine"); box.textContent = ""; $("mineMsg").hidden = all.length > 0;
  for (const m of all) {
    const t = el("button", "tile"); t.type = "button";
    const pv = el("div", "pv"); if (m.thumb) { const im = el("img"); im.src = m.thumb; im.alt = ""; pv.appendChild(im); } t.appendChild(pv);
    t.appendChild(el("div", "n", (m.name || "meme") + (m.gif ? " · GIF" : "")));
    if (m.draft) t.appendChild(el("span", "dr", "Draft"));
    const x = el("span", "x", "✕"); x.title = "Delete"; x.onclick = async (e) => { e.stopPropagation(); if (!(await agConfirm("Delete " + (m.name || "this meme") + " from My memes?"))) return; await DB.del("memes", m.id); drawMine(); }; t.appendChild(x);
    const cp = el("span", "cp", "⧉"); cp.title = "Make a copy (a new version to edit)"; cp.onclick = async (e) => { e.stopPropagation(); try { await duplicateMeme(m); } catch (x2) { toast(plain(x2), true); } }; t.appendChild(cp);
    t.onclick = async () => { try { const u = await unpack(m, m.base); await openProject(u.base, m.name, { id: m.id, layers: m.layers, imgs: u.imgs, tl: m.tl, kind: "saved" }); P.tplName = m.tplName || ""; } catch (e) { toast(plain(e), true); } };
    box.appendChild(t);
  }
}

/* ------------------------------------------------------------------ getting the finished picture out */
async function finished() {
  const base = String(P.name || "meme").replace(/\.[a-z0-9]+$/i, "").replace(/[\\/:*?"<>|]+/g, " ").trim().slice(0, 60) || "meme";
  if (gifOut()) return { blob: await makeGif(), type: "image/gif", name: base + ".gif" };
  const sel = P.sel, k = RK; P.sel = -1; setRender(exportK()); draw(true);
  const type = OPT.jpg ? "image/jpeg" : "image/png";
  const blob = await madeStamp(await canvasBlob(cv, type, 0.92), type);
  P.sel = sel; setRender(k); draw();
  return { blob, type, name: base + (OPT.jpg ? ".jpg" : ".png") };
}
async function saveMeme(quiet) {
  const f = await finished(); let r;
  if (DESK) { r = await window.native.saveData(await blobDataUrl(f.blob), f.name); if (!r || !r.ok) throw new Error((r && r.error) || "Couldn't save it."); if (!quiet) toast("Saved to " + (r.path ? r.path.replace(/[\\/][^\\/]*$/, "") : "your folder") + "."); }
  else if (PHONE) { r = await callAndroid("saveData", [(await blobDataUrl(f.blob)).split(",")[1], f.name, f.type], 60000); if (!r || !r.ok) throw new Error((r && r.error) || "Couldn't save it."); if (!quiet) toast("Saved to Pictures/aGoldenMeme."); }
  else { const a = el("a"); a.href = URL.createObjectURL(f.blob); a.download = f.name; a.click(); r = { ok: true }; }
  dirty = false; await keepMeme(); if (P) gifSync();
  return Object.assign({ type: f.type }, r);
}
async function shareMeme() { const r = await saveMeme(true); if (r.uri) window.AndroidNative.shareUri(r.uri, r.type); }
async function copyMeme() {
  if (gifOut()) {                                 // a clipboard picture can't move: the GIF is saved and that file is copied
    if (!DESK || !window.native.copyFile) throw new Error("Use Save GIF: the clipboard here only takes still pictures.");
    const f = await saveMeme(true), r = await window.native.copyFile(f.path);
    toast(r && r.ok ? "GIF copied: paste it into a chat. It's saved in " + f.path.replace(/[\\/][^\\/]*$/, "") + " too." : "The GIF is saved in " + f.path.replace(/[\\/][^\\/]*$/, "") + ", but couldn't be copied: drag it from there.", !(r && r.ok), 6000); return;
  }
  const sel = P.sel, k = RK; P.sel = -1; setRender(exportK()); draw(true); const blob = await madeStamp(await canvasBlob(cv, "image/png"), "image/png"); P.sel = sel; setRender(k); draw();
  if (DESK) { if (!(await window.native.copyImage(await blobDataUrl(blob)))) throw new Error("Couldn't copy it."); }
  else await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
  toast("Picture copied."); await keepMeme();
}
const guard = (fn) => async (e) => { const b = e && e.currentTarget; if (b) b.disabled = true; try { await fn(); } catch (x) { toast(plain(x), true, 6000); } finally { if (b) b.disabled = false; } };
madeBox($("eUp"));
/* Settings → AI/Internet (owner 12-08): who answers ✨, the Internet switch, and what each one stops in this app */
try {
  AGC.mount($("agcBox"));
  AGC.aiUses(["✨ Ask beside the search box: describe a meme and the AI finds the template", "\"More like this\" and related templates picked by the AI (Use AI switch below)", "✨ Make a look and ✨ AI surprise in Lists: a new design for your list (the names and the title are not sent)"]);
  AGC.netUses(["The popular templates and their pictures (imgflip.com)", "Searching imgflip's templates and the related templates in the editor", "🔍 Sharper copy (looks on the web)", "Downloading the background remover and the eraser the first time (✨ Erase & cut out)", "Pasting or dropping a GIF from a web page, or a link to one: the moving picture is fetched from there"]);
  // the search box only speaks of the AI while one is picked
  const askHint = () => { $("q").placeholder = tl(AGC.on() ? "Search templates, or describe the meme and ask the AI" : "Search templates"); };
  askHint(); window.addEventListener("agclaude-change", () => { askHint(); try { relatedDraw(); } catch (e) {} });
} catch (e) {}
{ const sm = $("sMadeWith"); if (sm) { sm.checked = madeOn(); sm.onchange = () => madeSet(sm.checked); } }
$("eSave").onclick = guard(() => saveMeme()); $("eShare").onclick = guard(shareMeme); $("eCopy").onclick = guard(copyMeme);
function mainButton() {
  $("eShare").hidden = !PHONE; $("eCopy").hidden = PHONE;
}

/* ------------------------------------------------------------------ templates */
// The popular list comes from imgflip's public list; inside the Android app the requests go through the app itself.
const viaApp = (u) => (PHONE ? "https://agolden.fetch/?u=" + encodeURIComponent(u) : u);
let TPL = store.get("tpl", { at: 0, list: [] }), myTpl = [];
async function loadTemplates(force) {
  if (!OPT.popular) { drawTemplates(); return; }
  if (!force && TPL.list.length && Date.now() - TPL.at < 24 * 3600 * 1000) { drawTemplates(); return; }
  if (!TPL.list.length) { $("tplMsg").hidden = false; $("tplMsg").textContent = "Loading the templates…"; }
  try {
    const r = await (await fetch(viaApp("https://api.imgflip.com/get_memes"))).json();
    if (!r || !r.success || !r.data || !Array.isArray(r.data.memes)) throw new Error("bad answer");
    TPL = { at: Date.now(), list: r.data.memes.filter((m) => /^https:\/\/i\.imgflip\.com\//.test(m.url)).map((m) => ({ id: String(m.id), name: String(m.name), url: m.url, w: m.width, h: m.height, boxes: m.box_count })) };
    store.set("tpl", TPL);
  } catch (e) { if (!TPL.list.length) { $("tplMsg").hidden = false; $("tplMsg").textContent = "The templates couldn't be loaded right now. Your own pictures still work."; } }
  drawTemplates();
}
/* Deeper search: the popular list only holds about a hundred templates. When you type a name, imgflip's own template
   search is asked too (two pages), and what it finds is listed after the popular ones. */
const DEEP = { got: {}, busy: "", timer: 0 };
function parseSearch(html) {
  const out = [];
  for (const blk of String(html).split('<div class="mt-box">').slice(1)) {
    const a = /href="\/meme\/([^"\/]+)\/[^"]*">([^<]+)<\/a>/.exec(blk), im = /src="(?:https:)?\/\/i\.imgflip\.com\/(?:\d\/)?([A-Za-z0-9_-]+\.(?:jpg|jpeg|png))"/.exec(blk);
    if (!a || !im) continue;
    const sz = /width:([\d.]+)px;height:([\d.]+)px/.exec(blk), w = sz ? +sz[1] : 150, h = sz ? +sz[2] : 150, d = document.createElement("textarea"); d.innerHTML = a[2];
    out.push({ id: "s" + a[1], name: d.value.trim(), url: "https://i.imgflip.com/" + im[1], w: Math.round(w * 4), h: Math.round(h * 4), boxes: 2, deep: true });
  }
  return out;
}
async function deepSearch(q) {
  if (!OPT.popular || q.length < 2 || DEEP.got[q] || DEEP.busy === q) return;
  DEEP.busy = q; drawTemplates();
  let found = [];
  try {
    for (const page of [1, 2]) {
      const r = await fetch(viaApp("https://imgflip.com/memesearch?q=" + encodeURIComponent(q) + (page > 1 ? "&page=" + page : "")));
      if (!r.ok) throw new Error("http " + r.status);
      const part = parseSearch(await r.text()); found = found.concat(part); if (part.length < 30) break;
    }
    DEEP.got[q] = found;
  } catch (e) { if (found.length) DEEP.got[q] = found; else DEEP.failed = q; }
  if (DEEP.busy === q) DEEP.busy = "";
  if ($("q").value.trim().toLowerCase() === q) drawTemplates();
}
/* Related templates (bottom of the editor's tools): other versions of the open template and memes close to it.
   Found by asking imgflip's template search for the template's name and for its main words, plus the popular list. */
const REL = { got: {}, busy: "", aiBusy: {} };
const REL_SKIP = new Set(("a an the of and or to in on at for with is are be am was were been my your you me i he she we they him her his them us it its this that these those vs blank template meme memes format new old " +
  "will would can could should shall may might must do does did dont doesnt didnt wont cant not no yes never ever always think thinks know want wants need get got go going gonna have has had just like so but if then when what who why how where there here all any some one two").split(" "));
const relStem = (w) => (w.length > 3 && w.endsWith("s") && !w.endsWith("ss") ? w.slice(0, -1) : w);      // buttons = button
const relWords = (name) => { const all = String(name).toLowerCase().replace(/['’`]/g, "").replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter((w) => w.length > 1).map(relStem), keep = all.filter((w) => !REL_SKIP.has(w)); return keep.length ? keep : all; };
async function relatedFind(t) {
  const words = relWords(t.name), seen = new Set([t.url]), all = [], lowName = String(t.name).trim().toLowerCase();
  const add = (list) => { for (const x of list) if (!seen.has(x.url) && x.id !== t.id && x.name.trim().toLowerCase() !== lowName) { seen.add(x.url); all.push(x); } };
  const qs = []; if (words.length) qs.push(words.slice(0, 4).join(" ")); if (words.length > 1) { qs.push(words[0]); if (words[1] !== words[0]) qs.push(words[1]); }
  add(TPL.list.filter((x) => relWords(x.name).some((w) => words.includes(w))));
  for (const q of qs.slice(0, 3)) {
    try { const r = await fetch(viaApp("https://imgflip.com/memesearch?q=" + encodeURIComponent(q))); if (r.ok) add(parseSearch(await r.text())); }
    catch (e) { }
  }
  const score = (x) => { const w = relWords(x.name); return words.filter((k) => w.includes(k)).length; };
  const need = Math.min(2, words.length);
  const ranked = all.map((x) => ({ x, n: score(x) })).filter((o) => o.n > 0).sort((a, b) => b.n - a.n);
  return { same: ranked.filter((o) => o.n >= need).map((o) => o.x), near: ranked.filter((o) => o.n < need).map((o) => o.x) };
}
/* ---- "Use Claude" (Settings): Claude looks at the template and at the candidates' pictures and keeps the ones that
   really are other versions of it or the same kind of meme. Two requests per template: one for what to search for,
   one to pick from the thumbnails. Answers are kept, so asking again for the same template costs nothing.
   Who answers is set in Settings → AI/Internet. */
const aiOn = () => !!OPT.ai && AGC.ready() && OPT.popular;
async function claude(body) {
  return AGC.ask("agoldenmeme", body);          // Settings → AI/Internet: who answers (owner 12-08)
}
/** Claude answers through a form (a "tool") it has to fill in, so the answer is always readable data, never prose. */
const claudeForm = (name, props) => ({ tools: [{ name, description: "Report the answer.", input_schema: { type: "object", properties: props, required: Object.keys(props) } }], tool_choice: { type: "auto" }, system: "Answer only by calling the " + name + " tool, with nothing else." });
function claudeJson(resp) {
  const parts = (resp && resp.content) || [], tool = parts.find((c) => c.type === "tool_use" && c.input);
  if (tool) return tool.input;
  const text = parts.filter((c) => c.type === "text").map((c) => c.text).join(""), m = /\{[\s\S]*\}/.exec(text);
  if (m) { try { return JSON.parse(m[0]); } catch (e) {} }

  throw new Error(resp && resp.stop_reason === "max_tokens" ? "Claude's answer was cut short." : resp && resp.stop_reason === "refusal" ? "Claude declined to look at these pictures." : "Claude's answer couldn't be read.");
}
/** A small JPEG of a template (128 px), as base64, for Claude to look at. */
async function thumbB64(url) {
  let r = await fetch(viaApp(thumbOf(url))); if (!r.ok) r = await fetch(viaApp(url)); if (!r.ok) throw new Error("no picture");
  const im = await createImageBitmap(await r.blob()), k = Math.min(1, 128 / Math.max(im.width, im.height)), c = document.createElement("canvas");
  c.width = Math.max(1, Math.round(im.width * k)); c.height = Math.max(1, Math.round(im.height * k)); const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); g.drawImage(im, 0, 0, c.width, c.height); if (im.close) im.close();
  return c.toDataURL("image/jpeg", 0.8).split(",")[1];
}
const img64 = (data) => ({ type: "image", source: { type: "base64", media_type: "image/jpeg", data } });
const relKeep = (x) => ({ id: x.id, name: x.name, url: x.url, w: x.w, h: x.h, boxes: x.boxes, deep: x.deep });
async function relatedAI(t, base) {
  const model = OPT.aiModel || "claude-haiku-5-5", src = await thumbB64(t.url);
  // 1. what to search for
  let queries = [];
  try {
    const a = claudeJson(await claude({ model, max_tokens: 500, ...claudeForm("search_phrases", { queries: { type: "array", items: { type: "string" }, description: "Up to 6 search phrases, 1 to 3 words each" } }), messages: [{ role: "user", content: [img64(src), { type: "text", text: 'This picture is the meme template named "' + t.name + '" on imgflip. I want to find (a) other versions of this same template (blank, redrawn, extended, with other characters) and (b) other templates used for the same kind of joke. Give up to 6 short search phrases (1 to 3 words each, the words such templates would have in their names) for imgflip\'s template search. Report them as "queries".' }] }] }));
    queries = (Array.isArray(a.queries) ? a.queries : []).map((q) => String(q).trim().slice(0, 40)).filter(Boolean).slice(0, 6);
  } catch (e) { if (/key|balance|reach/i.test(plain(e))) throw e; }
  // 2. the candidates: what the word match found, plus what those searches find
  const seen = new Set([t.url]), low = t.name.trim().toLowerCase(), pool = [];
  const add = (list, max) => { let n = 0; for (const x of list) { if (n >= max || pool.length >= 72) break; if (seen.has(x.url) || x.id === t.id || x.name.trim().toLowerCase() === low) continue; seen.add(x.url); pool.push(x); n++; } };
  add(base.same, 24); add(base.near, 12);
  const pages = await Promise.all(queries.map((q) => fetch(viaApp("https://imgflip.com/memesearch?q=" + encodeURIComponent(q))).then((r) => (r.ok ? r.text() : "")).then(parseSearch).catch(() => [])));
  for (let i = 0; i < 12; i++) for (const pg of pages) if (pg[i]) add([pg[i]], 1);         // the top results of every search first
  if (!pool.length) return { same: [], near: [], ai: true };
  const thumbs = new Array(pool.length).fill(null); let next = 0;
  await Promise.all(Array.from({ length: 8 }, async () => { for (;;) { const i = next++; if (i >= pool.length) return; try { thumbs[i] = await thumbB64(pool[i].url); } catch (e) {} } }));
  // 3. Claude picks
  const content = [{ type: "text", text: 'The first picture is the meme template "' + t.name + '". After it come numbered candidate templates, each with its name.' }, img64(src)];
  pool.forEach((x, i) => { if (thumbs[i]) { content.push({ type: "text", text: "#" + i + ": " + x.name }); content.push(img64(thumbs[i])); } });
  content.push({ type: "text", text: 'Sort the candidates into two lists, best first.\n"versions": the same template as the first picture: the same picture or scene, including blank, cropped, redrawn, extended (more panels) or character-swapped editions of it.\n"related": a different picture that is used for the same kind of joke or format, or the same subject in the same role.\nLeave out everything else (a shared word in the name is not enough; when unsure, leave it out).\nReport the candidates\' numbers.' });
  const pick = claudeJson(await claude({ model, max_tokens: 1500, ...claudeForm("sort_templates", { versions: { type: "array", items: { type: "integer" }, description: "Numbers of the candidates that are the same template, best first" }, related: { type: "array", items: { type: "integer" }, description: "Numbers of the candidates used for the same kind of joke, best first" } }), messages: [{ role: "user", content }] }));
  const used = new Set(), take = (arr) => (Array.isArray(arr) ? arr : []).map((n) => parseInt(n, 10)).filter((n) => n >= 0 && n < pool.length && thumbs[n] && !used.has(n) && used.add(n)).map((n) => relKeep(pool[n]));
  const out = { same: take(pick.versions), near: take(pick.related), ai: true };

  return out;
}
/** Related templates for t: the word match at once; then, with "Use Claude" on, Claude's pick replaces it. again() redraws. */
function relatedGet(t, again) {
  const kept = store.get("relAi", {})[t.id];
  if (aiOn() && kept && !REL.got[t.id]) REL.got[t.id] = { same: kept.same || [], near: kept.near || [], ai: true };
  const got = REL.got[t.id];
  const ai = () => {
    if (!aiOn() || REL.aiBusy[t.id] || (REL.got[t.id] && (REL.got[t.id].ai || REL.got[t.id].aiErr))) return;
    REL.aiBusy[t.id] = true; again();
    relatedAI(t, REL.got[t.id]).then((r) => { REL.got[t.id] = r; const m = store.get("relAi", {}); m[t.id] = { same: r.same, near: r.near, at: Date.now() }; const ks = Object.keys(m); if (ks.length > 150) ks.sort((a, b) => m[a].at - m[b].at).slice(0, ks.length - 150).forEach((k) => delete m[k]); store.set("relAi", m); })
      .catch((e) => { (REL.got[t.id] || (REL.got[t.id] = { same: [], near: [] })).aiErr = plain(e); toast("Claude couldn't help this time: " + plain(e), true, 7000); })
      .then(() => { delete REL.aiBusy[t.id]; again(); });
  };
  if (got) { ai(); return got; }
  if (REL.busy !== t.id) { REL.busy = t.id; relatedFind(t).then((r) => { REL.got[t.id] = r; }).catch(() => { REL.got[t.id] = { same: [], near: [] }; }).then(() => { if (REL.busy === t.id) REL.busy = ""; again(); ai(); }); }
  return null;
}
function relatedDraw() {
  const box = $("related"); if (!box) return;
  const t = P && P.tpl;
  if (!t || !OPT.popular || OPT.related === false) { box.hidden = true; return; }
  box.hidden = false; box.textContent = "";
  const got = relatedGet(t, () => { if (P && P.tpl && P.tpl.id === t.id) relatedDraw(); });
  if (!got) { box.appendChild(el("h3", "", "Related templates")); box.appendChild(el("div", "hint", "Looking for other versions…")); return; }
  const part = (title, list) => {
    if (!list.length) return;
    box.appendChild(el("h3", "", title)); const gr = el("div", "relGrid");
    for (const x of list) {
      const b = el("button", "tile"); b.type = "button"; b.title = x.name + " (your text comes along)";
      const pv = el("div", "pv"), im = el("img"); im.loading = "lazy"; im.decoding = "async"; im.alt = ""; im.referrerPolicy = "no-referrer";
      im.onerror = () => { if (im.dataset.full) { im.remove(); return; } im.dataset.full = "1"; im.src = x.url; };
      im.src = thumbOf(x.url); pv.appendChild(im); b.appendChild(pv); b.appendChild(el("div", "n", x.name));
      b.onclick = guard(() => swapTemplate(x));
      gr.appendChild(b);
    }
    box.appendChild(gr);
  };
  part("Other versions of this template", got.same.slice(0, 9)); part("Related memes", got.near.slice(0, 9));
  if (!got.same.length && !got.near.length) { box.appendChild(el("h3", "", "Related templates")); box.appendChild(el("div", "hint", "Nothing related was found for this one.")); }
  else box.appendChild(el("div", "hint", "Pick one to switch the picture. The text you typed comes along."));
  if (REL.aiBusy[t.id]) box.appendChild(el("div", "hint", "✨ The AI is picking better matches…")); else if (got.ai) box.appendChild(el("div", "hint", "✨ Picked by Claude."));
}
/* ---- "✨ Ask Claude" (beside the search box): describe the meme you have in mind ("guy looking back at another girl",
   "dog in a burning room saying this is fine") and Claude pinpoints it. 1. Claude names the templates it thinks you mean
   and what to search for; 2. those are looked up (the popular list and imgflip's template search); 3. Claude looks at
   the candidates' pictures and keeps the ones that fit your description, best first. Answers are kept for 30 days. */
const aiReady = () => AGC.ready();
let aiFind = null;                                // { q, busy, list, close, err }
async function aiFindRun(q) {
  const model = OPT.aiModel || "claude-haiku-5-5";
  const a = claudeJson(await claude({ model, max_tokens: 700, ...claudeForm("meme_guess", {
    names: { type: "array", items: { type: "string" }, description: "Up to 8 template names, as they are usually titled on imgflip or Know Your Meme, likeliest first" },
    queries: { type: "array", items: { type: "string" }, description: "Up to 6 short search phrases (1 to 3 words) for imgflip's template search" } }),
    messages: [{ role: "user", content: 'Someone is looking for a meme template and describes it like this: "' + q.slice(0, 400) + '". Which meme template(s) do they most likely mean? Give the usual template names (likeliest first), and short search phrases for imgflip\'s template search that would find them.' }] }));
  const names = (Array.isArray(a.names) ? a.names : []).map((x) => String(x).trim().slice(0, 60)).filter(Boolean).slice(0, 8);
  const queries = [...new Set(names.concat(Array.isArray(a.queries) ? a.queries : []).map((x) => String(x).trim().slice(0, 40)).filter(Boolean))].slice(0, 12);
  // the candidates: names that match the popular list, then the top results of every search
  const seen = new Set(), pool = [], add = (x) => { if (!x || seen.has(x.url) || pool.length >= 60) return; seen.add(x.url); pool.push(x); };
  const low = (t) => String(t).toLowerCase().replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
  for (const n of names) { const k = low(n); for (const t of TPL.list) if (low(t.name) === k || (k.length > 4 && low(t.name).includes(k))) add(t); }
  const pages = await Promise.all(queries.map((x) => fetch(viaApp("https://imgflip.com/memesearch?q=" + encodeURIComponent(x))).then((r) => (r.ok ? r.text() : "")).then(parseSearch).catch(() => [])));
  for (let i = 0; i < 10; i++) for (const pg of pages) add(pg[i]);
  if (!pool.length) return { list: [], close: [], names };
  const thumbs = new Array(pool.length).fill(null); let next = 0;
  await Promise.all(Array.from({ length: 8 }, async () => { for (;;) { const i = next++; if (i >= pool.length) return; try { thumbs[i] = await thumbB64(pool[i].url); } catch (e) {} } }));
  const content = [{ type: "text", text: 'Someone is looking for a meme template and describes it like this: "' + q.slice(0, 400) + '". Here are numbered candidate templates, each with its name and picture.' }];
  pool.forEach((x, i) => { if (thumbs[i]) { content.push({ type: "text", text: "#" + i + ": " + x.name }); content.push(img64(thumbs[i])); } });
  content.push({ type: "text", text: 'Look at the pictures, not only the names. "matches": the candidates that are the template described (the same picture or scene, including blank or redrawn editions of it), best first. "close": others that could be what they mean, best first. Leave out the rest.' });
  const pick = claudeJson(await claude({ model, max_tokens: 1200, ...claudeForm("pick_templates", { matches: { type: "array", items: { type: "integer" } }, close: { type: "array", items: { type: "integer" } } }), messages: [{ role: "user", content }] }));
  const used = new Set(), take = (arr) => (Array.isArray(arr) ? arr : []).map((n) => parseInt(n, 10)).filter((n) => n >= 0 && n < pool.length && thumbs[n] && !used.has(n) && used.add(n)).map((n) => relKeep(pool[n]));
  const out = { list: take(pick.matches), close: take(pick.close), names };

  return out;
}
async function askClaude() {
  const q = $("q").value.trim();
  if (!q) { toast("Type what the meme looks like (or what happens in it), then press ✨ Ask Claude.", false, 6000); $("q").focus(); return; }
  if (!OPT.popular) { toast("The popular templates are switched off in Settings: Claude searches them.", true, 6000); return; }
  if (!aiReady()) { toast(AGC.on() ? "Finish setting up AI first: Settings → AI/Internet." : "AI is off: Settings → AI/Internet.", true, 7000); return; }
  moreLike = null;
  const key = q.toLowerCase(), kept = store.get("aiFind", {})[key];
  if (kept && Date.now() - kept.at < 30 * 86400000) { aiFind = { q, list: kept.list, close: kept.close }; drawTemplates(); return; }
  aiFind = { q, busy: true, list: [], close: [] }; drawTemplates();
  try {
    const r = await aiFindRun(q);
    if (!aiFind || aiFind.q !== q) return;
    aiFind = { q, list: r.list, close: r.close };
    const m = store.get("aiFind", {}); m[key] = { list: r.list, close: r.close, at: Date.now() }; const ks = Object.keys(m); if (ks.length > 60) ks.sort((a, b) => m[a].at - m[b].at).slice(0, ks.length - 60).forEach((k) => delete m[k]); store.set("aiFind", m);
  } catch (e) { if (aiFind && aiFind.q === q) aiFind = { q, list: [], close: [], err: plain(e) }; }
  drawTemplates();
}
/* Switch to another template from inside the editor: the text you typed goes into the new template's boxes.
   Pictures and drawings on top would be lost, so it asks first if there are any. */
let swapping = false;
async function swapTemplate(t) {
  if (!P) return;
  const texts = P.layers.filter((L) => L.t === "text" && (L.text || "").trim()).map((L) => L.text), wasRandom = !!P.random;
  if (P.layers.some((L) => L.t !== "text") && !(await leaveAsk("the pictures and drawings on this meme"))) return;
  swapping = true; try { await useTemplate(t); } finally { swapping = false; }
  if (wasRandom) { P.random = true; $("eRandom").hidden = false; }
  if (texts.length) {
    const boxes = P.layers.filter((L) => L.t === "text");
    texts.forEach((tx, i) => { if (boxes[i]) boxes[i].text = tx; else P.layers.push(newText({ y: Math.min(H() * 0.78, H() * (0.1 + 0.2 * (i % 4))), text: tx })); });
    drawBoxes(); draw(); touch();
  }
  $("edPanel").scrollTop = 0;
}
/* Favorites: the templates you starred, kept whole (name, picture address, text boxes) so they stay in the Favorites
   folder even when they drop out of the popular list or came from the wider search. */
function favMap() {
  const m = store.get("favT", {}), ids = store.get("fav", []);
  let grew = false;
  for (const id of ids) if (!m[id]) { const t = TPL.list.find((x) => x.id === id); if (t) { m[id] = { id: t.id, name: t.name, url: t.url, boxes: t.boxes, deep: t.deep, at: 0 }; grew = true; } }   // starred before the folder existed
  if (grew) store.set("favT", m);
  return m;
}
const isFav = (t) => !!t && (!!favMap()[t.id] || store.get("fav", []).includes(t.id));
function toggleFav(t) {
  const m = favMap(), ids = new Set(store.get("fav", []));
  if (m[t.id] || ids.has(t.id)) { delete m[t.id]; ids.delete(t.id); }
  else { m[t.id] = { id: t.id, name: t.name, url: t.url, boxes: t.boxes, deep: t.deep, at: Date.now() }; ids.add(t.id); }
  store.set("favT", m); store.set("fav", Array.from(ids));
  drawTemplates(); favButtons();
  return !!m[t.id];
}
const favList = () => Object.values(favMap()).sort((a, b) => (b.at || 0) - (a.at || 0));
let favView = store.get("favView", false);
function favButtons() {
  const n = favList().length, b = $("sFav");
  b.classList.toggle("on", favView); b.querySelector("span").textContent = "Favorites" + (n ? " (" + n + ")" : "");
  const e = $("eFav"); if (e) { const on = !!(P && P.tpl && isFav(P.tpl)); e.hidden = !(P && P.tpl); e.textContent = on ? "★" : "☆"; e.classList.toggle("on", on); e.title = on ? "Remove this template from your Favorites" : "Add this template to your Favorites"; }
}
function tplTile(t, fav) {
  const b = el("button", "tile"); b.type = "button"; b.title = t.name;
  const pv = el("div", "pv"), im = el("img"); im.loading = "lazy"; im.decoding = "async"; im.alt = ""; im.referrerPolicy = "no-referrer";
  im.onerror = () => { if (im.dataset.full) { im.remove(); return; } im.dataset.full = "1"; im.src = t.url; };
  im.src = thumbOf(t.url); pv.appendChild(im); b.appendChild(pv); b.appendChild(el("div", "n", t.name));
  const on = fav.has(t.id), st = el("span", "fv" + (on ? " on" : ""), on ? "★" : "☆");
  if (on) { const m = store.get("favT", {}); if (!m[t.id]) { m[t.id] = { id: t.id, name: t.name, url: t.url, boxes: t.boxes, deep: t.deep, at: Date.now() }; store.set("favT", m); setTimeout(favButtons, 0); } }   // starred before the folder existed (a search result): now it's in it st.title = on ? "Remove from Favorites" : "Add to Favorites";
  st.onclick = (e) => { e.stopPropagation(); toast(toggleFav(t) ? "Added to Favorites" : "Removed from Favorites"); };
  b.appendChild(st);
  const ml = el("span", "ml"); ml.title = "More like this"; ml.innerHTML = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="8" width="13" height="13" rx="2.5"/><path d="M16 4H6.5A2.5 2.5 0 0 0 4 6.5V16"/></svg>';
  ml.onclick = (e) => { e.stopPropagation(); showMoreLike(t); };
  b.appendChild(ml);
  b.onclick = guard(() => (document.body.classList.contains("mkA") && P ? swapTemplate(t) : useTemplate(t)));      // with a meme open beside the list: your text goes into the new template
  return b;
}
/* "More like this" (the icon on a template): the Make tab lists other versions of that template and memes close to it. */
let moreLike = null;
function showMoreLike(t) {
  moreLike = t; drawTemplates(); window.scrollTo({ top: Math.max(0, $("tplHead").getBoundingClientRect().top + window.scrollY - 90) });
}
function thumbOf(url) { return url.replace("https://i.imgflip.com/", "https://i.imgflip.com/4/"); }
function drawTemplates() {
  const q = $("q").value.trim().toLowerCase(), box = $("tpl"); box.textContent = "";
  const mine = myTpl.filter((t) => !q || t.name.toLowerCase().includes(q));
  $("myTplWrap").hidden = !mine.length; const mb = $("myTpl"); mb.textContent = "";
  for (const t of mine) {
    const b = el("button", "tile"); b.type = "button"; const pv = el("div", "pv"); if (t.thumb) { const im = el("img"); im.src = t.thumb; im.alt = ""; pv.appendChild(im); } b.appendChild(pv); b.appendChild(el("div", "n", t.name));
    const x = el("span", "x", "✕"); x.title = "Remove"; x.onclick = async (e) => { e.stopPropagation(); await DB.del("tpl", t.id); await loadMyTemplates(); drawTemplates(); }; b.appendChild(x);
    b.onclick = guard(async () => { const base = await backPic(t.base); await openProject(base, t.name, { layers: JSON.parse(JSON.stringify(t.layers || [])).map((L) => Object.assign(L, { id: uid() })), kind: "my template" }); if (!P.layers.length) { P.layers = defaultBoxes(2); drawBoxes(); draw(); } });
    mb.appendChild(b);
  }
  const fm = favMap(), ids0 = store.get("fav", []), fav = { has: (id) => !!fm[id] || ids0.includes(id) };
  $("tplBack").hidden = !moreLike && !aiFind;
  if (aiFind) {                                   // "✨ Ask Claude": what Claude picked for your description
    $("myTplWrap").hidden = true; $("tplRefresh").hidden = true; $("tplHead").textContent = "✨ Claude's pick for “" + aiFind.q + "”";
    for (const t of aiFind.list.concat(aiFind.close)) box.appendChild(tplTile(t, fav));
    const n = aiFind.list.length + aiFind.close.length;
    $("tplMsg").hidden = !aiFind.busy && !aiFind.err && n > 0;
    $("tplMsg").textContent = aiFind.busy ? "✨ Claude is working out which meme you mean and looking at the pictures…" : aiFind.err ? "Claude couldn't help this time: " + aiFind.err : "Claude found nothing that fits. Try describing the picture differently.";
    if (!aiFind.busy && aiFind.close.length && aiFind.list.length) { const h = el("div", "hint", "After the best matches: others that could be what you mean."); h.style.cssText = "grid-column:1/-1;margin:4px 0"; box.insertBefore(h, box.children[aiFind.list.length] || null); }
    return;
  }
  if (moreLike) {                                 // "More like this": other versions first, then related memes
    $("myTplWrap").hidden = true; $("tplRefresh").hidden = true; $("tplHead").textContent = "More like “" + moreLike.name + "”";
    const ml = moreLike, got = relatedGet(ml, () => { if (moreLike && moreLike.id === ml.id) drawTemplates(); }), list = got ? [ml].concat(got.same, got.near) : [ml], busy = !!REL.aiBusy[ml.id];
    for (const t of list) box.appendChild(tplTile(t, fav));
    if (got && got.ai) $("tplHead").textContent += " · picked by Claude";
    $("tplMsg").hidden = !!got && list.length > 1 && !busy; $("tplMsg").textContent = busy ? "✨ Claude is looking at the pictures to pick better matches…" : got ? "Nothing else like this one was found." : "Looking for more like it…";
    return;
  }
  const words = q.split(/\s+/).filter(Boolean), hit = (t) => !q || words.every((w) => t.name.toLowerCase().includes(w));      // every word, in any order
  $("tplHead").textContent = favView ? "★ Favorites" : "Popular templates"; $("tplRefresh").hidden = favView;
  if (favView) {                                  // the Favorites folder: only what you starred
    $("myTplWrap").hidden = true;
    const favs = favList().filter(hit);
    for (const t of favs) box.appendChild(tplTile(t, fav));
    $("tplMsg").hidden = favs.length > 0; $("tplMsg").textContent = q ? "No favorite with that name." : "Nothing here yet. Press ☆ on a template (or in the editor's top bar) to keep it in this folder.";
    return;
  }
  const list = (OPT.popular ? TPL.list.filter(hit) : []).slice().sort((a, b) => (fav.has(b.id) ? 1 : 0) - (fav.has(a.id) ? 1 : 0));      // your favourites first
  if (OPT.popular && q && DEEP.got[q]) { const have = new Set(list.map((t) => t.url)); for (const t of DEEP.got[q]) if (!have.has(t.url)) { have.add(t.url); list.push(t); } }
  box.parentNode.querySelector("h2").hidden = false;
  for (const t of list) box.appendChild(tplTile(t, fav));
  if (OPT.popular && TPL.list.length) { $("tplMsg").hidden = list.length > 0 || mine.length > 0; if (!list.length && !mine.length) $("tplMsg").textContent = "No template with that name."; }
  if (OPT.popular && q && DEEP.busy === q) { $("tplMsg").hidden = false; $("tplMsg").textContent = list.length ? "Looking for more…" : "Searching all templates…"; }
  else if (OPT.popular && q && DEEP.failed === q && !list.length && !mine.length) { $("tplMsg").hidden = false; $("tplMsg").textContent = "Nothing in the popular list, and the wider search couldn't be reached right now."; }
  else if (!OPT.popular) { $("tplMsg").hidden = false; $("tplMsg").textContent = "The popular templates are switched off in Settings."; }
}
async function useTemplate(t) {
  toast("Opening " + t.name + "…", false, 15000);
  let blob;
  try {
    let r = await fetch(viaApp(t.url));
    if (!r.ok && t.deep) r = await fetch(viaApp(/\.png$/i.test(t.url) ? t.url.replace(/\.png$/i, ".jpg") : t.url.replace(/\.jpe?g$/i, ".png")));     // found by the wider search: the file type is a guess
    if (!r.ok) throw new Error("http " + r.status); blob = await r.blob();
  }
  catch (e) { throw new Error("That template's picture couldn't be loaded. Check your connection."); }
  const base = await openPic(blob, 2400);
  $("toast").hidden = true;
  await openProject(base, t.name, { boxes: t.boxes, kind: "template" });
  P.tpl = { id: t.id, name: t.name, url: t.url, boxes: t.boxes, deep: t.deep }; favButtons();      // so the editor's ☆ can keep it
  relatedDraw();
}
async function loadMyTemplates() { try { myTpl = (await DB.all("tpl")).sort((a, b) => b.at - a.at); } catch (e) { myTpl = []; } }
$("tTpl").onclick = guard(async () => {
  const k = 240 / Math.max(W(), H()), t = document.createElement("canvas"); t.width = Math.max(1, Math.round(W() * k)); t.height = Math.max(1, Math.round(H() * k)); t.getContext("2d").drawImage(P.base, 0, 0, t.width, t.height);
  const id = uid();
  // the picture and where its text boxes sit (their words are left out)
  const layers = P.layers.filter((L) => L.t === "text").map((L) => Object.assign({}, L, { text: "" }));
  await DB.put("tpl", id, { id, name: P.name || "My template", at: Date.now(), base: await keepPic(P.base), thumb: t.toDataURL("image/jpeg", 0.8), layers });
  await loadMyTemplates(); drawTemplates(); toast("Kept under My templates.");
});
$("q").oninput = () => { drawTemplates(); clearTimeout(DEEP.timer); const q = $("q").value.trim().toLowerCase(); DEEP.timer = setTimeout(() => deepSearch(q), 550); };
$("tplRefresh").onclick = () => loadTemplates(true);

/* ---- your own picture, paste, blank ---- */
async function openBlob(blob, name) {
  if (P && !$("editor").hidden) { await addPicture(blob); return; }
  const base = await openPic(blob, 3000);
  await openProject(base, name || "meme", { boxes: 2, kind: "own picture" });
}
/* ---- collage: several pictures in one frame, then captioned like any other meme ---- */
const COLLAGES = [["2 side by side", [[0, 0, .5, 1], [.5, 0, .5, 1]], 1200, 800], ["2 stacked", [[0, 0, 1, .5], [0, .5, 1, .5]], 900, 1200], ["3 in a row", [[0, 0, 1 / 3, 1], [1 / 3, 0, 1 / 3, 1], [2 / 3, 0, 1 / 3, 1]], 1500, 700],
  ["1 big + 2", [[0, 0, .62, 1], [.62, 0, .38, .5], [.62, .5, .38, .5]], 1300, 900], ["4 grid", [[0, 0, .5, .5], [.5, 0, .5, .5], [0, .5, .5, .5], [.5, .5, .5, .5]], 1200, 1200], ["3 stacked", [[0, 0, 1, 1 / 3], [0, 1 / 3, 1, 1 / 3], [0, 2 / 3, 1, 1 / 3]], 900, 1500]];
let collageKind = null;
$("sCollage").onclick = () => {
  const r = $("collageRow"); r.hidden = !r.hidden; if (r.hidden) return;
  const box = $("collageKinds"); box.textContent = "";
  for (const k of COLLAGES) { const b = el("button", "", k[0]); b.type = "button"; b.onclick = () => { collageKind = k; $("pickMany").click(); }; box.appendChild(b); }
};
$("pickMany").onchange = guard(async () => {
  const files = Array.from($("pickMany").files || []); $("pickMany").value = ""; const k = collageKind; if (!files.length || !k) return;
  const c = document.createElement("canvas"); c.width = k[2]; c.height = k[3]; const x = c.getContext("2d"); x.fillStyle = "#000"; x.fillRect(0, 0, c.width, c.height);
  const gap = 6;
  for (let i = 0; i < k[1].length; i++) {
    const cell = k[1][i], f = files[i % files.length], pic = await blobToCanvas(f, 2400);
    const dx = Math.round(cell[0] * c.width) + (cell[0] > 0 ? gap / 2 : 0), dy = Math.round(cell[1] * c.height) + (cell[1] > 0 ? gap / 2 : 0);
    const dw = Math.round(cell[2] * c.width) - (cell[0] > 0 ? gap / 2 : 0) - (cell[0] + cell[2] < .999 ? gap / 2 : 0), dh = Math.round(cell[3] * c.height) - (cell[1] > 0 ? gap / 2 : 0) - (cell[1] + cell[3] < .999 ? gap / 2 : 0);
    const s = Math.max(dw / pic.width, dh / pic.height), sw = dw / s, sh = dh / s;                 // fill the cell, cropping what sticks out
    x.drawImage(pic, (pic.width - sw) / 2, (pic.height - sh) / 2, sw, sh, dx, dy, dw, dh);
  }
  $("collageRow").hidden = true;
  await openProject(c, "collage", { boxes: 2, kind: "collage" });
  if (files.length < k[1].length) toast("Only " + files.length + " picture" + (files.length > 1 ? "s" : "") + " picked: repeated to fill the " + k[1].length + " places.", false, 5000);
});
$("sPick").onclick = () => $("pick").click();
$("pick").onchange = guard(async () => { const f = $("pick").files[0]; $("pick").value = ""; if (f) await openBlob(f, f.name); });
$("sPaste").onclick = guard(async () => {
  if (PHONE && window.AndroidNative.pasteImage) {
    if (!window.AndroidNative.pasteImage()) throw new Error("There's no picture on the clipboard. Copy a picture first, or use Share → aGoldenMeme from the other app.");
    const fs = await takeSharedFiles(), f = fs.find((x) => (x.type || "").startsWith("image/"));
    if (!f) throw new Error("The copied picture couldn't be read.");
    await openBlob(f, "pasted"); return;
  }
  let found = null, html = "", text = "";
  try { for (const it of await navigator.clipboard.read()) { const t = it.types.find((x) => x.startsWith("image/")), get = async (k) => (it.types.includes(k) ? (await it.getType(k)).text() : ""); if (t && !found) found = await it.getType(t); html = html || (await get("text/html")); text = text || (await get("text/plain")); } }
  catch (e) { throw new Error(PHONE ? "Android doesn't let the app read a copied picture. Use Share → aGoldenMeme from the other app instead." : "Couldn't read the clipboard. Paste with the keyboard instead, or drop the picture on the window."); }
  if (!found && !gifLink(html, text)) throw new Error("There's no picture on the clipboard.");
  await openGiven(found, html, text, "pasted");
});
addEventListener("paste", (e) => {
  const d = e.clipboardData, it = [...((d && d.items) || [])].find((x) => x.type.startsWith("image/")); if (!d) return;
  const html = d.getData("text/html"), text = d.getData("text/plain"), typing = /^(TEXTAREA|INPUT)$/.test((e.target && e.target.tagName) || "");
  if (!it && (typing || !$("tab-lists").hidden || !gifLink("", text))) return;      // a link pasted in a text box is just text
  e.preventDefault(); openGiven(it ? it.getAsFile() : null, html, text, "pasted").catch((x) => toast(plain(x), true));
});
addEventListener("drop", (e) => {
  const d = e.dataTransfer; if (!d) return; const f = [...d.files].find((x) => x.type.startsWith("image/")), html = d.getData("text/html"), text = d.getData("text/uri-list") || d.getData("text/plain");
  if (f || gifLink(html, text)) openGiven(f || null, html, text, (f && f.name) || "meme").catch((x) => toast(plain(x), true));
});
$("sBlank").onclick = () => { $("blankRow").hidden = !$("blankRow").hidden; };
/* Random: a random template from everything on the Make tab (popular, the wider search results showing now, and My
   templates), never one of the last 10 it gave you. */
async function randomTemplate() {
  const q = $("q").value.trim().toLowerCase(), words = q.split(/\s+/).filter(Boolean), hit = (t) => !q || words.every((w) => t.name.toLowerCase().includes(w));
  let pool;
  if (favView && favList().filter(hit).length) pool = favList().filter(hit).map((t) => ({ t, mine: false }));     // the Favorites folder is open: one of those
  else {
    pool = (OPT.popular ? TPL.list.filter(hit) : []).map((t) => ({ t, mine: false }));
    if (OPT.popular && q && DEEP.got[q]) pool = pool.concat(DEEP.got[q].map((t) => ({ t, mine: false })));
    pool = pool.concat(myTpl.filter(hit).map((t) => ({ t, mine: true })));
  }
  if (!pool.length) { toast(OPT.popular ? (q ? "No template matches your search." : "The templates haven't loaded yet. Try again in a moment.") : "Turn on the popular templates in Settings, or keep some of your own pictures as My templates.", true); return false; }
  const recent = store.get("randRecent", []), fresh = pool.filter((x) => !recent.includes((x.mine ? "m" : "p") + x.t.id));
  const from = fresh.length ? fresh : pool, pick = from[Math.floor(Math.random() * from.length)];
  store.set("randRecent", recent.concat([(pick.mine ? "m" : "p") + pick.t.id]).slice(-10));

  if (pick.mine) {
    const t = pick.t, base = await backPic(t.base);
    await openProject(base, t.name, { layers: JSON.parse(JSON.stringify(t.layers || [])).map((L) => Object.assign(L, { id: uid() })), kind: "my template" });
    if (!P.layers.length) { P.layers = defaultBoxes(2); drawBoxes(); draw(); }
  } else await useTemplate(pick.t);
  P.random = true; $("eRandom").hidden = false;
  return true;
}
$("sRandom").onclick = guard(randomTemplate);
$("tplBack").onclick = () => { moreLike = null; aiFind = null; drawTemplates(); };
$("qAi").onclick = guard(askClaude);
$("q").addEventListener("keydown", (e) => { if (e.key === "Enter" && aiReady() && OPT.popular) { e.preventDefault(); askClaude(); } });
$("q").addEventListener("input", () => { if (moreLike || aiFind) { moreLike = null; aiFind = null; drawTemplates(); } });
$("sFav").onclick = () => { moreLike = null; favView = !favView; store.set("favView", favView); favButtons(); drawTemplates(); };
$("eFav").onclick = () => { if (P && P.tpl) toast(toggleFav(P.tpl) ? "Added to Favorites" : "Removed from Favorites"); };
favButtons();
/* 🎲 Random in the editor (memes opened with Random): rolls another template. The text you typed comes along into the
   new template's boxes; pictures and drawings on top would be lost, so it asks first if there are any. */
$("eRandom").onclick = guard(async () => {
  if (!P) return;
  const texts = P.layers.filter((L) => L.t === "text" && (L.text || "").trim()).map((L) => L.text);
  if (P.layers.some((L) => L.t !== "text") && !(await leaveAsk("the pictures and drawings on this meme"))) return;
  if (!(await randomTemplate())) return;
  if (texts.length) {
    const boxes = P.layers.filter((L) => L.t === "text");
    texts.forEach((t, i) => { if (boxes[i]) boxes[i].text = t; else { const L = newText({ y: Math.min(H() * 0.78, H() * (0.1 + 0.2 * (i % 4))), text: t }); P.layers.push(L); } });
    drawBoxes(); draw(); touch();
  }
});
(function () {
  const sizes = [["Square", 1080, 1080], ["Wide", 1280, 720], ["Tall", 1080, 1350], ["Story", 1080, 1920]], box = $("blankSizes");
  for (const [label, w, h] of sizes) for (const [cn, col] of [["white", "#ffffff"], ["black", "#000000"]]) {
    const b = el("button", "", label + " · " + cn); b.type = "button";
    b.onclick = guard(async () => { const c = document.createElement("canvas"); c.width = w; c.height = h; const x = c.getContext("2d"); x.fillStyle = col; x.fillRect(0, 0, w, h); const dark = col === "#000000"; await openProject(c, "meme", { layers: [], kind: "blank" }); P.layers = [newText({ color: dark ? "#ffffff" : "#000000", sw: 0, h: h * 0.3, y: h * 0.35 })]; drawBoxes(); draw(); $("blankRow").hidden = true; });
    box.appendChild(b);
  }
})();

/* ------------------------------------------------------------------ keys */
addEventListener("keydown", (e) => {
  if ($("editor").hidden) return;
  const typing = /^(TEXTAREA|INPUT)$/.test((e.target && e.target.tagName) || ""), k = e.key.toLowerCase(), mod = e.ctrlKey || e.metaKey;
  if (mod && k === "s") { e.preventDefault(); $("eSave").click(); return; }
  if (typing && !(e.target.type === "range" && k === " ")) { if (k === "escape") e.target.blur(); return; }
  if (k === " " && clock() && !/^BUTTON$/.test(e.target.tagName)) { e.preventDefault(); setPlay(!PLAY); return; }
  if (mod && k === "z") { e.preventDefault(); (e.shiftKey ? $("eRedo") : $("eUndo")).click(); }
  else if (mod && k === "y") { e.preventDefault(); $("eRedo").click(); }
  else if (mod && k === "c") { e.preventDefault(); $("eCopy").click(); }
  else if ((k === "delete" || k === "backspace") && P.sel >= 0) { e.preventDefault(); push(); P.layers.splice(P.sel, 1); P.sel = -1; openStyle = null; drawBoxes(); draw(); }
  else if (k === "escape") { e.preventDefault(); closeEditor(false); }
  else if (k.startsWith("arrow") && P.sel >= 0 && P.layers[P.sel].t !== "pen") { e.preventDefault(); push(); const L = P.layers[P.sel], d = (e.shiftKey ? 10 : 1) * unit(); if (k === "arrowleft") L.x -= d; if (k === "arrowright") L.x += d; if (k === "arrowup") L.y -= d; if (k === "arrowdown") L.y += d; draw(); }
});

/* ------------------------------------------------------------------ a wide computer window (owner 12-10 picks)
   Make A: with a meme open, the Make tab's templates sit in a column on the left, the meme in the middle with its tools
   above it and Copy / Save / Upload under it, the text boxes on the right; the app's top row and tabs stay in view.
   My memes D: a table (picture, name, template, when) and the clicked one big beside it. Phones and narrow windows
   keep the layout they had. */
const mkZ = () => parseFloat(document.documentElement.style.zoom) || 1;      // Settings → Text size zooms the page
const mkWide = () => !PHONE && innerWidth / mkZ() >= 1200;
const OUTB = ["eCopy", "eShare", "eNew", "eSave", "eUp", "agMadeBox"];
function mkLayout() {
  const ed = $("editor"), on = mkWide() && !ed.hidden && !ed.classList.contains("away") && !$("tab-make").hidden;
  document.body.classList.toggle("mkA", on);
  document.body.style.overflow = !ed.hidden && !ed.classList.contains("away") ? "hidden" : "";      // the page stands still only under the editor; the other tabs scroll with a meme open
  const tb = $("edToolBar"), ob = $("edOutBar"), moved = tb.contains($("tools"));
  if (on) {
    const row = document.getElementById("agname") || $("tabs").parentElement, hb = document.documentElement.classList.contains("ag-hb-on") ? 44 : 0;
    const z = mkZ(); document.body.style.setProperty("--mkTop", Math.round(Math.max(row.getBoundingClientRect().bottom, $("tabs").getBoundingClientRect().bottom) / z + 8) + "px");
    document.body.style.setProperty("--mkBot", hb + "px"); document.body.style.setProperty("--mkSide", Math.round(Math.min(340, Math.max(280, innerWidth / z * 0.2))) + "px");
    if (!moved) { tb.appendChild($("tools")); for (const id of OUTB) { const x = document.getElementById(id); if (x) ob.appendChild(x); } }
  } else if (moved) {
    $("edPanel").insertBefore($("tools"), $("edPanel").firstChild);
    for (const id of OUTB) { const x = document.getElementById(id); if (x) $("edTop").appendChild(x); }
  }
  if (P && !ed.hidden) { fit(); draw(); }
}
new MutationObserver(mkLayout).observe($("editor"), { attributes: true, attributeFilter: ["hidden", "class"] });
addEventListener("resize", () => { const was = !$("mineD").hidden; mkLayout(); if (!$("tab-mine").hidden && was !== mkWide()) drawMine(); else mdFit(); });
let mdSel = null, mdQ = "", mdDrafts = false;
function mineTable(all) {
  const box = $("mineD"); box.textContent = "";
  const bar = el("div", "mdBar"), q = el("input"); q.type = "text"; q.placeholder = "Search my memes…"; q.value = mdQ; q.spellcheck = false;
  const nd = all.filter((m) => m.draft).length, dr = el("button", "ghost" + (mdDrafts ? " on" : ""), "Drafts · " + nd); dr.type = "button";
  q.oninput = () => { mdQ = q.value; mineTable(all); const n = $("mineD").querySelector("input"); n.focus(); n.setSelectionRange(n.value.length, n.value.length); };
  dr.onclick = () => { mdDrafts = !mdDrafts; mineTable(all); };
  bar.append(q, dr); box.appendChild(bar);
  const k = mdQ.trim().toLowerCase(), list = all.filter((m) => (!mdDrafts || m.draft) && (!k || ((m.name || "") + " " + (m.tplName || "")).toLowerCase().includes(k)));
  if (!list.some((m) => m.id === mdSel)) mdSel = list.length ? list[0].id : null;
  const L = el("div", "mdList"), head = el("div", "mdRow mdHead"); head.append(el("span"), el("span", "", "Name"), el("span", "", "Template"), el("span", "", "When")); L.appendChild(head);
  const when = (t) => { const d = new Date(t), n = new Date(); return d.toDateString() === n.toDateString() ? d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : d.toLocaleDateString([], { month: "short", day: "numeric" }); };
  for (const m of list) {
    const r = el("button", "mdRow" + (m.id === mdSel ? " on" : "")); r.type = "button";
    let pic; if (m.thumb) { pic = el("img"); pic.src = m.thumb; pic.alt = ""; } else pic = el("span", "ph");
    const nm = el("b", "", m.name || "meme"); if (m.gif) { const gf = el("span", "gfTag", "GIF"); gf.setAttribute("data-no-t", ""); nm.append(" ", gf); } if (m.draft) nm.appendChild(el("span", "dr", "Draft"));
    r.append(pic, nm, el("small", "", m.tplName || "—"), el("small", "", when(m.at)));
    r.onclick = () => { mdSel = m.id; mineTable(all); };
    r.ondblclick = () => openMine(m);
    L.appendChild(r);
  }
  if (!list.length) L.appendChild(el("div", "mdNone", all.length ? "Nothing matches." : "Every meme you make is kept here as you edit it, with its text boxes and pictures, so you can open it again, change it and save it."));
  box.appendChild(L);
  const V = el("div", "mdPrev"), m = list.find((x) => x.id === mdSel);
  if (m) {
    const big = el("div", "big"); if (m.thumb) { const im = el("img"); im.src = m.thumb; im.alt = ""; big.appendChild(im); } V.appendChild(big);
    V.appendChild(el("b", "", m.name || "meme")); V.appendChild(el("small", "", (m.tplName ? m.tplName + " · " : "") + new Date(m.at).toLocaleString([], { dateStyle: "medium", timeStyle: "short" }) + (m.draft ? " · draft" : "")));
    const a = el("div", "acts"), op = el("button", "", "Open and change"), cp = el("button", "ghost", "⧉ New version"), dl = el("button", "ghost", "Delete");
    op.type = cp.type = dl.type = "button"; dl.style.color = "#ff7b72";
    op.onclick = () => openMine(m);
    cp.onclick = guard(async () => { await duplicateMeme(m); });
    dl.onclick = async () => { if (!(await agConfirm("Delete " + (m.name || "this meme") + " from My memes?"))) return; await DB.del("memes", m.id); drawMine(); };
    a.append(op, cp, dl); V.appendChild(a);
  } else V.appendChild(el("div", "mdNone", "Pick a meme on the left."));
  box.appendChild(V); mdFit();
}
function mdFit() {      // as tall as the window under the top row (the page itself never scrolls); Text size zooms the page
  const box = $("mineD"); if (box.hidden) return; const z = mkZ(), hb = document.documentElement.classList.contains("ag-hb-on") ? 44 : 0;
  box.style.height = Math.max(300, Math.floor(innerHeight / z - box.getBoundingClientRect().top / z - hb - 12)) + "px";
}
async function openMine(m) { try { const u = await unpack(m, m.base); show("make"); await openProject(u.base, m.name, { id: m.id, layers: m.layers, imgs: u.imgs, tl: m.tl, kind: "saved" }); if (P) P.tplName = m.tplName || ""; } catch (e) { toast(plain(e), true); } }

/* ------------------------------------------------------------------ tabs, settings, start-up */
function show(tab) { $("editor").classList.toggle("away", tab !== "make"); for (const b of $("tabs").children) b.classList.toggle("on", b.dataset.tab === tab); for (const t of ["make", "mine", "list", "set"]) $("tab-" + t).hidden = t !== tab; if (tab === "mine") drawMine(); if (tab === "list") LISTS.draw(); if (tab === "set") drawAccount(); mkLayout(); }
for (const b of $("tabs").children) b.onclick = () => show(b.dataset.tab);
function drawAccount() {}
for (const [id, k] of [["oCaps", "caps"], ["oOutline", "outline"], ["oShadow", "shadow"], ["oJpg", "jpg"], ["oPopular", "popular"], ["oSharp", "sharp"], ["oRelated", "related"], ["oAi", "ai"]]) {
  $(id).checked = !!OPT[k];
  $(id).onchange = () => { OPT[k] = $(id).checked; saveOpt(); if (k === "popular") loadTemplates(false); if (k === "related" || k === "popular") relatedDraw(); if (k === "ai") { if (OPT.ai && !AGC.ready()) { toast("Pick who answers first: AI/Internet, at the top of Settings.", false, 5000); $("agcBox").scrollIntoView({ block: "center", behavior: "smooth" }); } REL.got = {}; relatedDraw(); if (moreLike) drawTemplates(); } };
function drawBigSettings() {
  const o = BIG.opt(), save = (fn) => { const b = Object.assign({}, OPT.big || {}); b.eng = Object.assign({}, o.eng, b.eng || {}); fn(b); OPT.big = b; saveOpt(); drawBigSettings(); };
  const eb = $("bigEng"); eb.textContent = "";
  for (const e of BIG.ENGINES) { const x = el("button", o.eng[e.id] ? "on" : "", e.name); x.type = "button"; x.title = e.hint; x.onclick = () => save((b) => { b.eng[e.id] = !o.eng[e.id]; }); eb.appendChild(x); }
  const db = $("bigDepth"); db.textContent = "";
  for (const k of Object.keys(BIG.DEPTH)) { const x = el("button", o.depth === k ? "on" : "", BIG.DEPTH[k].label); x.type = "button"; x.onclick = () => save((b) => { b.depth = k; }); db.appendChild(x); }
  $("oBigPages").checked = o.pages; $("oBigPages").onchange = () => save((b) => { b.pages = $("oBigPages").checked; });
  $("oBigLoose").checked = o.loose; $("oBigLoose").onchange = () => save((b) => { b.loose = $("oBigLoose").checked; });
}
drawBigSettings();
$("aiForget").onclick = () => { store.set("relAi", {}); REL.got = {}; toast("Claude's earlier picks were cleared."); };
}
(async function () {
  // a picture the app was started with (dropped on its file, "Open with", or handed over by another program)
  const takeHanded = async () => { if (!DESK || !window.native.handedFiles) return; try { const L = await window.native.handedFiles(); const f = L && L[L.length - 1]; if (!f) return;
    const bin = atob(f.data), u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
    await openBlob(new Blob([u], { type: f.type }), f.name.replace(/\.[^.]+$/, "")); } catch (e) { toast(plain(e), true); } };
  if (DESK && window.native.onOpenFile) window.native.onOpenFile(takeHanded);
  takeHanded();
  initUpdates();
  ["dragover", "drop"].forEach((t) => document.addEventListener(t, (e) => e.preventDefault()));

  mainButton(); drawAccount();
  await loadMyTemplates(); drawTemplates(); loadTemplates(false);
  // a picture shared to the app from another Android app
  const shared = async () => { const fs = await takeSharedFiles(); const f = fs.find((x) => (x.type || "").startsWith("image/")); if (f) openBlob(f, f.name).catch((x) => toast(plain(x), true)); };
  window.__sharedArrived = shared; if (PHONE) await shared();
  setTimeout(draftRestore, 1200);
})();

/* aGoldenMeme → Lists: type or paste a list (a title, sections, names with a small text, a count and sub-lines, a note) and get a
 * compact picture of it. Every list is kept, every part of it can be changed later. Uses app.js's helpers. */
"use strict";
const LISTS = (() => {
  const LAYOUTS = [["line", "One line"], ["two", "Two lines"], ["cards", "Cards"], ["tags", "Tags"], ["names", "Names only"]];
  const LOOKS = [
    ["Black", { bg: "#111111", text: "#f2f2f2", dim: "#9a9a9a", accent: "#e3b341", bg2: "" }],
    ["Dark grey", { bg: "#313338", text: "#f2f3f5", dim: "#a5a9b1", accent: "#8ea1ff", bg2: "" }],
    ["White", { bg: "#ffffff", text: "#1b1d21", dim: "#666b75", accent: "#a86f00", bg2: "" }],
  ];
  const LFONTS = [{ id: "clean", name: "Clean", css: 'system-ui,"Segoe UI",Roboto,sans-serif', w: 600 }].concat(FONTS);
  const BOXES = [["plain", "Plain"], ["fill", "Filled"], ["outline", "Outline"], ["bar", "Side bar"], ["stripe", "Stripes"]], DENSE = [["tight", "Tight"], ["normal", "Normal"], ["airy", "Airy"]];
  const ALIGN = [["left", "Left"], ["center", "Centre"]], FRAMES = [["none", "None"], ["line", "Line"], ["double", "Double"], ["band", "Top band"]];
  const SEPS = [["none", "None"], ["line", "Line"], ["double", "Double line"], ["dash", "Dashes"], ["dots", "Dots"], ["fade", "Fading line"], ["text", "Symbols or text"]], HEADS = [["plain", "Plain"], ["under", "Underlined"], ["fill", "Banner"], ["pill", "Pill"]];
  const MARKS = [["dot", "Dots"], ["num", "Numbers"], ["char", "Symbol"], ["none", "None"]], COUNTS = { after: (n) => n + "x", before: (n) => "×" + n, bare: (n) => String(n) };
  const STYLE = { box: "plain", radius: 8, dense: "normal", align: "left", titleSize: 25, frame: "none", rule: false, char: "★", sep: "none", sepText: "★ ★ ★", headStyle: "plain", headSize: 15, nameSize: 18, flow: "below", countAs: "after", total: false, wrap: "auto", wrapAt: 60, sub: "list" };
  const YOURS = ["headSize", "nameSize", "flow", "countAs", "total", "wrap", "wrapAt", "sub"];      // your own choices: a new look from the AI or 🎲 leaves them alone
  const SUBS = [["list", "Under each other"], ["tags", "Tags"], ["text", "In one line"]], WRAPS = [["auto", "Auto"], ["none", "No limit"], ["own", "Your own"]];
  // a small text can hold several entries: "one | two | three"
  const entries = (t) => String(t).split(/\s*[|•·\n]\s*/).map((x) => x.trim()).filter(Boolean);
  const blankRow = () => ({ name: "", info: "", n: 1, subs: [] }), subsOf = (r) => (r.subs || []).map((x) => x.trim()).filter(Boolean);
  const fresh = () => ({ v: 2, id: uid(), at: Date.now(), title: "", head: "", note: "", rows: [], smark: "", scolor: "", more: [], layout: "line", cols: 0, font: "clean", count: "multi", mark: "dot", look: Object.assign({}, LOOKS[0][1]), st: Object.assign({}, STYLE) });
  let D = store.get("lists", null);
  if (!D || !Array.isArray(D.all) || !D.all.length) { D = { cur: "", all: [fresh()] }; }
  for (const l of D.all) if (!l.v) {      // before 12-29 sub-lines were written in the small text
    const st = l.st || {}; for (const s of [l].concat(l.more || [])) for (const x of s.rows || []) if (!x.subs) { const e = st.sub === "list" || st.sub === "tags" ? entries(x.info || "") : []; x.subs = e; if (e.length) x.info = ""; }
    if (st.sub === "text") st.sub = "list"; l.v = 2;
  }
  for (const k of D.looks || []) if (k.d && k.d.st && !k.v) { if (k.d.st.sub === "text") k.d.st.sub = "list"; k.v = 2; }
  D.all = D.all.map((l) => { const f = fresh(); return Object.assign(f, l, { look: Object.assign(f.look, l.look), st: Object.assign(f.st, l.st) }); });
  if (!Array.isArray(D.looks)) D.looks = [];      // looks kept to use again: { id, name, d }
  const cur = () => D.all.find((l) => l.id === D.cur) || D.all[0];
  D.cur = cur().id;
  // sections: the first is the list's own head + rows, the ones below it are in l.more
  const secs = (l) => [l].concat(l.more), filled = (r) => r.name.trim() || r.info.trim() || subsOf(r).length, allRows = (l) => secs(l).flatMap((s) => s.rows).filter(filled);
  const secCopy = (s) => ({ head: s.head, rows: s.rows.map((x) => Object.assign(blankRow(), x, { subs: (x.subs || []).slice() })), smark: s.smark || "", scolor: s.scolor || "" });      // smark, scolor: this section's own marker and colour ("" = the list's)
  const setSecs = (l, a) => { if (!a.length) a = [{ head: "", rows: [] }]; const c = a.map(secCopy); Object.assign(l, c[0]); l.more = c.slice(1); };
  const label = (l) => l.title.trim() || l.head.trim() || "Untitled list";

  /* ---- changes: kept at once, with undo (typing in one box counts as one step) ---- */
  let hist = [], lastKey = "", lastAt = 0;
  function change(key, fn) {
    if (!key || key !== lastKey || Date.now() - lastAt > 2000) { hist.push(JSON.stringify(D)); if (hist.length > 60) hist.shift(); }
    lastKey = key; lastAt = Date.now(); fn(cur()); cur().at = Date.now();
    store.set("lists", D); $("lsUndo").disabled = false; paintSoon();
  }
  function undoLast() { if (!hist.length) return; D = JSON.parse(hist.pop()); lastKey = ""; store.set("lists", D); fill(); }

  /* ---- pasted text → a list. Reads a plain list (one per line), and posts with a title, "Name" + "(tag / 2x)" lines ---- */
  const SUB = "\u0001";
  function parse(text) {
    const deep = (x) => /^[ \t]*/.exec(x)[0].replace(/\t/g, "    ").length, base = [];
    for (const raw of String(text).split(/\r?\n/)) {      // set in by 2 or more under a name: an entry of its sub-list (not a "(tag / 2x)" line, a note or a divider)
      const t = raw.trim(), up = base[base.length - 1];
      if (t && up && deep(raw) >= up.d + 2 && !/^(?:\(|-#|#{1,3}\s)/.test(t) && !/^[=\-_*~─━—═\s]{3,}$/.test(t)) { up.sub.push(t.replace(/^(?:[•●◦▪‣·]|[-*+](?=\s)|\d+[.)](?=\s))\s*/, "").replace(/\*\*|__|~~/g, "").trim()); }
      else if (t) base.push({ t: raw, d: deep(raw), sub: [] });
    }
    const L = base.flatMap((b) => (b.sub.length ? [b.t, SUB + b.sub.filter(Boolean).join(SUB)] : [b.t])).map((s) => s.replace(/[\u00ad\u200b-\u200f\u2060-\u2064\ufeff](?!\p{Extended_Pictographic})/gu, "").trim())
      .map((s) => s.replace(/\s*\(edited\)$/i, "")).filter((s) => s && !/^(?:[•●◦▪‣·>#*+-]+\s*)*[=\-_*~─━—═\s]{3,}$/.test(s));      // divider lines (=====), with a bullet or a # in front too
    const bullet = /^(?:[•●◦▪‣·]|[-*+](?=\s)|\d+[.)](?=\s))\s*/, clean = (s) => s.replace(/^(?:-#|#{1,3})\s+/, "").replace(/\*\*|__|~~/g, "").trim();
    const detail = (s) => { const m = /^\((.*?)(?:\s*\/\s*(\d+)\s*x)\)$/i.exec(clean(s)); return m && { info: m[1].trim(), n: +m[2] }; };
    const one = (s) => { s = clean(s.replace(bullet, "")); let m = /^(.*\S)\s*\((.*?)\s*\/\s*(\d+)\s*x\)$/i.exec(s); if (m) return { name: m[1], info: m[2], n: +m[3] };
      m = /^(.*\S)\s+(?:x\s?(\d+)|(\d+)\s?x)$/i.exec(s); return m ? { name: m[1], info: "", n: +(m[2] || m[3]) } : { name: s, info: "", n: 1 }; };
    const out = { title: "", note: "", secs: [{ head: "", rows: [] }] }, heading = (s) => /^(#{1,3}\s|\*\*.+\*\*:?$)/.test(s) || /[:：]$/.test(clean(s)), posted = L.some((s) => bullet.test(s) || detail(s) || /^#{1,3}\s/.test(s));
    for (let i = 0; i < L.length; i++) {
      const s = L[i], d = detail(s), S = out.secs[out.secs.length - 1], last = S.rows[S.rows.length - 1];
      if (s[0] === SUB) { if (last) last.subs = (last.subs || []).concat(s.split(SUB).filter(Boolean)); continue; }
      if (d) { if (last && !last.info) Object.assign(last, d); else S.rows.push({ name: d.info, info: "", n: d.n }); continue; }
      if (!posted && heading(s)) { if (S.rows.length || S.head) out.secs.push({ head: clean(s), rows: [] }); else S.head = clean(s); continue; }
      if (!posted || bullet.test(s) || (L[i + 1] && detail(L[i + 1]))) { if (s.replace(bullet, "").trim()) S.rows.push(one(s)); continue; }
      const later = S.rows.length || out.secs.length > 1;      // past the first names: a note, the next section's heading, or one more name
      if (later && /^(-#|\()/.test(s)) out.note += (out.note ? "\n" : "") + clean(s).replace(/^\((.*)\)$/, "$1");
      else if (later && (heading(s) || (L[i + 1] && bullet.test(L[i + 1])))) out.secs.push({ head: clean(s), rows: [] });
      else if (later) S.rows.push(one(s));
      else if (!out.title) out.title = clean(s); else S.head += (S.head ? " " : "") + clean(s);
    }
    return out;
  }
  const times = (r) => (r.n === "" || r.n == null || !isFinite(+r.n) ? 1 : Math.max(0, Math.round(+r.n)));
  const rowText = (l, r) => { const n = times(r), name = r.name || r.info || "…";
    return "- " + name + (r.name && r.info ? " (" + r.info + " / " + n + "x)" : n !== 1 ? " x" + n : "") + subsOf(r).map((x) => "\n  - " + x).join(""); };
  const asText = (l) => [l.title && "# " + l.title, ...secs(l).flatMap((s) => [s.head && "**" + s.head + "**", s.rows.filter(filled).map((r) => rowText(l, r)).join("\n")]), l.note && l.note.split("\n").map((x) => "-# " + x).join("\n")].filter(Boolean).join("\n");

  /* ---- looks: only how a list is drawn, never what is in it ---- */
  const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), hex = (a) => "#" + a.map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, "0")).join("");
  const lum = (h) => { const [r, g, b] = rgb(h).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
  const contrast = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
  const mix = (a, b, k) => { const x = rgb(a), y = rgb(b); return hex(x.map((v, i) => v + (y[i] - v) * k)); };
  function readable(o) {      // every text colour stays readable on the background, whoever picked it
    const worst = (c) => Math.min(contrast(c, o.bg), contrast(c, o.bg2 || o.bg)), end = () => (worst("#ffffff") >= worst("#000000") ? "#ffffff" : "#000000");
    if (o.bg2 && worst(end()) < 7) o.bg2 = ""; const to = end();
    for (const [k, min] of [["text", 7], ["dim", 4.6], ["accent", 4.6]]) { const c = o[k]; for (let i = 0; worst(o[k]) < min && i <= 20; i++) o[k] = mix(c, to, i / 20); }
    return o;
  }
  const one = (list, v, d) => (list.some(([k]) => k === v) ? v : d), num = (v, a, b, d) => (v !== "" && v != null && isFinite(+v) ? Math.max(a, Math.min(b, Math.round(+v))) : d);
  function design(r) {      // anything → a look with known values only
    r = r && typeof r === "object" ? r : {}; const col = (v, d) => { v = String(v || "").trim(); if (/^#[0-9a-f]{3}$/i.test(v)) v = "#" + [...v.slice(1)].map((x) => x + x).join(""); return /^#[0-9a-f]{6}$/i.test(v) ? v.toLowerCase() : d; };
    const seg = typeof Intl !== "undefined" && Intl.Segmenter ? [...new Intl.Segmenter().segment(String(r.marker_char || "").trim())].map((x) => x.segment) : [...String(r.marker_char || "").trim()], bg = col(r.background, "#111111");
    return { layout: one(LAYOUTS.filter(([k]) => k !== "names"), r.layout, "line"), cols: num(r.columns, 0, 4, 0), font: LFONTS.some((f) => f.id === r.font) ? r.font : "clean", mark: one([["dot"], ["num"], ["char"], ["none"]], r.marker, "none"),
      look: readable({ bg, bg2: col(r.background_2, ""), text: col(r.text, "#f2f2f2"), dim: col(r.small_text, "#9a9a9a"), accent: col(r.accent, "#e3b341") }),
      st: { box: one(BOXES, r.box, "plain"), radius: num(r.corner_radius, 0, 24, 8), dense: one(DENSE, r.spacing, "normal"), align: one(ALIGN, r.title_align, "left"), titleSize: num(r.title_size, 20, 44, 25), frame: one(FRAMES, r.frame, "none"), rule: r.line_under_title === true, char: seg[0] || "★", sep: one(SEPS, r.separator, "none"), sepText: String(r.separator_text || "").trim().slice(0, 16) || "★ ★ ★", headStyle: one(HEADS, r.heading_style, "plain") } };
  }
  const lookOf = (l) => JSON.parse(JSON.stringify({ layout: l.layout, cols: +l.cols, font: l.font, mark: l.mark, look: l.look, st: l.st }));
  const wear = (l, d) => { const mine = {}; for (const k of YOURS) mine[k] = l.st[k]; d = JSON.parse(JSON.stringify(d)); return Object.assign(l, d, { st: Object.assign({}, STYLE, mine, d.st) }); };
  D.looks.forEach((k) => { k.d.st = Object.assign({}, STYLE, k.d.st); });
  const keepLook = (name, d) => { D.looks.unshift({ v: 2, id: uid(), name: String(name || "").trim().slice(0, 40) || tl("Look {1}", D.looks.length + 1), d }); D.looks.length = Math.min(D.looks.length, 30); };
  async function aiLook(want) {
    const l = cur(), rows = allRows(l), long = (k) => Math.max(0, ...rows.map((r) => r[k].trim().length)), e = (list) => ({ type: "string", enum: list.map(([k]) => k) }), c = { type: "string", description: "#rrggbb" };
    const a = claudeJson(await claude({ model: OPT.aiModel || "claude-haiku-5-5", max_tokens: 900, ...claudeForm("list_look", {
      name: { type: "string", description: "A short name for this look, 1 to 3 words" }, layout: e(LAYOUTS.filter(([k]) => k !== "names")), columns: { type: "integer", description: "1 to 4, or 0 to let the app choose" }, font: { type: "string", enum: LFONTS.map((f) => f.id) },
      marker: { type: "string", enum: ["dot", "num", "char", "none"], description: "What stands in front of each name; char uses marker_char" }, marker_char: { type: "string", description: "One symbol or emoji" },
      background: c, background_2: { type: "string", description: "#rrggbb the background fades into, or empty for one flat colour" }, text: c, small_text: c, accent: c,
      box: Object.assign(e(BOXES), { description: "What is drawn behind each entry" }), corner_radius: { type: "integer", description: "0 to 24" }, spacing: e(DENSE), title_align: e(ALIGN), title_size: { type: "integer", description: "20 to 44" }, frame: Object.assign(e(FRAMES), { description: "Around the whole picture" }), line_under_title: { type: "boolean" },
      heading_style: Object.assign(e(HEADS), { description: "How the headings above the names look" }), separator: Object.assign(e(SEPS), { description: "Between two sections; text uses separator_text" }), separator_text: { type: "string", description: "A few symbols, 16 characters at most" } }),
      messages: [{ role: "user", content: "Design the look of a compact picture of a list, to be posted in a chat. " + (want ? 'The look wanted: "' + want.slice(0, 400) + '".' : "Invent a look with a clear theme of its own, and make it a surprise.") + "\nThe list: " + rows.length + " entries" + (l.more.length ? " in " + secs(l).length + " sections, " + (l.st.flow === "side" ? "side by side" : "one below the other") + ", each with its own heading" : "") + ", names up to " + long("name") + " characters, small text beside them up to " + long("info") + " characters, title " + l.title.trim().length + " characters.\nLayouts: line = name and small text on one line; two = small text under the name; cards = two lines in a box; tags = pills that flow like words.\nKeep it compact and every text easy to read on the background. Make it clearly different from the look it has now: " + JSON.stringify(lookOf(l), (k, v) => (k === "sepText" ? undefined : v)) + "." }] }));
    if (!a || typeof a !== "object" || !a.layout) throw new Error("The AI's answer couldn't be read."); return { name: a.name, d: design(a) };
  }
  /* 🎲 Surprise me: 100 ready-made designs. 17 ways to set the names, each with 6 different surroundings (the first 100), in 25 colour sets.
     Every one is a different arrangement, not only other colours. */
  const SETS = [["Midnight", "#0f172a", "#1e3a5f", "#7dd3fc"], ["Orchid", "#1a1025", "#3b1d52", "#f0abfc"], ["Mint", "#0b1f17", "", "#6ee7b7"], ["Rosewood", "#2a0f12", "#4a1a1f", "#fda4af"], ["Peach", "#fff7e6", "#ffe3c2", "#9a3412"],
    ["Sky", "#eef6ff", "", "#1d4ed8"], ["Lilac", "#f5f0ff", "#ffe9f5", "#86198f"], ["Taxi", "#161616", "", "#facc15"], ["Ember", "#101820", "", "#fb923c"], ["Olive", "#f3f4ef", "", "#3f6212"],
    ["Lagoon", "#052e2b", "#0f3d56", "#fde68a"], ["Cocoa", "#241a12", "", "#e7b97a"], ["Arcade", "#12002b", "#2b0a4f", "#22d3ee"], ["Terminal", "#050b05", "", "#4ade80"], ["Newsprint", "#f4f1ea", "", "#1f1f1f"],
    ["Cherry", "#fff1f2", "#ffe4e6", "#be123c"], ["Steel", "#1f2933", "#323f4b", "#cbd2d9"], ["Royal", "#1e1b4b", "#312e81", "#fbbf24"], ["Forest", "#14261a", "#1f3b28", "#d9f99d"], ["Lemon", "#fefce8", "#fef3c7", "#854d0e"],
    ["Ice", "#ecfeff", "#e0f2fe", "#0e7490"], ["Wine", "#2b0b1e", "", "#f9a8d4"], ["Sand", "#f5ecd9", "#ead9b8", "#a11d1d"], ["Slate", "#0b0f14", "", "#a5b4fc"], ["Bubblegum", "#fdf2f8", "#fce7f3", "#a21caf"]];
  const WAYS = [["line", ["plain", "fill", "outline", "bar", "stripe"]], ["two", ["plain", "fill", "outline", "bar", "stripe"]], ["cards", ["fill", "outline", "bar", "stripe"]], ["tags", ["fill", "outline", "bar"]]].flatMap(([a, b]) => b.map((x) => [a, x]));
  const READY = Array.from({ length: 100 }, (_, i) => {
    const b = i % WAYS.length, k = Math.floor(i / WAYS.length), at = (list, n) => list[n % list.length], [name, bg, bg2, accent] = SETS[(i * 7) % 25], text = lum(bg) < 0.3 ? "#f7f7f7" : "#1b1d21";
    return { name, d: design({ layout: WAYS[b][0], box: WAYS[b][1], columns: 0, heading_style: at(HEADS, b + k)[0], frame: at(FRAMES, b + 2 * k + (k >> 2))[0], font: at(LFONTS, b + 3 * k).id, marker: at(MARKS, b + k + (k >> 1))[0], marker_char: at(["★", "◆", "▸", "✦", "♥", "✓", "●"], b + k),
      background: bg, background_2: bg2, text, small_text: mix(text, bg, 0.35), accent, corner_radius: at([8, 0, 14, 4, 20], b + k), spacing: at(DENSE, b + k + 1)[0], title_align: at(ALIGN, b + k)[0], title_size: at([28, 24, 32, 36], b + k), line_under_title: (b + k) % 3 === 0,
      separator: at(SEPS, 1 + b + k)[0], separator_text: at(["★ ★ ★", "◆ ◆ ◆", "• • •", "~ ~ ~", "✦ ✦ ✦"], b + k) }) };
  });
  function nextReady() {      // in a random order; none comes back before all 100 were shown
    let seen = store.get("listsSeen", []); if (!Array.isArray(seen) || seen.length >= READY.length) seen = [];
    const left = READY.map((_, i) => i).filter((i) => !seen.includes(i)), i = left[Math.floor(Math.random() * left.length)]; store.set("listsSeen", seen.concat(i)); return i;
  }

  /* ---- the picture ---- */
  function wrapTo(g, text, w) {
    const out = [];
    for (const para of String(text).split("\n")) {
      let line = "";
      for (let word of para.split(/\s+/)) {
        if (line && g.measureText(line + " " + word).width > w) { out.push(line); line = ""; }
        while (g.measureText(word).width > w && [...word].length > 1) { const ch = [...word]; let k = ch.length; while (k > 1 && g.measureText(ch.slice(0, k).join("")).width > w) k--; if (line) { out.push(line); line = ""; } out.push(ch.slice(0, k).join("")); word = ch.slice(k).join(""); }
        line += (line ? " " : "") + word;
      }
      if (line) out.push(line);
    }
    return out;
  }
  function wrapEven(g, text, w) {      // as few lines as fit, about as long as each other: no word or emoji left alone on the last one
    const n = wrapTo(g, text, w).length; let a = w / 2, b = w; if (n < 2 || text.includes("\n")) return wrapTo(g, text, w);
    for (let i = 0; i < 9; i++) { const m = (a + b) / 2; if (wrapTo(g, text, m).length > n) a = m; else b = m; } return wrapTo(g, text, b);
  }
  function wrapInfo(g, text, w) {      // "one | two | three" breaks between two entries when it can; a break takes the place of the mark
    const out = []; let line = "";
    for (const part of text.split(/(?<=\s[|•·])\s+/)) {
      if (line && g.measureText(line + " " + part).width > w) { out.push(line.replace(/\s+[|•·]$/, "")); line = ""; }
      if (g.measureText(part).width > w) { const cut = wrapTo(g, line ? line + " " + part : part, w); line = cut.pop() || ""; out.push(...cut); } else line += (line ? " " : "") + part;
    }
    if (line) out.push(line); return out;
  }
  // Auto: as long as the lines like, unless that makes the picture much wider than it is tall
  function render(l) {
    if (l.st.wrap === "none") return draw(l, 0); if (l.st.wrap === "own") return draw(l, +l.st.wrapAt || 60);
    const fits = (n) => { const z = draw(l, n, true); return z.w <= Math.max(560, z.h * 1.35); }; if (fits(0)) return draw(l, 0);
    let a = 24, b = 200; while (b - a > 4) { const m = Math.round((a + b) / 2); if (fits(m)) a = m; else b = m; } return draw(l, a);
  }
  function draw(l, letters, dry) {      // letters: the longest a line gets, in letters of a name (0: no limit). dry: only says how large the picture gets
    const K = 2, PAD = 22, c = document.createElement("canvas"), g = c.getContext("2d"), F = LFONTS.find((f) => f.id === l.font) || LFONTS[0], O = l.look, S = l.st;
    const NS = S.nameSize, q = NS / 18, IS = Math.round(13 * q), MS = Math.round(16 * q), BH = Math.round(18 * q), HS = S.headSize, HL = Math.round(HS * 1.34), NL = Math.round(NS * 1.28), IL = Math.round(IS * 1.36), PH = Math.round(IS * 1.6);
    const font = (px, w) => (g.font = (w || F.w) + " " + px + "px " + F.css), size = (t, px, w) => { font(px, w); return g.measureText(t).width; };
    const own = (v) => { let o = v || O.accent; const worst = (x) => Math.min(contrast(x, O.bg), contrast(x, O.bg2 || O.bg)); for (let i = 1; v && worst(o) < 3 && i <= 20; i++) o = mix(v, O.text, i / 20); return o; };      // a section's own colour, readable on any background
    const lim = letters ? size("abcdefghijklmnopqrstuvwxyz", NS) / 26 * letters : 0, cap = lim ? Math.max(200, Math.min(620, lim)) : 620;
    const lay = l.layout, tags = lay === "tags", stacked = lay === "two" || lay === "cards";
    const box = (tags && S.box === "stripe") || (S.box === "plain" && (tags || lay === "cards")) ? "fill" : S.box, inset = box === "plain" ? 0 : 12, air = { tight: -3, normal: 0, airy: 8 }[S.dense] || 0;
    const parts = secs(l).map((s) => {
      const mk = s.smark || l.mark, p = { col: own(s.scolor) };
      p.it = s.rows.filter(filled).map((r, i) => {
        const name = r.name.trim() || r.info.trim() || "…", info = lay !== "names" && r.name.trim() ? r.info.trim() : "", n = l.count === "all" || (l.count === "multi" && times(r) !== 1) ? (COUNTS[S.countAs] || COUNTS.after)(times(r)) : "", mark = mk === "num" ? i + 1 + "." : mk === "dot" ? "•" : mk === "char" ? S.char : "";
        return { name, info, subs: lay === "names" ? [] : subsOf(r), n, mark, col: p.col, cw: n ? Math.max(BH, size(n, IS) + 12) : 0 };
      });
      p.head = s.head.trim() + (S.total && s.head.trim() ? " (" + p.it.length + ")" : "");
      const mw = mk === "none" || (tags && mk === "dot") ? 0 : Math.max(0, ...p.it.map((x) => size(x.mark, MS))) + 8;
      const broad = Math.max(0, ...p.it.map((x) => size(x.name, NS)));
      for (const x of p.it) {
        x.mw = mw; const room = lim ? Math.max(60, lim - (x.cw && x.cw + 8)) : 1e9, all = lim || 1e9;
        x.N = size(x.name, NS) > room ? wrapTo(g, x.name, room) : [x.name]; x.last = size(x.N[x.N.length - 1], NS); x.nw = Math.max(...x.N.map((t) => size(t, NS)));
        const many = S.sub === "text" ? [] : x.subs, flat = many.length ? "" : x.subs.join(" | "), iw = x.info ? size(x.info, IS, 400) : 0; x.I = []; x.P = []; x.iw = x.uw = x.ih = 0;
        x.beside = !!x.info && !stacked && x.N.length === 1 && x.nw + 8 + iw <= room;      // "name  small text" on one line, as long as it fits
        if (x.beside) x.iw = iw; else if (x.info) { font(IS, 400); x.I = iw > all ? wrapInfo(g, x.info, all) : [x.info]; }
        if (flat) { font(IS, 400); x.I.push(...(size(flat, IS, 400) > all ? wrapInfo(g, flat, all) : [flat])); }
        if (x.I.length) { x.uw = Math.max(...x.I.map((t) => size(t, IS, 400))); x.ih = x.I.length * IL; }
        if (many.length) {      // each entry on its own: small tags that flow, or a sub-list in as many columns as there is room for
          const pill = S.sub === "tags", pad = pill ? 7 * q : 10 * q, most = Math.min(all, lim || 420) - (pill ? pad * 2 : pad), E = many.map((t) => { font(IS, 400); const L = size(t, IS, 400) > most ? wrapTo(g, t, most) : [t]; return { L, w: Math.max(...L.map((s) => size(s, IS, 400))) + (pill ? pad * 2 : pad), h: L.length * IL + (pill ? PH - IL : 0) }; });
          const avail = lim || Math.max(420, broad), from = x.ih + (x.ih ? 3 : 0); let y = from;
          if (pill) { let px = 0, tall = 0; for (const e of E) { if (px && px + e.w > avail) { px = 0; y += tall + 4; tall = 0; } x.P.push(Object.assign(e, { x: px, y })); x.uw = Math.max(x.uw, px + e.w); px += e.w + 5; tall = Math.max(tall, e.h); } x.ih = y + tall; }
          else { const wide = Math.max(...E.map((e) => e.w)), k = Math.max(1, Math.min(Math.floor((avail + 14) / (wide + 14)), Math.ceil(E.length / 3))), per = Math.ceil(E.length / k);
            E.forEach((e, i) => { if (i % per === 0) y = from; x.P.push(Object.assign(e, { x: Math.floor(i / per) * (wide + 14), y })); y += e.h; x.ih = Math.max(x.ih, y); }); x.uw = Math.max(x.uw, wide * Math.ceil(E.length / per) + 14 * (Math.ceil(E.length / per) - 1)); }
        }
        x.under = !!(x.I.length || x.P.length); const top = x.N.length > 1 ? Math.max(x.nw, x.last + (x.cw && x.cw + 8)) : x.nw + (x.beside ? x.iw + 8 : 0) + (x.cw && x.cw + 8);
        x.w = mw + Math.max(top, x.uw) + inset * 2; x.gap = x.P.length && !x.I.length && S.sub === "tags" ? 5 : 1;
        x.th = x.N.length * NL + (x.under ? x.gap + x.ih : 0);      // how tall its text is
      }
      return p;
    }).filter((p, i) => !i || p.head || p.it.length), it = parts.flatMap((p) => p.it), most = Math.max(0, ...parts.map((p) => p.it.length));
    const side = S.flow === "side" && parts.length > 1, lanes = side ? parts.length : 1, LG = 40;      // side by side: one lane for each section
    const gapY = box === "plain" || box === "stripe" ? 0 : tags ? 8 : 6, boxH = Math.round((stacked ? 46 : 29) * q) + air, rowH = boxH + gapY;
    for (const x of it) x.h = Math.max(boxH, Math.round(x.th + (x.th > (stacked ? 42 : 24) * q ? 10 * q : 0)) + air), x.own = x.h;      // a name on one line keeps the height it always had
    const gap = box === "plain" ? 26 : 10, widest = Math.ceil(Math.max(0, ...it.map((x) => x.w)));
    const auto = side ? (most <= 14 ? 1 : 2) : most <= 4 ? 1 : most <= 16 ? 2 : most <= 36 ? 3 : 4, wish = Math.max(1, Math.min(most || 1, +l.cols || auto)), cols = Math.max(1, Math.ceil(most / (Math.ceil(most / wish) || 1)));      // no empty column; every section has the same columns
    const hx = S.headStyle === "fill" || S.headStyle === "pill" ? 10 : 0, hy = hx ? 5 : 0, headW = Math.max(...parts.map((p) => (p.head ? size(p.head, HS) + hx * 2 : 0)));
    let LW = widest * cols + gap * (cols - 1);
    if (tags) { const area = it.reduce((s, x) => s + x.w + 8, 0) / lanes; LW = +l.cols ? 260 * +l.cols : side ? Math.max(220, Math.min(460, Math.sqrt(area * rowH * 1.4))) : Math.max(420, Math.min(900, Math.sqrt(area * rowH * 2))); if (lim && !+l.cols) LW = Math.min(LW, lim); LW = Math.max(widest, Math.min(LW, area)); }
    LW = Math.max(LW, Math.min(side ? 320 : 620, cap, headW));
    const W = Math.ceil(Math.max(LW * lanes + LG * (lanes - 1), 200, Math.min(cap, size(l.title, S.titleSize)))); LW = (W - LG * (lanes - 1)) / lanes;
    // a title a little too wide gets smaller to stay on one line; one that is much too long is split evenly
    let TS = S.titleSize; const least = Math.max(16, S.titleSize * 0.7); if (!l.title.includes("\n")) { while (TS > least && size(l.title, TS) > W) TS--; if (size(l.title, TS) > W) TS = Math.min(S.titleSize, Math.max(TS, 25)); }
    const TL = Math.round(TS * 1.24);
    font(TS); const T = l.title.trim() ? wrapEven(g, l.title.trim(), W) : []; font(HS); for (const p of parts) { p.lines = p.head ? wrapEven(g, p.head, LW - hx * 2) : []; p.hh = p.lines.length ? p.lines.length * HL + hy * 2 + (S.headStyle === "under" ? 5 : 0) : 0; } font(13, 400); const N = l.note.trim() ? wrapTo(g, l.note, W) : [];
    const cw = (LW - gap * (cols - 1)) / cols, titleH = T.length * TL, seps = []; let y0 = titleH, ruleY = 0;
    const names = (p, y) => {      // a section's names, from y down; says where they end
      if (tags) { let x = 0, tall = 0; for (const t of p.it) { if (x && x + t.w > LW + 0.5) { x = 0; y += tall + gapY; tall = 0; } t.x = p.x + x; t.y = y; t.box = t.w; x += t.w + 8; tall = Math.max(tall, t.h); } return y + tall; }
      const per = Math.ceil(p.it.length / cols), tall = Array(per).fill(0); p.it.forEach((t, i) => { tall[i % per] = Math.max(tall[i % per], t.h); });      // the names beside each other share one height
      const at = tall.map((h) => { const from = y; y += h + gapY; return from; }); p.it.forEach((t, i) => { const k = i % per; t.x = p.x + Math.floor(i / per) * (cw + gap); t.y = at[k]; t.h = tall[k]; t.box = cw; t.odd = k % 2; }); return y - gapY;
    };
    if (side) {
      if (titleH) { if (S.rule) ruleY = titleH + 8; y0 += S.rule ? 20 : 14; } const from = y0, tall = Math.max(...parts.map((p) => p.hh));
      parts.forEach((p, k) => { p.x = k * (LW + LG); p.y = from; const at = from + (tall ? tall + 10 : 0); y0 = Math.max(y0, p.it.length ? names(p, at) : at); });
      if (S.sep !== "none") for (let k = 1; k < lanes; k++) { const x = k * (LW + LG) - LG / 2; seps.push([x, from, x, y0]); }
    } else parts.forEach((p, k) => {
      if (k && y0) { const G = S.sep === "none" ? 18 : 34; if (S.sep !== "none") seps.push([0, y0 + G / 2, W, y0 + G / 2]); y0 += G; } else if (!k && y0 && p.hh) y0 += 6;
      p.x = 0; p.y = y0; y0 += p.hh; if (!p.it.length) return;
      if (y0) { if (!k && S.rule) ruleY = y0 + 8; y0 += p.hh || !k ? (!k && S.rule ? 20 : 12) : 0; }
      y0 = names(p, y0);
    });
    const noteH = N.length ? N.length * 18 + (y0 ? 12 : 0) : 0, band = S.frame === "band" ? 8 : 0;
    const w = W + PAD * 2; const inner = band + y0 + noteH + PAD * 2 - 4; let h = inner;
    // room under the list (and its frame) for the "Made with" plate, so it never covers anything
    if (madeOn()) { let s = 0; for (let i = 0; i < 3; i++) s = Math.max(10, Math.min(w, h + s) * K * 0.024) * 3.6 / K; h += s; }
    if (dry) return { w, h };
    c.width = Math.ceil(w * K); c.height = Math.ceil(h * K); g.scale(K, K); g.textBaseline = "middle";
    if (O.bg2) { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, O.bg); f.addColorStop(1, O.bg2); g.fillStyle = f; } else g.fillStyle = O.bg;
    g.fillRect(0, 0, w + 1, h + 1);
    if (band) { g.fillStyle = O.accent; g.fillRect(0, 0, w + 1, band); }
    g.strokeStyle = O.accent; if (S.frame === "line" || S.frame === "double") { g.lineWidth = 2; g.strokeRect(5, 5, w - 10, inner - 10); if (S.frame === "double") { g.lineWidth = 1; g.strokeRect(9.5, 9.5, w - 19, inner - 19); } }
    const mid = S.align === "center", put = (t, x, y, px, col, wt) => { font(px, wt); g.fillStyle = col; g.fillText(t, x, y); }, line = (t, y, px, col, wt, x, wd) => put(t, PAD + (x || 0) + (mid ? ((wd || W) - size(t, px, wt)) / 2 : 0), y, px, col, wt);
    const shape = (x, y, bw, bh, r) => { g.beginPath(); g.roundRect(x, y, bw, bh, Math.min(r, bh / 2)); };
    const Y = PAD - 2 + band; T.forEach((t, i) => line(t, Y + i * TL + TL / 2, TS, O.text));
    for (const p of parts) if (p.hh) {
      const y = Y + p.y, tw = Math.max(...p.lines.map((t) => size(t, HS))), pw = S.headStyle === "pill" ? tw + 24 : LW, px = PAD + p.x + (mid ? (LW - pw) / 2 : 0); g.fillStyle = p.col;
      if (hy) { shape(px, y, pw, p.lines.length * HL + hy * 2, S.headStyle === "pill" ? 99 : S.radius); g.fill(); }
      if (S.headStyle === "under") g.fillRect(PAD + p.x, y + p.hh - 2, LW, 1.5);
      p.lines.forEach((t, i) => { const ty = y + hy + i * HL + HL / 2; if (hy) put(t, mid ? px + (pw - size(t, HS)) / 2 : px + (S.headStyle === "pill" ? 12 : hx), ty, HS, O.bg); else line(t, ty, HS, p.col, 0, p.x, LW); });
    }
    if (ruleY) { g.fillStyle = O.accent; g.fillRect(PAD, Y + ruleY, W, 1.5); }
    for (const [ax, ay, bx, by] of seps) {
      const x1 = PAD + ax, y1 = Y + ay, x2 = PAD + bx, y2 = Y + by, up = ax === bx; g.save(); g.strokeStyle = O.accent; g.lineWidth = 1.5;
      const stroke = (d) => { g.beginPath(); g.moveTo(x1 + (up ? d : 0), y1 + (up ? 0 : d)); g.lineTo(x2 + (up ? d : 0), y2 + (up ? 0 : d)); g.stroke(); };
      if (S.sep === "text") { const t = S.sepText.trim(); let px = 15; while (px > 7 && size(t, px) > (up ? LG - 6 : W)) px--; if (size(t, px) <= (up ? LG - 6 : W)) put(t, (x1 + x2 - size(t, px)) / 2, (y1 + y2) / 2, px, O.accent); else { g.save(); g.beginPath(); g.rect(up ? x1 - LG / 2 + 3 : PAD, y1 - 15 + (up ? (y2 - y1) / 2 : 0), up ? LG - 6 : W, 30); g.clip(); put(t, up ? x1 - LG / 2 + 3 : PAD, (y1 + y2) / 2, px, O.accent); g.restore(); } }
      else if (S.sep === "double") { g.lineWidth = 1; stroke(-2); stroke(2); }
      else { if (S.sep === "dash") g.setLineDash([9, 6]); if (S.sep === "dots") { g.lineWidth = 3; g.lineCap = "round"; g.setLineDash([0, 9]); }
        if (S.sep === "fade") { const f = g.createLinearGradient(x1, y1, x2, y2); f.addColorStop(0, O.accent + "00"); f.addColorStop(0.5, O.accent); f.addColorStop(1, O.accent + "00"); g.strokeStyle = f; g.lineWidth = 2; } stroke(0); }
      g.restore();
    }
    for (const t of it) {
      let x = PAD + t.x; const yy = Y + t.y;
      if (inset) {
        g.save();
        if (box === "outline") { g.lineWidth = 1.5; g.strokeStyle = t.col; g.globalAlpha = 0.7; shape(x + 0.75, yy + 0.75, t.box - 1.5, t.h - 1.5, S.radius); g.stroke(); }
        else if (box !== "stripe" || !t.odd) { g.globalAlpha = 0.09; g.fillStyle = O.text; shape(x, yy, t.box, t.h, box === "stripe" ? 0 : S.radius); g.fill(); if (box === "bar") { g.clip(); g.globalAlpha = 1; g.fillStyle = t.col; g.fillRect(x, yy, 4, t.h); } }
        g.restore(); x += inset;
      }
      let my = yy + (t.own - t.th) / 2 + NL / 2;      // beside a taller one it stays at the top
      if (t.mw) { put(t.mark, x, my, MS, t.col); x += t.mw; }
      t.N.forEach((s, i) => put(s, x, my + i * NL, NS, O.text)); my += (t.N.length - 1) * NL; let after = x + t.last + 8;
      if (t.beside) { put(t.info, after, my + 1, IS, O.dim, 400); after += t.iw + 8; }
      if (t.n) { g.fillStyle = t.col; shape(after, my - BH / 2, t.cw, BH, 99); g.fill(); put(t.n, after + (t.cw - size(t.n, IS)) / 2, my + 0.5, IS, O.bg); }
      if (!t.under) continue; const iy = my + NL / 2 + t.gap;
      t.I.forEach((s, i) => put(s, x, iy + i * IL + IL / 2, IS, O.dim, 400));
      for (const e of t.P) {
        const pill = S.sub === "tags", ex = x + e.x, ey = iy + e.y, pad = pill ? (PH - IL) / 2 : 0;
        if (pill) { g.save(); g.globalAlpha = 0.5; g.lineWidth = 1; g.strokeStyle = O.dim; shape(ex + 0.5, ey + 0.5, e.w - 1, e.h - 1, PH / 2); g.stroke(); g.restore(); }
        else { g.fillStyle = t.col; g.beginPath(); g.arc(ex + 2.5 * q, ey + IL / 2, 1.8 * q, 0, 7); g.fill(); }
        e.L.forEach((s, i) => put(s, ex + (pill ? 7 : 10) * q, ey + pad + i * IL + IL / 2, IS, O.dim, 400));
      }
    }
    let y = Y + y0 + (y0 ? 12 : 0); for (const t of N) { line(t, y + 9, 13, O.dim, 400); y += 18; }
    return c;
  }
  async function picture() {
    const l = cur(); if (!l.title.trim() && !secs(l).some((s) => s.head.trim()) && !l.note.trim() && !allRows(l).length) return null;
    const F = LFONTS.find((f) => f.id === l.font) || LFONTS[0]; try { await document.fonts.load(F.w + " 20px " + F.css); } catch (e) {}
    return madeStamp(await canvasBlob(render(l), "image/png"), "image/png");
  }
  const need = async () => { const b = await picture(); if (!b) throw new Error("The list is empty: add a name first."); return b; };
  let timer = 0, turn = 0, url = "";
  function paintSoon() { clearTimeout(timer); timer = setTimeout(paint, 80); names(); }
  async function paint() {
    const me = ++turn, b = await picture(); if (me !== turn) return; const im = $("lsPic");
    if (url) URL.revokeObjectURL(url); url = ""; im.hidden = !b; $("lsNone").hidden = !!b; $("lsSize").textContent = "";
    if (b) { url = URL.createObjectURL(b); im.onload = () => { im.style.width = im.naturalWidth / 2 + "px"; $("lsSize").textContent = im.naturalWidth + " × " + im.naturalHeight + " · " + fmtSize(b.size); }; im.src = url; }
  }

  /* ---- the page ---- */
  function names() { const s = $("lsWhich"); s.textContent = ""; for (const l of D.all) { const o = el("option", "", label(l)); o.value = l.id; if (l.title.trim() || l.head.trim()) o.setAttribute("data-no-t", ""); s.appendChild(o); } s.value = cur().id; secs(cur()).forEach((x, i) => { const c = $("lsSecs").querySelectorAll(".lsSec")[i], n = x.rows.length; if (c) c.querySelector(".lsN").textContent = n + (n === 1 ? " line" : " lines"); }); }
  let styleOpen = -1, at = { s: 0, i: -1, k: -1 };      // the section whose own style is unfolded; where you typed last (section, line, sub-line)
  const redo = (fn) => { change("", (l) => { const a = secs(l).map(secCopy); fn(a); setSecs(l, a); }); drawRows(); };
  // puts the cursor in a line (k < 0), a sub-line, or a section's heading (i < 0)
  function focusAt(s, i, k) { const S = $("lsSecs").querySelectorAll(".lsSec")[s], x = S && (i < 0 ? S.querySelector(".lsHead input") : S.querySelector('[data-p="' + s + "." + i + (k >= 0 ? "." + k : "") + '"] input')); if (x) { x.focus(); x.scrollIntoView({ block: "nearest" }); } }
  function drawRows() {
    const box = $("lsSecs"), many = cur().more.length > 0; box.textContent = ""; for (const b of document.querySelectorAll(".lsBetween")) b.hidden = !many;
    const btn = (t, title, fn) => { const b = el("button", "ghost", t); b.type = "button"; if (title) { b.title = title; b.setAttribute("aria-label", title); } b.onclick = fn; return b; };
    const grip = (what, d) => { const b = el("button", "lsGrip", "⋮⋮"); b.type = "button"; b.title = "Drag to move, or ↑ ↓"; b.setAttribute("aria-label", "Drag to move, or ↑ ↓"); b.onpointerdown = (e) => drag(e, what, d); b.onkeydown = (e) => { const by = { ArrowUp: -1, ArrowDown: 1 }[e.key]; if (by) { e.preventDefault(); nudge(what, by, true); } }; return b; };
    const text = (v, ph, key, set, where, cls) => {
      const x = el("input", cls || ""); x.type = "text"; x.value = v; x.placeholder = tl(ph); x.setAttribute("aria-label", tl(ph)); x.autocomplete = "off"; x.spellcheck = false; x.onfocus = () => { at = where; };
      x.oninput = () => change(key, (l) => set(secs(l)[where.s], x.value)); return x; };
    secs(cur()).forEach((sec, s) => {
      const S = el("div", "lsSec"), hd = el("div", "lsHead"), rows = el("div", "lsRows"), W = { s, i: -1, k: -1 }; S.dataset.s = s; if (sec.scolor) S.style.setProperty("--sc", sec.scolor);
      const hi = text(sec.head, "Section heading", "h" + s, (x, v) => { x.head = v; }, W); hi.id = "lsHead" + s; hi.onkeydown = (e) => { if (e.key === "Enter" && !e.isComposing) { e.preventDefault(); add(s, 0); } else keys(e, [s]); };
      if (many) hd.append(grip([s], S)); hd.append(hi, el("span", "lsN"));
      hd.append(btn("A–Z", "Sort A–Z", () => redo((a) => a[s].rows.sort((x, y) => x.name.localeCompare(y.name, undefined, { sensitivity: "base", ignorePunctuation: true })))));
      if (many) hd.append(btn("Style", "Style of this section", () => { styleOpen = styleOpen === s ? -1 : s; drawRows(); }));
      hd.append(btn("Clear", "Clear lines", () => { if (!sec.rows.length) return; redo((a) => { a[s].rows = []; }); toast("Lines cleared. Undo brings them back."); }));
      if (many) hd.append(btn("✕", "Remove section", () => { redo((a) => a.splice(s, 1)); styleOpen = -1; toast("Section removed. Undo brings it back."); }));
      S.append(hd);
      if (many && styleOpen === s) {
        const d = el("div", "lsStyle"), set = (k, v) => { change("", (l) => { secs(l)[s][k] = v; }); drawRows(); drawLook(); }, pick = el("input"), row = el("div", "lsCol"), pl = el("label");
        pick.type = "color"; pick.value = sec.scolor || cur().look.accent; pick.oninput = () => change("sc" + s, (l) => { secs(l)[s].scolor = pick.value; }); pick.onchange = drawRows; pl.append(pick, "Colour"); row.append(chips([["", "Same as the list"]], sec.scolor ? null : "", () => set("scolor", "")), pl);
        d.append(el("label", "f", "In front of each name"), chips([["", "Same as the list"]].concat(MARKS), sec.smark || "", (v) => set("smark", v)), el("label", "f", "Heading, markers and counts"), row); S.append(d);
      }
      sec.rows.forEach((r, i) => {
        const w = { s, i, k: -1 }, d = el("div", "lsRow"), key = "r" + s + "." + i, g = el("div", "lsLine"), on = (e) => keys(e, [s, i]); d.dataset.p = s + "." + i;
        const nm = text(r.name, "Name", key + "name", (x, v) => { x.rows[i].name = v; }, w, "nm"), tx = text(r.info, "Small text", key + "info", (x, v) => { x.rows[i].info = v; }, w, "in"), n = el("input", "n"); nm.onpaste = (e) => pasted(e, [s, i]);
        n.type = "number"; n.min = 0; n.value = r.n; n.title = tl("Count"); n.setAttribute("aria-label", tl("Count")); n.onfocus = () => { at = w; }; n.oninput = () => change(key + "n", (l) => { secs(l)[s].rows[i].n = times({ n: n.value }); });
        for (const x of [nm, tx, n]) x.onkeydown = on;
        d.append(grip([s, i], g), nm, tx, n, btn("+ Sub-line", "A line under this one", () => addSub(s, i)), btn("✕", "Remove", () => redo((a) => a[s].rows.splice(i, 1)))); g.append(d);
        if (r.subs && r.subs.length) {
          const u = el("div", "lsSubs"), f = el("div", "lsFoot");
          r.subs.forEach((t, k) => { const e = el("div", "lsSubRow"), x = text(t, "Sub-line", key + "s" + k, (y, v) => { y.rows[i].subs[k] = v; }, { s, i, k }); e.dataset.p = s + "." + i + "." + k; x.onkeydown = (ev) => keys(ev, [s, i, k]); x.onpaste = (ev) => pasted(ev, [s, i, k]); e.append(grip([s, i, k], e), x, btn("✕", "Remove", () => redo((a) => a[s].rows[i].subs.splice(k, 1)))); u.append(e); });
          const p = el("button", "link", "+ Sub-line"); p.type = "button"; p.onclick = () => addSub(s, i); f.append(p); u.append(f); g.append(u);
        }
        rows.append(g);
      });
      const f = el("div", "lsFoot"), p = el("button", "link", "+ Line"); p.type = "button"; p.onclick = () => add(s, secs(cur())[s].rows.length); f.append(p); S.append(rows, f); box.append(S);
    });
    const long = allRows(cur()).filter((r) => r.name.trim() && entries(r.info).length > 1); $("lsSplit").hidden = !long.length;
    names();
  }
  function add(s, i) { change("", (l) => secs(l)[s].rows.splice(i, 0, blankRow())); drawRows(); focusAt(s, i, -1); }
  function addSub(s, i, k) { change("", (l) => { const r = secs(l)[s].rows[i]; if (!r.subs) r.subs = []; if (k == null) k = r.subs.length; r.subs.splice(k, 0, ""); }); drawRows(); focusAt(s, i, k); }
  // Enter: the next one. On an empty line Tab makes it a sub-line; on an empty sub-line Enter goes back to a line. Backspace takes an empty one away.
  function keys(e, [s, i, k]) {
    const l = secs(cur()), r = i != null && l[s].rows[i], first = e.target.classList.contains("nm") || k != null; if (e.isComposing) return;
    if (e.altKey && (e.key === "ArrowUp" || e.key === "ArrowDown")) { e.preventDefault(); return nudge([s, i, k].filter((x) => x != null), e.key === "ArrowUp" ? -1 : 1); }
    if (!r) return; const empty = k != null ? !r.subs[k].trim() : !filled(r);
    if (e.key === "Enter") { e.preventDefault(); if (k == null) return add(s, i + 1); if (!empty) return addSub(s, i, k + 1); change("", (o) => { const a = secs(o)[s].rows; a[i].subs.splice(k, 1); a.splice(i + 1, 0, blankRow()); }); drawRows(); return focusAt(s, i + 1, -1); }
    if (e.key === "Tab" && !e.shiftKey && k == null && first && empty && i > 0) { e.preventDefault(); change("", (o) => { const a = secs(o)[s].rows, up = a[i - 1]; a.splice(i, 1); (up.subs = up.subs || []).push(""); }); drawRows(); return focusAt(s, i - 1, l[s].rows[i - 1].subs.length - 1); }
    if (e.key === "Backspace" && first && empty && (k != null || i > 0)) { e.preventDefault(); change("", (o) => { const a = secs(o)[s].rows; if (k != null) a[i].subs.splice(k, 1); else a.splice(i, 1); }); drawRows(); if (k != null) focusAt(s, i, k - 1); else focusAt(s, i - 1, (l[s].rows[i - 1].subs || []).length - 1); }
  }
  // several lines pasted into one box become lines of their own
  function pasted(e, [s, i, k]) {
    const t = e.clipboardData && e.clipboardData.getData("text"); if (!t || !/\n/.test(t.trim())) return; e.preventDefault(); const x = parse(t).secs.flatMap((p) => p.rows); if (!x.length) return;
    change("", (l) => { const a = secs(l)[s].rows; if (k != null) a[i].subs.splice(k, a[i].subs[k].trim() ? 0 : 1, ...x.flatMap((r) => [r.name].concat(r.subs || []))); else a.splice(filled(a[i]) ? i + 1 : i, filled(a[i]) ? 0 : 1, ...x.map((r) => Object.assign(blankRow(), r))); }); drawRows();
  }
  /* ---- moving: from and to are [section], [section, line] or [section, line, sub-line] ---- */
  function move(from, to) {
    const n = from.length, last = n - 1; let end = to.slice();
    redo((a) => { const L = (p) => (n === 1 ? a : n === 2 ? a[p[0]].rows : (a[p[0]].rows[p[1]].subs = a[p[0]].rows[p[1]].subs || [])), src = L(from), dst = L(to), [m] = src.splice(from[last], 1); let j = to[last]; if (src === dst && j > from[last]) j--; dst.splice(j, 0, m); end[last] = j; });
    if (n === 1) styleOpen = -1; return end;
  }
  function nudge(p, by, grip) {      // one up or down; past the first or last it goes on into the one above or below
    const a = secs(cur()), n = p.length; let to = p.slice(); to[n - 1] += by > 0 ? 2 : -1;
    if (n === 1) { if (p[0] + by < 0 || p[0] + by >= a.length) return; }
    else if (n === 2) { const len = a[p[0]].rows.length; if (p[1] + by < 0) { if (!p[0]) return; to = [p[0] - 1, a[p[0] - 1].rows.length]; } else if (p[1] + by >= len) { if (p[0] + 1 >= a.length) return; to = [p[0] + 1, 0]; } }
    else { const R = a[p[0]].rows, len = R[p[1]].subs.length; if (p[2] + by < 0) { if (!p[1]) return; to = [p[0], p[1] - 1, (R[p[1] - 1].subs || []).length]; } else if (p[2] + by >= len) { if (p[1] + 1 >= R.length) return; to = [p[0], p[1] + 1, 0]; } }
    const e = move(p, to); if (grip) { const q = n === 1 ? document.querySelectorAll(".lsSec")[e[0]] : $("lsSecs").querySelector('[data-p="' + e.join(".") + '"]'), g = q && q.querySelector(".lsGrip"); if (g) g.focus(); } else focusAt(e[0], n > 1 ? e[1] : -1, n > 2 ? e[2] : -1);
  }
  function drag(e, from, what) {
    if (e.button) return; e.preventDefault(); const box = $("lsSecs"), g = e.currentTarget, n = from.length, bar = el("div"); bar.id = "lsMark1"; let to = null, raf = 0, y = e.clientY; what.classList.add("lsDrag"); g.setPointerCapture(e.pointerId);
    const spots = () => {      // every place it can go: [where, how far down]
      const S = [...box.querySelectorAll(".lsSec")], out = [], rc = (x) => x.getBoundingClientRect();
      if (n === 1) { S.forEach((x, s) => out.push([[s], rc(x).top - 6])); out.push([[S.length], rc(S[S.length - 1]).bottom + 6]); return out; }
      S.forEach((x, s) => { const L = [...x.querySelectorAll(".lsLine")]; if (n === 2) { L.forEach((q, i) => out.push([[s, i], rc(q).top])); out.push([[s, L.length], L.length ? rc(L[L.length - 1]).bottom : rc(x.querySelector(".lsRows")).top + 3]); }
        else L.forEach((q, i) => { const U = [...q.querySelectorAll(".lsSubRow")]; U.forEach((u, k) => out.push([[s, i, k], rc(u).top])); out.push([[s, i, U.length], rc(U.length ? U[U.length - 1] : q.firstChild).bottom]); }); }); return out; };
    const see = () => { let best = 1e9; const t = box.getBoundingClientRect().top; for (const [p, at] of spots()) if (Math.abs(at - y) < best) { best = Math.abs(at - y); to = p; bar.style.top = at - t - 1.5 + "px"; bar.style.left = n === 3 ? "36px" : 0; } if (!bar.parentNode) box.append(bar); };
    const roll = () => { const h = innerHeight, by = y < 60 ? y - 60 : y > h - 70 ? y - h + 70 : 0; if (by) { scrollBy(0, by / 4); see(); } raf = requestAnimationFrame(roll); }; raf = requestAnimationFrame(roll);
    g.onpointermove = (m) => { y = m.clientY; see(); };
    const done = (ok) => { cancelAnimationFrame(raf); bar.remove(); what.classList.remove("lsDrag"); g.onpointermove = g.onpointerup = g.onpointercancel = null; if (!ok || !to) return; const l = n - 1, same = to.slice(0, l).join() === from.slice(0, l).join(); if (!same || (to[l] !== from[l] && to[l] !== from[l] + 1)) move(from, to); };
    g.onpointerup = () => done(true); g.onpointercancel = () => done(false);
  }
  function chipRow(id, list, val, pick) { const b = $(id); b.textContent = ""; b.appendChild(chips(list, val, (v) => { change("", (l) => pick(l, v)); drawLook(); })); }
  const TABS = [["looks", "Looks"], ["layout", "Layout"], ["text", "Text"], ["colours", "Colours"], ["sections", "Sections"]]; let tab = store.get("listsTab", "looks");
  function drawTabs() { if (!TABS.some(([k]) => k === tab)) tab = "looks"; $("lsTabs").replaceChildren(chips(TABS, tab, (v) => { tab = v; store.set("listsTab", v); drawTabs(); })); for (const d of document.querySelectorAll("#tab-list [data-lt]")) d.hidden = d.dataset.lt !== tab; }
  const aiHint = () => { $("lsAiOff").hidden = AGC.ready(); };
  addEventListener("agclaude-change", aiHint);
  function drawLook() {
    aiHint(); drawTabs();
    const l = cur();
    chipRow("lsLayout", LAYOUTS, l.layout, (x, v) => { x.layout = v; });
    chipRow("lsCols", [[0, "Auto"], [1, "1"], [2, "2"], [3, "3"], [4, "4"]], +l.cols, (x, v) => { x.cols = v; });
    chipRow("lsSub", SUBS, l.st.sub, (x, v) => { x.st.sub = v; }); $("lsSubBox").hidden = l.layout === "names";
    chipRow("lsWrap", WRAPS, l.st.wrap, (x, v) => { x.st.wrap = v; }); $("lsWrapBox").hidden = l.st.wrap !== "own"; const W = $("lsWrapAt"), say = () => { $("lsWrapN").textContent = W.value; }; W.value = l.st.wrapAt; say(); W.oninput = () => { say(); change("wrapAt", (x) => { x.st.wrapAt = +W.value; }); };
    chipRow("lsMark", MARKS, l.mark, (x, v) => { x.mark = v; });
    chipRow("lsShowN", [["multi", "All but 1x"], ["all", "Always"], ["none", "Never"]], l.count, (x, v) => { x.count = v; });
    chipRow("lsSep", SEPS, l.st.sep, (x, v) => { x.st.sep = v; }); chipRow("lsFlow", [["below", "Below each other"], ["side", "Side by side"]], l.st.flow, (x, v) => { x.st.flow = v; });
    $("lsSepText").hidden = l.st.sep !== "text"; $("lsSepText").value = l.st.sepText; $("lsSepText").oninput = (e) => change("sepText", (x) => { x.st.sepText = e.target.value; });
    chipRow("lsHead", HEADS, l.st.headStyle, (x, v) => { x.st.headStyle = v; }); chipRow("lsTotal", [[false, "No"], [true, "Yes"]], !!l.st.total, (x, v) => { x.st.total = v; });
    chipRow("lsCountAs", Object.keys(COUNTS).map((k) => [k, COUNTS[k](2)]), l.st.countAs, (x, v) => { x.st.countAs = v; });
    chipRow("lsFont", LFONTS.map((f) => [f.id, f.name]), l.font, (x, v) => { x.font = v; });
    const same = LOOKS.findIndex(([, o]) => Object.keys(o).every((k) => o[k] === l.look[k]));
    chipRow("lsLook", LOOKS.map(([n], i) => [i, n]), same, (x, v) => { x.look = Object.assign({}, LOOKS[v][1]); });
    chipRow("lsBox", BOXES, l.st.box, (x, v) => { x.st.box = v; }); chipRow("lsDense", DENSE, l.st.dense, (x, v) => { x.st.dense = v; });
    chipRow("lsAlign", ALIGN, l.st.align, (x, v) => { x.st.align = v; }); chipRow("lsFrame", FRAMES, l.st.frame, (x, v) => { x.st.frame = v; });
    chipRow("lsRule", [[false, "No"], [true, "Yes"]], !!l.st.rule, (x, v) => { x.st.rule = v; }); chipRow("lsFade", [[false, "One colour"], [true, "Fade"]], !!l.look.bg2, (x, v) => { x.look.bg2 = v ? mix(x.look.bg, x.look.accent, 0.25) : ""; });
    for (const [id, k] of [["lsTitleSize", "titleSize"], ["lsRadius", "radius"], ["lsHeadSize", "headSize"], ["lsNameSize", "nameSize"]]) { const i = $(id); i.value = l.st[k]; i.oninput = () => change(k, (x) => { x.st[k] = +i.value; }); }
    $("lsCharBox").hidden = l.mark !== "char" && !secs(l).some((s) => s.smark === "char"); $("lsChar").value = l.st.char; $("lsChar").oninput = (e) => change("char", (x) => { x.st.char = e.target.value.trim(); });
    $("lsC_bg2Box").hidden = !l.look.bg2; drawLooks();
    for (const k of ["bg", "bg2", "text", "dim", "accent"]) { const i = $("lsC_" + k); i.value = l.look[k] || "#000000"; i.oninput = () => change("c" + k, (x) => { x.look[k] = i.value; }); i.onchange = drawLook; }
  }
  function drawLooks() {
    const b = $("lsMine"), now = JSON.stringify(lookOf(cur())); b.textContent = ""; b.hidden = !D.looks.length; $("lsKeep").disabled = D.looks.some((k) => JSON.stringify(k.d) === now);
    for (const k of D.looks) { const s = el("span", "lsKept"), u = el("button", JSON.stringify(k.d) === now ? "on" : ""), nm = el("span", "", k.name), x = el("button", "", "✕"); nm.setAttribute("data-no-t", ""); u.appendChild(nm); u.type = x.type = "button"; u.title = "Use this look"; x.title = "Remove this look"; x.setAttribute("aria-label", "Remove " + k.name);
      u.onclick = () => { change("", (l) => wear(l, k.d)); drawLook(); }; x.onclick = () => { change("", () => { D.looks = D.looks.filter((o) => o.id !== k.id); }); drawLook(); }; s.append(u, x); b.appendChild(s); }
  }
  function surprise() { const i = nextReady(), o = READY[i]; change("", (l) => wear(l, o.d)); drawLook(); toast("Design " + (i + 1) + " of " + READY.length + ": " + o.name + ". Undo brings the old look back."); }
  /* ✨: the answer goes to the list it was asked for, even when another one is open by then */
  async function newLook(want) {
    if (!AGC.ready()) { toast(AGC.on() ? "Finish setting up AI first: Settings → AI/Internet." : "AI is off: Settings → AI/Internet.", true, 7000); return; }
    const id = cur().id, busy = (on) => { $("lsAiBusy").hidden = !on; $("lsAi").disabled = $("lsAiLucky").disabled = on; }; let got; busy(true);
    try { got = await aiLook(want); } catch (e) { toast(plain(e), true, 6000); return; } finally { busy(false); }
    change("", () => { const w = wear(D.all.find((x) => x.id === id) || fresh(), got.d); keepLook(got.name, lookOf(w)); }); drawLook();
    toast("New look: " + D.looks[0].name + ". Undo brings the old one back.");
  }
  // on a wide window the picture and its look fill what is left of it, down to the bar at the bottom
  function fit() { const w = document.querySelector(".lsWrap"); if (!w || !w.offsetParent) return; const hb = $("ag-hb"), k = w.getBoundingClientRect().width / (w.offsetWidth || 1) || 1; document.documentElement.style.setProperty("--lsh", Math.max(300, Math.round((innerHeight - Math.max(8, w.getBoundingClientRect().top) - 10 - (hb ? hb.offsetHeight : 0)) / k)) + "px"); }
  for (const n of ["scroll", "resize"]) addEventListener(n, fit, { passive: true }); new MutationObserver(fit).observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  function fill() {
    $("lsPaste").placeholder = tl("One name per line, or a whole post with its title and (tag / 2x) lines"); $("ls_note").placeholder = tl("Note at the bottom");      // the page's translation leaves text boxes alone
    const l = cur(); for (const k of ["title", "note"]) $("ls_" + k).value = l[k];
    at = { s: 0, i: -1, k: -1 }; styleOpen = -1; $("lsUndo").disabled = !hist.length; $("lsMade").checked = madeOn(); drawRows(); drawLook(); names(); paint(); fit(); setTimeout(fit, 400);
  }
  for (const k of ["title", "note"]) $("ls_" + k).oninput = (e) => change(k, (l) => { l[k] = e.target.value; });
  $("lsWhich").onchange = (e) => { D.cur = e.target.value; lastKey = ""; store.set("lists", D); fill(); };
  const addList = (l) => { change("", () => { D.all.unshift(l); D.cur = l.id; }); fill(); };
  $("lsNew").onclick = () => { const o = cur(), l = fresh(); l.count = o.count; wear(l, lookOf(o)); addList(l); };
  $("lsDup").onclick = () => { const l = JSON.parse(JSON.stringify(cur())); l.id = uid(); l.title = (l.title || "Untitled list") + " (copy)"; addList(l); };
  $("lsDel").onclick = async () => { if (!(await agConfirm("Delete the list \"" + label(cur()) + "\"?"))) return; change("", () => { D.all = D.all.filter((x) => x.id !== D.cur); if (!D.all.length) D.all = [fresh()]; D.cur = D.all[0].id; }); fill(); toast("List deleted. Undo brings it back."); };
  $("lsUndo").onclick = undoLast;
  $("lsAi").onclick = () => { const want = $("lsWant").value.trim(); if (!want) { toast("Describe the look first, or press AI surprise."); $("lsWant").focus(); return; } newLook(want); };
  $("lsWant").onkeydown = (e) => { if (e.key === "Enter" && !e.isComposing && !$("lsAi").disabled) $("lsAi").click(); };
  $("lsLucky").onclick = surprise; $("lsAiLucky").onclick = () => newLook("");
  $("lsKeep").onclick = () => { change("", (l) => keepLook("", lookOf(l))); drawLook(); toast("Look kept: it's right under the buttons."); };
  // the three buttons on top work from where you typed last
  const here = () => { const a = secs(cur()); if (!a[at.s]) at = { s: a.length - 1, i: -1, k: -1 }; if (!a[at.s].rows[at.i]) at = { s: at.s, i: -1, k: -1 }; return a; };
  $("lsAddLine").onclick = () => { const a = here(); add(at.s, at.i < 0 ? a[at.s].rows.length : at.i + 1); };
  $("lsAddSub").onclick = () => { const a = here(), i = at.i < 0 ? a[at.s].rows.length - 1 : at.i; if (i < 0) return add(at.s, 0); addSub(at.s, i, at.k < 0 ? null : at.k + 1); };
  $("lsAddSec").onclick = () => { here(); const s = at.s + 1; redo((a) => a.splice(s, 0, secCopy({ head: "", rows: [blankRow()] }))); focusAt(s, -1); };
  $("lsSplit").onclick = () => { redo((a) => { for (const s of a) for (const r of s.rows) { const e = entries(r.info); if (r.name.trim() && e.length > 1) { r.subs = (r.subs || []).concat(e); r.info = ""; } } }); toast("Done: every one is a sub-line now. Undo brings the small texts back."); };
  $("lsPasteB").onclick = () => { const b = $("lsPasteBox"); b.hidden = !b.hidden; $("lsPasteB").setAttribute("aria-expanded", !b.hidden); if (!b.hidden) $("lsPaste").focus(); };
  const read = (more) => { const p = parse($("lsPaste").value), n = p.secs.reduce((t, s) => t + s.rows.length, 0); if (!n && !p.title) { toast("Paste some text in the box first.", true); return; }
    change("", (l) => {
      if (more) for (const s of p.secs) { const a = secs(l), same = s.head ? a.find((x) => x.head.trim().toLowerCase() === s.head.toLowerCase()) : a[a.length - 1]; if (same) same.rows.push(...secCopy(s).rows); else if (!l.more.length && !l.head.trim() && !l.rows.length) setSecs(l, [s]); else l.more.push(secCopy(s)); }
      else { const head = l.head, had = secs(l).map(secCopy); setSecs(l, p.secs.map((s, i) => Object.assign({}, had[i], s))); if (!l.head && !l.more.length) l.head = head; for (const k of ["title", "note"]) if (p[k]) l[k] = p[k]; }
    }); $("lsPaste").value = ""; $("lsPasteBox").hidden = true; $("lsPasteB").setAttribute("aria-expanded", false); fill(); toast(n + (n === 1 ? " line read." : " lines read.")); };
  $("lsRead").onclick = () => read(false); $("lsMore").onclick = () => read(true);
  $("lsMade").onchange = (e) => { madeSet(e.target.checked); paint(); };
  const fileName = () => (label(cur()).replace(/[\\/:*?"<>|\x00-\x1f]+/g, " ").trim().slice(0, 60) || "list") + ".png";
  async function save(quiet) {
    const b = await need(), name = fileName(); let r;
    if (DESK) r = await window.native.saveData(await blobDataUrl(b), name);
    else if (PHONE) r = await callAndroid("saveData", [(await blobDataUrl(b)).split(",")[1], name, "image/png"], 60000);
    else { const a = el("a"); a.href = URL.createObjectURL(b); a.download = name; a.click(); r = { ok: true }; }
    if (!r || !r.ok) throw new Error((r && r.error) || "Couldn't save it.");
    if (!quiet) toast(r.path ? "Saved to " + r.path.replace(/[\\/][^\\/]*$/, "") + "." : "Picture saved."); return r;
  }
  $("lsSave").onclick = guard(() => save());
  $("lsShare").onclick = guard(async () => { const r = await save(true); if (r.uri) window.AndroidNative.shareUri(r.uri, "image/png"); });
  $("lsCopy").onclick = guard(async () => { const b = await need(); if (DESK) { if (!(await window.native.copyImage(await blobDataUrl(b)))) throw new Error("Couldn't copy it."); } else await navigator.clipboard.write([new ClipboardItem({ "image/png": b })]); toast("Picture copied."); });
  $("lsText").onclick = guard(async () => { await copyText(asText(cur())); toast("Text copied."); });
  $("lsShare").hidden = !PHONE; $("lsCopy").hidden = PHONE;
  return { draw: fill, parse, READY };
})();

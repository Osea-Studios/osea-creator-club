// Text & Cover auf ein eigenes Bild legen (wie vorher in Canva): Hook als Cover oder Text im Bild, im Oséa-Look.
// Ergebnis ist ein neues JPG, das im Planer-Beitrag landet und direkt veröffentlicht oder aufs iPad gesichert werden kann.
// Farben: neu (27.12.) Nachtblau #091540, Creme #F0E7D8, Himmelblau #BBDEF0. Die alten Oséa-Farben bleiben wählbar.
const PAL = {
  creme: { fg: "#F0E7D8", veil: "rgba(9,21,64,0.45)", band: "rgba(9,21,64,0.72)", shadow: "rgba(0,0,0,0.55)" },
  blau: { fg: "#091540", veil: "rgba(240,231,216,0.55)", band: "rgba(240,231,216,0.86)", shadow: "rgba(255,255,255,0.45)" },
  himmel: { fg: "#091540", veil: "rgba(187,222,240,0.5)", band: "rgba(187,222,240,0.88)", shadow: "rgba(255,255,255,0.45)" },
  hell: { fg: "#eeeae7", veil: "rgba(30,12,14,0.42)", band: "rgba(53,14,19,0.62)", shadow: "rgba(0,0,0,0.55)" },
  dunkel: { fg: "#350e13", veil: "rgba(238,234,231,0.55)", band: "rgba(238,234,231,0.82)", shadow: "rgba(255,255,255,0.45)" },
};
const FORMATS = { "4:5": [1080, 1350, "Feed 4:5"], "1:1": [1080, 1080, "Quadrat"], "9:16": [1080, 1920, "Story/Reel 9:16"], orig: [0, 0, "Original"] };
const PRESETS = {
  cover: { pos: "mitte", size: 96, font: "Cormorant Garamond", color: "creme", bg: "schleier", lower: false },
  text: { pos: "unten", size: 56, font: "Montserrat", color: "creme", bg: "band", lower: false },
};
const esc = (s) => String(s || "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

function wrap(ctx, text, maxW) {
  const out = [];
  for (const para of String(text || "").split("\n")) {
    let line = "";
    for (const w of para.split(/\s+/).filter(Boolean)) {
      const t = line ? line + " " + w : w;
      if (ctx.measureText(t).width > maxW && line) { out.push(line); line = w; } else line = t;
    }
    out.push(line);
  }
  return out;
}

export function drawImageText(ctx, im, W, H, o) {
  // Bild füllend zuschneiden
  const k = Math.max(W / im.naturalWidth, H / im.naturalHeight), w = im.naturalWidth * k, hh = im.naturalHeight * k;
  ctx.clearRect(0, 0, W, H); ctx.drawImage(im, (W - w) / 2, (H - hh) / 2, w, hh);
  const text = o.lower ? String(o.text || "").toLowerCase() : String(o.text || "");
  if (!text.trim()) return;
  const serif = o.font !== "Montserrat", size = Math.round(o.size * W / 1080);
  const pc = PAL[o.color] || PAL.creme, fg = pc.fg;
  ctx.font = serif ? `500 ${size}px "Cormorant Garamond", Georgia, serif` : `600 ${size}px "Montserrat", "Helvetica Neue", Arial, sans-serif`;
  const maxW = W * 0.82, ls = wrap(ctx, text, maxW), lh = size * (serif ? 1.18 : 1.3), blockH = ls.length * lh;
  const pad = W * 0.08, safeTop = H * (H > W * 1.5 ? 0.14 : 0.08), safeBot = H * (H > W * 1.5 ? 0.2 : 0.09);
  let y0 = o.pos === "oben" ? safeTop : o.pos === "unten" ? H - safeBot - blockH : (H - blockH) / 2;
  if (o.bg === "schleier") { ctx.fillStyle = pc.veil; ctx.fillRect(0, 0, W, H); }
  if (o.bg === "band") {
    const bw = Math.min(maxW, Math.max(...ls.map(l => ctx.measureText(l).width))) + pad * 0.9, bh = blockH + size * 0.9;
    ctx.fillStyle = pc.band;
    const x = (W - bw) / 2, y = y0 - size * 0.45, r = size * 0.5;
    ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + bw, y, x + bw, y + bh, r); ctx.arcTo(x + bw, y + bh, x, y + bh, r); ctx.arcTo(x, y + bh, x, y, r); ctx.arcTo(x, y, x + bw, y, r); ctx.fill();
  }
  ctx.fillStyle = fg; ctx.textAlign = "center"; ctx.textBaseline = "top";
  if (o.bg === "ohne") { ctx.shadowColor = pc.shadow; ctx.shadowBlur = size * 0.35; }
  ls.forEach((l, i) => ctx.fillText(l, W / 2, y0 + i * lh + (lh - size) / 2));
  ctx.shadowBlur = 0; ctx.shadowColor = "transparent";
}

// Öffnet das Fenster. Gibt {blob, add, cover} zurück oder null.
export function openImageText({ blob, hook, onscreen, toast }) {
  return new Promise(async (resolve) => {
    const im = new Image(); im.src = URL.createObjectURL(blob);
    try { await im.decode(); } catch { toast && toast("Das Bild ließ sich nicht öffnen."); return resolve(null); }
    await Promise.all([document.fonts.load('500 60px "Cormorant Garamond"'), document.fonts.load('600 60px "Montserrat"')].map(p => p.catch(() => {})));
    let mode = hook ? "cover" : "text";
    const o = { ...PRESETS[mode], text: mode === "cover" ? hook : onscreen || "", fmt: "4:5" };
    const el = document.createElement("div"); el.className = "pub";
    const chips = (name, opts, cur) => `<div class="row wrap itrow"><span class="itl">${name}</span>${opts.map(([v, l]) => `<button class="chip${v === cur ? " active" : ""}" data-k="${name}" data-v="${v}">${l}</button>`).join("")}</div>`;
    el.innerHTML = `<div class="pubbox"><button class="ghost small pclose">✕ Schließen</button>
      <div class="eyebrow">Dein Bild</div><h2>Text & <em>Cover</em></h2>
      <p class="sub">Wie in Canva: Text aufs Bild legen, fertig. Ohne App-Wechsel.</p>
      <div class="pubgrid"><div class="itprev"><canvas id="itCan"></canvas></div><div>
        <div class="row wrap itrow"><button class="chip" data-mode="cover">Cover mit Hook</button><button class="chip" data-mode="text">Text im Bild</button></div>
        <label>Text<textarea id="itText" rows="3"></textarea></label>
        <small class="hint">Neue Zeile mit der Eingabetaste.</small>
        <div id="itOpts"></div>
        <label>Größe<input type="range" id="itSize" min="30" max="150" step="2"></label>
        <div class="row wrap" style="margin-top:12px"><button id="itReplace">✓ Bild ersetzen</button><button class="ghost" id="itAdd">＋ Als weiteres Bild dazu</button></div>
        <button class="ghost small" id="itSave" style="margin-top:8px">📥 Aufs iPad sichern</button>
      </div></div></div>`;
    document.body.appendChild(el);
    const can = el.querySelector("#itCan"), ctx = can.getContext("2d");
    const opts = () => {
      el.querySelector("#itOpts").innerHTML =
        chips("Format", Object.entries(FORMATS).map(([k, v]) => [k, v[2]]), o.fmt) +
        chips("Position", [["oben", "Oben"], ["mitte", "Mitte"], ["unten", "Unten"]], o.pos) +
        chips("Schrift", [["Cormorant Garamond", "Serif, ruhig"], ["Montserrat", "Montserrat"]], o.font) +
        chips("Farbe", [["creme", "Creme auf Blau"], ["blau", "Blau auf Creme"], ["himmel", "Blau auf Hellblau"], ["hell", "Alt: Hell"], ["dunkel", "Alt: Oséa-Rot"]], o.color) +
        chips("Hinter dem Text", [["ohne", "Nichts"], ["band", "Band"], ["schleier", "Schleier"]], o.bg) +
        chips("Klein geschrieben", [["nein", "Nein"], ["ja", "Ja"]], o.lower ? "ja" : "nein");
      el.querySelectorAll("[data-k]").forEach(b => b.onclick = () => {
        const k = b.dataset.k, v = b.dataset.v;
        if (k === "Format") o.fmt = v; if (k === "Position") o.pos = v; if (k === "Schrift") o.font = v;
        if (k === "Farbe") o.color = v; if (k === "Hinter dem Text") o.bg = v; if (k === "Klein geschrieben") o.lower = v === "ja";
        opts(); draw();
      });
      el.querySelectorAll("[data-mode]").forEach(b => b.classList.toggle("active", b.dataset.mode === mode));
      el.querySelector("#itText").value = o.text; el.querySelector("#itSize").value = o.size;
    };
    const size = () => { const f = FORMATS[o.fmt]; if (f[0]) return [f[0], f[1]]; const k = 1080 / im.naturalWidth; return [1080, Math.round(im.naturalHeight * k)]; };
    const draw = () => { const [W, H] = size(); if (can.width !== W || can.height !== H) { can.width = W; can.height = H; } drawImageText(ctx, im, W, H, o); };
    el.querySelectorAll("[data-mode]").forEach(b => b.onclick = () => {
      mode = b.dataset.mode; Object.assign(o, PRESETS[mode]); o.text = mode === "cover" ? (hook || o.text) : (onscreen || o.text); opts(); draw();
    });
    el.querySelector("#itText").oninput = (e) => { o.text = e.target.value; draw(); };
    el.querySelector("#itSize").oninput = (e) => { o.size = +e.target.value; draw(); };
    const out = () => new Promise(r => can.toBlob(r, "image/jpeg", 0.92));
    const done = (v) => { URL.revokeObjectURL(im.src); el.remove(); resolve(v); };
    el.querySelector(".pclose").onclick = () => done(null);
    el.querySelector("#itReplace").onclick = async () => done({ blob: await out(), add: false, cover: mode === "cover" });
    el.querySelector("#itAdd").onclick = async () => done({ blob: await out(), add: true, cover: mode === "cover" });
    el.querySelector("#itSave").onclick = async () => {
      const f = new File([await out()], mode === "cover" ? "oséa-cover.jpg" : "oséa-bild.jpg", { type: "image/jpeg" });
      try { if (navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f] }); return; } } catch (e) { if (e.name === "AbortError") return; }
      const a = document.createElement("a"); a.href = URL.createObjectURL(f); a.download = f.name; document.body.appendChild(a); a.click(); a.remove();
      toast && toast("Bild wird gespeichert.", 4000);
    };
    opts(); draw();
  });
}

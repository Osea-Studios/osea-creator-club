import { openPublish } from "./publish.js";
import { openImageText } from "./imgtext.js";
import { postingTime } from "./master.js";
import { CAROUSELS, PLAN, PLAN_WEEKS, PLAN_FROM, POSTED_HOOKS, FIXED_DATES, DROPPED, planCaption, planHow, similar } from "./ready.js";
import { CAPTION_END, suggestKeywords, tagsFor } from "./profil.js";
// Teil 3: Karussell-Studio und Planer. Alles bleibt auf dem Gerät (IndexedDB über die Helfer aus app.js).
const $ = (id) => document.getElementById(id);
const CW = 1080, CH = 1350;
let h = null; // Helfer aus app.js
let car = null, cur = 0;
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

export const LAYOUTS = [
  { id: "titel", name: "Titel" }, { id: "text", name: "Text" }, { id: "liste", name: "Liste" },
  { id: "zitat", name: "Zitat" }, { id: "foto", name: "Foto + Text" }, { id: "cta", name: "Abschluss" },
];
const THEMES = [
  { id: "dunkel", name: "Dunkel", bg: "#350e13", fg: "#eeeae7", accent: "#e8b4b8" },
  { id: "hell", name: "Hell", bg: "#f5f1ec", fg: "#350e13", accent: "#b5838d" },
  { id: "weiss", name: "Weiß", bg: "#ffffff", fg: "#350e13", accent: "#350e13" },
  { id: "rose", name: "Rosé", bg: "#f1e4e2", fg: "#350e13", accent: "#350e13" },
  { id: "still", name: "Stille Körnung", bg: "#2a2625", fg: "#f4f1ec", accent: "#d9d1ca", style: "still", font: "Cormorant Garamond" },
  { id: "leise", name: "Leise Gedanken", bg: "#e8e5e0", fg: "#6e6560", accent: "#350e13", style: "leise", font: "Cormorant Garamond" },
];
export const CAR_THEMES = THEMES;

// ------------------------------------------------------------ Zeichnen
function rr(ctx, x, y, w, hh, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + hh, r); ctx.arcTo(x + w, y + hh, x, y + hh, r); ctx.arcTo(x, y + hh, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
function lines(ctx, text, maxW) {
  const out = [];
  for (const para of String(text || "").split("\n")) {
    let c = ""; const ws = para.split(/\s+/).filter(Boolean);
    if (!ws.length) { out.push(""); continue; }
    for (const w of ws) { const t = c ? c + " " + w : w; if (ctx.measureText(t).width > maxW && c) { out.push(c); c = w; } else c = t; }
    out.push(c);
  }
  return out;
}
// Text so groß wie möglich in eine Box setzen
function fit(ctx, text, maxW, maxH, size, min, weight, font, lh = 1.2, italic = "") {
  let s = size, ls;
  for (; s >= min; s -= 4) { ctx.font = `${italic}${weight} ${s}px "${font}", "Helvetica Neue", Arial, sans-serif`; ls = lines(ctx, text, maxW); if (ls.length * s * lh <= maxH) break; }
  return { size: Math.max(s, min), ls, lh: Math.max(s, min) * lh };
}
const imgCache = new Map();
async function slideImage(key) {
  if (!key) return null; if (imgCache.has(key)) return imgCache.get(key);
  const blob = await h.getBlob(key); if (!blob) return null;
  const im = new Image(); im.src = URL.createObjectURL(blob); try { await im.decode(); } catch { return null; }
  imgCache.set(key, im); return im;
}

// Ruhige Looks (Stille Körnung / Leise Gedanken): kleine Serifenschrift, Kleinbuchstaben, *kursiv* betont, Körnung
function richWrap(ctx, text, maxW, size, font, weight) {
  const out = [];
  for (const para of String(text || "").split("\n")) {
    const toks = []; let it = false;
    let prevEnd = true;
    for (const part of para.split(/(\*)/)) {
      if (part === "*") { it = !it; continue; }
      if (!part) continue;
      part.split(/\s+/).filter(Boolean).forEach((w, k) => toks.push({ w, it, glue: k === 0 && toks.length > 0 && !prevEnd && !/^\s/.test(part) }));
      prevEnd = /\s$/.test(part);
    }
    let line = [], lw = 0;
    const meas = (t) => { ctx.font = `${t.it ? "italic " : ""}${weight} ${size}px "${font}", Georgia, serif`; return ctx.measureText(t.w).width; };
    const sp = (() => { ctx.font = `${weight} ${size}px "${font}", Georgia, serif`; return ctx.measureText(" ").width; })();
    for (const t of toks) { const w = meas(t); if (line.length && !t.glue && lw + sp + w > maxW) { out.push({ toks: line, w: lw }); line = []; lw = 0; } t.mw = w; lw += (line.length && !t.glue ? sp : 0) + w; line.push(t); }
    out.push({ toks: line, w: lw, sp });
    out.forEach(l => l.sp = sp);
  }
  return out;
}
function richFit(ctx, text, maxW, maxH, size, min, font, weight, lh) {
  let s = size, ls;
  for (; s >= min; s -= 2) { ls = richWrap(ctx, text, maxW, s, font, weight); if (ls.length * s * lh <= maxH) break; }
  return { ls, size: Math.max(s, min), lh: Math.max(s, min) * lh };
}
function richDraw(ctx, r, y, color, font, weight) {
  ctx.fillStyle = color; ctx.textAlign = "left";
  for (const l of r.ls) {
    y += r.lh; let x = (CW - l.w) / 2;
    l.toks.forEach((t, k) => { if (k && !t.glue) x += l.sp; ctx.font = `${t.it ? "italic " : ""}${weight} ${r.size}px "${font}", Georgia, serif`; ctx.fillText(t.w, x, y - r.lh * 0.25); x += t.mw; });
  }
  return y;
}
function grain(ctx, amount, gray) {
  const im = ctx.getImageData(0, 0, CW, CH), d = im.data;
  for (let i = 0; i < d.length; i += 4) {
    let r = d[i], g = d[i + 1], b = d[i + 2];
    if (gray) { const l = 0.3 * r + 0.59 * g + 0.11 * b; r = g = b = l; }
    const n = (Math.random() - 0.5) * amount; d[i] = r + n; d[i + 1] = g + n; d[i + 2] = b + n;
  }
  ctx.putImageData(im, 0, 0);
}
async function drawCalm(ctx, c, i) {
  const s = c.slides[i], th = c.theme, font = th.font || "Cormorant Garamond", n = c.slides.length, still = th.style === "still";
  const low = (t) => c.lower === false ? String(t || "") : String(t || "").toLowerCase();
  ctx.fillStyle = th.bg; ctx.fillRect(0, 0, CW, CH);
  if (still) {
    const key = s.img || (c.slides.find(x => x.img) || {}).img, im = await slideImage(key);
    if (im) { const k = Math.max(CW / im.naturalWidth, CH / im.naturalHeight), w = im.naturalWidth * k, hh = im.naturalHeight * k; ctx.drawImage(im, (CW - w) / 2, (CH - hh) / 2, w, hh); ctx.fillStyle = "rgba(0,0,0,0.38)"; ctx.fillRect(0, 0, CW, CH); }
    else { const g = ctx.createRadialGradient(CW * 0.45, CH * 0.4, 80, CW / 2, CH / 2, CH * 0.75); g.addColorStop(0, "#77706b"); g.addColorStop(1, th.bg); ctx.fillStyle = g; ctx.fillRect(0, 0, CW, CH); }
    grain(ctx, 46, true);
  } else grain(ctx, 14, false);
  const P = 120, maxW = CW - P * 2;
  let main = [s.title, s.body].filter(Boolean).join("\n"), size = still ? 50 : 78, weight = 500;
  if (s.layout === "titel") size = still ? 70 : 86;
  if (s.layout === "cta") main = s.title || "";
  if (s.layout === "zitat" && !still) main = `«${(s.body || s.title || "").replace(/^«|»$/g, "")}»`;
  const r = richFit(ctx, low(main), maxW, CH * 0.5, size, still ? 34 : 44, font, weight, 1.22);
  let y = CH * (still ? 0.42 : 0.4) - r.ls.length * r.lh / 2;
  if (still && s.layout === "titel") { y = CH * 0.33 - r.ls.length * r.lh / 2; }
  y = richDraw(ctx, r, y, th.fg, font, weight);
  if (s.layout === "cta" && s.body) {
    ctx.font = `600 30px Montserrat, Arial`; const t = String(s.body).replace(/\*/g, ""), w = Math.min(maxW, ctx.measureText(t).width + 70);
    ctx.strokeStyle = th.fg; ctx.lineWidth = 2; rr(ctx, CW / 2 - w / 2, y + 50, w, 70, 35); ctx.stroke();
    ctx.fillStyle = th.fg; ctx.textAlign = "center"; ctx.fillText(t, CW / 2, y + 96, maxW - 40); ctx.textAlign = "left";
  }
  ctx.globalAlpha = 0.8; ctx.fillStyle = th.fg; ctx.textAlign = "center";
  ctx.font = `italic 500 36px "${font}", Georgia, serif`; ctx.fillText(c.brand || "oséa.", CW / 2, CH - 90);
  if (c.numbers !== false && n > 1) { ctx.font = `500 26px Montserrat, Arial`; ctx.textAlign = "right"; ctx.fillText(`${i + 1}/${n}`, CW - 70, 90); }
  ctx.textAlign = "left"; ctx.globalAlpha = 1;
}
export async function drawSlide(ctx, c, i) {
  if (c.theme && (c.theme.style === "still" || c.theme.style === "leise")) return drawCalm(ctx, c, i);
  const s = c.slides[i], th = c.theme, font = th.font || "Montserrat", n = c.slides.length;
  const P = 96; let y = P + 40;
  ctx.textBaseline = "alphabetic"; ctx.textAlign = "left";
  ctx.fillStyle = th.bg; ctx.fillRect(0, 0, CW, CH);
  let fg = th.fg;
  if (s.layout === "foto") {
    const im = await slideImage(s.img);
    if (im) {
      const k = Math.max(CW / im.naturalWidth, CH / im.naturalHeight), w = im.naturalWidth * k, hh = im.naturalHeight * k;
      ctx.drawImage(im, (CW - w) / 2, (CH - hh) / 2, w, hh);
      const g = ctx.createLinearGradient(0, CH * 0.35, 0, CH); g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0,0.75)");
      ctx.fillStyle = g; ctx.fillRect(0, 0, CW, CH); fg = "#ffffff";
    }
  }
  const maxW = CW - P * 2;
  const drawLines = (r, x, yy, color, align = "left") => {
    ctx.fillStyle = color; ctx.textAlign = align;
    for (const l of r.ls) { yy += r.lh; ctx.fillText(l, align === "center" ? CW / 2 : x, yy - r.lh * 0.22); }
    ctx.textAlign = "left"; return yy;
  };
  if (s.layout === "titel") {
    const r = fit(ctx, s.title, maxW, 560, 120, 56, 800, font, 1.12);
    y = CH * 0.42 - r.ls.length * r.lh / 2; ctx.fillStyle = th.accent; ctx.fillRect(P, y - 50, 120, 12);
    y = drawLines(r, P, y, fg);
    if (s.body) { const b = fit(ctx, s.body, maxW, 260, 48, 30, 500, font, 1.35); y = drawLines(b, P, y + 30, fg); }
    if (n > 1) { ctx.font = `700 36px "${font}", Arial`; const t = "Wischen  →", w = ctx.measureText(t).width + 64; ctx.fillStyle = th.accent; rr(ctx, CW - P - w, CH - P - 100, w, 76, 38); ctx.fill(); ctx.fillStyle = th.bg; ctx.fillText(t, CW - P - w + 32, CH - P - 50); }
  } else if (s.layout === "liste") {
    const t = fit(ctx, s.title, maxW, 280, 80, 44, 800, font, 1.15); y = drawLines(t, P, y, fg) + 40;
    const items = String(s.body || "").split("\n").map(x => x.replace(/^\s*[-•\d.)]+\s*/, "").trim()).filter(Boolean);
    const avail = CH - y - P - 90, per = items.length ? avail / items.length : avail;
    items.forEach((it, k) => {
      const r = fit(ctx, it, maxW - 110, per - 20, 60, 28, 600, font, 1.25);
      ctx.fillStyle = th.accent; ctx.beginPath(); ctx.arc(P + 34, y + 38, 34, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = th.bg; ctx.font = `800 36px "${font}", Arial`; ctx.textAlign = "center"; ctx.fillText(String(k + 1), P + 34, y + 51); ctx.textAlign = "left";
      ctx.font = `600 ${r.size}px "${font}", "Helvetica Neue", Arial, sans-serif`;
      const end = drawLines(r, P + 100, y - 4, fg); y = Math.max(end, y + 76) + 24;
    });
  } else if (s.layout === "zitat") {
    ctx.fillStyle = th.accent; ctx.font = `800 260px Georgia, serif`; ctx.fillText("“", P - 10, P + 220);
    const r = fit(ctx, s.body || s.title, maxW, 640, 84, 40, 600, font, 1.25, "italic ");
    y = CH * 0.5 - r.ls.length * r.lh / 2; y = drawLines(r, P, y, fg);
    if (s.body && s.title) { ctx.font = `700 40px "${font}", Arial`; ctx.fillStyle = th.accent; ctx.fillText("– " + s.title, P, y + 70); }
  } else if (s.layout === "cta") {
    const r = fit(ctx, s.title, maxW, 420, 104, 52, 800, font, 1.12);
    y = CH * 0.4 - r.ls.length * r.lh / 2; y = drawLines(r, P, y, fg, "center");
    if (s.body) { const b = fit(ctx, s.body, maxW, 220, 46, 30, 500, font, 1.35); y = drawLines(b, P, y + 30, fg, "center"); }
    if (c.handle) { ctx.font = `700 46px "${font}", Arial`; const w = ctx.measureText(c.handle).width + 90; ctx.fillStyle = th.accent; rr(ctx, CW / 2 - w / 2, y + 60, w, 96, 48); ctx.fill(); ctx.fillStyle = th.bg; ctx.textAlign = "center"; ctx.fillText(c.handle, CW / 2, y + 124); ctx.textAlign = "left"; }
  } else { // text & foto
    const top = s.layout === "foto" ? CH * 0.5 : y;
    const t = fit(ctx, s.title, maxW, s.layout === "foto" ? 300 : 320, 84, 44, 800, font, 1.15);
    y = drawLines(t, P, top, fg);
    if (s.body) { const b = fit(ctx, s.body, maxW, CH - y - P - 120, 50, 28, 500, font, 1.4); drawLines(b, P, y + 30, fg); }
  }
  // Fußzeile
  ctx.font = `600 32px "${font}", Arial`; ctx.fillStyle = fg; ctx.globalAlpha = 0.75;
  if (c.handle && s.layout !== "cta") ctx.fillText(c.handle, P, CH - P + 30);
  if (c.numbers !== false && n > 1) { ctx.textAlign = "right"; ctx.fillText(`${i + 1}/${n}`, CW - P, CH - P + 30); ctx.textAlign = "left"; }
  ctx.globalAlpha = 1;
}

// ------------------------------------------------------------ Karussell-Liste & Editor
const cars = async () => (await h.kvGet("carousels")) || [];
async function saveCar() { const list = (await cars()).filter(x => x.id !== car.id); list.push(car); await h.kvPut("carousels", list); }
let saveT = null; const saveSoon = () => { clearTimeout(saveT); saveT = setTimeout(saveCar, 500); };

export async function openCarousels() {
  h.show("carousel"); $("carEditor").classList.add("hidden"); $("carHome").classList.remove("hidden");
  const list = (await cars()).sort((a, b) => b.created - a.created), box = $("carList");
  box.innerHTML = list.length ? "" : `<p class="hint">Noch keine Karussells.</p>`;
  for (const c of list) {
    const d = document.createElement("div"); d.className = "proj";
    d.innerHTML = `<div><b></b><small>${c.slides.length} Folien</small></div><div><button class="x">✕</button></div>`;
    d.querySelector("b").textContent = c.name; d.onclick = () => openCar(c.id);
    d.querySelector(".x").onclick = async (e) => {
      e.stopPropagation(); const x = e.currentTarget;
      if (!x.dataset.sure) { x.dataset.sure = 1; x.textContent = "Wirklich löschen?"; setTimeout(() => { x.textContent = "✕"; delete x.dataset.sure; }, 3000); return; }
      for (const s of c.slides) if (s.img) await h.delBlob(s.img);
      await h.kvPut("carousels", (await cars()).filter(y => y.id !== c.id)); openCarousels();
    };
    box.appendChild(d);
  }
}
export async function newCarousel(fromSlides, name, themeId) {
  const st = h.settings(), tt = THEMES.find(x => x.id === themeId);
  car = { id: uid(), name: name || "Karussell", created: Date.now(), handle: st.handle || "", numbers: true,
          theme: tt ? { ...tt, font: tt.font || st.font || "Montserrat" } : { ...THEMES[0], font: st.font || "Montserrat" },
          slides: fromSlides || [{ layout: "titel", title: "Dein Titel", body: "" }, { layout: "text", title: "Punkt 1", body: "" }, { layout: "cta", title: "Speicher dir das!", body: "Und folge mir für mehr." }] };
  await saveCar(); openCar(car.id);
}
async function openCar(id) {
  car = (await cars()).find(c => c.id === id); if (!car) return; cur = 0;
  h.show("carousel"); $("carHome").classList.add("hidden"); $("carEditor").classList.remove("hidden");
  $("carName").value = car.name; $("carHandle").value = car.handle || ""; $("carNumbers").checked = car.numbers !== false;
  const fs = $("carFont"); fs.innerHTML = h.fonts().map(f => `<option>${esc(f)}</option>`).join(""); fs.value = car.theme.font || "Montserrat";
  $("carThemes").innerHTML = "";
  for (const t of THEMES) { const b = document.createElement("button"); b.className = "chip"; b.textContent = t.name; b.onclick = () => { Object.assign(car.theme, { bg: t.bg, fg: t.fg, accent: t.accent, style: t.style || "" }); if (t.font) { car.theme.font = t.font; $("carFont").value = t.font; } fillThemeColors(); redraw(); saveSoon(); }; $("carThemes").appendChild(b); }
  fillThemeColors(); showSlide();
}
function fillThemeColors() { $("carBg").value = car.theme.bg; $("carFg").value = car.theme.fg; $("carAccent").value = car.theme.accent; }
function warn() {
  const f = h.findTaboo($("slTitle").value + " " + $("slBody").value), el = $("slWarn");
  el.classList.toggle("hidden", !f.length); el.textContent = "⚠ Passt nicht zu deiner Marke: " + f.join(", ");
}
function showSlide() {
  const s = car.slides[cur];
  $("slLayout").innerHTML = LAYOUTS.map(l => `<option value="${l.id}">${l.name}</option>`).join(""); $("slLayout").value = s.layout;
  $("slTitle").value = s.title || ""; $("slBody").value = s.body || "";
  $("slImgRow").classList.toggle("hidden", s.layout !== "foto");
  $("slBodyHint").textContent = s.layout === "liste" ? "Ein Punkt pro Zeile." : s.layout === "zitat" ? "Das Zitat. Oben (Titel) steht, von wem es ist." : "";
  $("slPos").textContent = `Folie ${cur + 1} von ${car.slides.length}`; warn();
  redraw(); thumbs();
}
async function redraw() { await document.fonts.load(`800 40px "${car.theme.font}"`).catch(() => {}); await drawSlide($("carCanvas").getContext("2d"), car, cur); }
async function thumbs() {
  const box = $("carThumbs"); box.innerHTML = "";
  for (let i = 0; i < car.slides.length; i++) {
    const c = document.createElement("canvas"); c.width = CW; c.height = CH; c.className = i === cur ? "active" : "";
    c.onclick = () => { cur = i; showSlide(); }; box.appendChild(c); drawSlide(c.getContext("2d"), car, i);
  }
}
const sl = () => car.slides[cur];
let thumbT = null;
function changed() { redraw(); saveSoon(); clearTimeout(thumbT); thumbT = setTimeout(thumbs, 600); }
function bindCarousel() {
  $("carName").oninput = (e) => { car.name = e.target.value || "Karussell"; saveSoon(); };
  $("carHandle").oninput = (e) => { car.handle = e.target.value; changed(); };
  $("carNumbers").onchange = (e) => { car.numbers = e.target.checked; changed(); };
  $("carFont").onchange = (e) => { car.theme.font = e.target.value; changed(); };
  for (const [id, k] of [["carBg", "bg"], ["carFg", "fg"], ["carAccent", "accent"]]) $(id).oninput = (e) => { car.theme[k] = e.target.value; changed(); };
  $("slLayout").onchange = (e) => { sl().layout = e.target.value; showSlide(); saveSoon(); };
  $("slTitle").oninput = (e) => { sl().title = e.target.value; changed(); warn(); };
  $("slBody").oninput = (e) => { sl().body = e.target.value; changed(); warn(); };
  $("slImg").onchange = async (e) => {
    const f = e.target.files[0]; e.target.value = ""; if (!f) return;
    const key = "carimg:" + uid(); await h.putBlob(key, f); if (sl().img) await h.delBlob(sl().img); sl().img = key; changed();
  };
}
function slideOp(op) {
  const s = car.slides;
  if (op === "add") { s.splice(cur + 1, 0, { layout: "text", title: "", body: "" }); cur++; }
  if (op === "dup") { s.splice(cur + 1, 0, JSON.parse(JSON.stringify(s[cur]))); cur++; }
  if (op === "del") { if (s.length <= 1) return; s.splice(cur, 1); cur = Math.min(cur, s.length - 1); }
  if (op === "left" && cur > 0) { [s[cur - 1], s[cur]] = [s[cur], s[cur - 1]]; cur--; }
  if (op === "right" && cur < s.length - 1) { [s[cur + 1], s[cur]] = [s[cur], s[cur + 1]]; cur++; }
  if (op === "prev" && cur > 0) cur--;
  if (op === "next" && cur < s.length - 1) cur++;
  showSlide(); saveSoon();
}
async function carFiles(cc) {
  await document.fonts.load(`800 40px "${cc.theme.font}"`).catch(() => {});
  const files = [];
  for (let i = 0; i < cc.slides.length; i++) {
    const c = document.createElement("canvas"); c.width = CW; c.height = CH; await drawSlide(c.getContext("2d"), cc, i);
    const b = await new Promise(r => c.toBlob(r, "image/jpeg", 0.93));
    files.push(new File([b], `${cc.name}-${String(i + 1).padStart(2, "0")}.jpg`, { type: "image/jpeg" }));
  }
  return files;
}
async function publishCarousel() {
  await saveCar(); const cc = car;
  const sl = cc.slides || [], hook = (sl[0] && sl[0].title) || cc.name;
  const body = sl.slice(1).filter(x => x.layout !== "cta").map(x => [x.title, x.body].filter(Boolean).join(" ")).filter(Boolean).slice(0, 4);
  const st = h.settings();
  const ready = CAROUSELS.find(x => x.id === cc.id), rp = ready && PLAN.find(x => x.car === ready.id);
  const caption = rp ? planCaption(rp, st.captionEnd, tagsFor(st)) : [hook, ...body, "Speicher dir das für später 🤍", st.captionEnd || CAPTION_END, suggestKeywords([cc.name, hook, ...body].join(" "), st.keywords), tagsFor(st)].filter(Boolean).join("\n\n");
  openPublish({ title: cc.name, caption, kind: "carousel", files: () => carFiles(cc) });
}
async function exportCarousel() {
  await saveCar();
  const files = await carFiles(car);
  try { if (navigator.canShare && navigator.canShare({ files })) { await navigator.share({ files }); return; } } catch (e) { if (e.name === "AbortError") return; }
  for (const f of files) { const a = document.createElement("a"); a.href = URL.createObjectURL(f); a.download = f.name; document.body.appendChild(a); a.click(); a.remove(); await new Promise(r => setTimeout(r, 300)); }
  h.toast("Folien werden heruntergeladen.");
}
const SLIDE_SCHEMA = { type: "object", additionalProperties: false, required: ["name", "slides"], properties: {
  name: { type: "string" },
  slides: { type: "array", items: { type: "object", additionalProperties: false, required: ["layout", "title", "body"], properties: {
    layout: { type: "string", enum: ["titel", "text", "liste", "zitat", "cta"] }, title: { type: "string" }, body: { type: "string" } } } } } };
async function aiCarousel(topic) {
  const st = h.settings();
  const r = await h.ask("Erstelle ein Instagram-Karussell genau nach meinem Master-Prompt (Stimme Teil 3, verbotene Wörter Teil 4, Hook-Liste Teil 9 prüfen) mit höchstens 5 Folien (Sevda will nie mehr als 5 Seiten: Cover, höchstens 3 Inhaltsfolien, Schlussfolie). Folie 1 ist der Cover-Hook.\n" +
    "Folie 1: layout titel, starker Titel (höchstens 8 Wörter), kurzer Untertitel. Mittlere Folien: text oder liste (bei liste: ein Punkt pro Zeile im body, höchstens 4 Punkte), je höchstens 40 Wörter. Optional eine zitat-Folie. Letzte Folie: layout cta mit Handlungsaufforderung (speichern, teilen, folgen).\n" +
    `${st.taboo ? "Zusätzlich NIEMALS verwenden: " + st.taboo.split("\n").filter(Boolean).join(", ") : ""}\n\nThema oder Inhalt:\n<inhalt>\n${topic}\n</inhalt>\nGib auch einen kurzen Namen für das Karussell an.`, SLIDE_SCHEMA);
  const sl = r.slides || []; // höchstens 5 Seiten (Sevda, 29.12.)
  await newCarousel(sl.length > 5 ? [sl[0], ...sl.slice(1, -1).slice(0, 3), sl[sl.length - 1]] : sl, r.name);
}
async function aiCarouselClick() {
  const t = $("carTopic").value.trim(); if (!t) { h.toast("Schreib zuerst ein Thema in das Feld."); return; }
  const b = $("carAiBtn"); b.disabled = true; b.textContent = "Claude schreibt …";
  try { await aiCarousel(t); } catch (e) { h.toast(e.message, 7000); }
  b.disabled = false; b.textContent = "✨ Mit Claude erstellen";
}
export async function carouselFromReel(name, transcript) {
  if (!h.settings().hasApiKey) {
    const parts = transcript.split(/(?<=[.!?])\s+/).filter(Boolean);
    const slides = [{ layout: "titel", title: name, body: "" }, ...parts.slice(0, 3).map(p => ({ layout: "text", title: "", body: p })), { layout: "cta", title: "Speicher dir das!", body: "Und folge mir für mehr." }];
    await newCarousel(slides, name); h.toast("Karussell aus dem Gesagten angelegt. Mit Claude-Schlüssel wird es schöner formuliert.", 6000); return;
  }
  h.toast("Claude macht aus deinem Reel ein Karussell …", 6000);
  await aiCarousel(`Mach aus diesem Reel-Text ein Karussell:\n${transcript}`);
}

// ------------------------------------------------------------ Planer
let shareFiles = null, shareTok = 0;
async function prepareShare(ref, media) {
  shareFiles = null; const b = $("peShare"), tok = ++shareTok;
  b.classList.remove("hidden"); b.disabled = true; b.textContent = "Wird vorbereitet …";
  let files = null;
  try {
    if (media && media.length) {
      files = [];
      for (const m of media) { const blob = await h.getBlob(m.key); if (blob) files.push(new File([blob], m.name || "beitrag", { type: blob.type || m.type })); }
      if (!files.length) files = null;
    } else if (ref && ref.startsWith("car:")) { const cc = (await cars()).find(x => x.id === ref.slice(4)); if (cc) files = await carFiles(cc); }
    else if (ref && !ref.startsWith("tr:")) {
      const blob = await h.getBlob(ref + ":reel");
      if (blob) files = [new File([blob], "reel." + (blob.type.includes("webm") ? "webm" : "mp4"), { type: blob.type })];
    }
  } catch {}
  if (tok !== shareTok) return;
  shareFiles = files;
  b.disabled = !shareFiles; b.textContent = shareFiles ? "📲 Veröffentlichen" : ref && !ref.startsWith("car:") ? "Reel zuerst fertig machen (Schritt 7)" : "Erst Video oder Bild hinzufügen";
}
async function shareToInstagram() {
  if (!shareFiles) return;
  const f = shareFiles, isCar = $("peKind").value === "Karussell" || f.length > 1 || (f[0] && f[0].type.startsWith("image"));
  openPublish({ title: $("peTitle").value || "Dein Beitrag", caption: $("peNote").value || "", kind: isCar ? "carousel" : "reel", files: async () => f });
}
// Text & Cover auf ein eigenes Bild (statt Canva). Das Original bleibt gespeichert, damit man später neu anfangen kann.
async function editImageText(k) {
  const m = curMedia[k]; if (!m) return;
  const src = await h.getBlob(m.orig || m.key); if (!src) { h.toast("Das Bild wurde nicht gefunden."); return; }
  const p = PLAN.find(x => x.date === editOrig);
  const hook = editHook || (p && p.hook) || $("peTitle").value || "", onscreen = (p && p.onscreen) || "";
  const r = await openImageText({ blob: src, hook, onscreen, toast: h.toast }); if (!r || !r.blob) return;
  const key = `plan:${editId}:${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`;
  await h.putBlob(key, r.blob);
  const item = { key, name: r.cover ? "cover.jpg" : "bild-mit-text.jpg", type: "image/jpeg", size: r.blob.size, orig: m.orig || m.key };
  if (r.add) { const ok = key + ":orig"; await h.putBlob(ok, src); item.orig = ok; curMedia.splice(r.cover ? k : k + 1, 0, item); }
  else { if (m.orig) await h.delBlob(m.key); curMedia[k] = item; }
  drawMedia(); await persistMedia();
  h.toast(r.add ? (r.cover ? "Cover ist jetzt das erste Bild." : "Bild mit Text ist dazugekommen.") : "Bild mit Text ist gespeichert. Jetzt „Veröffentlichen“.", 5000);
}
// Eigenes Material (Video/Bild) direkt am Planer-Eintrag
let curMedia = [];
function drawMedia() {
  const box = $("peMedia"); box.innerHTML = "";
  curMedia.forEach((m, k) => {
    const d = document.createElement("div"); d.className = "pem";
    const isImg = (m.type || "").startsWith("image");
    d.innerHTML = `<span>${isImg ? "🖼" : "🎬"} </span><b></b><small>${(m.size / 1048576).toFixed(1).replace(".", ",")} MB</small>${isImg ? `<button class="small pet">✏️ Text & Cover</button>` : ""}<button class="ghost small pex">✕</button>`;
    d.querySelector("b").textContent = m.name;
    d.querySelector(".pex").onclick = async () => { await h.delBlob(m.key); if (m.orig) await h.delBlob(m.orig); curMedia.splice(k, 1); drawMedia(); await persistMedia(); };
    if (isImg) d.querySelector(".pet").onclick = () => editImageText(k);
    box.appendChild(d);
  });
  $("peMediaInfo").textContent = curMedia.length ? "" : "Noch nichts hinzugefügt.";
}
async function persistMedia() {
  const list = await plan(), e = list.find(x => x.id === editId);
  if (e) { e.media = curMedia; if (curMedia.length && e.status === "Idee") { e.status = "Fertig"; $("peStatus").value = "Fertig"; } await savePlan(list); drawMonth(); }
  prepareShare($("peRef").value, curMedia);
}
async function addMedia(files) {
  if (!files || !files.length) return;
  if (!editId) { await saveEntry(true); }
  $("peMediaInfo").textContent = "Wird gespeichert …";
  for (const f of files) {
    const key = `plan:${editId}:${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`;
    await h.putBlob(key, f);
    curMedia.push({ key, name: f.name || (f.type.startsWith("video") ? "video.mp4" : "bild.jpg"), type: f.type, size: f.size });
  }
  drawMedia(); await persistMedia(); h.toast("Gespeichert. Tippe jetzt auf „Veröffentlichen“.", 5000);
}
// Schon gepostet
async function postedLines() {
  const own = String((await h.kvGet("posted")) || "").split("\n").map(x => x.trim()).filter(Boolean);
  const done = (await plan()).filter(e => e.status === "Gepostet").map(e => ({ id: e.id, t: [e.title, e.hook].filter(Boolean).join(" ") }));
  return [...own.map(t => ({ id: null, t })), ...done];
}
function dupOf(e, posted) {
  if (e.status === "Gepostet") return null;
  if (e.id === "rp2-2026-12-27") return null; // Sevdas Post für heute (Teil 8, Beispiel 1) steht schon vorab in der Hook-Liste
  const me = [e.title, e.hook].filter(Boolean).join(" ");
  const hit = posted.find(p => p.id !== e.id && similar(me, p.t));
  return hit ? hit.t : null;
}
async function savePosted() {
  await h.kvPut("posted", $("postedList").value);
  await drawMonth();
  const posted = await postedLines(), d = (await plan()).filter(e => e.date && dupOf(e, posted));
  $("postedInfo").textContent = d.length ? `⚠ ${d.length} geplante Beiträge ähneln etwas schon Gepostetem. Sie sind im Kalender markiert.` : "✓ Nichts doppelt.";
}
// Fertige Planung einspielen
async function loadReady(silent) {
  const st = h.settings(); let have = await cars(), list = await plan(); let addC = 0, addP = 0;
  // Sevdas Feed-Inventar einmal in „Schon gepostet“ übernehmen
  if (!(await h.kvGet("postedV1"))) {
    const own = String((await h.kvGet("posted")) || "").split("\n").map(x => x.trim()).filter(Boolean);
    const all = [...own, ...POSTED_HOOKS.split("\n").filter(x => !own.includes(x))];
    await h.kvPut("posted", all.join("\n")); await h.kvPut("postedV1", true);
  }
  // Alte erste Fassung (bis 10.1.) ersetzen, außer Sevda hat schon Material hinzugefügt oder gepostet
  if (!(await h.kvGet("planV2"))) {
    list = list.filter(e => !(e.id.startsWith("rp-") && !(e.media && e.media.length) && e.status !== "Gepostet"));
    const used = new Set(list.map(e => e.ref).filter(Boolean));
    have = have.filter(c => !(c.id.startsWith("ready-") && !used.has("car:" + c.id)));
  }
  // Neue Fassung der Inhalte (Kundinnenstimmen, Namensgeschichte, Kakao ohne Termin): unbenutzte Einträge frisch einspielen
  if (((await h.kvGet("planVer")) || 0) < 4) {
    list = list.filter(e => !(e.id.startsWith("rp2-") && !(e.media && e.media.length) && e.status !== "Gepostet"));
    const keep = new Set(list.map(e => e.ref).filter(Boolean));
    have = have.filter(c => !(c.id.startsWith("r2-") && !keep.has("car:" + c.id)));
  }
  // 29.12.: Sevda will höchstens 5 Seiten pro Karussell. Die fertigen Karussells bekommen die zusammengefassten Texte (Look bleibt).
  if (((await h.kvGet("planVer")) || 0) < 23) {
    for (const x of have) { const c = CAROUSELS.find(y => y.id === x.id); if (c) { x.slides = c.slides.map(s => ({ ...s })); x.name = c.name; } }
  }
  for (const c of CAROUSELS) {
    if (have.some(x => x.id === c.id)) continue;
    const tt = THEMES.find(x => x.id === c.theme) || THEMES[0];
    have.push({ id: c.id, name: c.name, created: Date.now() - addC, handle: st.handle || "", numbers: true, ready: true,
      theme: { ...tt, font: tt.font || st.font || "Montserrat" }, slides: c.slides.map(x => ({ ...x })) }); addC++;
  }
  // 27.12.2026: Neuer Plan ab 27.12. (Master-Prompt, Sevdas Maßstab). Alte, noch nicht gepostete Plan-Beiträge kommen ins Archiv
  // (kv „planArchive“, zurückholbar). Gepostete bleiben. Beiträge mit Sevdas Videos/Bildern bleiben als eigene Einträge stehen.
  if (((await h.kvGet("planVer")) || 0) < 16) {
    const arch = (await h.kvGet("planArchive")) || [], keep = [];
    for (const e of list) {
      if (!/^(rp2?|ready)-/.test(e.id)) { keep.push(e); continue; }
      if (e.status === "Gepostet") { if (e.date >= PLAN_FROM) e.id = "done-" + e.id; keep.push(e); continue; }
      if (e.media && e.media.length) { keep.push({ ...e, id: "alt-" + e.id, title: "(alter Plan) " + e.title }); continue; }
      arch.push({ ...e, archived: Date.now() });
    }
    await h.kvPut("planArchive", arch); list = keep;
    for (const id of ["r2-zyklus", "r2-neinsaetze", "r2-fruehling"]) {
      const c = CAROUSELS.find(x => x.id === id), k = have.find(x => x.id === id);
      if (c && k) k.slides = c.slides.map(x => ({ ...x }));
    }
  }
  const posted = await postedLines();
  for (const p of PLAN) {
    const id = "rp2-" + p.date; if (p.date < PLAN_FROM || DROPPED.has(p.date) || list.some(x => x.id === id)) continue;
    const c = p.car && CAROUSELS.find(x => x.id === p.car);
    list.push({ id, date: p.date, time: p.time || postingTime(p.date), title: p.title, kind: p.kind, status: c ? "Fertig" : "Idee", goal: p.goal, hook: p.hook || "", week: p.week,
      how: planHow(p), note: planCaption(p, st.captionEnd, tagsFor(st)), ref: c ? "car:" + c.id : "", media: [] }); addP++;
  }
  // 27.12. (2): Captions nachgeschärft (immer „du“, Lymphe, fließend), 1.1. neu um 10:00. Heute (27.12.) bleibt, wie er ist.
  // 28.12. abends: Sevda hat den Montags-Post nicht gepostet. Er rückt auf Mi 30.12. (passt noch zu den freien Tagen),
  // der alte 30.12.-Beitrag (Zyklus, Thema kommt Ende Januar wieder) geht ins Archiv. Medien wandern mit.
  if (((await h.kvGet("planVer")) || 0) < 21) {
    const arch = (await h.kvGet("planArchive")) || [];
    const m28 = list.find(e => e.id === "rp2-2026-12-28"), m30 = list.find(e => e.id === "rp2-2026-12-30");
    if (m28 && m28.status !== "Gepostet" && (!m30 || m30.status !== "Gepostet")) {
      if (m30) { arch.push({ ...m30, id: "alt-rp2-2026-12-30", archived: Date.now() }); m30.media = (m28.media || []).slice(); m30.status = "Idee"; }
      arch.push({ ...m28, media: [], archived: Date.now() });
      list = list.filter(e => e !== m28);
      await h.kvPut("planArchive", arch);
    }
  }
  // 28.12.: Abgleich mit Sevdas Feed: 6 Beiträge neu (7.1., 9.1., 21.1., 5.2., 16.2., 26.2.), 27.12. ist gepostet.
  // 28.12. spät (22): In jeder Caption steht jetzt die eigene, abgestimmte Behandlung, auch am 29.12.
  // 29.12. (24): Sevdas eigene Fassung für den 29.12., erzählte statt erklärte Liege-Sätze in allen Captions.
  if (((await h.kvGet("planVer")) || 0) < 24) {
    for (const e of list) {
      if (e.id === "rp2-2026-12-27") { e.status = "Gepostet"; continue; }
      if (!/^rp2-/.test(e.id) || e.status === "Gepostet") continue;
      const p = PLAN.find(x => "rp2-" + x.date === e.id); if (!p) continue;
      e.note = planCaption(p, st.captionEnd, tagsFor(st)); e.how = planHow(p); e.hook = p.hook || ""; e.title = p.title; e.kind = p.kind;
      if (!e.ref || e.ref.startsWith("car:")) e.ref = p.car ? "car:" + p.car : "";
      if (p.car && e.status === "Idee") e.status = "Fertig";
      if (!p.car && e.status === "Fertig" && !(e.media && e.media.length)) e.status = "Idee";
      if (p.time) e.time = p.time;
    }
  }
  // 27.12. (3): Alte Einträge (alter Plan mit Material, alte Gepostete, Kakao/Rauhnächte) waren beim Nachrücken in den neuen Plan gerutscht.
  // Sie kommen ins Archiv (Videos/Bilder bleiben gespeichert). Neue Plan-Einträge stehen wieder auf ihrem eigenen Tag.
  if (((await h.kvGet("planVer")) || 0) < 18) {
    const arch = (await h.kvGet("planArchive")) || [], own = String((await h.kvGet("posted")) || "").split("\n").map(x => x.trim()).filter(Boolean);
    const old = (e) => /^(alt|done)-|^(rp|ready)-/.test(e.id) || (!/^rp2-/.test(e.id) && /kakao|rauhn/i.test([e.title, e.hook, e.note].join(" ")));
    const keep = [];
    for (const e of list) {
      if (/^rp2-/.test(e.id) || e.date < PLAN_FROM || !old(e)) { keep.push(e); continue; }
      if (e.status === "Gepostet" && e.hook && !own.includes(e.hook)) own.push(e.hook);
      arch.push({ ...e, archived: Date.now() });
    }
    for (const e of keep) if (/^rp2-/.test(e.id) && e.status !== "Gepostet" && e.id.slice(4) >= PLAN_FROM) { e.date = e.id.slice(4); delete e.orig; }
    list = keep; await h.kvPut("planArchive", arch); await h.kvPut("posted", own.join("\n"));
  }
  // Fassung 5 (13.12.): Captions im Aufbau von Sevdas echten Captions, Keywords je Thema. Noch nicht gepostete Einträge bekommen die neue Caption.
  if (((await h.kvGet("planVer")) || 0) < 14) { // 16.12.: Sevda will ALLE Plan-Captions ab Tag 1 im Oséa-Ton, auch bearbeitete und „Gepostet“. Keine alten behalten.
    for (const e of list) {
      const p = PLAN.find(x => x.date === (e.orig || e.date));
      if (!p || !(/^(rp2?|ready)-/.test(e.id) || e.title === p.title)) continue;
      if (e.status === "Gepostet") e.status = p.car ? "Fertig" : "Idee"; // Sevda hat aus der App noch nichts gepostet
      if (p) { e.note = planCaption(p, st.captionEnd, tagsFor(st)); e.how = planHow(p); }
    }
  }
  // 17.12.: Rücken-Post hat Sevda schon woanders gepostet -> raus und in „Schon gepostet“. Kakao ohne Werbung, neue Test-Caption 18.12.
  if (((await h.kvGet("planVer")) || 0) < 13) {
    const ow = (e) => e.orig || e.date;
    const gone = list.filter(e => DROPPED.has(ow(e)) && /^(rp2?|ready)-/.test(e.id) && !(e.media && e.media.length));
    list = list.filter(e => !gone.includes(e));
    const own = String((await h.kvGet("posted")) || "").split("\n").map(x => x.trim()).filter(Boolean);
    for (const d of DROPPED) { const p = PLAN.find(x => x.date === d); if (p && p.hook && !own.includes(p.hook)) own.push(p.hook); }
    await h.kvPut("posted", own.join("\n"));
    for (const e of list) {
      const p = PLAN.find(x => x.date === ow(e));
      if (!p || !["2026-12-16", "2026-12-18"].includes(p.date) || !(/^(rp2?|ready)-/.test(e.id) || e.title === p.title)) continue;
      e.note = planCaption(p, st.captionEnd, tagsFor(st)); e.how = planHow(p); e.goal = p.goal;
    }
  }
  await h.kvPut("carousels", have); await savePlan(list); await h.kvPut("planV2", true); await h.kvPut("planV3", true); await h.kvPut("planVer", 24);
  if (!silent) { const first = new Date(PLAN[0].date); month = new Date(first.getFullYear(), first.getMonth(), 1); }
  await drawMonth();
  const dups = list.filter(e => e.id.startsWith("rp2-") && dupOf(e, posted)).length;
  if (!silent || addP) h.toast(addP ? `Fertig: ${addP} Beiträge bis Ende Februar eingetragen, ${addC} Karussells fertig gestaltet.${dups ? ` ⚠ ${dups} ähneln schon Gepostetem.` : " Nichts doppelt mit deinem Feed."}` : "Die fertige Planung ist schon komplett da.", 7000);
}
const KINDS = ["Reel", "Karussell", "Story", "Live", "Post"];
const STATES = ["Idee", "In Arbeit", "Fertig", "Gepostet"];
const plan = async () => (await h.kvGet("plan")) || [];
const savePlan = (list) => h.kvPut("plan", list);
let month = null, editId = null;
const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

export async function openPlanner(prefill) {
  h.show("plan");
  if (!month) { const d = new Date(); month = new Date(d.getFullYear(), d.getMonth(), 1); }
  if (((await h.kvGet("planVer")) || 0) < 24) await loadReady(true);
  await catchUp();
  $("postedList").value = (await h.kvGet("posted")) || "";
  await drawMonth();
  if (prefill) editEntry(null, prefill); else $("planForm").classList.add("hidden");
}
// Verpasste Beiträge rutschen nach hinten: Nicht gepostete Plan-Beiträge, deren Tag vorbei ist, bekommen den nächsten freien Tag.
// Alle folgenden verschiebbaren Beiträge rücken in derselben Reihenfolge nach. Tag-gebundene Beiträge (FIXED_DATES) bleiben, wo sie sind.
// 27.12.: Caption-Feld zeigt immer den ganzen Text bis zum Schlussblock (vorher nur 8 Zeilen sichtbar)
function growNote() {
  const t = $("peNote"); if (!t) return;
  if (!t.dataset.grow) { t.dataset.grow = "1"; t.addEventListener("input", growNote); }
  requestAnimationFrame(() => { t.style.height = "auto"; t.style.height = Math.max(200, t.scrollHeight + 6) + "px"; });
}
async function catchUp(force = false) {
  const list = await plan(), today = iso(new Date());
  const origOf = (e) => e.orig || (PLAN.some(p => p.date === e.date && (e.id === "rp2-" + p.date || e.title === p.title)) ? e.date : "");
  const isPlan = (e) => !!origOf(e);
  const movable = list.filter(e => /^rp2-/.test(e.id) && isPlan(e) && !FIXED_DATES.has(origOf(e)) && e.status !== "Gepostet").sort((a, b) => a.date.localeCompare(b.date));
  if (!force && !movable.some(e => e.date < today)) return;
  const blocked = new Set(list.filter(e => /^rp2-/.test(e.id) && isPlan(e) && FIXED_DATES.has(origOf(e)) && e.date >= today).map(e => e.date));
  const d = new Date(); d.setHours(12, 0, 0, 0); let moved = 0;
  const from = force ? 0 : movable.findIndex(e => e.date < today);
  for (const e of movable.slice(from)) {
    while (blocked.has(iso(d))) d.setDate(d.getDate() + 1);
    const nd = iso(d); if (!e.orig) e.orig = origOf(e);
    if (e.date < today) moved++;
    e.date = nd; d.setDate(d.getDate() + 1);
  }
  await savePlan(list);
  if (moved) h.toast(`${moved} ${moved === 1 ? "Beitrag war" : "Beiträge waren"} noch offen und ${moved === 1 ? "ist" : "sind"} nach hinten gerutscht. Feiertage und Abende bleiben an ihrem Tag.`, 8000);
}
async function drawMonth() {
  const list = await plan(), grid = $("planGrid"), posted = await postedLines();
  $("planMonth").textContent = month.toLocaleDateString("de-DE", { month: "long", year: "numeric" });
  const hasReady = list.some(e => e.id.startsWith("rp2-"));
  const mk = iso(month).slice(0, 7), wks = PLAN_WEEKS.map((w, i) => { const d = new Date(2026, 11, 14 + i * 7), e = new Date(2026, 11, 20 + i * 7); return { w, from: d, on: iso(d).slice(0, 7) === mk || iso(e).slice(0, 7) === mk }; }).filter(x => x.on);
  $("planReady").innerHTML = hasReady ? `<div class="eyebrow">Dein roter Faden bis 28. Februar</div><div class="pweeks">${wks.map(x => `<span>${esc(x.w.replace(/^Woche \d+ · /, ""))} <small>ab ${x.from.getDate()}.${x.from.getMonth() + 1}.</small></span>`).join("")}</div>
    <p class="hint">Jede Woche: neue Frauen erreichen (Reichweite), Vertrauen schenken (Wissen, Studio), Nähe zeigen (du als Mensch), am Ende eine sanfte Einladung. Karussells sind fertig gestaltet. Bei Reels steht, was du filmst.</p>` : "";
  grid.innerHTML = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"].map(d => `<div class="dow">${d}</div>`).join("");
  const first = (month.getDay() + 6) % 7, days = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate(), today = iso(new Date());
  for (let i = 0; i < first; i++) grid.insertAdjacentHTML("beforeend", `<div class="day empty"></div>`);
  for (let d = 1; d <= days; d++) {
    const date = iso(new Date(month.getFullYear(), month.getMonth(), d));
    const cell = document.createElement("div"); cell.className = "day" + (date === today ? " today" : "");
    cell.innerHTML = `<span class="num">${d}</span>`;
    for (const e of list.filter(x => x.date === date).sort((a, b) => (a.time || "").localeCompare(b.time || ""))) {
      const t = document.createElement("div"), dup = dupOf(e, posted); t.className = "pe st-" + STATES.indexOf(e.status) + (dup ? " dup" : "");
      t.textContent = (dup ? "⚠ " : "") + ({ Reel: "🎬 ", Karussell: "▦ ", Post: "▢ ", Story: "◯ " }[e.kind] || "") + (e.title || e.kind);
      if (dup) t.title = "Ähnlich wie schon gepostet: " + dup;
      t.onclick = (ev) => { ev.stopPropagation(); editEntry(e.id); }; cell.appendChild(t);
    }
    cell.onclick = () => editEntry(null, { date });
    grid.appendChild(cell);
  }
  // Ideen ohne Datum + Übersicht
  const ideas = list.filter(x => !x.date), ib = $("planIdeas"); ib.innerHTML = ideas.length ? "" : `<p class="hint">Keine offenen Ideen.</p>`;
  for (const e of ideas) { const d = document.createElement("div"); d.className = "item"; d.innerHTML = `<b></b><span class="tag">${esc(e.kind)}</span>`; d.querySelector("b").textContent = e.title || "(ohne Titel)"; d.onclick = () => editEntry(e.id); ib.appendChild(d); }
  const now = new Date(), wk = new Date(now); wk.setDate(now.getDate() + 7);
  const next = list.filter(x => x.date && x.date >= iso(now) && x.date <= iso(wk));
  $("planStats").textContent = `Nächste 7 Tage: ${next.length} geplant · ${next.filter(x => x.status === "Fertig").length} fertig · ${list.filter(x => x.status === "Gepostet").length} insgesamt gepostet`;
}
async function editEntry(id, pre) {
  const list = await plan(); const e = id ? list.find(x => x.id === id) : { id: null, date: "", time: postingTime(""), title: "", kind: "Reel", status: "Idee", note: "", ref: "", ...(pre || {}) };
  editHow = e.how || ""; editGoal = e.goal || ""; editHook = e.hook || "";
  $("peHow").classList.toggle("hidden", !editHow);
  $("peHow").innerHTML = editHow ? `<div class="eyebrow">Dein Fahrplan für diesen Beitrag</div>` + esc(editHow).replace(/^(Ziel|Hook|Text im Bild|So machst du es):/gm, "<b>$1:</b>").replace(/\n/g, "<br>") : "";
  const dup = dupOf(e, await postedLines()); $("peDup").classList.toggle("hidden", !dup); $("peDup").textContent = dup ? `⚠ Ähnlich wie schon gepostet: „${dup}“. Vielleicht ein anderes Thema nehmen?` : "";
  curMedia = (e.media || []).slice(); drawMedia();
  editId = e.id; $("planForm").classList.remove("hidden");
  $("peDate").value = e.date || ""; $("peTime").value = e.time || ""; $("peTitle").value = e.title || "";
  $("peKind").innerHTML = KINDS.map(k => `<option>${k}</option>`).join(""); $("peKind").value = e.kind;
  $("peStatus").innerHTML = STATES.map(k => `<option>${k}</option>`).join(""); $("peStatus").value = e.status;
  $("peNote").value = e.note || ""; $("peRef").value = e.ref || ""; growNote();
  editOrig = e.orig || e.date || ""; $("peFresh").classList.toggle("hidden", !PLAN.some(x => x.date === editOrig));
  $("peOpen").classList.toggle("hidden", !e.ref); $("peDel").classList.toggle("hidden", !id);
  prepareShare(e.ref, curMedia); showSlides(e.ref);
  $("planForm").scrollIntoView({ behavior: "smooth", block: "nearest" });
}
let editHow = "", editGoal = "", editHook = "", editOrig = "";
// 28.12.: Bei Karussells stehen die Texte aller Seiten direkt im Beitrag, zum Lesen und Kopieren.
let slideText = "", slidePages = [];
async function showSlides(ref) {
  const box = $("peSlides"); slideText = "";
  const c = ref && ref.startsWith("car:") ? (await cars()).find(x => x.id === ref.slice(4)) : null;
  if (!c || !(c.slides || []).length) { box.classList.add("hidden"); box.innerHTML = ""; return; }
  const clean = (s) => String(s || "").replace(/\*/g, "").trim();
  const pages = c.slides.map((s, i) => `Seite ${i + 1}:\n` + [clean(s.title), clean(s.body)].filter(Boolean).join("\n"));
  slideText = pages.join("\n\n");
  slidePages = pages.map(p => p.replace(/^Seite \d+:\n/, ""));
  box.innerHTML = `<div class="eyebrow">Texte der Karussell-Seiten (${c.slides.length} Seiten) · die Caption darunter gehört zu diesem Karussell</div>` +
    pages.map((p, i) => `<div style="margin:8px 0">` + esc(p).replace(/^(Seite \d+:)/, "<b>$1</b>").replace(/\n/g, "<br>") + ` <button class="ghost" type="button" style="padding:2px 10px;font-size:13px" onclick="App.copySlides(${i})">kopieren</button></div>`).join("") +
    `<div class="row wrap" style="margin-top:10px"><button class="ghost" type="button" onclick="App.copySlides()">Alle Seitentexte kopieren</button><button class="ghost" type="button" onclick="document.getElementById('peOpen').click()">Im Karussell-Studio öffnen</button></div>`;
  box.classList.remove("hidden");
}
function copySlides(i) {
  const one = Number.isInteger(i), txt = one ? slidePages[i] : slideText;
  const done = () => h.toast(one ? `Text von Seite ${i + 1} kopiert.` : "Alle Seitentexte kopiert.");
  try { navigator.clipboard.writeText(txt).then(done, done); } catch { done(); }
}
// Neueste fertige Caption (nach Sevdas Ton-Regeln) für das Datum dieses Beitrags einsetzen
function freshCaption() {
  const p = PLAN.find(x => x.date === editOrig); if (!p) { h.toast("Für diesen Tag gibt es keine fertige Caption."); return; }
  const st = h.settings(); $("peNote").value = planCaption(p, st.captionEnd, tagsFor(st)); growNote(); editHow = planHow(p);
  $("peHow").classList.remove("hidden");
  $("peHow").innerHTML = `<div class="eyebrow">Dein Fahrplan für diesen Beitrag</div>` + esc(editHow).replace(/^(Ziel|Hook|Text im Bild|So machst du es):/gm, "<b>$1:</b>").replace(/\n/g, "<br>");
  h.toast("Neue Caption eingesetzt. Tipp auf Speichern, damit sie bleibt.", 6000);
}
async function saveEntry(keepOpen) {
  const list = await plan();
  const e = { id: editId || uid(), date: $("peDate").value, time: $("peTime").value, title: $("peTitle").value.trim(), kind: $("peKind").value, status: $("peStatus").value, note: $("peNote").value, ref: $("peRef").value,
    how: editHow, goal: editGoal, hook: editHook, media: curMedia, ...(editOrig && editId && editOrig !== $("peDate").value ? { orig: editOrig } : {}) };
  const i = list.findIndex(x => x.id === e.id); if (i >= 0) list[i] = e; else list.push(e);
  await savePlan(list); editId = e.id; $("peDel").classList.remove("hidden");
  if (keepOpen === true) { drawMonth(); return; }
  if (e.date) { const d = new Date(e.date); month = new Date(d.getFullYear(), d.getMonth(), 1); }
  await drawMonth(); $("planForm").classList.add("hidden"); h.toast("Im Planer gespeichert.");
}
async function fillWeek() {
  const { WEEK } = await import("./profil.js");
  const list = await plan(); let added = 0;
  for (let k = 0; k < 7; k++) {
    const d = new Date(); d.setDate(d.getDate() + k); const date = iso(d);
    const r = WEEK.find(x => x.day === d.getDay()); if (!r) continue;
    if (list.some(e => e.date === date && e.title === r.title)) continue;
    list.push({ id: uid(), date, time: postingTime(date), title: r.title, kind: r.kind, status: "Idee", note: "", ref: "" }); added++;
  }
  await savePlan(list); drawMonth(); h.toast(added ? `${added} Termine für die nächsten 7 Tage eingetragen. Stories täglich 18–20 Uhr nicht vergessen.` : "Die nächsten 7 Tage sind schon eingetragen.", 6000);
}
async function delEntry() { if (!editId) return; for (const m of curMedia) await h.delBlob(m.key); curMedia = []; await savePlan((await plan()).filter(x => x.id !== editId)); $("planForm").classList.add("hidden"); drawMonth(); }
function icsFor(entries) {
  const pad = (s) => s.replace(/[,;\\]/g, m => "\\" + m).replace(/\n/g, "\\n");
  const ev = entries.filter(e => e.date).map(e => {
    const dt = e.date.replace(/-/g, "") + "T" + (e.time || "09:00").replace(":", "") + "00";
    return ["BEGIN:VEVENT", `UID:${e.id}@osea-cutter`, `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").slice(0, 15)}Z`, `DTSTART:${dt}`, "DURATION:PT30M",
      `SUMMARY:${pad(e.kind + ": " + (e.title || ""))}`, `DESCRIPTION:${pad(e.note || "")}`, "BEGIN:VALARM", "TRIGGER:-PT30M", "ACTION:DISPLAY", "DESCRIPTION:Posten", "END:VALARM", "END:VEVENT"].join("\r\n");
  });
  return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Osea Creator Club//DE", ...ev, "END:VCALENDAR"].join("\r\n");
}
async function icsDownload(all) {
  const list = await plan(); const entries = all ? list.filter(e => e.date && e.status !== "Gepostet" && e.date >= iso(new Date())) : list.filter(e => e.id === editId);
  if (!entries.length) { h.toast(all ? "Keine kommenden Termine." : "Speichere den Eintrag zuerst mit Datum."); return; }
  const f = new File([icsFor(entries)], all ? "osea-planer.ics" : "post.ics", { type: "text/calendar" });
  const a = document.createElement("a"); a.href = URL.createObjectURL(f); a.download = f.name; document.body.appendChild(a); a.click(); a.remove();
}
async function aiIdeas() {
  if (!h.settings().hasApiKey) {
    const t = $("planTopic").value.trim();
    if (!t) { h.toast("Schreib ein Thema in das Feld daneben, z. B. Selbstwert."); return; }
    const list = await plan(), kinds = ["Reel", "Karussell", "Reel", "Story"];
    h.hookIdeas(t, 8).forEach((title, i) => list.push({ id: uid(), date: "", time: "", title, kind: kinds[i % 4], status: "Idee", note: "", ref: "" }));
    await savePlan(list); drawMonth(); h.toast("8 Ideen im Ideen-Speicher."); return;
  }
  const b = $("planAiBtn"); b.disabled = true; b.textContent = "Claude denkt nach …";
  try {
    const st = h.settings();
    const r = await h.ask("Schlage 10 Content-Ideen für Instagram vor, genau nach meinem Master-Prompt: neue Blickwinkel, Pflicht-Check gegen die Hook-Liste in Teil 9 und die belegten Themenfelder in Teil 6. Mische Formate (Reel, Karussell, Story). Jede Idee: kurzer Titel (höchstens 10 Wörter) und als note der Cover-Hook plus ein Satz, worum es geht.\n" +
      `${st.taboo ? "Zusätzlich NIEMALS verwenden: " + st.taboo.split("\n").filter(Boolean).join(", ") : ""}\n` + ($("planTopic").value.trim() ? `Schwerpunkt: ${$("planTopic").value.trim()}\n` : ""),
      { type: "object", additionalProperties: false, required: ["ideas"], properties: { ideas: { type: "array", items: { type: "object", additionalProperties: false, required: ["title", "kind", "note"], properties: { title: { type: "string" }, kind: { type: "string", enum: ["Reel", "Karussell", "Story"] }, note: { type: "string" } } } } } });
    const list = await plan(); for (const i of r.ideas) list.push({ id: uid(), date: "", time: "", title: i.title, kind: i.kind, status: "Idee", note: i.note, ref: "" });
    await savePlan(list); drawMonth(); h.toast(`${r.ideas.length} Ideen im Ideen-Speicher.`);
  } catch (e) { h.toast(e.message, 7000); }
  b.disabled = false; b.textContent = "✨ Ideen von Claude";
}
function bindPlanner() {
  $("planPrev").onclick = () => { month = new Date(month.getFullYear(), month.getMonth() - 1, 1); drawMonth(); };
  $("planNext").onclick = () => { month = new Date(month.getFullYear(), month.getMonth() + 1, 1); drawMonth(); };
  $("peFile").onchange = (ev) => { const f = [...ev.target.files]; ev.target.value = ""; addMedia(f); };
  $("peOpen").onclick = async () => { const ref = $("peRef").value; if (ref.startsWith("car:")) openCar(ref.slice(4)); else if (ref.startsWith("tr:")) window.App.openTr(ref.slice(3)); else if (ref) h.openProject(ref); };
}

export function initStudio(helpers) {
  h = helpers; bindCarousel(); bindPlanner();
  Object.assign(window.App, {
    openCarousels, newCarousel: () => newCarousel(), slideOp, exportCarousel, publishCarousel, aiCarouselClick,
    openPlanner: () => openPlanner(), freshCaption, fillWeek, loadReady: () => loadReady(false), savePosted, shareToInstagram, copySlides, saveEntry, delEntry, icsDownload, aiIdeas, newIdea: () => editEntry(null, { date: "" }),
    planCarousel: () => { saveCar(); openPlanner({ title: car.name, kind: "Karussell", ref: "car:" + car.id, status: "Fertig", date: iso(new Date()) }); },
  });
}

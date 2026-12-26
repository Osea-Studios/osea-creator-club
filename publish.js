// Veröffentlichen: fertiges Reel oder Karussell an Instagram, TikTok oder LinkedIn geben.
// Kostenloser Weg ohne Server: Caption je Plattform kopieren, Datei über das Teilen-Menü des iPads an die App geben.
import { KEYWORDS_TEXT, HASHTAGS_TEXT, CAPTION_END } from "./profil.js";

const esc = (t) => String(t ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const PLAT = {
  instagram: { name: "Instagram", open: "https://www.instagram.com/",
    reel: "Reel: 9:16 (1080 × 1920). Deins passt genau. Bis 3 Minuten, Cover wählst du in Instagram.",
    carousel: "Karussell: bis 20 Bilder, 4:5 oder 1:1. Deine Folien passen.",
    steps: ["Tipp auf „Caption kopieren und teilen“.", "Wähle im Teilen-Menü Instagram, dann Reel oder Beitrag.", "Halte ins Textfeld gedrückt und tipp auf „Einsetzen“. Fertig, oder in Instagram planen."] },
  tiktok: { name: "TikTok", open: "https://www.tiktok.com/",
    reel: "Video: 9:16 (1080 × 1920). Deins passt genau. Die ersten 1–2 Zeilen der Caption sind sichtbar.",
    carousel: "Foto-Beitrag: bis 35 Bilder. Deine Folien gehen als Fotos.",
    steps: ["Tipp auf „Caption kopieren und teilen“.", "Wähle im Teilen-Menü TikTok.", "Text einsetzen, Musik bei Bedarf in TikTok wählen, posten."] },
  linkedin: { name: "LinkedIn", open: "https://www.linkedin.com/feed/",
    reel: "Video: 9:16 geht, wirkt in LinkedIn aber am besten mit sachlichem Text darüber.",
    carousel: "Mehrere Bilder als Beitrag. Sachlicher Text, 2–3 Hashtags.",
    steps: ["Tipp auf „Caption kopieren und teilen“.", "Wähle im Teilen-Menü LinkedIn.", "Text einsetzen und posten."] },
};

const firstSentence = (t) => (String(t).match(/^.*?[.!?](\s|$)/) || [t])[0].trim();
// Caption zerlegen: Absätze ohne Keyword-Zeile, Hashtags und Gruß
function parts(caption) {
  const paras = String(caption || "").split(/\n\s*\n/).map(x => x.trim()).filter(Boolean);
  const isTags = (p) => /^(#\S+\s*)+$/.test(p);
  const isKw = (p) => p === p.toUpperCase() && /[A-ZÄÖÜ]{4}/.test(p) && !/[a-zäöü]/.test(p);
  const isSign = (p) => /^(von herzen|alles liebe)/i.test(p);
  const sign = paras.find(isSign) || "";
  const norm = (t) => t.toLowerCase().replace(/[^a-zäöüß ]/g, "").trim();
  const endN = new Set(String((settingsFn && settingsFn().captionEnd) || CAPTION_END).split(/\n\s*\n/).map(x => x.trim()));
  const body = paras.filter(p => !isTags(p) && !isKw(p) && !isSign(p) && !endN.has(p));
  const hook = body[0] || "";
  return { hook, body: body.slice(1).filter(x => norm(firstSentence(x)) !== norm(hook)), sign };
}
export function captionFor(platform, caption, st = {}) {
  const p = parts(caption);
  if (platform === "instagram") return caption || "";
  if (platform === "tiktok") {
    // Master-Prompt Teil 5: keine Hashtags, Keywords in Großbuchstaben bleiben
    const kw = String(caption || "").split("\n").map(x => x.trim()).filter(x => / · /.test(x) && x === x.toUpperCase()).pop() || "";
    return [p.hook, p.body[0] ? firstSentence(p.body[0]) : "", "Speicher dir das 🤍", kw].filter(Boolean).join("\n\n");
  }
  // LinkedIn: sachlicher, ohne Emojis im Text, wenige Hashtags
  const clean = (t) => t.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]️?/gu, "").replace(/\s+([.,!?])/g, "$1").trim();
  const body = p.body.filter(x => !/kommentier|kommentare|link in (meiner )?bio|speicher dir|schick das/i.test(x)).slice(0, 3).map(clean);
  return [clean(p.hook), ...body,
    "Ich bin Sevda und begleite Frauen in Mainz, die nur noch funktionieren, mit Maderotherapie, Lymphaktivierung und Ritualen zurück in ihren Körper.",
    "Wie schaffst du dir im Alltag Momente, in denen du wirklich abschaltest?"].filter(Boolean).join("\n\n");
}

let toastFn = (m) => console.log(m), settingsFn = () => ({});
export function initPublish(h) { toastFn = h.toast; settingsFn = h.settings; }

function copy(t) {
  try { navigator.clipboard.writeText(t).catch(() => {}); } catch {}
}
export async function openPublish({ files, caption, title, kind = "reel" }) {
  const el = document.createElement("div"); el.className = "pub";
  el.innerHTML = `<div class="pubbox"><button class="ghost small pclose">✕ Schließen</button>
    <div class="eyebrow">Veröffentlichen</div><h2>${esc(title || "Dein Beitrag")} <em>teilen</em></h2>
    <p class="sub" id="pubState">Ich bereite deine Datei vor …</p>
    <div class="row wrap ptabs">${Object.entries(PLAT).map(([k, p], i) => `<button class="chip${i ? "" : " active"}" data-p="${k}">${p.name}</button>`).join("")}</div>
    <div class="pubgrid"><div><div class="pfmt" id="pubFmt"></div><ol class="psteps" id="pubSteps"></ol>
      <div class="row wrap"><button id="pubGo" disabled>Caption kopieren und teilen</button><button class="ghost" id="pubSave" disabled>Nur sichern (Fotos/Dateien)</button></div>
      <a class="btn ghost small" id="pubOpen" target="_blank" rel="noopener">App öffnen</a></div>
      <div><label>Caption für <span id="pubName"></span><textarea id="pubCap" rows="14"></textarea></label><small class="hint" id="pubLen"></small></div></div>
    <p class="hint pnote">Automatisch posten ohne dein Tippen geht nur mit einem eigenen Server und Freischaltungen bei Meta, TikTok und LinkedIn. Darum gibst du den Beitrag hier mit zwei Fingertipps selbst weiter, kostenlos.</p></div>`;
  document.body.appendChild(el);
  const st = settingsFn(), caps = {}; let plat = "instagram", list = null;
  const show = () => {
    const p = PLAT[plat];
    if (caps[plat] == null) caps[plat] = captionFor(plat, caption, st);
    el.querySelector("#pubFmt").textContent = p[kind] || p.reel;
    el.querySelector("#pubSteps").innerHTML = p.steps.map(x => `<li>${esc(x)}</li>`).join("");
    el.querySelector("#pubName").textContent = p.name;
    el.querySelector("#pubCap").value = caps[plat];
    el.querySelector("#pubOpen").href = p.open; el.querySelector("#pubOpen").textContent = `${p.name} öffnen`;
    len();
  };
  const len = () => { const n = el.querySelector("#pubCap").value.length, max = { instagram: 2200, tiktok: 2200, linkedin: 3000 }[plat]; el.querySelector("#pubLen").textContent = `${n} von ${max} Zeichen`; };
  el.querySelector("#pubCap").oninput = (e) => { caps[plat] = e.target.value; len(); };
  el.querySelectorAll("[data-p]").forEach(b => b.onclick = () => { plat = b.dataset.p; el.querySelectorAll("[data-p]").forEach(x => x.classList.toggle("active", x === b)); show(); });
  el.querySelector(".pclose").onclick = () => el.remove();
  const share = async (withCap) => {
    if (!list) return;
    if (withCap) copy(el.querySelector("#pubCap").value);
    try {
      if (navigator.canShare && navigator.canShare({ files: list })) { await navigator.share({ files: list }); if (withCap) toastFn("Caption ist kopiert. In der App einfach einsetzen.", 6000); return; }
    } catch (e) { if (e.name === "AbortError") return; }
    for (const f of list) { const a = document.createElement("a"); a.href = URL.createObjectURL(f); a.download = f.name; document.body.appendChild(a); a.click(); a.remove(); await new Promise(r => setTimeout(r, 300)); }
    toastFn(withCap ? "Datei wird gespeichert, Caption ist kopiert." : "Datei wird gespeichert.", 6000);
  };
  el.querySelector("#pubGo").onclick = () => share(true);
  el.querySelector("#pubSave").onclick = () => share(false);
  show();
  try {
    list = await files();
    if (!list || !list.length) throw new Error("Noch keine fertige Datei. Erstell sie zuerst.");
    const mb = list.reduce((s, f) => s + f.size, 0) / 1048576;
    el.querySelector("#pubState").textContent = `Bereit: ${list.length > 1 ? list.length + " Bilder" : "1 Video"}, ${mb.toFixed(1).replace(".", ",")} MB. Wähl die Plattform, prüf die Caption und tipp auf Teilen.`;
    el.querySelector("#pubGo").disabled = false; el.querySelector("#pubSave").disabled = false;
  } catch (e) { el.querySelector("#pubState").textContent = e.message; }
}

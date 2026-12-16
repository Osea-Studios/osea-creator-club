// Social-Media-Studio: Werkzeuge für Instagram in deiner Stimme.
// Alles läuft kostenlos im Browser (Vorlagen + Prüfungen). Für jedes Werkzeug gibt es zusätzlich einen
// fertigen Auftrag („Prompt“) für Claude zum Kopieren. Mit Claude-Schlüssel geht es auch direkt.
import { THEMES, WEEK, CTAS, findTaboo, matchTheme, TABOO_TEXT, KEYWORDS_TEXT, HASHTAGS_TEXT, CAPTION_END, CAPTION_RULES, MADERO_SATZ, BODY_QUESTIONS, suggestKeywords, tagsFor } from "./profil.js";
const capEnd = () => (h.settings().captionEnd || CAPTION_END).trim();
import { CAROUSELS, carCaption, similar, POSTED_HOOKS } from "./ready.js";
let bPosted = [];
import { BANK_THEMES, BANK_KINDS, WEEK_IDEAS, OFFERS, FRAMES, CTA_BANK, STORY_BANK } from "./bank.js";

let h = null; // Helfer aus app.js
const $ = (id) => document.getElementById(id);
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const shuffle = (a) => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]);
const esc = (t) => String(t ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const uid = () => Math.random().toString(36).slice(2, 9);
const lines = (t) => String(t || "").split("\n").map(x => x.trim()).filter(Boolean);
const words = (t) => String(t || "").split(/\s+/).filter(Boolean);

// ------------------------------------------------------------ Meine Stimme (wie voice.md)
const VOICE_FIELDS = [
  ["ansprache", "Ansprache und Ton", "Duzt du? Wie sprichst du deine Leserin an?"],
  ["nie", "Wörter, die ich nie benutze", "Ein Wort pro Zeile"],
  ["typisch", "Wörter, die typisch für mich sind", "Ein Wort pro Zeile"],
  ["anfaenge", "So fange ich Sätze an", "Ein Satzanfang pro Zeile"],
  ["thema", "Mein Thema", "Worüber du sprichst"],
  ["zielgruppe", "Für wen ich schreibe (Social Media)", "Deine Wunschkundin"],
  ["zielgruppe2", "Für wen ich schreibe (Website, E-Book, andere Texte)", "Darf offener sein"],
  ["nogos", "Was ich nie tun würde", "Ein Punkt pro Zeile"],
  ["abschluss", "Abschluss und Emoji", "Wie deine Captions enden"],
  ["beispiel", "So klinge ich (echte Sätze von mir)", "Ein Satz pro Zeile"],
];
function defaultVoice() {
  return {
    v2: true, v3: true, v4: true,
    ansprache: "Immer „du“, direkt und persönlich, nah wie unter Freundinnen, aber mit Ruhe. Nie über „eine Frau“ oder „sie“ erzählen, sondern sie selbst ansprechen.\nIch-Sicht: „auf meiner Liege“, „meine Tools“, „ich spüre“.\nTon: sanft, warm, ruhig, ehrlich, begleitend, geerdet, körperlich konkret. Nie esoterisch, nie belehrend.\nGefühl: gesehen, verstanden, eingeladen statt gefordert. Ohne Druck.\nHook direkt und berührend aus ihrem Schmerzpunkt, danach weich und begleitend.\nKurze, ruhige Sätze. Oft Dreierrhythmus. Viel Weißraum zwischen den Gedanken.",
    nie: TABOO_TEXT,
    typisch: "ankommen\nloslassen\nheimkommen\nspüren\nsich wieder spüren\nKörper\nKörpergefühl\nNervensystem\nRegulation\nrunterfahren\nGewebe\nfesthalten\nlösen\nRhythmus\nlangsam\nbehutsam\nsanft\nLiege\nTools\nBegleitung\nbegleiten\nSicherheit\nsicher fühlen\neinfach du sein\neinfach sein\nLeichtigkeit\nStille\ndurchatmen\ntragen\nablegen\nMoment\nRitual\ndu darfst\nbei dir\nzu dir\nOséa Welt\nKörper und Seele\nHerz\nDankbarkeit\nWärme\nKompass",
    anfaenge: "Auf meiner Liege …\nMit meinen Tools …\nDu kommst mit … und gehst mit …\nVielleicht merkst du gerade …\nVielleicht …\nDein Körper ist …\nDein Nervensystem darf …\nKennst du das …\nDu darfst …\nBei mir darfst du …\nEs geht nicht um …, es geht um …",
    thema: "Ich begleite Frauen, die nur noch funktionieren, über Berührung, Rituale und Stille zurück in ihren Körper. Mit Maderotherapie, Lymphaktivierung, Kakao-Zeremonien und Frauenabenden in Mainz löse ich, was Gewebe, Nervensystem und Seele festhalten, damit sie ankommen, loslassen und sich wieder spüren.",
    zielgruppe: "Frauen von ca. 30 bis 55 in Mainz und Umgebung. Sie tragen viele Rollen (Mama, Partnerin, Kollegin, Tochter), sind erschöpft und kraftlos, haben schwere Beine, einen harten Bauch und einen festen Rücken, ihr Nervensystem läuft im Dauerbetrieb. Sie stellen sich selbst immer hinten an und sehnen sich danach, sich wieder zu spüren. Nur Frauen, nichts, was Männer anspricht.",
    zielgruppe2: "Frauen von 25 bis 60, die viel tragen und nur noch funktionieren: im Alltag erschöpft, in den Wechseljahren, mit Endometriose, schwanger oder nach der Geburt, oder auf der Suche nach einem eigenen Ritual für sich. Nicht auf eine Lebensphase festlegen.",
    nogos: "Angst machen oder mit Alarm-Hooks arbeiten\nDruck, Rabatte, Countdowns, künstliche Knappheit oder Preise in normalen Posts\nHeil- oder Wirkungsversprechen machen, Veränderung versprechen\nKörper bewerten oder Scham auslösen\nEsoterisch, abgehoben oder übertrieben klingen\nBelehren oder von oben herab schreiben\nEtwas posten oder versprechen, das ich nicht selbst fühle und lebe\nHooks oder Gedanken wiederholen, die schon im Feed waren\nKundinnen erkennbar machen oder Zitate erfinden\nBerührung so beschreiben, dass sie sexualisiert gelesen werden kann\n„Raum“ nur ganz selten",
    abschluss: "Der Satz „Mit den Werkzeugen der Maderotherapie gestalte ich meine eigene, auf dich abgestimmte Behandlung.“ steht in der MITTE, direkt nach „Auf meiner Liege …“ oder „Genau da setze ich an.“, danach 2 bis 4 Körpersätze.\nIn Social Media endet jede Caption mit meinem festen Abschluss: „Bei mir darfst du ankommen …“, Link in Bio, „Sanft · Begleitend · Bewusst“, 📍 Mainz. Danach 5 Keywords in Großbuchstaben, jedes Mal passend zum Thema (wie SEO, mit Mainz). Keine Hashtags.\nNIE mit Gruß und Namen enden („Von Herzen, Sevda“ nur in Mail und WhatsApp).\nEmoji meist 🤍",
    beispiel: "Vielleicht weinst du auf meiner Liege. Nicht vor Schmerz. Sondern weil du merkst, dass du dir nie einen Moment geschenkt hast.\nNach der Behandlung bleibst du noch liegen. Und willst eigentlich gar nicht mehr aufstehen.\nKein Zeitgefühl. Kein Gedanke an später. Nur du und das Gefühl, angekommen zu sein.\nDu kommst mit einem vollen Kopf. Und gehst mit einem stillen.\nMit meiner Begleitung darf dein Nervensystem endlich runterfahren.\nDein Körper ist dein Kompass.\nMeine Tools lösen, was Gewebe und Nervensystem festhalten.\nMama, Partnerin, Kollegin, Tochter. Du trägst so viele Rollen. Und dein Körper trägt sie mit.\nAuf meiner Liege musst du dir nichts verdienen. Du darfst einfach da sein. Ohne schlechtes Gewissen.\nDabei gibt es kein Richtig und kein Falsch. Ich zeige dir einen Weg, und du spürst, was sich für dich stimmig anfühlt.\nFunktionierst du nur noch und spürst dich kaum?\nKomm an. Lass los. Spür dich.\nWas du loslässt, macht Platz für das, was kommen will.\nKein Handy. Kein Gespräch. Kein Gedanke an morgen. Nur fünf Minuten Stille.\nIch begleite deinen Körper behutsam. Weil dein Nervensystem nur so versteht, dass es loslassen darf.\nBei mir darfst du ankommen. An einem Ort, an dem du einfach du sein darfst.\nEs geht nicht um Vorsätze. Es geht ums Heimkommen, zu dir, zu deinem Körper, zu deinem eigenen Rhythmus.\nDu musst nichts richtig machen. Du darfst einfach da sein.\nEin Abend, um das Jahr sanft zu verabschieden und das neue zu begrüßen.",
  };
}
let voice = null;
async function loadVoice() {
  const saved = await h.kvGet("voice");
  if (saved && saved.v2) { voice = { ...defaultVoice(), ...saved }; if (!saved.v4) { voice.v3 = true; voice.v4 = true; voice.abschluss = defaultVoice().abschluss; await h.kvPut("voice", voice); } }
  else { voice = defaultVoice(); await h.kvPut("voice", voice); } // Sevdas Stimm-Profil vom 12.12. als Standard
  return voice;
}
function voiceMd(v = voice) {
  const list = (t) => lines(t).map(x => "- " + x).join("\n") || "- …";
  return `# So klinge ich (Sevda, Oséa Studios)\n\n## Ansprache und Ton\n${list(v.ansprache)}\n\n## Wörter, die ich nie benutze\n${lines(v.nie).join(", ")}\n\n## Wörter, die typisch für mich sind\n${lines(v.typisch).join(", ")}\n\n## So fange ich Sätze an\n${list(v.anfaenge)}\n\n## Mein Thema\n${v.thema || "…"}\n\n## Für wen ich schreibe (Social Media)\n${v.zielgruppe || "…"}\n\n## Für wen ich schreibe (Website, E-Book, andere Texte)\n${v.zielgruppe2 || "…"}\n\n## Was ich nie tun würde\n${list(v.nogos)}\n\n## Abschluss\n${list(v.abschluss)}\n\n## So klinge ich wirklich\n${list(v.beispiel)}`;
}
function voiceFill(v = voice) {
  const done = VOICE_FIELDS.filter(([k]) => String(v[k] || "").trim().length > 8).length;
  return Math.round(done / VOICE_FIELDS.length * 100);
}
const wunsch = () => (voice && voice.zielgruppe) || "Frauen, die viel tragen";
const tabooList = () => [h.settings().taboo || "", voice ? voice.nie : ""].join("\n");

// ------------------------------------------------------------ 26 Hook-Formeln (eigene Worte, Thema bleibt grammatisch sicher)
export const HOOK_FORMULAS = [
  ["Der Fehler", "Der häufigste Fehler beim Thema {T}"],
  ["Mythos", "{T}: Das stimmt so leider nicht"],
  ["Geständnis", "Beim Thema {T} lag ich lange falsch"],
  ["POV", "POV: Du verstehst beim Thema {T} endlich deinen Körper"],
  ["Warum-Frage", "{T}: Warum hilft Ausruhen allein nicht?"],
  ["Zahl", "3 Dinge zum Thema {T}, die dir keiner sagt"],
  ["Gegen den Rat", "Alle sagen: Reiß dich zusammen. Ich sage: Spür hin"],
  ["Neugier", "Was beim Thema {T} in deinem Körper passiert"],
  ["Zeichen", "5 Zeichen, dass dein Körper beim Thema {T} Hilfe braucht"],
  ["Vorher-Gefühl", "So fühlt es sich an, wenn {T} endlich leichter wird"],
  ["Du-Spiegel", "Du funktionierst. Aber spürst du dich noch?"],
  ["Erlaubnis", "Du darfst beim Thema {T} langsamer machen"],
  ["Liege-Moment", "Auf meiner Liege höre ich beim Thema {T} immer denselben Satz"],
  ["Ehrlich", "Ehrlich gesagt: {T} ist kein Zeichen von Schwäche"],
  ["Stopp", "Stopp. Lies das, bevor du heute wieder alles trägst"],
  ["Frage an dich", "Wann hast du dich zuletzt wirklich gespürt?"],
  ["Kontrast", "Nicht mehr Disziplin, sondern mehr Ruhe. Beim Thema {T} zählt das"],
  ["Kleines Ritual", "Ein Ritual für heute Abend, wenn {T} dich begleitet"],
  ["Wissen", "Was dein Gewebe mit dem Thema {T} zu tun hat"],
  ["Geheimtipp", "Das mache ich selbst, wenn {T} zurückkommt"],
  ["Missverständnis", "Das größte Missverständnis beim Thema {T}"],
  ["Erwartung", "Ich dachte, {T} wäre normal. Dann kam dieser Moment"],
  ["Für dich, wenn", "Für dich, wenn {T} dich gerade begleitet"],
  ["Vergleich", "Kaffee oder Pause? Was beim Thema {T} wirklich hilft"],
  ["Abend", "Wenn es abends ruhig wird und {T} lauter wird"],
  ["Einladung", "Lass uns heute über {T} reden. Ganz in Ruhe"],
];
const fillT = (tpl, t) => tpl.replace(/\{T\}/g, t || "Anspannung");

// ------------------------------------------------------------ Lokale Prüfungen
const AI_PHRASES = [
  ["in der heutigen schnelllebigen welt", 3], ["tauche ein", 3], ["tauch ein", 3], ["entdecke die", 2], ["entdecke, wie", 2], ["es ist wichtig zu beachten", 3],
  ["zusammenfassend", 2], ["nicht nur", 1], ["sondern auch", 1], ["ganzheitlich", 1], ["game-changer", 3], ["gamechanger", 3], ["revolutionär", 2],
  ["auf das nächste level", 3], ["aufs nächste level", 3], ["unvergesslich", 2], ["eintauchen", 2], ["vielfältig", 1], ["maßgeschneidert", 2],
  ["in diesem beitrag", 2], ["lass uns gemeinsam", 2], ["du bist nicht allein", 1], ["optimal", 1], ["innovativ", 2], ["nahtlos", 2],
  ["zudem", 1], ["darüber hinaus", 2], ["letztendlich", 1], ["es lohnt sich", 1], ["egal ob", 1], ["entfessle", 3], ["transformiere", 2], ["transformation", 1],
  ["reise", 1], ["schlüssel zu", 2], ["ultimative", 2], ["bahnbrechend", 3], ["essenziell", 2], ["von entscheidender bedeutung", 3], ["in einer welt, in der", 3],
];
export function aiCheck(text) {
  const t = " " + String(text || "").toLowerCase() + " ";
  const hits = []; let pts = 0;
  for (const [p, w] of AI_PHRASES) if (t.includes(p)) { hits.push(p); pts += w; }
  const dashes = (text.match(/—|–/g) || []).length; if (dashes) { hits.push(`${dashes}× Gedankenstrich`); pts += Math.min(4, dashes); }
  const bangs = (text.match(/!/g) || []).length; if (bangs > 3) { hits.push(`${bangs}× Ausrufezeichen`); pts += 2; }
  const emo = (text.match(/🚀|✨|💡|🔥|👉|✅/gu) || []).length; if (emo > 4) { hits.push(`${emo} Werbe-Emojis`); pts += 2; }
  const wc = Math.max(20, words(text).length);
  const score = Math.min(100, Math.round(pts / wc * 400));
  return { score, hits };
}
const HUMAN_MAP = [
  [/in der heutigen schnelllebigen welt,?\s*/gi, ""], [/in einer welt, in der/gi, "Wenn"], [/tauch(e)? ein in/gi, "Schau dir"], [/entdecke,? wie/gi, "So"],
  [/es ist wichtig zu beachten,? dass/gi, "Wichtig:"], [/zusammenfassend( lässt sich sagen)?,?/gi, "Kurz gesagt:"], [/game-?changer/gi, "große Hilfe"],
  [/revolutionär(e|en|es)?/gi, "neu"], [/auf(s| das) nächste level/gi, "weiter"], [/darüber hinaus/gi, "Außerdem"], [/letztendlich/gi, "am Ende"],
  [/entfessle/gi, "zeig"], [/ultimative(n|r|s)?/gi, ""], [/bahnbrechend(e|en|es)?/gi, "neu"], [/essenziell/gi, "wichtig"],
  [/von entscheidender bedeutung/gi, "wichtig"], [/maßgeschneidert(e|en|es)?/gi, "passend"], [/nahtlos(e|en|es)?/gi, "einfach"],
  [/\s?[—–]\s?/g, ". "], [/!{2,}/g, "!"], [/ {2,}/g, " "],
];
export function humanize(text) {
  let t = String(text || "");
  for (const [a, b] of HUMAN_MAP) t = t.replace(a, b);
  // nicht nur … sondern auch → zwei kurze Sätze
  t = t.replace(/nicht nur ([^,.]+?),? sondern auch ([^,.]+)/gi, "$1. Und $2");
  t = t.replace(/\.\s*\./g, ".").replace(/\.\s+([a-zäöü])/g, (m, c) => ". " + c.toUpperCase());
  return t.trim();
}
export function hookScore(hook) {
  const t = String(hook || "").trim(), lw = t.toLowerCase(), n = words(t).length, tips = [], good = [];
  let s = 50;
  if (!t) return { score: 0, good, tips: ["Schreib zuerst einen Hook."] };
  if (n >= 4 && n <= 12) { s += 12; good.push("Gute Länge"); } else if (n > 16) { s -= 12; tips.push("Kürzer: höchstens 12 Wörter, damit man ihn in 2 Sekunden liest."); } else if (n < 4) { s -= 6; tips.push("Etwas mehr Inhalt, sonst versteht man nicht, worum es geht."); }
  if (/\b(du|dein|deine|dich|dir)\b/i.test(t)) { s += 8; good.push("Spricht dich direkt an"); } else tips.push("Sprich sie direkt an („du“, „dein“).");
  if (/\?/.test(t)) { s += 6; good.push("Offene Frage"); }
  if (/\d/.test(t)) { s += 6; good.push("Konkrete Zahl"); }
  if (/(fehler|nie|niemand|keiner|ehrlich|warum|endlich|geheim|stopp|missverständnis|wirklich|falsch|statt|sondern)/i.test(lw)) { s += 8; good.push("Weckt Neugier"); } else tips.push("Mehr Spannung: ein Widerspruch, ein Fehler oder eine offene Frage.");
  if (/(müde|erschöpft|schwer|leicht|spür|ruhe|anspann|trag|abend|körper|beine|bauch|nerv)/i.test(lw)) { s += 6; good.push("Körperlich konkret"); }
  if (/^(hallo|hey|hi|heute|in diesem video|willkommen|so ihr lieben)/i.test(lw)) { s -= 15; tips.push("Nicht mit „Hallo“ oder „Heute“ starten, direkt mit dem Kern."); }
  const ai = aiCheck(t); if (ai.hits.length) { s -= 10; tips.push("Klingt nach KI: " + ai.hits.join(", ")); }
  const tb = findTaboo(t, tabooList()); if (tb.length) { s -= 20; tips.push("Passt nicht zu deiner Marke: " + tb.join(", ")); }
  return { score: Math.max(0, Math.min(100, s)), good, tips };
}
function beatsCheck(script, seconds) {
  const t = String(script || "").toLowerCase(), out = [];
  const has = (re) => re.test(t);
  out.push([has(/hook|^.{0,140}\?/m) || true, "Hook in den ersten 2 Sekunden"]);
  out.push([has(/(kennst du|vielleicht|oft|problem|wenn du|fühlt sich)/), "Problem oder Gefühl wird benannt"]);
  out.push([has(/(aber|doch|statt|sondern|dabei|eigentlich)/), "Wendung („aber“, „statt“)"]);
  out.push([has(/(1\.|erstens|tipp|so geht|schritt|ritual|probier)/), "Konkreter Nutzen oder Tipp"]);
  out.push([has(/(kommentier|speicher|schick|folg|link|termin)/), "Klarer Aufruf am Ende"]);
  const wc = words(String(script).split("\n\nFormel:")[0].replace(/\[.*?\]/g, "")).length, max = Math.round(seconds * 2.6);
  out.push([wc <= max, `Länge passt (${wc} Wörter, für ${seconds} s höchstens ca. ${max})`]);
  return out;
}
function captionCheck(text) {
  const ls = String(text || "").split("\n"), first = ls[0] || "", tags = (text.match(/#\S+/g) || []).length;
  return [
    [first.length > 0 && first.length <= 125, `Erste Zeile kurz genug (${first.length} von 125 Zeichen vor „mehr“)`],
    [ls.length >= 4, "Luftig, mit Absätzen"],
    [/(kommentier|speicher|schick|folg|link|termin|schreib)/i.test(text), "Aufruf (CTA) vorhanden"],
    [tags <= 5, `Höchstens 5 Hashtags (${tags})`],
    [!findTaboo(text, tabooList()).length, "Keine Tabuwörter" + (findTaboo(text, tabooList()).length ? ": " + findTaboo(text, tabooList()).join(", ") : "")],
  ];
}
function swipeCheck(slides) {
  const out = [];
  out.push([slides.length >= 5 && slides.length <= 10, `5–10 Folien (${slides.length})`]);
  out.push([slides[0] && words(slides[0].title).length <= 10, "Erste Folie: kurzer, starker Titel"]);
  const long = slides.filter(s => words(s.title + " " + s.body).length > 45).length;
  out.push([!long, long ? `${long} Folie(n) mit zu viel Text (max. ca. 45 Wörter)` : "Wenig Text pro Folie"]);
  const loops = slides.slice(0, -1).filter(s => /(\?|:|…|→|weiter|nächste)/.test(s.title + " " + s.body)).length;
  out.push([loops >= Math.floor((slides.length - 1) / 2), "Folien machen neugierig auf die nächste"]);
  out.push([slides.length && /(speicher|kommentier|folg|schick|teil)/i.test(slides[slides.length - 1].title + slides[slides.length - 1].body), "Letzte Folie mit Aufruf"]);
  return out;
}

// ------------------------------------------------------------ Werkzeuge
const LENGTHS = [["15", "15 Sekunden"], ["30", "30 Sekunden"], ["45", "45 Sekunden"], ["60", "60 Sekunden"]];
const themeNames = () => Object.keys(THEMES);
const themeOf = (t) => THEMES[t] ? t : matchTheme(t || "");
const kw = (v) => (v.keyword || "").trim().toUpperCase();
const ctaFor = (v) => kw(v) ? `Kommentiere ${kw(v)} und ich schicke dir mehr dazu.` : pick(CTAS);

const POST_TYPES = ["Tipp / Wissen", "Persönliche Geschichte", "Ankündigung", "Erfolg / Meilenstein", "Frage an die Community", "Meinung", "Humor", "Blick hinter die Kulissen", "Zitat / Inspiration"];
const COMMENT_T = {
  "Tipp / Wissen": ["Das mit {D} nehme ich mir heute Abend direkt mit. Danke fürs so klare Erklären.", "{D}: genau das erlebe ich auch bei meinen Kundinnen. Schön, dass du es so ruhig auf den Punkt bringst.", "Gespeichert. Vor allem {D} hätte ich gern früher gewusst."],
  "Persönliche Geschichte": ["Danke, dass du das so offen teilst. {D} hat mich gerade sehr berührt.", "Man spürt, wie viel hinter {D} steckt. Alles Liebe auf deinem Weg.", "So ehrlich. {D} werde ich heute noch öfter denken."],
  "Ankündigung": ["Wie schön! {D} klingt nach genau dem Richtigen zur richtigen Zeit. Ich drück dir die Daumen.", "Glückwunsch zu {D}. Man merkt, wie viel Herz drinsteckt.", "Ich freu mich mit dir. Auf {D} bin ich gespannt."],
  "Erfolg / Meilenstein": ["Von Herzen Glückwunsch zu {D}. Hast du dir verdient.", "{D}: wow. Feier das bitte richtig.", "Schön zu sehen, wie {D} aufgeht. Weiter so, in deinem Tempo."],
  "Frage an die Community": ["Bei mir ist es {D}. Und bei dir selbst?", "Ehrlich? {D}. Spannende Frage, danke dafür.", "{D}, ganz klar. Ich bin gespannt auf die anderen Antworten."],
  "Meinung": ["Seh ich genauso, vor allem {D}.", "{D}: danke, dass du das aussprichst.", "Ein Gedanke dazu: {D}. Trotzdem sehr stark geschrieben."],
  "Humor": ["{D} 😂 ich fühl mich ertappt.", "Ich lach immer noch über {D}.", "{D}, zu wahr. Danke für das Lachen heute."],
  "Blick hinter die Kulissen": ["Ich liebe solche Einblicke. {D} hätte ich nicht gedacht.", "So schön zu sehen, wie {D} entsteht.", "{D}: danke, dass du uns mitnimmst."],
  "Zitat / Inspiration": ["{D}: das schreibe ich mir auf.", "Genau das brauchte ich heute: {D}.", "Wie wahr. {D} bleibt hängen."],
};
const REPLY_TYPES = ["Lob", "Frage", "Kritik", "Keyword-Kommentar", "Nur Emojis", "Eigene Erfahrung"];
const REPLY_T = {
  "Lob": ["Danke dir, {N}. Das freut mich wirklich sehr.", "Wie schön, dass es dich erreicht hat, {N}. Hab einen ruhigen Abend.", "Danke, {N}. Was davon nimmst du dir mit?"],
  "Frage": ["Gute Frage, {N}. Kurz gesagt: … Wenn du magst, schreib mir, dann erkläre ich es dir genauer.", "Danke fürs Fragen, {N}. Das ist bei jeder ein bisschen anders. Magst du mir mehr erzählen?", "{N}, darüber mache ich gern ein eigenes Video. Bis dahin: …"],
  "Kritik": ["Danke für deine ehrliche Sicht, {N}. Ich sehe es etwas anders, weil … Aber gut, dass wir darüber reden.", "Verstehe ich, {N}. Für mich ist wichtig, dass … Danke, dass du es so offen schreibst.", "Danke, {N}. Das nehme ich mit."],
  "Keyword-Kommentar": ["Ich schick es dir gleich per Nachricht, {N}. Schau in deine Anfragen, falls es dort landet.", "Ist unterwegs, {N}. Viel Freude damit.", "Gern, {N}. Du findest es gleich in deinen Nachrichten."],
  "Nur Emojis": ["🤍 danke dir, {N}.", "Schön, dass du da bist, {N} 🤍", "Danke, {N}. Fühl dich gedrückt."],
  "Eigene Erfahrung": ["Danke, dass du das teilst, {N}. Du bist damit nicht allein.", "{N}, das klingt nach viel. Schön, dass du hier bist.", "Das berührt mich, {N}. Wenn du magst, schreib mir."],
};
const DM_SIT = ["Neue Followerin", "Keyword im Kommentar", "Fragt nach Termin", "Nachfassen nach ein paar Tagen", "Danke nach dem Termin", "Kooperation anfragen"];
const DM_T = {
  "Neue Followerin": ["Hey {N}, schön, dass du da bist. Was hat dich zu mir geführt?", "Hallo {N}, danke fürs Folgen. Wenn dich etwas zu Körper und Nervensystem beschäftigt, schreib mir gern.", "Hey {N}, herzlich willkommen in der Oséa Welt. Erzähl mal, wie geht es dir gerade?"],
  "Keyword im Kommentar": ["Hey {N}, hier ist dein Guide: [Link]. Schreib mir gern, wie es dir damit geht.", "Hallo {N}, wie versprochen: [Link]. Viel Ruhe beim Lesen.", "Hey {N}, danke für deinen Kommentar. Hier kommt dein Guide: [Link]. Welcher Teil spricht dich am meisten an?"],
  "Fragt nach Termin": ["Hey {N}, wie schön. Magst du mir kurz erzählen, was dich gerade am meisten belastet? Dann schauen wir, was passt.", "Hallo {N}, danke für deine Nachricht. Termine findest du über den Link in meiner Bio. Wenn du vorher Fragen hast, schreib mir.", "Hey {N}, gern. Für den Anfang passt oft Oséa First Touch. Soll ich dir erzählen, wie das abläuft?"],
  "Nachfassen nach ein paar Tagen": ["Hey {N}, ich wollte kurz nachfragen: Konntest du schon in den Guide schauen?", "Hallo {N}, wie geht es dir inzwischen? Ich denke noch an unsere Nachricht.", "Hey {N}, kein Stress, nur eine kurze Frage: Ist noch etwas offen, bei dem ich helfen kann?"],
  "Danke nach dem Termin": ["Liebe {N}, danke, dass du heute bei mir warst. Wie fühlt sich dein Körper jetzt an?", "Hey {N}, ich hoffe, du hattest einen ruhigen Abend nach der Behandlung. Trink heute viel Wasser.", "Danke dir, {N}. Es war schön, dich zu begleiten."],
  "Kooperation anfragen": ["Hey {N}, ich mag deine Arbeit sehr, vor allem {D}. Hättest du Lust, gemeinsam etwas für Frauen in Mainz zu machen?", "Hallo {N}, ich bin Sevda von Oséa Studios. Ich glaube, unsere Welten passen gut zusammen. Darf ich dir eine Idee schicken?", "Hey {N}, kurze Frage: Bist du offen für eine kleine Zusammenarbeit rund um {D}?"],
};

const TOOLS = [
  // ---- Content erstellen
  { id: "reel", grp: "Content erstellen", icon: "▶", name: "Reel-Skript", desc: "Komplettes Skript mit einer von 26 Hook-Formeln.",
    fields: [{ k: "thema", label: "Thema", type: "theme" }, { k: "punkte", label: "Was willst du sagen? (Stichpunkte, optional)", type: "area" },
      { k: "laenge", label: "Länge", type: "select", options: LENGTHS, def: "30" }, { k: "formel", label: "Hook-Formel", type: "select", options: [["", "Überrasch mich"], ...HOOK_FORMULAS.map(([n], i) => [String(i), n])] },
      { k: "keyword", label: "Keyword für den Aufruf (optional)", type: "text", ph: "z. B. ANKOMMEN" }],
    local(v) {
      const t = v.thema || "Anspannung", th = themeOf(t), sec = +v.laenge || 30;
      const f = v.formel !== "" && v.formel != null ? HOOK_FORMULAS[+v.formel] : pick(HOOK_FORMULAS);
      const hook = fillT(f[1], t);
      const pts = lines(v.punkte).length ? lines(v.punkte) : (th ? THEMES[th].body : ["Dein Körper sendet dir Signale.", "Gib ihm Zeit und Ruhe.", "Kleine Rituale helfen mehr als große Pläne."]);
      const n = sec <= 15 ? 1 : sec <= 30 ? 2 : 3;
      const body = pts.slice(0, n).map((p, i) => `[${i === 0 ? "Kern" : "Tipp"}] ${p}`).join("\n");
      const text = `[Hook · 0–2 s] ${hook}\n[Gefühl] Kennst du das? ${th ? THEMES[th].hooks[0] : "Du funktionierst, aber spürst dich kaum noch."}\n[Wendung] Aber es liegt nicht an dir. Dein Körper braucht etwas anderes.\n${body}${n === 1 ? "\n[Tipp] Probier es heute Abend aus." : ""}\n[Aufruf] ${kw(v) ? ctaFor(v) : "Speicher dir das und schick es einer Frau, die das gerade braucht."}\n\nFormel: ${f[0]} · Länge: ${sec} s · Text im Bild: „${hook}“`;
      return { text, checks: [...beatsCheck(text, sec)], score: hookScore(hook) };
    },
    prompt: (v) => `Schreib mir ein Instagram-Reel-Skript (${v.laenge || 30} Sekunden) zum Thema „${v.thema || "…"}“.\nWas ich sagen will: ${lines(v.punkte).join("; ") || "(überlass ich dir)"}\nAufbau: Hook (max. 2 Sekunden, nutze die Hook-Formel „${v.formel !== "" && v.formel != null ? HOOK_FORMULAS[+v.formel][0] : "die stärkste für dieses Thema"}“), Gefühl/Problem, Wendung, Nutzen, klarer Aufruf${kw(v) ? ` mit dem Keyword ${kw(v)}` : ""}.\nGib mir außerdem 3 alternative Hooks und den Text fürs Bild.` },
  { id: "viral", grp: "Content erstellen", icon: "◎", name: "Viral-Check", desc: "Prüft eine Idee, bevor du sie filmst.",
    fields: [{ k: "idee", label: "Deine Idee in 1–2 Sätzen", type: "area" },
      { k: "checks", label: "Trifft das zu?", type: "checks", options: ["Eine klare Wunschkundin fühlt sich angesprochen", "Löst ein Gefühl aus (Erleichterung, Aha, Gänsehaut)", "Etwas Überraschendes oder ein Widerspruch", "Man will es speichern oder weiterschicken", "Der Kern passt in einen Satz", "In den ersten 2 Sekunden ist klar, worum es geht", "Ich habe es so noch nicht gepostet", "Es passt zu meiner Marke"] }],
    local(v) {
      const c = (v.checks || []).length, idea = v.idee || "";
      let s = Math.round(c / 8 * 80) + (words(idea).length > 5 && words(idea).length < 40 ? 10 : 0) + (/\?|\d|nicht|statt|warum|fehler/i.test(idea) ? 10 : 0);
      const tb = findTaboo(idea, tabooList()); if (tb.length) s -= 20;
      s = Math.max(0, Math.min(100, s));
      const verdict = s >= 75 ? "Hat Potenzial. Film es!" : s >= 50 ? "Gute Basis. Schärf den Hook und den Nutzen nach." : "Noch nicht stark genug. Mach es konkreter und überraschender.";
      const missing = ["Eine klare Wunschkundin fühlt sich angesprochen", "Löst ein Gefühl aus (Erleichterung, Aha, Gänsehaut)", "Etwas Überraschendes oder ein Widerspruch", "Man will es speichern oder weiterschicken", "Der Kern passt in einen Satz", "In den ersten 2 Sekunden ist klar, worum es geht", "Ich habe es so noch nicht gepostet", "Es passt zu meiner Marke"].filter(x => !(v.checks || []).includes(x));
      return { text: `${verdict}\n\n${missing.length ? "Daran kannst du noch arbeiten:\n" + missing.map(x => "• " + x).join("\n") : "Alles abgehakt."}${tb.length ? "\n\n⚠ Tabuwörter: " + tb.join(", ") : ""}`, score: { score: s, good: [], tips: [] } };
    },
    prompt: (v) => `Prüfe diese Reel-Idee ehrlich, bevor ich sie produziere: „${v.idee || "…"}“.\nBewerte auf einer Skala von 0 bis 100, ob sie Potenzial hat, sich zu verbreiten (Speichern, Teilen, Kommentare). Nenn die 3 größten Schwächen und mach die Idee stärker. Keine Schmeicheleien.` },
  { id: "caption", grp: "Content erstellen", icon: "✎", name: "Caption", desc: "Hook in der ersten Zeile, klarer Aufruf, deine Hashtags.",
    fields: [{ k: "thema", label: "Thema", type: "theme" }, { k: "hook", label: "Erste Zeile (Hook, optional)", type: "text" }, { k: "punkte", label: "Inhalt in Stichpunkten", type: "area" },
      { k: "stil", label: "Stil", type: "select", options: [["frage", "Frage an deinen Körper"], ["geschichte", "Kleine Geschichte"], ["liste", "Tipp-Liste"], ["kurz", "Ruhig & kurz"]] },
      { k: "keyword", label: "Keyword für den Aufruf", type: "text", ph: "z. B. ANKOMMEN" }],
    local(v) {
      const th = themeOf(v.thema), st = h.settings();
      const first = v.hook || (th ? pick(THEMES[th].hooks) : v.thema ? fillT(pick(HOOK_FORMULAS)[1], v.thema) : pick(THEMES[pick(Object.keys(THEMES))].hooks));
      const pts = lines(v.punkte).length ? lines(v.punkte) : (th ? THEMES[th].body : []);
      const opener = pick(lines(voice.anfaenge).map(x => x.replace(/…$/, "").trim()).filter(Boolean)) || "Kennst du das";
      let body = v.stil === "liste" ? pts.slice(0, 4).map((p, i) => `${i + 1}. ${p}`).join("\n")
        : v.stil === "geschichte" ? [`${opener} …`, ...pts.slice(0, 2)].join("\n\n")
        : v.stil === "kurz" ? (pts[0] || "")
        : [pts[0], pick(BODY_QUESTIONS)].filter(Boolean).join("\n\n");
      const mid = `${["Auf meiner Liege darfst du einfach liegen.", "Auf meiner Liege bekommt dein Körper Zeit."][first.length % 2]}\n${MADERO_SATZ}\nLangsam. Im Rhythmus deines Atems.\nIch spüre, wo du festhältst.\nUnd dein Nervensystem darf runterfahren.`;
      const text = [first, body, mid, pick(AFTER), pick(STAY), ctaFor(v), capEnd(), suggestKeywords([v.thema, first, ...pts].join(" "), st.keywords), tagsFor(st)].filter(Boolean).join("\n\n");
      return { text, checks: captionCheck(text), score: hookScore(first) };
    },
    prompt: (v) => `Schreib mir eine Instagram-Caption zum Thema „${v.thema || "…"}“.\nInhalt: ${lines(v.punkte).join("; ") || "(überlass ich dir)"}\n${v.hook ? `Erste Zeile: „${v.hook}“\n` : "Die erste Zeile muss als Hook funktionieren (max. 125 Zeichen).\n"}${CAPTION_RULES}\nDanach${kw(v) ? ` ein Aufruf mit dem Keyword ${kw(v)} und` : ""} genau dieser feste Abschluss (wörtlich, ohne Gruß mit Namen):\n${capEnd()}\nGanz am Ende 5 Keywords in GROSSBUCHSTABEN mit · getrennt, passend zu genau diesem Thema, wie SEO: Begriffe, nach denen Frauen auf Instagram und Google suchen, mindestens eins mit Mainz (Vorschlag: ${suggestKeywords([v.thema, ...lines(v.punkte)].join(" "))}). Keine Hashtags.` },
  { id: "carousel", grp: "Content erstellen", icon: "▤", name: "Karussell", desc: "Slide für Slide, mit Swipe-Logik. Direkt ins Karussell-Studio.",
    fields: [{ k: "thema", label: "Thema", type: "theme" }, { k: "punkte", label: "Deine Punkte (einer pro Zeile, optional)", type: "area" },
      { k: "anzahl", label: "Anzahl Folien", type: "select", options: [["5", "5"], ["7", "7"], ["9", "9"]] }, { k: "keyword", label: "Keyword für den Aufruf", type: "text", ph: "optional" }],
    local(v) {
      const t = v.thema || "Anspannung", th = themeOf(t), n = +v.anzahl || 7;
      let pts = lines(v.punkte); if (!pts.length) pts = th ? [...THEMES[th].body, ...THEMES[th].hooks.slice(1)] : ["Dein Körper spricht leise.", "Ruhe ist keine Belohnung.", "Kleine Rituale wirken."];
      const mid = n - 3;
      const slides = [{ layout: "titel", title: fillT(pick(HOOK_FORMULAS.filter(f => /Zeichen|Zahl|Fehler|Missverständnis|Wissen/.test(f[0])))[1], t), body: "Wisch weiter →" },
        { layout: "text", title: "Kennst du das?", body: (th ? THEMES[th].hooks[0] : "Du funktionierst, aber spürst dich kaum.") + " Dann ist die nächste Folie für dich." },
        ...pts.slice(0, mid).map((p, i) => ({ layout: "text", title: `${i + 1}.`, body: p + (i < mid - 1 ? " …" : "") })),
        { layout: "cta", title: "Speicher dir das.", body: ctaFor(v) }];
      while (slides.length < n) slides.splice(slides.length - 1, 0, { layout: "text", title: "Und noch etwas:", body: "Du musst nicht alles allein tragen." });
      const text = slides.map((s, i) => `Folie ${i + 1}: ${s.title}${s.body ? "\n" + s.body : ""}`).join("\n\n");
      return { text, slides, checks: swipeCheck(slides) };
    },
    prompt: (v) => `Bau mir ein Instagram-Karussell mit ${v.anzahl || 7} Folien zum Thema „${v.thema || "…"}“.\nPunkte: ${lines(v.punkte).join("; ") || "(überlass ich dir)"}\nFolie 1 ist ein starker Titel, jede Folie endet so, dass man weiterwischen will (Swipe-Logik), letzte Folie mit Aufruf${kw(v) ? ` (Keyword ${kw(v)})` : ""}. Max. 40 Wörter pro Folie. Gib pro Folie Titel und Text aus.` },
  { id: "story", grp: "Content erstellen", icon: "◐", name: "Story-Ablauf", desc: "5–7 Stories mit Umfrage, Frage und Übergang zum Reel.",
    fields: [{ k: "thema", label: "Thema", type: "theme" }, { k: "ziel", label: "Ziel", type: "select", options: [["reel", "Neues Reel pushen"], ["termin", "Termine / Anfragen"], ["guide", "Free Guide (Keyword)"], ["naehe", "Nähe & Vertrauen"]] }],
    local(v) {
      const t = v.thema || "Anspannung", th = themeOf(t);
      const end = { reel: "Story 6 · Übergang: „Das ganze Video dazu ist gerade online.“ + Beitrag teilen", termin: "Story 6 · Link-Sticker zu deinen Terminen: „Wenn du spürst, dass es Zeit für dich ist.“", guide: "Story 6 · „Schreib mir ANKOMMEN und ich schick dir den Guide.“", naehe: "Story 6 · Ein ruhiges Foto von dir mit einem Satz, wie es dir heute geht." }[v.ziel || "reel"];
      const text = [`Story 1 · Einstieg (Video von dir): „Ich muss dir was erzählen, über ${t}.“`,
        `Story 2 · Umfrage-Sticker: „Kennst du das?“ → „Ja, total“ / „Eher nicht“`,
        `Story 3 · Einblick: ${th ? THEMES[th].body[0] : "Was ich bei meinen Kundinnen oft sehe."}`,
        `Story 4 · Frage-Sticker: „Was hilft dir, wenn ${t} dich begleitet?“`,
        `Story 5 · Mini-Tipp: ${th ? (THEMES[th].body[1] || THEMES[th].body[0]) : "Ein kleines Ritual für heute Abend."}`, end,
        `Story 7 · Antworten aus dem Frage-Sticker teilen (am nächsten Tag)`].join("\n\n");
      return { text };
    },
    prompt: (v) => `Plan mir eine Instagram-Story-Sequenz (6–7 Stories) zum Thema „${v.thema || "…"}“. Ziel: ${({ reel: "neues Reel pushen", termin: "Terminanfragen", guide: "Free Guide per Keyword", naehe: "Nähe und Vertrauen" })[v.ziel || "reel"]}.\nMit Umfrage-Sticker, Frage-Sticker, einem Einblick und einem sanften Übergang zum Ziel. Pro Story: was man sieht und den Text.` },
  { id: "angebot", grp: "Content erstellen", icon: "◇", name: "Deine Begleitung", desc: "Deine Begleitung klar beschreiben: für wen, was sich verändert, nächster Schritt. Mit Text für Post und Highlight.",
    fields: [{ k: "name", label: "Name deiner Begleitung", type: "text", ph: "z. B. Ankommen-Behandlung" },
      { k: "was", label: "Was passiert dabei? (Stichpunkte)", type: "area", ph: "60 Minuten Maderotherapie\nLymphaktivierung\nRuhige Musik, Kakao danach" },
      { k: "fuer", label: "Für wen ist es?", type: "text", ph: "Frauen, die viel tragen" },
      { k: "gefuehl", label: "Wie fühlt sie sich danach?", type: "text", ph: "leicht, ruhig, wieder bei sich" },
      { k: "schritt", label: "Nächster Schritt", type: "select", options: [["termin", "Termin buchen (Link in Bio)"], ["dm", "Nachricht schreiben"], ["keyword", "Keyword kommentieren"]] },
      { k: "keyword", label: "Keyword (wenn gewählt)", type: "text", ph: "z. B. ANKOMMEN" }],
    local(v) {
      const n = v.name || "meine Behandlung", fuer = v.fuer || "Frauen, die viel tragen", gef = v.gefuehl || "ruhig und leicht";
      const pts = lines(v.was).length ? lines(v.was) : ["Maderotherapie und Lymphaktivierung", "Zeit nur für dich", "Ein ruhiger Ort ohne Erwartungen"];
      const step = { termin: "Termine findest du über den Link in meiner Bio.", dm: "Schreib mir einfach eine Nachricht, dann finden wir deinen Termin.", keyword: `Kommentiere ${kw(v) || "ANKOMMEN"} und ich schicke dir alle Infos.` }[v.schritt || "termin"];
      const text = `IN EINEM SATZ\n${n.replace(/^./, c => c.toUpperCase())}: für ${fuer}, die sich ${gef} fühlen wollen.\n\nWAS DICH ERWARTET\n${pts.map(p => "• " + p).join("\n")}\n\nPOST-TEXT\nKennst du das, wenn du funktionierst und dich selbst kaum noch spürst?\nGenau dafür gibt es ${n}.\n${pts.slice(0, 3).join(". ")}.\nDanach fühlst du dich ${gef}.\n${step}\n\nHIGHLIGHT „BEGLEITUNG“ (3 Stories)\n1 · ${n.replace(/^./, c => c.toUpperCase())}: Was ist das?\n2 · ${pts.slice(0, 2).join(" + ")}\n3 · ${step}`;
      const checks = [[!!v.fuer, "Klar, für wen es ist"], [!!v.gefuehl, "Sagt, wie sie sich danach fühlt"], [lines(v.was).length >= 2, "Mindestens 2 konkrete Punkte"], [true, "Ein klarer nächster Schritt"]];
      return { text, checks };
    },
    prompt: (v) => `Hilf mir, meine Begleitung (Behandlung) für Instagram klar zu beschreiben.\nName: ${v.name || "…"}\nWas passiert: ${lines(v.was).join(", ") || "…"}\nFür wen: ${v.fuer || wunsch()}\nGefühl danach: ${v.gefuehl || "…"}\nNächster Schritt: ${({ termin: "Termin über Link in Bio", dm: "Nachricht schreiben", keyword: "Keyword " + (kw(v) || "…") + " kommentieren" })[v.schritt || "termin"]}\n\nGib mir: einen Satz, der die Begleitung erklärt, einen Post-Text (Hook, 4–6 Zeilen, Aufruf), drei Story-Texte für ein Highlight und 5 Einwände meiner Wunschkundinnen mit ruhigen Antworten. Keine Preise, keine Versprechen.` },
  // ---- Profil & Planung
  { id: "profil", grp: "Profil & Planung", icon: "◉", name: "Profil-Check", desc: "12 Punkte, Wert bis 100. Was deine Bio bremst.",
    fields: [{ k: "name", label: "Name-Feld (der fett gedruckte Name)", type: "text", ph: "z. B. Sevda | Maderotherapie Mainz", def: "Oséa | Maderotherapie Mainz" },
      { k: "bio", label: "Deine Bio", type: "area", def: "Dein Körper ist dein Kompass.\nMeine Tools lösen, was Gewebe und Nervensystem festhalten.\nMaderotherapie·Kakao-Rituale\nTauch ein in die Oséa Welt\n📍 Mainz" },
      { k: "links", label: "Deine Links (Titel und Ziel)", type: "area", rows: 3, def: "OSÉA STUDIOS → osea-studios.com\nDEIN ERSTER SCHRITT ZU MIR → Fragebogen (Jotform)\nSANFT · BEGLEITEND · BEWUSST → osea-studios.com/free-guide" },
      { k: "zahlen", label: "Deine Zahlen", type: "text", def: "@oseastudios · 184 Beiträge · 99 Follower · ca. 30.000 Aufrufe in 30 Tagen · Highlights: Rauhnächte, Termine, Erfahrungen" },
      { k: "checks", label: "Trifft das zu?", type: "checks", def: ["Profilbild: mein Gesicht, hell, freundlich", "Link in Bio führt direkt zu Terminen oder Guide", "Highlights mit klaren Namen (z. B. Über mich, Behandlung, Stimmen)", "Ich poste mindestens 3× pro Woche"], options: ["Profilbild: mein Gesicht, hell, freundlich", "Link in Bio führt direkt zu Terminen oder Guide", "Highlights mit klaren Namen (z. B. Über mich, Behandlung, Stimmen)", "3 angepinnte Beiträge, die zeigen, wofür ich stehe", "Ich poste mindestens 3× pro Woche", "Die letzten 9 Beiträge sehen zusammen stimmig aus"] }],
    local(v) {
      const bio = v.bio || "", name = v.name || "", pts = [];
      const add = (ok, txt) => pts.push([!!ok, txt]);
      add(/(mainz|maderotherapie|lymph|nerv)/i.test(name), "Name-Feld enthält Suchwort (z. B. Maderotherapie Mainz)");
      add(/(für frauen|für dich|frauen)/i.test(bio), "Bio sagt, für wen du da bist");
      add(/(hilf|begleite|entlast|spür|ankommen|loslassen|lös)/i.test(bio), "Bio sagt, was sich für sie verändert");
      add(/(👇|link|termin|guide|ankommen)/i.test(bio), "Bio hat einen klaren nächsten Schritt");
      add(/mainz/i.test(bio + name), "Ort ist sichtbar");
      add(bio.length > 0 && bio.length <= 150, `Bio kurz genug (${bio.length}/150 Zeichen)`);
      for (const c of ["Profilbild: mein Gesicht, hell, freundlich", "Link in Bio führt direkt zu Terminen oder Guide", "Highlights mit klaren Namen (z. B. Über mich, Behandlung, Stimmen)", "3 angepinnte Beiträge, die zeigen, wofür ich stehe", "Ich poste mindestens 3× pro Woche", "Die letzten 9 Beiträge sehen zusammen stimmig aus"]) add((v.checks || []).includes(c), c);
      const score = Math.round(pts.filter(p => p[0]).length / pts.length * 100);
      const bioIdea = `Für Frauen, die nur noch funktionieren.\nMaderotherapie · Kakao-Rituale · 📍 Mainz\nDein Körper ist dein Kompass.\n👇 Dein erster Schritt & Free Guide`;
      const tips = [];
      if (!pts[1][0]) tips.push("Sag in der ersten Zeile, für wen du da bist. Neue Besucherinnen entscheiden in zwei Sekunden, ob sie folgen.");
      if (/SANFT · BEGLEITEND/i.test(v.links || "")) tips.push("Benenne den Guide-Link so, dass man ihn versteht, z. B. „FREE GUIDE: ANKOMMEN“. Und stell „DEIN ERSTER SCHRITT ZU MIR“ an die erste Stelle, weil jede Caption darauf verweist.");
      if (/aufrufe/i.test(v.zahlen || "") && /\b\d{2,3} Follower/i.test(v.zahlen || "")) tips.push("Viele Aufrufe, wenige Follower: Deine Reels werden gesehen, aber das Profil überzeugt noch nicht zum Folgen. Pinne 3 Beiträge an: wer du bist, wie eine Behandlung abläuft, eine Kundinnenstimme.");
      if (!/über mich|behandlung/i.test(v.zahlen || "")) tips.push("Ergänze ein Highlight „Über mich“ oder „Behandlung“, damit neue Frauen dich und den Ablauf sofort kennenlernen.");
      return { text: `Dein Profil-Wert: ${score} von 100\n\n${tips.length ? "Was dir am meisten bringt:\n" + tips.map((t, i) => `${i + 1}. ${t}`).join("\n") + "\n\n" : ""}Vorschlag für deine Bio (${[...bioIdea].length} von 150 Zeichen):\n${bioIdea}\n\nName-Feld: ${name.includes("|") ? name + " (passt, das Suchwort ist drin)" : "Sevda | Maderotherapie Mainz"}`, checks: pts, score: { score, good: [], tips: [] } };
    },
    prompt: (v) => `Prüfe mein Instagram-Profil nach 12 Punkten und gib mir einen Wert bis 100.\nName-Feld: ${v.name || "…"}\nBio: ${v.bio || "…"}\nLinks: ${v.links || "…"}\nZahlen: ${v.zahlen || "…"}\nZeig mir, was meine Bio bremst, und schreib mir 3 bessere Versionen (max. 150 Zeichen).` },
  { id: "plan", grp: "Profil & Planung", icon: "▦", name: "Content-Plan", desc: "Mehrere Wochen, Themen verteilt, ohne Wiederholung. Direkt in den Planer.",
    fields: [{ k: "wochen", label: "Wie viele Wochen?", type: "select", options: [["1", "1 Woche"], ["2", "2 Wochen"], ["4", "4 Wochen"]] }],
    local(v) {
      const n = +v.wochen || 2, th = shuffle(themeNames()); let k = 0; const entries = [];
      const start = new Date(); start.setDate(start.getDate() + ((8 - start.getDay()) % 7 || 7)); // nächster Montag
      for (let wk = 0; wk < n; wk++) for (const r of [...WEEK].sort((a, b) => ((a.day + 6) % 7) - ((b.day + 6) % 7))) {
        const d = new Date(start); d.setDate(start.getDate() + wk * 7 + ((r.day + 6) % 7));
        const theme = th[k++ % th.length], hook = pick(THEMES[theme].hooks);
        entries.push({ date: d.toISOString().slice(0, 10), kind: r.kind, title: `${r.title}: ${theme}`, note: `Hook: ${hook}` });
      }
      const text = entries.map(e => `${new Date(e.date).toLocaleDateString("de-DE", { weekday: "short", day: "2-digit", month: "2-digit" })} · ${e.kind} · ${e.title}\n   ${e.note}`).join("\n");
      return { text: text + "\n\nStories jeden Tag zwischen 18 und 20 Uhr nicht vergessen.", plan: entries };
    },
    prompt: (v) => `Erstell mir einen Instagram-Content-Plan für ${v.wochen || 2} Wochen. Mein Wochenrhythmus: ${WEEK.map(w => ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"][w.day] + " " + w.title + " (" + w.kind + ")").join(", ")}.\nVerteil meine Themen (${themeNames().join(", ")}) so, dass ich mich nicht wiederhole. Pro Tag: Format, Thema, Hook, Aufruf.` },
  { id: "audit", grp: "Profil & Planung", icon: "⚖", name: "Audit", desc: "Was funktioniert, was du streichen solltest.",
    fields: [{ k: "posts", label: "Deine letzten Beiträge, einer pro Zeile: Titel | Aufrufe", type: "area", ph: "Schwere Beine abends | 2400\nKakao-Abend | 800" }],
    local(v) {
      const rows = lines(v.posts).map(l => { const [t, n] = l.split("|"); return { t: (t || "").trim(), n: +String(n || "0").replace(/\D/g, "") || 0 }; }).filter(r => r.t);
      if (!rows.length) return { text: "Trag zuerst ein paar Beiträge ein (Titel | Aufrufe)." };
      const avg = rows.reduce((s, r) => s + r.n, 0) / rows.length, sorted = [...rows].sort((a, b) => b.n - a.n);
      const byTheme = {}; for (const r of rows) { const th = matchTheme(r.t) || "Sonstiges"; (byTheme[th] = byTheme[th] || []).push(r.n); }
      const themes = Object.entries(byTheme).map(([k, a]) => [k, Math.round(a.reduce((s, x) => s + x, 0) / a.length), a.length]).sort((a, b) => b[1] - a[1]);
      return { text: `Durchschnitt: ${Math.round(avg)} Aufrufe\n\nMehr davon:\n${sorted.slice(0, 3).map(r => `• ${r.t} (${r.n})`).join("\n")}\n\nLass das eher weg oder mach es anders:\n${sorted.slice(-3).reverse().map(r => `• ${r.t} (${r.n})`).join("\n")}\n\nThemen im Vergleich:\n${themes.map(([k, a, c]) => `• ${k}: ⌀ ${a} (${c} Beiträge)`).join("\n")}` };
    },
    prompt: (v) => `Du bist Instagram-Analystin. Prüf meine Inhalte und nenn mir die drei Muster, die mich unsichtbar machen. Vor allem die Stellen, an denen niemand einen Grund hat, mir zu folgen statt nur zu liken.\nMeine letzten Beiträge (Titel | Aufrufe):\n${v.posts || "…"}\nMeine Wunschkundinnen: ${wunsch()}.` },
  // ---- Interaktion
  { id: "comment", grp: "Interaktion", icon: "❝", name: "Kommentare", desc: "Kommentare bei anderen, die nicht nach Bot klingen. 9 Post-Arten.",
    fields: [{ k: "art", label: "Was für ein Beitrag?", type: "select", options: POST_TYPES.map(x => [x, x]) }, { k: "detail", label: "Was ist dir aufgefallen? (ein Detail aus dem Post)", type: "text", ph: "z. B. der Satz über Pausen" }],
    local(v) { if (!v.detail) return { text: "Schreib oben kurz ein Detail aus dem Beitrag rein (z. B. „der Satz über Pausen“). Nur so klingt dein Kommentar echt und nicht nach Bot." }; const D = v.detail; return { text: (COMMENT_T[v.art || POST_TYPES[0]] || []).map(x => x.replace(/\{D\}/g, D).replace(/^./, c => c.toUpperCase())).join("\n\n") }; },
    prompt: (v) => `Schreib mir 3 Kommentare für einen Instagram-Beitrag (Art: ${v.art || POST_TYPES[0]}). Detail, das mir aufgefallen ist: ${v.detail || "…"}.\nSie sollen persönlich klingen, nicht nach Bot, kein „Toller Beitrag!“, höchstens 2 Sätze.` },
  { id: "reply", grp: "Interaktion", icon: "↩", name: "Antworten", desc: "Antworten auf Kommentare unter deinen Beiträgen.",
    fields: [{ k: "art", label: "Was für ein Kommentar?", type: "select", options: REPLY_TYPES.map(x => [x, x]) }, { k: "name", label: "Ihr Vorname (optional)", type: "text" }, { k: "kommentar", label: "Der Kommentar (für Claude)", type: "area" }],
    local(v) { const N = v.name || "du"; return { text: (REPLY_T[v.art || REPLY_TYPES[0]] || []).map(x => x.replace(/\{N\}/g, N).replace(/, du\b/g, "").replace(/du, /g, "")).join("\n\n") }; },
    prompt: (v) => `Schreib mir 3 mögliche Antworten auf diesen Kommentar unter meinem Beitrag: „${v.kommentar || "…"}“${v.name ? ` (von ${v.name})` : ""}. Warm, kurz, ohne Floskeln, gern mit einer Rückfrage.` },
  { id: "dm", grp: "Interaktion", icon: "✉", name: "Nachrichten (DMs)", desc: "Nachrichten wie von einem Menschen, nicht wie von einer Verkäuferin.",
    fields: [{ k: "sit", label: "Situation", type: "select", options: DM_SIT.map(x => [x, x]) }, { k: "name", label: "Vorname", type: "text" }, { k: "detail", label: "Detail (optional)", type: "text" }],
    local(v) { const N = v.name || "du", D = v.detail || "deine Arbeit"; return { text: (DM_T[v.sit || DM_SIT[0]] || []).map(x => x.replace(/\{N\}/g, N).replace(/\{D\}/g, D)).join("\n\n") }; },
    prompt: (v) => `Schreib mir 3 Instagram-Nachrichten für diese Situation: ${v.sit || DM_SIT[0]}. Name: ${v.name || "…"}. Detail: ${v.detail || "–"}.\nSie sollen klingen wie von einem Menschen, nicht wie von einer Verkäuferin. Kurz, warm, mit einer offenen Frage.` },
  // ---- Wiederverwerten
  { id: "repurpose", grp: "Wiederverwerten", icon: "⟲", name: "Wiederverwerten", desc: "Aus einem Reel ein Karussell und Stories machen.",
    fields: [{ k: "reel", label: "Aus welchem Reel?", type: "reel" }, { k: "text", label: "…oder Text einfügen", type: "area" }],
    async local(v) {
      let src = v.text || "";
      if (!src && v.reel) { const p = await h.getProject(v.reel); src = p && p.words ? p.words.filter(w => !w.cut).map(w => w.t).join(" ") : ""; }
      if (!src) return { text: "Wähl ein Reel oder füg Text ein." };
      const sents = src.replace(/\s+/g, " ").split(/(?<=[.!?])\s+/).filter(s => words(s).length >= 4).slice(0, 7);
      const title = sents[0] || "Dein Thema";
      const slides = [{ layout: "titel", title: title.length > 70 ? title.slice(0, 67) + " …" : title, body: "Wisch weiter →" }, ...sents.slice(1, 6).map((s, i) => ({ layout: "text", title: `${i + 1}.`, body: s })), { layout: "cta", title: "Speicher dir das.", body: ctaFor(v) }];
      const stories = [`Story 1 · „Neues Reel ist online!“ + Ausschnitt`, `Story 2 · Umfrage: „${title.slice(0, 60)}“ → Ja / Nein`, `Story 3 · ${sents[1] || "Ein Satz aus dem Reel"}`, `Story 4 · Frage-Sticker: „Wie ist das bei dir?“`, `Story 5 · Beitrag teilen: „Ganzes Video hier“`];
      return { text: `KARUSSELL\n${slides.map((s, i) => `Folie ${i + 1}: ${s.title}\n${s.body}`).join("\n\n")}\n\nSTORIES\n${stories.join("\n")}`, slides, checks: swipeCheck(slides) };
    },
    prompt: (v) => `Mach aus diesem Reel-Text ein Karussell (7 Folien, mit Swipe-Logik) und eine Story-Sequenz (5 Stories mit Umfrage und Frage-Sticker):\n${v.text || "(Text aus meinem Reel)"}` },
  { id: "human", grp: "Wiederverwerten", icon: "✧", name: "KI-Sprache entschärfen", desc: "Findet typische KI-Formulierungen und macht den Text menschlich.",
    fields: [{ k: "text", label: "Dein Text", type: "area", rows: 8 }],
    local(v) {
      const a = aiCheck(v.text || ""), out = humanize(v.text || ""), b = aiCheck(out);
      return { text: out, checks: [[a.score < 25, `KI-Anteil vorher: ${a.score} %${a.hits.length ? " (" + a.hits.join(", ") + ")" : ""}`], [b.score < 25, `KI-Anteil nachher: ${b.score} %`], [!findTaboo(out, tabooList()).length, "Keine Tabuwörter"]] };
    },
    prompt: (v) => `Nimm diesen Text und zieh alle typischen KI-Formulierungen raus (z. B. „Tauche ein“, „nicht nur … sondern auch“, Gedankenstriche, Floskeln). Er soll klingen, als hätte ich ihn selbst gesprochen:\n\n${v.text || "…"}` },
  { id: "hook", grp: "Wiederverwerten", icon: "★", name: "Hook-Check", desc: "Bewertet deinen Hook mit einer Zahl und sagt, was fehlt.",
    fields: [{ k: "hook", label: "Dein Hook", type: "text" }],
    local(v) {
      const s = hookScore(v.hook), th = themeOf(v.hook) || themeNames()[0];
      const alts = shuffle(HOOK_FORMULAS).slice(0, 4).map(f => fillT(f[1], th));
      return { text: `${s.good.length ? "Stark: " + s.good.join(", ") + "\n" : ""}${s.tips.length ? "\nBesser machen:\n" + s.tips.map(x => "• " + x).join("\n") : ""}\n\nAlternativen:\n${alts.map(x => `• ${x} (${hookScore(x).score})`).join("\n")}`, score: s };
    },
    prompt: (v) => `Bewerte diesen Instagram-Hook von 0 bis 100 und sag mir ehrlich, was fehlt: „${v.hook || "…"}“. Schreib mir danach 12 bessere erste Sätze in vier Arten: Spannung, Widerspruch zum Gewohnten, das genaue Gefühl meiner Wunschkundinnen, eine offene Frage.` },
];

// Prompt-Bibliothek: Aufträge zum Kopieren (Klammern werden mit deinen Angaben gefüllt)
const PROMPTS = [
  ["Instagram", "Das ehrliche Audit", "Du bist Instagram-Analystin. Prüf meine Inhalte und nenn mir die drei Muster, die mich unsichtbar machen. Vor allem die Stellen, an denen niemand einen Grund hat, mir zu folgen statt nur zu liken. So poste ich gerade: [beschreiben]. Meine Wunschkundinnen: [wer]."],
  ["Instagram", "Der erste Satz", "Du schreibst für Instagram und weißt: Der erste Satz entscheidet. Schreib mir zu meiner Idee 12 erste Sätze in vier Arten: Spannung, Widerspruch zum Gewohnten, das genaue Gefühl meiner Wunschkundinnen und eine offene Frage. Idee: [einsetzen]. Wunschkundinnen: [wer]. Ton: [wie ich spreche]."],
  ["Instagram", "Ohne Gesicht", "Mach aus meiner Idee zwei Formate, für die niemand vor die Kamera muss: ein Karussell mit 7 Folien samt Text pro Folie und ein Reel nur mit Text, Szene für Szene. Idee: [einsetzen]. Wunschkundinnen: [wer]. Look: [meine Farben und mein Stil]."],
  ["Instagram", "Wo die Leute wegwischen", "Geh meinen Text Zeile für Zeile durch und markier jede Stelle, an der jemand wegwischen würde, mit Grund. Dann schreib alles neu, sodass jede Zeile neugierig auf die nächste macht. Inhalt: [einfügen]. Format: [Reel, Karussell oder Post]. Wunschkundinnen: [wer]."],
  ["Instagram", "Dein Standpunkt", "Schreib meinen Text in drei Fassungen, ohne Angeberei: eine mit genauen Details, eine mit ruhiger Klarheit, eine mit einer klaren Meinung, für oder gegen die man sich entscheidet. Inhalt: [einfügen]. Wunschkundinnen: [wer]. Wie ich spreche: [beschreiben]."],
  ["Denken", "Der Denkpartner", "Antworte nicht sofort. Finde erst heraus, was ich eigentlich lösen will, und stell mir die 3 wichtigsten Fragen für eine bessere Antwort. Mein Thema: [einsetzen]."],
  ["Denken", "Die ehrliche Kritikerin", "Ich stelle dir eine Idee vor. Du sollst mir nicht zustimmen. Nenn ihre 5 größten Schwächen, hinterfrag meine Annahmen und sag mir, woran sie scheitern könnte. Idee: [einsetzen]."],
  ["Denken", "Vom Ziel rückwärts", "Ich will [Ergebnis] erreichen. Arbeite vom Ziel rückwärts: Welche Schritte, Werkzeuge und Entscheidungen brauche ich, und was ist der kürzeste Weg?"],
  ["Denken", "Die Expertin", "Sei eine erfahrene Expertin für [Bereich]. Bewerte mein Vorgehen und sag mir, was Anfängerinnen falsch machen und was Profis anders machen. Mein Vorgehen: [beschreiben]."],
  ["Denken", "Die Entscheidungshilfe", "Ich schwanke zwischen [A] und [B]. Vergleich beides in einer Tabelle nach meinen Prioritäten, Risiken und Folgen und sag mir, was besser passt."],
  ["Denken", "Die Chancen-Finderin", "Analysier [mein Business]. Nenn mir 10 Chancen, die die meisten übersehen, warum es sie gibt und wie ich sie praktisch nutzen kann."],
  ["Denken", "Schneller lernen", "Ich will [Fähigkeit] lernen. Bau mir einen Lernplan mit gezieltem Üben, Selbstabfragen, Wiederholung in Abständen und echten Praxisprojekten."],
  ["Denken", "Das System", "Hilf mir, [Ziel] dauerhaft zu erreichen. Keine Motivationssprüche, sondern ein System mit täglichen Schritten, festen Auslösern und messbarem Fortschritt."],
  ["Denken", "Mehr als eine Zusammenfassung", "Hier ist ein [Artikel/Buch/Transkript]. Fass es nicht nur zusammen. Zieh die wertvollsten Erkenntnisse raus, die ich sofort umsetzen kann: [einfügen]."],
  ["Denken", "Die Beraterin", "Sei meine strategische Beraterin. Meine Situation: [Kontext]. Mein Ziel: [Ziel]. Was sind meine größten Hebel, was sollte ich lassen und was sind die nächsten 3 Schritte?"],
];

// ------------------------------------------------------------ Auftrag für Claude bauen
function fullPrompt(task) {
  const st = h.settings();
  return `${task}\n\n---\nSo klinge ich (bitte genau so schreiben):\n${voiceMd()}\n\nÜber meine Marke:\n${(st.brand || "").slice(0, 1800)}\n\nMein Wochenrhythmus: ${WEEK_IDEAS.map(x => x.label).join(", ")}.\nMeine Begleitungen: ${OFFERS.map(o => o.name).join(", ")}.\nSo baue ich Captions auf: ${CAPTION_RULES}\nJede Instagram-Caption endet (vor den Keywords) wörtlich mit diesem festen Abschluss, ohne Gruß mit Namen:\n${capEnd()}\nKeywords am Caption-Ende: 5 in GROSSBUCHSTABEN, mit · getrennt, bei jedem Beitrag neu passend zum Thema gewählt (wie SEO, auch für Google), mindestens eins mit Mainz. Zum Beispiel: ${st.keywords || KEYWORDS_TEXT}\nHashtags: ${st.tagsOn ? (st.hashtags || HASHTAGS_TEXT) : "keine"}\n${st.captionExamples ? `\nZwei meiner echten Captions als Vorlage (Stil, Länge und Aufbau genau so):\n${st.captionExamples.slice(0, 3500)}\n` : ""}\nWichtig: Schreib auf Deutsch, in meiner Stimme. Verwende NIE diese Wörter: ${lines(tabooList()).join(", ")}. Keine Gedankenstriche, keine KI-Floskeln.`;
}
function copyText(t, msg = "Kopiert.") {
  // ohne await, damit Safari das Kopieren als Fingertipp erkennt
  const fallback = () => { const ta = document.createElement("textarea"); ta.value = t; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0"; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); } catch {} ta.remove(); };
  try { navigator.clipboard.writeText(t).then(() => h.toast(msg), () => { fallback(); h.toast(msg); }); }
  catch { fallback(); h.toast(msg); }
}
function openInClaude(prompt) {
  copyText(prompt, "Auftrag kopiert. Falls er in Claude nicht schon drinsteht: einfach einfügen.");
  const url = prompt.length < 9000 ? "https://claude.ai/new?q=" + encodeURIComponent(prompt) : "https://claude.ai/new";
  window.open(url, "_blank");
}

// ------------------------------------------------------------ Ansicht
let cur = null, lastResult = null;
const state = {}; // Eingaben je Werkzeug merken
export async function openSocial(tool) {
  h.pause(); await loadVoice(); h.show("social");
  if (!tool || tool === "home") return renderHome();
  if (tool === "stimme") return renderVoice();
  if (tool === "prompts") return renderPrompts();
  if (tool === "guide") return renderGuide();
  if (tool === "bank") return renderBank();
  openTool(tool);
}
function renderHome() {
  cur = null; window.scrollTo(0, 0);
  const groups = [...new Set(TOOLS.map(t => t.grp))];
  const fill = voiceFill();
  $("socBody").innerHTML = `
    <section class="hero"><div class="eyebrow">Social-Media-Studio</div><h1>Alles für Instagram. <em>In deiner Stimme.</em></h1>
      <p class="sub">Skripte, Captions, Karussells, Stories, Kommentare und Pläne. Kostenlos aus deinen Vorlagen, und für jedes Werkzeug ein fertiger Auftrag für Claude.</p></section>
    <section class="card voicecard ${fill >= 75 ? "ok" : ""}"><div><div class="eyebrow">Der wichtigste Schritt</div><h2>Meine <em>Stimme</em></h2>
      <p class="sub">Ohne sie klingt alles nach Standard. Mit ihr klingt es nach dir. Zu ${fill} % ausgefüllt.</p></div>
      <div class="vbar"><div style="width:${fill}%"></div></div><button data-open="stimme">${fill >= 75 ? "Stimme ansehen" : "Stimme festlegen"} →</button></section>
    <section class="steps4 soc-steps">
      <div data-open="profil"><span>1</span><b>Profil prüfen</b><small>Wert bis 100, Bio in Ordnung bringen.</small></div>
      <div data-open="stimme"><span>2</span><b>Stimme festlegen</b><small>Ohne sie bringt der Rest wenig.</small></div>
      <div data-open="reel"><span>3</span><b>Erstes Skript</b><small>Reel-Skript und Caption dazu.</small></div>
      <div data-open="plan"><span>4</span><b>Plan</b><small>Die nächsten Wochen, direkt im Planer.</small></div>
    </section>
    ${groups.map(g => `<h3 class="soc-grp">${g}</h3><div class="tools">${TOOLS.filter(t => t.grp === g).map(t => `<button class="tool" data-open="${t.id}"><i>${t.icon}</i><b>${t.name}</b><small>${t.desc}</small></button>`).join("")}</div>`).join("")}
    <h3 class="soc-grp">Bibliothek</h3><div class="tools"><button class="tool" data-open="bank"><i>✦</i><b>Inhalts-Bank</b><small>Über 150 Hooks, Ideen nach Wochentag, Captions, Stories und Aufrufe.</small></button><button class="tool" data-open="prompts"><i>❡</i><b>Prompt-Bibliothek</b><small>15 erprobte Aufträge für Claude, mit deinen Angaben gefüllt.</small></button></div>`;
  $("socBody").querySelectorAll("[data-open]").forEach(b => b.onclick = () => openSocial(b.dataset.open).then(() => h.markSide("social:" + b.dataset.open)));
}
// ------------------------------------------------------------ Inhalts-Bank
const BTABS = [["heute", "Heute dran"], ["hooks", "Hooks"], ["ideen", "Ideen"], ["captions", "Captions"], ["karussells", "Karussells"], ["begleit", "Begleitungen"], ["stories", "Stories"], ["aufrufe", "Aufrufe"], ["saetze", "Meine Sätze"], ["fav", "★ Gemerkt"]];
let bTab = "heute", bTheme = "", bQuery = "", bItems = [], bUsed = new Set(), bFav = new Set(), bSeed = 0;
const DAYS = ["Sonntag", "Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag"];
function themeBody(theme) {
  const k = THEMES[theme] ? theme : matchTheme(theme || "");
  if (k && THEMES[k]) return THEMES[k].body;
  const b = lines(voice && voice.beispiel); return b.length ? [b[(bSeed) % b.length], b[(bSeed + 3) % b.length]] : ["Dein Körper ist dein Kompass.", "Du darfst einfach da sein."];
}
const STAY = ["Einfach so.", "Man muss es spüren.", "Leicht. Ruhig. Bei dir.", "Du darfst.", "Ganz bei dir.", "Und das reicht."];
const AFTER = ["Und du spürst, wie viel leichter du sein kannst.", "Und wenn du aufstehst, ist da etwas, das du lange nicht gespürt hast: Stille in dir.", "Danach gehst du aufrechter.\nLeichter.\nUnd ein Stück mehr bei dir.", "Und dann gehst du nach Hause.\nMit einem Körper, der wieder dir gehört."];
function fillFrame(tpl, theme, hook, own) {
  const body = own ? [own, own] : themeBody(theme), sign = capEnd();
  const cta = CTA_BANK[(bSeed + tpl.length) % CTA_BANK.length];
  const tags = tagsFor(h.settings());
  const out = tpl.replace(/\{H\}/g, hook).replace(/\{T\}/g, theme).replace(/\{B1\}/g, body[0] || "").replace(/\{B2\}/g, body[1] || body[0] || "").replace(/\{A\}/g, cta).replace(/\{S\}/g, sign).replace(/\{M\}/g, MADERO_SATZ).replace(/\{Q\}/g, BODY_QUESTIONS[(bSeed + hook.length) % BODY_QUESTIONS.length]).replace(/\{D\}/g, AFTER[(bSeed + hook.length) % AFTER.length]).replace(/\{L\}/g, STAY[(bSeed + hook.length) % STAY.length]);
  return [out, suggestKeywords([theme, hook, ...body].join(" ")), tags].filter(Boolean).join("\n\n");
}
function allHooks() {
  const out = [];
  for (const [t, hs] of Object.entries(BANK_THEMES)) for (const x of hs) out.push({ text: x, tag: t, kind: "hook" });
  for (const [k, hs] of Object.entries(BANK_KINDS)) for (const x of hs) out.push({ text: x, tag: k, kind: "hook" });
  return out;
}
function bankList() {
  const q = bQuery.toLowerCase();
  let list = [];
  if (bTab === "heute") {
    const d = new Date().getDay(), w = WEEK_IDEAS.find(x => x.day === d);
    list = w.ideas.map(([t, how, hook]) => ({ text: hook, title: t, how, tag: w.label, kind: "idee", pk: w.kind }));
  } else if (bTab === "hooks") list = allHooks().filter(x => !bTheme || x.tag === bTheme);
  else if (bTab === "ideen") list = WEEK_IDEAS.flatMap(w => w.ideas.map(([t, how, hook]) => ({ text: hook, title: t, how, tag: w.label, kind: "idee", pk: w.kind })));
  else if (bTab === "captions") {
    const theme = bTheme || Object.keys(BANK_THEMES)[bSeed % Object.keys(BANK_THEMES).length];
    const hs = BANK_THEMES[theme] || [theme];
    list = FRAMES.map(([n, tpl], i) => { const hook = hs[(i + bSeed) % hs.length]; return { text: fillFrame(tpl, theme, hook), title: n, tag: theme, kind: "caption", hook }; });
  } else if (bTab === "begleit") list = OFFERS.flatMap(o => [
    ...o.hooks.map(x => ({ text: x, tag: o.name, kind: "hook" })),
    { text: fillFrame(FRAMES[9][1], o.name, o.hooks[0], o.text), title: "Caption", tag: o.name, kind: "caption", hook: o.hooks[0] },
    { text: o.story, tag: o.name, kind: "story" }]).filter(x => !bTheme || x.tag === bTheme);
  else if (bTab === "karussells") list = CAROUSELS.map(c => ({ text: c.slides.map(x => [x.title, x.body].filter(Boolean).join(" ")).join("\n").replace(/\*/g, ""), title: c.name, tag: { still: "Stille Körnung", leise: "Leise Gedanken" }[c.theme] || "Marken-Look", how: "Ziel: " + c.goal + " · " + c.slides.length + " Folien, fertig gestaltet", kind: "karussell", car: c }));
  else if (bTab === "stories") list = STORY_BANK.map(x => ({ text: x, tag: "Story", kind: "story" }));
  else if (bTab === "aufrufe") list = CTA_BANK.map(x => ({ text: x, tag: "Aufruf", kind: "cta" }));
  else if (bTab === "saetze") list = lines(voice && voice.beispiel).map(x => ({ text: x, tag: "Meine Stimme", kind: "satz" }));
  else if (bTab === "fav") list = [...bFav].map(x => ({ text: x, tag: "Gemerkt", kind: x.length > 160 ? "caption" : "hook" }));
  if (q) list = list.filter(x => (x.text + " " + (x.title || "") + " " + x.tag).toLowerCase().includes(q));
  return list;
}
function bankFilters() {
  if (bTab === "hooks") return ["", ...Object.keys(BANK_THEMES), ...Object.keys(BANK_KINDS)];
  if (bTab === "captions") return ["", ...Object.keys(BANK_THEMES)];
  if (bTab === "begleit") return ["", ...OFFERS.map(o => o.name)];
  return null;
}
async function renderBank() {
  window.scrollTo(0, 0);
  bUsed = new Set((await h.kvGet("bankUsed")) || []); bPosted = String((await h.kvGet("posted")) || POSTED_HOOKS).split("\n").filter(Boolean); bFav = new Set((await h.kvGet("bankFav")) || []);
  const d = new Date().getDay(), w = WEEK_IDEAS.find(x => x.day === d);
  $("socBody").innerHTML = `
    <section class="hero"><div class="eyebrow">Inhalts-Bank</div><h1>Alles für deine Posts. <em>In deiner Stimme.</em></h1>
      <p class="sub">Hooks, Ideen, Captions und Stories, fertig zum Kopieren. Heute ist ${DAYS[d]}: <b>${esc(w.label.split(" · ")[1])}</b>.</p></section>
    <div class="banktop"><input id="bQ" placeholder="Suchen, z. B. Beine, Kakao, Rauhnächte …" value="${esc(bQuery)}"></div>
    <div class="row wrap btabs">${BTABS.map(([k, l]) => `<button class="chip${bTab === k ? " active" : ""}" data-bt="${k}">${l}</button>`).join("")}</div>
    <div id="bFilt"></div><div id="bList" class="blist"></div>
    <section class="card howto2"><div class="eyebrow">Noch mehr davon</div><p>Claude schreibt dir neue Varianten, mit deinem ganzen Stimm-Profil im Auftrag.</p>
      <div class="row wrap"><button id="bMore">In Claude öffnen</button><button class="ghost" id="bMoreCopy">Auftrag kopieren</button></div></section>`;
  $("bQ").oninput = (e) => { bQuery = e.target.value; drawBank(); };
  $("socBody").querySelectorAll("[data-bt]").forEach(b => b.onclick = () => { bTab = b.dataset.bt; bTheme = ""; $("socBody").querySelectorAll("[data-bt]").forEach(x => x.classList.toggle("active", x === b)); drawBank(); });
  const morePrompt = () => fullPrompt(({ hooks: `Schreib mir 20 neue Instagram-Hooks${bTheme ? ` zum Thema „${bTheme}“` : ""}. Direkt und berührend aus dem Schmerzpunkt meiner Wunschkundin, ohne Angst oder Alarm. Höchstens 10 Wörter. Keine Wiederholung dieser Hooks: ${allHooks().slice(0, 25).map(x => x.text).join(" | ")}`,
    captions: `Schreib mir 3 Instagram-Captions${bTheme ? ` zum Thema „${bTheme}“` : ""}. Hook in der ersten Zeile, kurze ruhige Sätze mit Weißraum, ein sanfter Aufruf, Abschluss mit meiner Grußformel, danach meine Keywords und 3 bis 5 Hashtags.`,
    ideen: `Gib mir 14 Content-Ideen für die nächsten zwei Wochen nach meinem Wochenrhythmus (${WEEK_IDEAS.map(x => x.label).join(", ")}). Pro Idee: Format, Hook, was man sieht, Aufruf.`,
    begleit: `Schreib mir für ${bTheme || "jede meiner Begleitungen (" + OFFERS.map(o => o.name).join(", ") + ")"} je 3 Hooks, eine Caption und eine Story-Idee. Ohne Preise, ohne Druck, ohne das Wort Angebot.`,
    stories: "Gib mir 10 Story-Ideen mit Umfrage-, Frage- oder Emoji-Sticker, die Nähe schaffen und zu meinen Reels führen." })[bTab] || `Gib mir Content-Ideen für heute (${w.label}) mit Hook, Ablauf und Caption.`);
  $("bMore").onclick = () => openInClaude(morePrompt());
  $("bMoreCopy").onclick = () => copyText(morePrompt(), "Auftrag kopiert.");
  drawBank();
}
function drawBank() {
  const f = bankFilters();
  $("bFilt").innerHTML = f ? `<div class="row wrap chips-sm">${f.map(t => `<button class="chip${bTheme === t ? " active" : ""}" data-bf="${esc(t)}">${t ? esc(t) : "Alle"}</button>`).join("")}${bTab === "captions" ? `<button class="chip" id="bMix">↻ Neu mischen</button>` : ""}</div>` : "";
  $("bFilt").querySelectorAll("[data-bf]").forEach(b => b.onclick = () => { bTheme = b.dataset.bf; drawBank(); });
  if ($("bMix")) $("bMix").onclick = () => { bSeed++; drawBank(); };
  bItems = bankList();
  const isPosted = (x) => x.kind === "hook" && bPosted.some(p => similar(x.text, p));
  $("bList").innerHTML = bItems.length ? bItems.map((x, i) => { const pd = isPosted(x); return `<div class="bitem ${x.kind}${bUsed.has(x.text) || pd ? " used" : ""}">
      <div class="bmeta"><span>${esc(x.tag)}</span>${x.title ? `<b>${esc(x.title)}</b>` : ""}${bUsed.has(x.text) ? `<em>schon benutzt</em>` : pd ? `<em>ähnlich schon gepostet</em>` : ""}</div>
      ${x.how ? `<p class="bhow">${esc(x.how)}</p>` : ""}<div class="btext">${esc(x.text).replace(/\n/g, "<br>")}</div>
      <div class="row wrap bacts"><button class="small" data-a="copy" data-i="${i}">Kopieren</button>
        <button class="ghost small" data-a="fav" data-i="${i}">${bFav.has(x.text) ? "★ Gemerkt" : "☆ Merken"}</button>
        <button class="ghost small" data-a="used" data-i="${i}">${bUsed.has(x.text) ? "↺ Wieder frei" : "✓ Benutzt"}</button>
        ${x.kind === "karussell" ? `<button class="small" data-a="car" data-i="${i}">Im Karussell-Studio öffnen →</button><button class="ghost small" data-a="capcar" data-i="${i}">Caption kopieren</button>` : ""}
        ${x.kind === "hook" || x.kind === "idee" ? `<button class="ghost small" data-a="cap" data-i="${i}">Caption dazu →</button>` : ""}
        <button class="ghost small" data-a="plan" data-i="${i}">In den Planer</button></div></div>`; }).join("") : `<p class="hint">Nichts gefunden.</p>`;
  $("bList").querySelectorAll("[data-a]").forEach(b => b.onclick = () => bankAct(b.dataset.a, bItems[+b.dataset.i]));
}
async function bankAct(a, x) {
  if (a === "copy") { copyText(x.text, "Kopiert."); return; }
  if (a === "car") { h.newCarousel(x.car.slides.map(s => ({ ...s })), x.car.name, x.car.theme); return; }
  if (a === "capcar") { copyText(carCaption(x.car), "Caption kopiert."); return; }
  if (a === "fav") { bFav.has(x.text) ? bFav.delete(x.text) : bFav.add(x.text); await h.kvPut("bankFav", [...bFav]); drawBank(); return; }
  if (a === "used") { bUsed.has(x.text) ? bUsed.delete(x.text) : bUsed.add(x.text); await h.kvPut("bankUsed", [...bUsed]); drawBank(); return; }
  if (a === "cap") { const th = BANK_THEMES[x.tag] ? x.tag : (matchTheme(x.text) || ""); state.caption = { ...(state.caption || {}), hook: x.text, thema: th }; await openSocial("caption"); h.markSide("social:caption"); return; }
  if (a === "plan") {
    const list = (await h.kvGet("plan")) || [];
    list.push({ id: uid(), date: "", time: "18:00", title: (x.title || x.text).slice(0, 60), kind: x.pk || (x.kind === "story" ? "Story" : x.kind === "caption" ? "Post" : "Reel"), status: "Idee", note: x.text + (x.how ? "\n\n" + x.how : ""), ref: "" });
    await h.kvPut("plan", list); h.toast("Im Ideen-Speicher des Planers abgelegt.");
  }
}

// ------------------------------------------------------------ Tour (wie ein kurzes Video)
const TOUR = [
  ["1stimme", "Einmal festlegen, wie du klingst.", "Dann schreibt alles wie du.", "social:stimme"],
  ["2viral", "Idee eintippen, Häkchen setzen.", "Ab 75 lohnt sich das Filmen.", "social:viral"],
  ["3skript", "Thema antippen, „Vorschlag erstellen“.", "Dein Skript steht.", "social:reel"],
  ["4schnitt", "Video rein.", "Durchgestrichene Wörter fliegen raus.", "new"],
  ["5hook", "Einen Hook antippen.", "Er steht sofort im Video.", "hook:sec-hook"],
  ["6look", "Einen Look antippen.", "Schrift, Farbe und Licht passen zusammen.", "look:sec-mood"],
  ["7caption", "Stil wählen, kopieren.", "Deine Hashtags sind schon dabei.", "hook:sec-caption"],
  ["8planer", "Ab in den Planer.", "Von dort gibst du es an Instagram.", "plan"],
];
export function openTour() {
  let i = 0, timer = null, paused = false;
  const el = document.createElement("div"); el.className = "tour";
  el.innerHTML = `<div class="tbars">${TOUR.map(() => "<i><b></b></i>").join("")}</div>
    <button class="tclose" aria-label="Schließen">✕</button>
    <div class="timg"><img alt=""></div>
    <div class="tcap"><small></small><h2></h2><p></p>
      <div class="row wrap"><button class="tgo">Hier ausprobieren →</button><button class="ghost tpause">❚❚ Pause</button></div></div>
    <button class="tprev" aria-label="Zurück"></button><button class="tnext" aria-label="Weiter"></button>`;
  document.body.appendChild(el);
  TOUR.forEach(t => { const im = new Image(); im.src = `tour/${t[0]}.jpg`; });
  const close = () => { clearTimeout(timer); el.remove(); try { localStorage.setItem("osea-tour", "1"); } catch {} };
  const show = (k) => {
    if (k >= TOUR.length) return close();
    i = Math.max(0, k); const [img, a, b] = TOUR[i];
    el.querySelector("img").src = `tour/${img}.jpg`;
    el.querySelector("small").textContent = `Schritt ${i + 1} von ${TOUR.length}`;
    el.querySelector("h2").textContent = a; el.querySelector("p").textContent = b;
    el.querySelectorAll(".tbars i").forEach((x, j) => { x.className = j < i ? "done" : j === i ? "now" : ""; });
    const bar = el.querySelectorAll(".tbars i")[i]; bar.classList.remove("now"); void bar.offsetWidth; bar.classList.add("now");
    el.classList.toggle("paused", paused);
    clearTimeout(timer); if (!paused) timer = setTimeout(() => show(i + 1), 5000);
  };
  el.querySelector(".tclose").onclick = close;
  el.querySelector(".tprev").onclick = () => show(i - 1);
  el.querySelector(".tnext").onclick = () => show(i + 1);
  el.querySelector(".tpause").onclick = (e) => { paused = !paused; e.target.textContent = paused ? "▶ Weiter" : "❚❚ Pause"; show(i); };
  el.querySelector(".tgo").onclick = () => { const go = TOUR[i][3]; close(); h.goSide(go); };
  show(0);
}

// ------------------------------------------------------------ So geht's (Einführung)
const FLOW = [
  ["social:stimme", "Stimme einrichten", "Einmal ein paar echte Sätze von dir eintragen. Dann klingt alles nach dir.", "10 Minuten, nur einmal"],
  ["social:viral", "Idee prüfen", "Der Viral-Check sagt dir, ob sich das Filmen lohnt.", "2 Minuten"],
  ["social:reel", "Skript schreiben", "Thema antippen, Vorschlag erstellen. Fertig.", "5 Minuten"],
  ["new", "Reel filmen und schneiden", "„Neues Reel“ antippen. Dann oben die Schritte 1 bis 8 durchgehen.", "10 bis 20 Minuten"],
  ["hook:sec-caption", "Caption fertig machen", "Stil wählen, kopieren. Hashtags sind dabei.", "2 Minuten"],
  ["export:sec-publish", "Veröffentlichen", "Schritt 8: Plattform wählen, teilen, Caption einsetzen. Instagram, TikTok oder LinkedIn.", "2 Minuten"],
];
const AREAS = [
  ["Start, Meine Marke, Mein Planer", [["home", "Start", "Deine Reels und der schnelle Weg zu einem neuen Video."], ["brand", "Meine Marke", "Dein Markenprofil mit Tabuwörtern, Keywords und Hashtags. Alle Texte halten sich daran."], ["plan", "Mein Planer", "Dein Kalender. Hier landen Reels, Karussells und Pläne aus den Werkzeugen."]]],
  ["Das Fundament", [["social:stimme", "Marke & Stimme", "Wie du sprichst. Wird an jeden Text und jeden Auftrag für Claude angehängt."], ["social:profil", "Profil-Check", "Prüft Name und Bio und gibt dir einen Wert bis 100, mit Vorschlag für eine bessere Bio."], ["social:prompts", "Prompt-Bibliothek", "15 fertige Aufträge für Claude. Tippen, und Claude öffnet sich mit dem Auftrag."]]],
  ["Social-Media-Werkzeuge", [["studio", "Cutting Studio", "Dein Reel schneiden. Oben die Schritte 1 bis 8, von Import bis Veröffentlichen."], ["social:repurpose", "Content-Remixer", "Macht aus einem fertigen Reel ein Karussell und eine Story-Reihe."], ["carousel", "Karussell-Studio", "Folien gestalten und als Bilder speichern."], ["text", "Text-Reel-Studio", "Reels ohne Sprechen: nur Text auf einem Video oder Bild."], ["social:story", "Story-Ablauf", "6 bis 7 Stories mit Umfrage und Frage-Sticker."], ["social:angebot", "Deine Begleitung", "Deine Begleitung klar in Worte fassen, mit Post-Text und Highlight."]]],
  ["Instagram-Helfer", [["social:bank", "Inhalts-Bank", "Über 150 Hooks, Ideen für jeden Wochentag, fertige Captions und Stories. Tippen, kopieren, fertig."], ["social", "Alle Helfer", "Alle Werkzeuge auf einer Seite."], ["social:caption", "Caption, Hook-Check, Viral-Check", "Texte schreiben und prüfen, bevor du postest."], ["social:plan", "Content-Plan und Audit", "Plan für mehrere Wochen, und ein Blick, was bei dir gut lief."], ["social:comment", "Kommentare, Antworten, Nachrichten", "Texte für den Austausch, die nicht nach Bot klingen."], ["social:human", "KI-Sprache entschärfen", "Macht einen Text wieder menschlich."]]],
  ["Feinschliff im Reel", [["look:sec-look", "Untertitel, Bild, Licht, Geräusche, Cover …", "Die Details im Reel. Brauchst du nur, wenn du etwas genauer einstellen willst."]]],
];
function renderGuide() {
  window.scrollTo(0, 0);
  $("socBody").innerHTML = `
    <section class="hero"><div class="eyebrow">So geht's</div><h1>Dein Weg zum <em>fertigen Beitrag</em></h1>
      <p class="sub">Schau dir die Tour an. Sie dauert 40 Sekunden.</p>
      <button class="tourbtn" id="tourBtn"><span>▶</span>Tour ansehen</button></section>
    <h3 class="soc-grp">Oder Schritt für Schritt</h3>
    <div class="flow">${FLOW.map(([go, t, d, z], i) => `<button class="flowstep" data-go="${go}"><span>${i + 1}</span><div><b>${t}</b><p>${d}</p><small>${z}</small></div><em>Öffnen →</em></button>`).join("")}</div>
    <section class="card howto2"><div class="eyebrow">Gut zu wissen</div>
      <p><b>„Vorschlag erstellen“</b> ist kostenlos und geht sofort. <b>„In Claude öffnen“</b> öffnet die Claude-App mit einem fertigen Auftrag. Steht er dort nicht schon drin, tippst du lange ins Eingabefeld und wählst „Einsetzen“.</p>
      <p><b>Chat mit Claude</b> (unten im Cutting Studio und in den Werkzeugen): Frag etwas, und Claude bekommt deine Stimme und dein Reel gleich mit.</p>
      <p>Alles wird nur auf diesem iPad gespeichert.</p></section>
    <h3 class="soc-grp">Was steckt wo?</h3>
    ${AREAS.map(([g, items]) => `<div class="area"><div class="eyebrow">${g}</div>${items.map(([go, n, d]) => `<button class="arow" data-go="${go}"><b>${n}</b><span>${d}</span></button>`).join("")}</div>`).join("")}`;
  $("socBody").querySelectorAll("[data-go]").forEach(b => b.onclick = () => h.goSide(b.dataset.go));
  $("tourBtn").onclick = openTour;
}

function renderVoice() {
  window.scrollTo(0, 0);
  $("socBody").innerHTML = `<button class="ghost small back" id="socBack">← Alle Werkzeuge</button>
    <section class="hero"><div class="eyebrow">Meine Stimme</div><h1>So <em>klinge</em> ich.</h1><p class="sub">Jedes Werkzeug und jeder Auftrag für Claude nutzt diese Angaben. Je genauer, desto mehr klingt es nach dir.</p></section>
    <section class="card">${VOICE_FIELDS.map(([k, l, ph]) => `<label>${l}<textarea data-v="${k}" rows="${({ beispiel: 10, nie: 6, typisch: 6, anfaenge: 6, nogos: 6, ansprache: 6 })[k] || 3}" placeholder="${esc(ph)}"></textarea></label>`).join("")}
      <div class="row wrap"><button id="vSave">Speichern</button><button class="ghost" id="vCopy">Als voice.md kopieren</button><button class="ghost" id="vReset">Mein Stimm-Profil wiederherstellen</button></div></section>`;
  $("socBody").querySelectorAll("[data-v]").forEach(t => t.value = voice[t.dataset.v] || "");
  const read = () => { $("socBody").querySelectorAll("[data-v]").forEach(t => voice[t.dataset.v] = t.value); };
  $("vSave").onclick = async () => { read(); await h.kvPut("voice", voice); h.toast("Deine Stimme ist gespeichert."); };
  $("vCopy").onclick = () => { read(); copyText(voiceMd(), "voice.md kopiert."); };
  $("vReset").onclick = () => { voice = defaultVoice(); renderVoice(); };
  $("socBack").onclick = () => { renderHome(); h.markSide("social"); };
}
function renderPrompts() {
  window.scrollTo(0, 0);
  const fillP = (p) => p.replace(/\[wer\]/g, wunsch()).replace(/\[wie ich spreche\]|\[beschreiben\](?=\.\s*$)/g, voice.ansprache || "[wie ich spreche]").replace(/\[meine Farben und mein Stil\]/g, "Oséa-Farben #350e13 und #eeeae7, ruhig, warm, Montserrat").replace(/\[mein Business\]/g, "Oséa Studios, Maderotherapie in Mainz");
  $("socBody").innerHTML = `<button class="ghost small back" id="socBack">← Alle Werkzeuge</button>
    <section class="hero"><div class="eyebrow">Bibliothek</div><h1>Aufträge für <em>Claude</em></h1><p class="sub">Tipp auf „Kopieren“ oder „In Claude öffnen“. Was in [Klammern] steht, ersetzt du durch deine Angaben. Deine Stimme hängt automatisch dran.</p></section>
    ${["Instagram", "Denken"].map(g => `<h3 class="soc-grp">${g === "Instagram" ? "Für Instagram" : "Zum Denken und Planen"}</h3><div class="prompts">${PROMPTS.filter(p => p[0] === g).map((p, i) => `<div class="pcard"><b>${esc(p[1])}</b><p>${esc(fillP(p[2]))}</p><div class="row"><button class="ghost small" data-c="${PROMPTS.indexOf(p)}">Kopieren</button><button class="small" data-o="${PROMPTS.indexOf(p)}">In Claude öffnen</button></div></div>`).join("")}</div>`).join("")}`;
  $("socBody").querySelectorAll("[data-c]").forEach(b => b.onclick = () => copyText(fullPrompt(fillP(PROMPTS[+b.dataset.c][2])), "Auftrag kopiert."));
  $("socBody").querySelectorAll("[data-o]").forEach(b => b.onclick = () => openInClaude(fullPrompt(fillP(PROMPTS[+b.dataset.o][2]))));
  $("socBack").onclick = () => { renderHome(); h.markSide("social"); };
}
async function fieldHtml(f, val) {
  if (val == null && f.def != null) val = f.def;
  const id = "sf_" + f.k;
  if (f.type === "area") return `<label>${f.label}<textarea id="${id}" rows="${f.rows || 4}" placeholder="${esc(f.ph || "")}">${esc(val || "")}</textarea></label>`;
  if (f.type === "select") return `<label>${f.label}<select id="${id}">${f.options.map(([v, l]) => `<option value="${esc(v)}"${String(val ?? "") === v ? " selected" : ""}>${esc(l)}</option>`).join("")}</select></label>`;
  if (f.type === "theme") return `<label>${f.label}<input id="${id}" value="${esc(val || "")}" placeholder="z. B. Schwere Beine"></label><div class="row wrap chips-sm">${themeNames().map(t => `<button class="chip${val === t ? " active" : ""}" data-theme="${esc(t)}">${esc(t)}</button>`).join("")}</div>`;
  if (f.type === "checks") return `<div class="lbl" style="margin-top:10px">${f.label}</div><div class="checks">${f.options.map((o, i) => `<label class="check"><input type="checkbox" data-ck="${f.k}" value="${esc(o)}"${(val || []).includes(o) ? " checked" : ""}> ${esc(o)}</label>`).join("")}</div>`;
  if (f.type === "reel") { const ps = await h.listProjects(); return `<label>${f.label}<select id="${id}"><option value="">– kein Reel –</option>${ps.map(p => `<option value="${p.id}"${val === p.id ? " selected" : ""}>${esc(p.name)}</option>`).join("")}</select></label>`; }
  return `<label>${f.label}<input id="${id}" value="${esc(val || "")}" placeholder="${esc(f.ph || "")}"></label>`;
}
function readFields(t) {
  const v = {};
  for (const f of t.fields) {
    if (f.type === "checks") v[f.k] = [...$("socBody").querySelectorAll(`[data-ck="${f.k}"]:checked`)].map(x => x.value);
    else { const el = $("sf_" + f.k); v[f.k] = el ? el.value.trim() : ""; }
  }
  return v;
}
async function openTool(id) {
  const t = TOOLS.find(x => x.id === id); if (!t) return renderHome();
  cur = t; lastResult = null; window.scrollTo(0, 0);
  const v = state[id] || {};
  const fields = (await Promise.all(t.fields.map(f => fieldHtml(f, v[f.k])))).join("");
  const hasKey = h.settings().hasApiKey;
  $("socBody").innerHTML = `<button class="ghost small back" id="socBack">← Alle Werkzeuge</button>
    <section class="hero"><div class="eyebrow">${esc(t.grp)}</div><h1>${esc(t.name)}</h1><p class="sub">${esc(t.desc)}</p></section>
    <div class="soc-grid">
      <section class="card"><div class="stepl"><span>1</span>Deine Angaben</div>${fields}
        <div class="row wrap"><button id="socGo">✨ Vorschlag erstellen</button>${hasKey ? `<button class="ghost" id="socAI">Direkt mit Claude</button>` : ""}</div>
        <div class="howto"><b>Mit Claude noch besser:</b> Tipp auf „Auftrag kopieren“ und füg ihn in der Claude-App ein. Deine Stimme hängt automatisch dran.
          <div class="row wrap"><button class="ghost small" id="socCopyP">Auftrag kopieren</button><button class="ghost small" id="socOpenP">In Claude öffnen</button></div></div>
      </section>
      <section class="card"><div class="stepl"><span>2</span>Ergebnis</div>
        <div id="socScore"></div>
        <textarea id="socOut" rows="14" placeholder="Hier erscheint dein Vorschlag. Du kannst alles ändern."></textarea>
        <div id="socChecks" class="checklist"></div>
        <div class="row wrap" id="socActs"></div>
      </section>
    </div>`;
  $("socBack").onclick = () => { state[id] = readFields(t); renderHome(); h.markSide("social"); };
  $("socBody").querySelectorAll("[data-theme]").forEach(b => b.onclick = () => { const inp = b.parentElement.previousElementSibling.querySelector("input"); inp.value = b.dataset.theme; b.parentElement.querySelectorAll(".chip").forEach(x => x.classList.toggle("active", x === b)); });
  $("socGo").onclick = () => run(t);
  $("socCopyP").onclick = () => copyText(fullPrompt(t.prompt(readFields(t))), "Auftrag kopiert. In Claude einfach einfügen.");
  $("socOpenP").onclick = () => openInClaude(fullPrompt(t.prompt(readFields(t))));
  if ($("socAI")) $("socAI").onclick = () => runAI(t);
  $("socOut").oninput = () => showChecks(t, $("socOut").value);
  if (v.__out) { $("socOut").value = v.__out; showChecks(t, v.__out); }
}
function scoreHtml(s) {
  if (!s) return "";
  const c = s.score >= 75 ? "good" : s.score >= 50 ? "mid" : "low";
  return `<div class="score ${c}"><b>${s.score}</b><span>von 100</span>${s.good && s.good.length ? `<small>${esc(s.good.join(" · "))}</small>` : ""}</div>${s.tips && s.tips.length ? `<ul class="tips">${s.tips.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}`;
}
function showChecks(t, text) {
  let checks = lastResult && lastResult.checks;
  if (t.id === "caption") checks = captionCheck(text);
  else if (t.id === "reel") checks = beatsCheck(text, +($("sf_laenge") || {}).value || 30);
  const ai = aiCheck(text);
  const all = [...(checks || []), ...(t.id !== "human" && text ? [[ai.score < 25, `Klingt nach dir, nicht nach KI (${ai.score} %${ai.hits.length ? ": " + ai.hits.slice(0, 4).join(", ") : ""})`]] : [])];
  const tb = findTaboo(text, tabooList());
  if (tb.length && !all.some(c => /Tabu/.test(c[1]))) all.push([false, "Tabuwörter: " + tb.join(", ")]);
  $("socChecks").innerHTML = all.map(([ok, l]) => `<div class="${ok ? "ok" : "no"}">${ok ? "✓" : "○"} ${esc(l)}</div>`).join("");
  if (state[t.id]) state[t.id].__out = text;
}
async function run(t) {
  const v = readFields(t); state[t.id] = v;
  const r = await t.local(v); lastResult = r;
  $("socOut").value = r.text || ""; v.__out = r.text;
  $("socScore").innerHTML = scoreHtml(r.score);
  showChecks(t, r.text || "");
  actions(t, r);
}
async function runAI(t) {
  const b = $("socAI"); b.disabled = true; b.textContent = "Claude schreibt …";
  try {
    const out = await h.askText(fullPrompt(t.prompt(readFields(t))) + "\n\nGib nur das fertige Ergebnis aus, ohne Einleitung.");
    lastResult = { text: out }; $("socOut").value = out; showChecks(t, out); actions(t, { text: out });
  } catch (e) { h.toast(e.message, 6000); }
  b.disabled = false; b.textContent = "Direkt mit Claude";
}
function actions(t, r) {
  const box = $("socActs"); box.innerHTML = "";
  const btn = (label, fn, ghost = true) => { const b = document.createElement("button"); b.className = ghost ? "ghost" : ""; b.textContent = label; b.onclick = fn; box.appendChild(b); };
  btn("Kopieren", () => copyText($("socOut").value), false);
  if (t.id !== "human") btn("KI-Sprache entschärfen", () => { $("socOut").value = humanize($("socOut").value); showChecks(t, $("socOut").value); h.toast("Entschärft."); });
  if (r.slides) btn("Im Karussell-Studio öffnen", () => h.newCarousel(r.slides, (r.slides[0] && r.slides[0].title || "Karussell").slice(0, 40)));
  if (r.plan) btn("In den Planer übernehmen", async () => {
    const list = (await h.kvGet("plan")) || []; let n = 0;
    for (const e of r.plan) if (!list.some(x => x.date === e.date && x.title === e.title)) { list.push({ id: uid(), date: e.date, time: "18:00", title: e.title, kind: e.kind, status: "Idee", note: e.note, ref: "" }); n++; }
    await h.kvPut("plan", list); h.toast(`${n} Beiträge im Planer eingetragen.`); h.openPlanner();
  });
  if (["reel", "caption", "carousel", "story"].includes(t.id)) btn("In den Planer", async () => {
    const list = (await h.kvGet("plan")) || []; const v = readFields(t);
    list.push({ id: uid(), date: "", time: "18:00", title: `${t.name}: ${v.thema || "Idee"}`, kind: { reel: "Reel", caption: "Post", carousel: "Karussell", story: "Story" }[t.id], status: "Idee", note: $("socOut").value, ref: "" });
    await h.kvPut("plan", list); h.toast("Im Ideen-Speicher des Planers abgelegt.");
  });
}

// „Chat mit Claude“-Leiste: mit Schlüssel direkt, sonst Auftrag kopieren + Claude öffnen
export function chatClaude(q, context = "") {
  if (!voice) voice = defaultVoice(h.settings());
  const p = fullPrompt(q + (context ? "\n\n" + context : ""));
  if (h.settings().hasApiKey) return h.askText(p);
  openInClaude(p); return null;
}
export function voiceText() { return voice ? voiceMd(voice) : ""; }
export function initSocial(helpers) { h = helpers; loadVoice().catch(() => {}); }

import { THEMES, CTAS, matchTheme, findTaboo, MADERO_SATZ, BODY_QUESTIONS } from "./profil.js";
// Kostenlose Hook- und Caption-Vorlagen (ohne KI). {T} = Thema, {Z} = Zahl.
// Seit 26.12.2026 nach Sevdas Master-Prompt: Hook aus dem Schmerzpunkt der Frau, körperlich, kein Angst-Hook, keine Ratgeber- oder Marketing-Floskeln.
export const HOOK_TEMPLATES = {
  Frage: [
    "Spürst du {T} auch abends am meisten, wenn endlich alles still ist?",
    "Ist {T} für dich schon so normal, dass du es gar nicht mehr merkst?",
    "Wann hat {T} angefangen, zu deinem Alltag zu gehören?",
  ],
  Moment: [
    "Du legst dich ins Bett, und {T} legt sich mit dir hin.",
    "Der Tag ist vorbei. {T} ist noch da.",
    "Alle schlafen schon. Nur dein Körper kommt nicht zur Ruhe.",
  ],
  Liege: [
    "Wenn du mit {T} zu mir kommst, schauen wir zuerst, was du heute brauchst.",
    "So fühlt sich {T} unter meinen Tools an, bevor dein Gewebe nachgibt.",
    "Auf meiner Liege merke ich oft zuerst, wie lange du {T} schon trägst.",
  ],
  Ehrlich: [
    "Ich sag dir ehrlich, wie sich meine Behandlung bei {T} anfühlt.",
    "Spürbar, ja. Und danach so viel leichter.",
  ],
};

const STOP = new Set(("Ich Du Er Sie Es Wir Ihr Und Oder Aber Denn Dann Also Das Der Die Den Dem Des Ein Eine Einen Einem Wenn Weil Wie Was Wer Wo Warum " +
  "Heute Morgen Jetzt Hier Da Dort So Ja Nein Nicht Auch Noch Schon Mal Einfach Genau Okay Ok Hallo Hey Leute Instagram Reel Video Teil Erstens Zweitens Drittens Ähm Äh").split(" "));

// Thema aus dem Gesprochenen schätzen: häufigste großgeschriebene Wörter (meist Hauptwörter)
export function guessTopic(text) {
  const words = String(text || "").split(/\s+/);
  const count = new Map();
  words.forEach((w, i) => {
    const c = w.replace(/[^A-Za-zÄÖÜäöüß-]/g, "");
    if (c.length < 4 || !/^[A-ZÄÖÜ]/.test(c) || STOP.has(c)) return;
    if (i > 0 && /[.!?]$/.test(words[i - 1])) return; // Satzanfang zählt nicht
    count.set(c, (count.get(c) || 0) + 1);
  });
  return [...count.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] || "";
}
const pick = (a) => a[Math.floor(Math.random() * a.length)];
export function hookIdeas(topic, n = 8, taboo = "") {
  const t = (topic || "").trim(), out = [];
  const theme = THEMES[t] ? t : matchTheme(t);
  const pool = [];
  if (theme) pool.push(...THEMES[theme].hooks);
  // dazu Schmerzpunkt-Hooks aus den anderen Themen
  const others = Object.values(THEMES).flatMap(x => x.hooks).filter(x => !pool.includes(x)).sort(() => Math.random() - 0.5);
  pool.push(...others.slice(0, Math.max(0, n - pool.length - (t && !theme ? 3 : 0))));
  if (t && !theme) { // eigenes Thema: Vorlagen füllen
    const kats = Object.keys(HOOK_TEMPLATES);
    for (let i = 0; i < 3; i++) pool.unshift(pick(HOOK_TEMPLATES[kats[i % kats.length]]).replace("{T}", t).replace("{Z}", "3"));
  }
  for (const h of pool) { if (out.length >= n) break; if (!out.includes(h) && !findTaboo(h, taboo).length) out.push(h); }
  return out;
}

// Caption in Oséa-Tonalität: Hook aus dem Schmerzpunkt, weicher Text, Einladung, KEYWORDS, max. 5 Hashtags
export function captionDraft({ topic, transcript, hook, keywords = "", hashtags = "", taboo = "" }) {
  const theme = THEMES[topic] ? topic : matchTheme((topic || "") + " " + (transcript || ""));
  const said = String(transcript || "").replace(/\s+/g, " ").split(/(?<=[.!?])\s+/).map(x => x.trim())
    .filter(x => x.split(" ").length >= 5 && !findTaboo(x, taboo).length).slice(0, 2);
  const first = hook && hook.trim() ? hook.trim() : hookIdeas(theme || topic, 1, taboo)[0] || "";
  const soft = theme ? THEMES[theme].body : [];
  const body = [...said, ...soft].filter(x => x !== first).slice(0, 4).join("\n\n");
  return [first, body, pick(CTAS), keywords.trim()].filter(Boolean).join("\n\n"); // keine Hashtags (Master-Prompt Teil 5)
}

// Hook-Arten wie im Vorbild-Ablauf: sechs Karten, jede mit ihrer Art. {T} = Thema (klein gehalten)
export const HOOK_KINDS = {
  "Alltagsmoment": [
    "Du sitzt im Auto vor der Haustür und bleibst noch eine Minute sitzen.",
    "Du stehst am Herd, und dein Bauch ist hart wie ein Brett.",
    "Du ziehst abends die Hose aus und spürst erst dann, wie gespannt dein Bauch war.",
    "Du legst die Beine hoch und merkst: Sie fühlen sich gar nicht wie deine an.",
  ],
  "Auf meiner Liege": [
    "Wenn du auf meiner Liege liegst, spüre ich zuerst deinen Atem.",
    "Der Moment auf meiner Liege, in dem dein Bauch zum ersten Mal nachgibt.",
    "Meine Tools aus Holz gehen dorthin, wo du seit Wochen festhältst.",
    "Wenn ich mit meinen Tools deine Beine hinaufarbeite, wird dein Atem langsamer.",
  ],
  "Gefühl danach": [
    "Wie es sich anfühlt, wenn du nach einer Stunde von meiner Liege aufstehst.",
    "Du gehst zur Tür und merkst: Deine Beine tragen dich wieder leicht.",
    "Danach ist es in deinem Kopf auf einmal ganz leise.",
  ],
  "Ehrliche Frage": [
    "Weißt du noch, wie sich dein Bauch anfühlt, wenn er nichts halten muss?",
    "Wie fühlt sich {T} gerade in deinem Körper an?",
    "Was trägt dein Bauch gerade alles mit, ohne dass es jemand sieht?",
  ],
  "Als Frau": [
    "Mama, Tochter, Partnerin. Und am Abend ist in deinem Bauch kein Platz mehr für dich.",
    "Dein Zyklus, dein Tag, deine Sorgen. Dein Bauch hält alles zusammen.",
    "Als Frau trägst du so viel, das niemand sieht. Dein Rücken weiß es trotzdem.",
  ],
  "Ehrlich spürbar": [
    "Ja, meine Behandlung ist spürbar. Und genau deshalb lässt dein Körper los.",
    "Auf meiner Liege darf sich auch lösen, was du nie ausgesprochen hast.",
    "Nach der Behandlung darfst du auch müde sein. Dein Körper arbeitet weiter.",
  ],
};
export function hookCards(topic, kind = "Gemischt", n = 6, taboo = "") {
  const t = (topic || "").trim(), T = t || "Anspannung";
  const theme = THEMES[t] ? t : matchTheme(t);
  const fill = (h) => h.replace(/\{T\}/g, T);
  const kinds = Object.keys(HOOK_KINDS);
  const out = [];
  const push = (kat, text) => { if (out.length < n && !out.some(o => o.text === text) && !findTaboo(text, taboo).length) out.push({ kat, text }); };
  if (kind === "Gemischt") {
    if (theme) THEMES[theme].hooks.slice().sort(() => Math.random() - 0.5).slice(0, 1).forEach(h => push("Dein Thema", h));
    for (const k of kinds.sort(() => Math.random() - 0.5)) push(k, fill(pick(HOOK_KINDS[k])));
  } else {
    for (const h of HOOK_KINDS[kind].slice().sort(() => Math.random() - 0.5)) push(kind, fill(h));
    if (theme) for (const h of THEMES[theme].hooks) push("Dein Thema", h);
  }
  return out;
}

// Caption-Baukasten nach dem Oséa-Bogen (Master-Prompt Teil 3 und 5): Davor → Auf der Liege → Danach → leise Wendung, dann Schlussblock und 5 Keywords.
// Fließende Sätze statt Aufzählung, „Ich spüre“ immer mit Gewebe, Nervensystem oder Tools, keine Hashtags.
export const CAPTION_STYLES = ["Oséa-Bogen", "Frage an deinen Körper", "Kleine Geschichte", "Ruhig & kurz", "Einladung"];
const LIEGE = [
  "Auf meiner Liege darf es in dir endlich still werden.\nWas du heute brauchst, besprechen wir vorher gemeinsam.\nMit den Werkzeugen der Maderotherapie gestalte ich daraus deine eigene, auf dich abgestimmte Behandlung.\nLangsam, im Rhythmus deines Atems.\nIch spüre, wie dein Gewebe nach und nach loslässt und die Lymphe wieder fließen darf.\nUnd irgendwann merke ich, wie dein Nervensystem herunterfährt.",
  "Bei mir gibt es keinen festen Ablauf.\nWir schauen zusammen, wo du gerade am meisten trägst, und genau dort nehme ich mir Zeit.\nMeine Tools aus Holz gleiten in einem ruhigen Rhythmus über dein Gewebe,\nund ich spüre, wie es unter ihnen nach und nach nachgibt.\nDein Atem wird langsamer, dein Nervensystem darf herunterfahren.\nUnd manchmal löst sich dabei nicht nur das Gewebe, sondern auch das, was dich innerlich festhält.",
  "Wenn du dich auf meine Liege legst, lasse ich dir erst einen Moment.\nWir haben vorher besprochen, was dein Körper heute braucht, und so arbeite ich mit meinen Tools aus Holz, langsam und spürbar.\nIch spüre mit jedem Holz, wo sich dein Gewebe festhält,\nund bleibe dort, bis die Lymphe wieder fließen darf\nund dein Nervensystem merkt, dass es nichts mehr halten muss.",
];
const DANACH = [
  "Danach bleibst du noch einen Moment liegen.\nDein Bauch fühlt sich frei an, deine Beine leichter.\nUnd du spürst: Ich bin wieder bei mir angekommen.",
  "Wenn du aufstehst, gehst du anders zur Tür.\nLeichter, freier und ein bisschen stiller in dir.\nManchmal sehe ich in deinen Augen, wie dankbar du deinem Körper gerade bist.",
  "Danach darfst du auch müde sein, dein Körper arbeitet weiter.\nAber da ist diese Leichtigkeit, die du so lange nicht gespürt hast.\nDu bist wieder bei dir.",
];
const WENDUNG = [
  "Vielleicht ist genau das der Anfang.\nNicht noch mehr tragen, sondern endlich einmal getragen werden.",
  "Dein Körper ist dein Zuhause.\nUnd manchmal braucht es nur eine Stunde, um wieder heimzukommen.",
  "Vielleicht hast du gar nicht vergessen, wie sich Leichtigkeit anfühlt.\nDu hattest nur keinen Moment, sie zu spüren.",
];
export function captionBuild({ style = "Oséa-Bogen", topic, transcript, hook, keyword = "", withKeywords = true, keywords = "", taboo = "", sign = "" }) {
  const theme = THEMES[topic] ? topic : matchTheme((topic || "") + " " + (transcript || "") + " " + (hook || ""));
  const sents = String(transcript || "").replace(/\s+/g, " ").split(/(?<=[.!?])\s+/).map(x => x.trim())
    .filter(x => x.split(" ").length >= 5 && x.split(" ").length <= 30 && !findTaboo(x, taboo).length);
  const soft = theme ? THEMES[theme].body : [];
  const first = hook && hook.trim() ? hook.trim() : hookIdeas(theme || topic, 1, taboo)[0] || "";
  const davor = [soft[0], sents[0]].filter(Boolean).join("\n");
  let parts;
  if (style === "Frage an deinen Körper") parts = [davor, pick(BODY_QUESTIONS), pick(LIEGE), pick(DANACH)];
  else if (style === "Kleine Geschichte") parts = [davor, "Genau so kommen gerade viele Frauen zu mir.", pick(LIEGE), pick(DANACH), pick(WENDUNG)];
  else if (style === "Ruhig & kurz") parts = [davor, LIEGE[1], DANACH[0]];
  else if (style === "Einladung") parts = [davor, pick(LIEGE), pick(DANACH), "Wenn du spürst, dass es Zeit für dich ist: Ich bin da und begleite dich."];
  else parts = [davor, soft[1] || "", pick(LIEGE), pick(DANACH), pick(WENDUNG)];
  const nz = (t) => String(t || "").toLowerCase().replace(/[^a-zäöüß ]/g, "").trim();
  const body = parts.filter(Boolean).filter(x => nz(x) !== nz(first)).join("\n\n");
  const cta = keyword.trim() ? `Kommentiere ${keyword.trim().toUpperCase()} und ich schicke dir mehr dazu.` : "";
  // Der Cover-Hook steht nicht noch einmal in der Caption (Master-Prompt Teil 5: drei getrennte Teile)
  return [body, cta, sign, withKeywords ? keywords.trim() : ""].filter(Boolean).join("\n\n");
}

import { MASTER_PART, MASTER_TABOO, MASTER_END, MASTER_EXTRA } from "./master.js";
// Oséa-Markenprofil: Standardwerte für Einstellungen, Hook-/Caption-Vorlagen, Tabuwörter, Wochenrhythmus.
// Alles ist in den Einstellungen sichtbar und änderbar.

// Seit 26.12.2026 aus Sevdas Master-Prompt (Teil 1 und 2) plus ihre Angebote.
export const PROFILE_TEXT = MASTER_PART(1) + "\n\n" + MASTER_PART(2) + `

ANGEBOTE (Fakten): Maderotherapie- und Lymph-Behandlungen (1:1), Oséa First Touch (sanfter Einstieg), Kakao-Zeremonien und Ritual-Abende, Rauhnächte, Workshops, Self Ritual E-Book, Gutscheine, Free Guide (Kommentar-Wort ANKOMMEN). Studio bei der Empower League in Mainz.`;

// Verbotene Wörter: Teil 4 des Master-Prompts, dazu Sevdas frühere Wörter, die ihm nicht widersprechen.
const TABOO_EXTRA = ["Anti-Aging", "Verjüngen", "straffen", "perfekt", "Gast im eigenen Körper", "warmes Holz", "erwärmtes Holz", "Trance", "Manifestieren", "Heilung", "heilen", "Coach", "Nieder-Olm", "Wusstest du", "Fakt ist"];
export const TABOO_TEXT = [...MASTER_TABOO, ...TABOO_EXTRA].join("\n");

export const KEYWORDS_TEXT = "MADEROTHERAPIE MAINZ · ANKOMMEN · LOSLASSEN · NERVENSYSTEM · OSÉA WELT";
export const OLD_KEYWORDS = "MADEROTHERAPIE MAINZ · NERVENSYSTEM · LOSLASSEN · KÖRPERGEFÜHL · AUSZEIT FÜR FRAUEN";
// Sevdas fester Abschluss jeder Social-Caption (13.12.2026, aus ihren echten Captions). In Social Media NIE „Von Herzen, Sevda“ (das nur in Mail/WhatsApp).
// Der Maderotherapie-Satz gehört NICHT hierher, sondern in die Mitte der Caption (nach „Auf meiner Liege …“).
export const CAPTION_END = MASTER_END; // Teil 5 des Master-Prompts, wortgleich
export const OLD_CAPTION_END = "Mit den Werkzeugen der Maderotherapie gestalte ich meine eigene, auf dich abgestimmte Behandlung.\nDein Gewebe darf loslassen.\nDein Nervensystem darf runterfahren.\nUnd du darfst einfach du sein.\n\nAnkommen. Spüren. Loslassen.\n\n" + CAPTION_END;
export const MADERO_SATZ = "Mit den Werkzeugen der Maderotherapie gestalte ich meine eigene, auf dich abgestimmte Behandlung.";
export const CREDIT_TEXT = "Video & Foto: @plomerphotography";

// Keywords je Thema (wie SEO: Begriffe, nach denen Frauen auf Instagram und Google suchen). Immer 5, erstes fast immer MADEROTHERAPIE MAINZ.
const KW_RULES = [
  [/bein|lymph|wasser|schwell|ring|knöchel|gestaut/i, ["LYMPHAKTIVIERUNG MAINZ", "SCHWERE BEINE", "LEICHTIGKEIT"]],
  [/kakao|zeremon|rauhn|frauenabend|frauenkreis/i, ["KAKAOZEREMONIE MAINZ", "FRAUENABEND MAINZ", "RITUALE FÜR DICH"]],
  [/gutschein|geschenk|valentin|verschenk/i, ["GUTSCHEIN MAINZ", "GESCHENK FÜR FRAUEN", "AUSZEIT VERSCHENKEN"]],
  [/schlaf|müde|erschöpf|wochenende|funktion|kraft|leer/i, ["ERSCHÖPFUNG", "TIEFER SCHLAF"]],
  [/nacken|schulter|kopfschmerz|kiefer/i, ["NACKEN UND SCHULTERN"]],
  [/rücken|becken|hüfte|sitzen/i, ["RÜCKEN ENTSPANNEN"]],
  [/bauch|verdauung/i, ["BAUCH ENTSPANNEN"]],
  [/zyklus|periode|wechseljahr|hormon/i, ["ZYKLUS", "KÖRPERGEFÜHL"]],
  [/mama|kinder|baby|geburt|rollen/i, ["AUSZEIT FÜR MAMAS", "SELBSTFÜRSORGE"]],
  [/tool|holz/i, ["HOLZMASSAGE MAINZ"]],
  [/nein|grenze/i, ["NEIN SAGEN", "GRENZEN"]],
  [/atem|atme|luft|handy|stress|laut|abschalten|gedanken/i, ["NERVENSYSTEM", "ABSCHALTEN"]],
  [/ritual|sonntag|abendritual|tee\b/i, ["SELBSTFÜRSORGE", "RITUALE FÜR DICH"]],
  [/erste|termin|ablauf|frage|angst|weh/i, ["ERSTE BEHANDLUNG", "VERTRAUEN"]],
  [/tränen|weinen|gefühl/i, ["KÖRPERGEFÜHL", "LOSLASSEN"]],
];
const KW_FILL = ["LOSLASSEN", "ANKOMMEN", "NERVENSYSTEM", "AUSZEIT FÜR FRAUEN", "SPÜREN"];
export function suggestKeywords(text, base = "") {
  const t = String(text || ""), out = ["MADEROTHERAPIE MAINZ"];
  const add = (k) => { if (out.length < 5 && !out.includes(k)) out.push(k); };
  // Pro passendem Thema erst den wichtigsten Begriff, dann die weiteren
  const hits = KW_RULES.filter(([re]) => re.test(t)).map(([, k]) => k);
  for (let i = 0; i < 4; i++) for (const k of hits) if (k[i]) add(k[i]);
  for (const k of String(base || "").split("·").map(x => x.trim().toUpperCase()).filter(Boolean)) add(k);
  for (const k of KW_FILL) add(k);
  return out.join(" · ");
}
export const HASHTAGS_TEXT = "#oseastudios #maderotherapiemainz #lymphmassagemainz #nervensystem #auszeitfürfrauen";

// Themen mit passenden Hooks (aus dem Schmerzpunkt) und weichen Sätzen für die Caption
export const THEMES = {
  // body[0] = „Davor“: ein konkreter Alltagsmoment in Du-Form, body[1] = ein Satz Verbindung (Master-Prompt Teil 3)
  "Schwere Beine": {
    hooks: ["Du legst abends die Beine hoch, und sie fühlen sich trotzdem nicht leichter an.", "Deine Beine tragen dich durch den Tag. Abends trägst du sie.", "Wenn jeder Schritt am Abend ein bisschen schwerer wird als am Morgen."],
    body: ["Du kommst abends nach Hause, ziehst die Schuhe aus, und deine Beine fühlen sich an, als hätten sie den ganzen Tag mehr getragen als nur dich.", "Oft hat sich in ihnen einfach etwas gestaut, das wieder fließen möchte."],
  },
  "Harter Bauch": {
    hooks: ["Dein Bauch ist abends fest und gespannt, obwohl du kaum etwas gegessen hast?", "Du atmest den ganzen Tag nur bis zur Brust. Dein Bauch hält den Rest fest.", "Dein Bauch fühlt sich am Abend an wie ein fest geschnürtes Paket."],
    body: ["Du sitzt abends auf dem Sofa, und dein Bauch fühlt sich fest an, gespannt, als hätte er den ganzen Tag mitgehalten.", "Dein Bauch hält oft fest, was du den ganzen Tag nicht zeigen kannst."],
  },
  "Erschöpfung": {
    hooks: ["Du bist müde. Nicht vom Tag, sondern von all den Tagen davor.", "Du sitzt im Auto vor der Haustür und brauchst noch eine Minute, bevor du reingehst.", "Am Abend merkst du erst, wie viel du heute gehalten hast."],
    body: ["Du kommst heim, und eigentlich ist der Tag vorbei, aber dein Körper weiß das noch nicht.", "Dein Körper hat sich jeden dieser Tage gemerkt, auch wenn du einfach weitergemacht hast."],
  },
  "Nervensystem": {
    hooks: ["Du liegst endlich, und dein Herz schlägt immer noch im Tempo des Tages.", "Du willst runterkommen. Aber dein Körper ist noch mitten im Tag.", "Ruhig sein fühlt sich für dich fast fremd an?"],
    body: ["Du liegst im Bett, alles ist still, und trotzdem ist dein Körper noch angespannt, als müsste er gleich wieder aufspringen.", "Dein Nervensystem braucht ein Gefühl von Sicherheit, bevor es wirklich herunterfahren kann."],
  },
  "Loslassen": {
    hooks: ["Es gibt Dinge, die du nie gesagt hast. Dein Gewebe hat sie sich gemerkt.", "Nach den Tränen kommt auf meiner Liege oft das erste tiefe Ausatmen.", "Du hast so lange festgehalten, dass du gar nicht mehr merkst, wie fest."],
    body: ["Du merkst es erst, wenn jemand fragt, wie es dir wirklich geht, und plötzlich ein Kloß im Hals sitzt.", "Dein Körper hat sich gemerkt, was du nicht aussprechen konntest. Das Körpergedächtnis vergisst nicht so schnell."],
  },
  "Maderotherapie Wissen": {
    hooks: ["Ja, meine Behandlung ist spürbar. Und genau deshalb kann dein Körper loslassen.", "Was meine Tools aus Holz in deinem Gewebe in Bewegung bringen.", "Brasilianische Maderotherapie: So fühlt sie sich bei mir auf der Liege an."],
    body: ["Vielleicht hast du schon von Maderotherapie gehört und dich gefragt, wie sich das eigentlich anfühlt.", "Die brasilianische Maderotherapie arbeitet mit Tools aus Holz, im Rhythmus, damit Gewebe und Lymphe wieder in Fluss kommen."],
  },
  "Die vielen Rollen": {
    hooks: ["Den ganzen Tag bist du für andere da. Und abends ist von dir kaum noch etwas übrig.", "Du hast heute an jeden gedacht. Nur dein Körper kam nicht vor.", "Du deckst den Tisch für alle und isst selbst im Stehen."],
    body: ["Du hast heute an alle gedacht, an jeden Termin, an jedes Pausenbrot, und irgendwann gemerkt, dass du dich selbst den ganzen Tag nicht gespürt hast.", "Dein Körper trägt jede dieser Rollen mit, auch wenn du es niemandem zeigst."],
  },
  "Rituale zuhause": {
    hooks: ["Ein kleines Ritual für heute Abend, nur für dich.", "Zwei Minuten, eine Hand auf dem Bauch, ein langer Atemzug.", "So kommst du heute Abend wieder bei dir an."],
    body: ["Es ist Abend, das Haus wird ruhig, und du merkst, dass du den ganzen Tag kaum einmal tief geatmet hast.", "Kleine Rituale geben deinem Nervensystem einen Rhythmus, auf den es sich verlassen kann."],
  },
  "Kakao & Rauhnächte": {
    hooks: ["Eine warme Tasse Kakao in beiden Händen. Und plötzlich ist es ganz still in dir.", "Ein Abend im Kreis mit Frauen, die du vorher nicht kanntest.", "Was ein Kakao-Abend mit deinem Körper macht."],
    body: ["Du hältst die warme Tasse in beiden Händen, und für einen Moment ist da nichts anderes mehr.", "Bei meinen Kakao-Abenden kommen Frauen zusammen, um anzukommen, still zu werden und loszulassen."],
  },
  "Einblick Studio": {
    hooks: ["Kurz bevor du kommst, wird es in meinem Studio ganz still.", "So bereite ich meine Liege für dich vor.", "Willkommen in der Oséa Welt."],
    body: ["Kurz bevor du durch die Tür kommst, lege ich meine Tools bereit und mache die Liege für dich fertig.", "Damit du vom ersten Moment an ankommen darfst."],
  },
};

export const CTAS = [
  "Kommentiere ANKOMMEN und ich schicke dir meinen Free Guide.",
  "Speicher dir das für einen Abend, an dem du es brauchst.",
  "Schick das einer Frau, die gerade alles trägt.",
  "Schreib mir einfach, wenn du Fragen hast.",
];

// Wochenrhythmus: 0 = Sonntag
export const WEEK = [
  { day: 1, title: "Podcast-Reel", kind: "Reel" }, { day: 2, title: "Behandlung / Oséa Welt", kind: "Reel" },
  { day: 3, title: "Podcast-Reel", kind: "Reel" }, { day: 4, title: "Wissen", kind: "Karussell" },
  { day: 5, title: "Podcast-Reel", kind: "Reel" }, { day: 6, title: "Pain Point", kind: "Reel" },
  { day: 0, title: "Inspiration", kind: "Post" },
];

// Tabuwörter finden (Groß/klein egal, ganze Wörter bzw. Wortanfänge)
export function findTaboo(text, list) {
  const t = String(text || "").toLowerCase(), found = [];
  for (const raw of String(list || "").split("\n").map(x => x.trim()).filter(Boolean)) {
    const w = raw.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    if (new RegExp(`(^|[^a-zäöüß])${w}`, "i").test(t)) found.push(raw);
  }
  return found;
}
// Thema anhand von Stichworten im Text erraten
export function matchTheme(text) {
  const t = String(text || "").toLowerCase();
  const keys = { "Schwere Beine": ["bein"], "Harter Bauch": ["bauch"], "Erschöpfung": ["erschöpf", "müde", "funktionier", "dauerbetrieb", "kraft"],
    "Nervensystem": ["nervensystem", "anspann", "stress", "regulation"], "Loslassen": ["loslass", "tränen", "gefühl"],
    "Maderotherapie Wissen": ["madero", "holz", "lymph", "tool", "cups"], "Die vielen Rollen": ["mama", "rolle", "partnerin", "kollegin"],
    "Rituale zuhause": ["ritual", "kerze", "atem", "stille"], "Kakao & Rauhnächte": ["kakao", "rauhn", "zeremonie"], "Einblick Studio": ["studio", "vorbereit", "kulissen"] };
  let best = "", n = 0;
  for (const [k, ws] of Object.entries(keys)) { const c = ws.reduce((s, w) => s + (t.split(w).length - 1), 0); if (c > n) { n = c; best = k; } }
  return best;
}

// Hashtags hängen nur an, wenn Sevda sie in den Einstellungen einschaltet (Standard aus, wie in ihren echten Captions).
export const tagsFor = () => ""; // Master-Prompt Teil 5: keine Hashtags

// Sevdas echte Captions und ihr Maßstab (Instagram, Nov. 2026, gut gelaufen) als Stil-Vorlage für Claude.
export const CAPTION_EXAMPLES = MASTER_PART(8); // Teil 8 des Master-Prompts
// Aufbau, den Claude und die Vorlagen einhalten sollen
export const CAPTION_RULES = [3, 4, 5, 6, 7].map(MASTER_PART).join("\n\n") + "\n\n" + MASTER_EXTRA; // Teil 3 bis 7 des Master-Prompts

// Frage an den Körper (aus Sevdas Caption vom 13.12.), in wechselnden Worten, damit sich nichts wiederholt
export const BODY_QUESTIONS = [
  "Vielleicht ist heute der Moment, deinen Körper zu fragen:\nWas brauchst du gerade?\n\nVielleicht Stille.\nVielleicht einen langen Atemzug.\nVielleicht jemanden, der für eine Stunde für dich da ist.",
  "Und wenn du deinen Körper heute einfach fragst:\nWas tut dir gut?\n\nVielleicht weniger.\nVielleicht langsamer.\nVielleicht eine Hand, die dich hält, statt dich zu brauchen.",
  "Frag deinen Körper mal, ganz leise:\nWas hast du für mich getragen?\n\nVielleicht mehr, als du dachtest.\nVielleicht genau das, wofür du nie Zeit hattest.",
];

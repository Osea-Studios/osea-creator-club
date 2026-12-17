// Oséa-Markenprofil: Standardwerte für Einstellungen, Hook-/Caption-Vorlagen, Tabuwörter, Wochenrhythmus.
// Alles ist in den Einstellungen sichtbar und änderbar.

export const PROFILE_TEXT = `Oséa Studios, Mainz (Studio in der Empower League). Gründerin: Sevda Özaltin, Maderotherapeutin mit eigener, intuitiver Technik und zertifizierte Kakaozeremonie-Leiterin. Instagram @oseastudios, osea-studios.com.
Nische: Maderotherapie (brasilianische Holzmassage) und Lymphaktivierung für Frauen in Mainz, mit Fokus auf Körper UND Nervensystem. Kein Bodyforming, keine Beauty-/Abnehm-Behandlung, sondern Entlastung, Regulation und Loslassen. Zweite Säule: Kakao-Rituale, Frauenabende, Rauhnächte, Workshops.
Angebote: Maderotherapie- & Lymph-Behandlungen (1:1), Oséa First Touch (sanfter Einstieg), Kakao-Zeremonien und Ritual-Abende, Self Ritual E-Book, Gutscheine, Free Guide (Kommentar-Wort ANKOMMEN).
Zielgruppe: Frauen ca. 30–55 in Mainz und Umgebung, die funktionieren, viel tragen und sich kaum noch spüren: erschöpft, schwere Beine, harter Bauch, Anspannung im Rücken, Nervensystem im Dauerbetrieb, viele Rollen (Mama, Partnerin, Kollegin, Tochter). Wunsch: ankommen, loslassen, sich wieder spüren. Nur Frauen ansprechen.
Tonalität: Sanft · Begleitend · Bewusst. Immer „du“, Ich-Sicht von Sevda („auf meiner Liege“, „meine Tools“). Ruhig, warm, kurze Sätze, körperlich konkret, physiologisch geerdet, nie esoterisch. Hooks direkt aus dem Schmerzpunkt der Frau, Text danach weich. Einladend statt fordernd, keine Heil- oder Wirkungsversprechen.
Kernwörter: ankommen, loslassen, spüren, Nervensystem, Gewebe, Rhythmus, Entlastung, Regulation, Körpergefühl, Stille, Oséa Welt.
Leitsätze: „Komm an. Lass los. Spür dich.“ · „Du wirst nicht verändert – du wirst begleitet, bis du dich wieder spürst.“ · „Was du loslässt, macht Platz für das, was kommen will.“
Video-Stil: ruhig, langsame Tool-Bewegungen, warmes gedämpftes Licht, wenige Schnitte, meist EIN kurzer Text auf dem Video, Cover-Hook separat.
Caption-Ende: Keywords in GROSSBUCHSTABEN, dann höchstens 5 Hashtags. Keine Preise in Posts (Ausnahme Events).`;

export const TABOO_TEXT = `Abnehmen
Cellulite
Problemzonen
Bodyforming
Vorher/Nachher
Vorher-Nachher
Sommer-Body
Anti-Aging
Verjüngen
straffen
perfekt
Detox
Entgiftung
Toxine
Garantie
Rabatt
Angebot
Druck
leisten
kaputt
reparieren
Gast im eigenen Körper
warmes Holz
erwärmtes Holz
Energie
Chakren
Aura
Trance
Manifestieren
Heilung
heilen
Coach
Nieder-Olm
Raum
weich werden
weicher
Was viele nicht wissen
Wusstest du
Fakt ist`;

export const KEYWORDS_TEXT = "MADEROTHERAPIE MAINZ · ANKOMMEN · LOSLASSEN · NERVENSYSTEM · OSÉA WELT";
export const OLD_KEYWORDS = "MADEROTHERAPIE MAINZ · NERVENSYSTEM · LOSLASSEN · KÖRPERGEFÜHL · AUSZEIT FÜR FRAUEN";
// Sevdas fester Abschluss jeder Social-Caption (13.12.2026, aus ihren echten Captions). In Social Media NIE „Von Herzen, Sevda“ (das nur in Mail/WhatsApp).
// Der Maderotherapie-Satz gehört NICHT hierher, sondern in die Mitte der Caption (nach „Auf meiner Liege …“).
export const CAPTION_END = "Bei mir darfst du ankommen. An einem Ort, an dem du dich sicher fühlen darfst und einfach du sein darfst.\n\nDeinen ersten Schritt zu meiner Behandlung in Mainz findest du über den Link in meiner Bio.\n\nSanft · Begleitend · Bewusst\n📍 Mainz";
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
  "Schwere Beine": {
    hooks: ["Deine Beine fühlen sich abends an wie Blei?", "Wenn deine Beine mehr tragen als nur dich", "Schwere Beine sind kein Zufall", "Was deine schweren Beine dir sagen wollen"],
    body: ["Schwere Beine erzählen oft von einem Körper, der den ganzen Tag funktioniert.", "Auf meiner Liege arbeite ich langsam mit meinen Tools und dem Lymphfluss, damit dein Gewebe wieder in Bewegung kommt.", "Vielleicht spürst du deine Beine danach wieder, nur leichter."],
  },
  "Harter Bauch": {
    hooks: ["Dein Bauch ist immer angespannt, auch wenn du sitzt?", "Ein harter Bauch hält oft mehr fest, als du denkst", "Wann hat dein Bauch das letzte Mal losgelassen?"],
    body: ["Der Bauch reagiert sehr direkt auf Stress und Anspannung.", "Mit ruhigen, langsamen Bewegungen darf das Gewebe nachgeben und dein Nervensystem zur Ruhe kommen.", "Es geht nicht um Form. Es geht darum, dass du wieder atmen kannst."],
  },
  "Erschöpfung": {
    hooks: ["Du funktionierst. Aber spürst du dich noch?", "Müde, obwohl du geschlafen hast?", "Wenn dein Körper im Dauerbetrieb läuft", "Du trägst alles. Wer trägt dich?"],
    body: ["Viele Frauen kommen zu mir, weil sie nur noch funktionieren.", "Dein Körper merkt sich jeden Tag, an dem du durchgehalten hast.", "Auf meiner Liege musst du nichts tun. Du darfst einfach ankommen."],
  },
  "Nervensystem": {
    hooks: ["Dein Nervensystem kennt keinen Feierabend?", "Warum du dich nicht entspannen kannst, obwohl du es willst", "Was in deinem Nervensystem passiert, wenn du endlich liegst", "Anspannung ist kein Charakterzug"],
    body: ["Wenn dein Nervensystem lange im Alarm ist, fällt es dir schwer, abzuschalten.", "Langsame, rhythmische Berührung gibt deinem Körper ein Signal von Sicherheit.", "Erst dann kann Loslassen wirklich passieren."],
  },
  "Loslassen": {
    hooks: ["Manchmal kommen auf meiner Liege Tränen. Und das ist gut so.", "Was dein Körper festhält, wenn du es nicht aussprichst", "Loslassen passiert nicht im Kopf", "Du darfst hier einfach loslassen"],
    body: ["Gefühle zeigen sich oft im Körper, bevor wir sie benennen.", "Wenn das Gewebe nachgibt, darf auch innerlich etwas gehen.", "Tränen dürfen sein. Sie sind ein Zeichen, dass dein Körper Sicherheit spürt."],
  },
  "Maderotherapie Wissen": {
    hooks: ["Was ist eigentlich Maderotherapie?", "Warum ich mit Holz arbeite", "Maderotherapie ist mehr als eine Massage", "3 Dinge, die in der Behandlung in deinem Körper passieren"],
    body: ["Maderotherapie ist eine Holzmassage aus Brasilien und Kolumbien.", "Mit meinen Tools und Vakuum-Holzcups löse ich Spannung im Gewebe und aktiviere den Lymphfluss.", "Ich arbeite nach deinem Körper, nicht nach Schema."],
  },
  "Die vielen Rollen": {
    hooks: ["Mama, Partnerin, Kollegin, Tochter. Und wo bist du?", "Du bist für alle da. Auch für dich?", "Dein Körper trägt jede Rolle mit"],
    body: ["Jeden Tag trägst du so viele Rollen.", "Dein Körper merkt sich all das, auch wenn du es nicht zeigst.", "Bei Oséa gibt es eine Stunde, in der du nur du sein darfst."],
  },
  "Rituale zuhause": {
    hooks: ["Ein kleines Ritual für heute Abend", "Zwei Minuten nur für dich", "So kommst du heute Abend bei dir an"],
    body: ["Du brauchst nicht viel. Eine Kerze, ein ruhiger Atem, ein paar Minuten Stille.", "Leg eine Hand auf deinen Bauch und atme langsam aus.", "Kleine Rituale geben deinem Nervensystem Rhythmus."],
  },
  "Kakao & Rauhnächte": {
    hooks: ["Warum ein Kakao-Abend mehr ist als ein Getränk", "Die Rauhnächte sind deine Einladung zum Loslassen", "13 Wünsche und ein Abend nur für dich"],
    body: ["Bei meinen Kakao-Ritualen kommen Frauen zusammen, um anzukommen und still zu werden.", "Wir nehmen uns Zeit für das, was gehen darf, und für das, was kommen will.", "Ganz in deinem eigenen Rhythmus."],
  },
  "Einblick Studio": {
    hooks: ["Ein Blick hinter die Kulissen bei Oséa", "So bereite ich mich auf dich vor", "Willkommen in der Oséa Welt"],
    body: ["Bevor du kommst, bereite ich alles in Ruhe vor.", "Gedämpftes Licht, warme Decken, meine Tools liegen bereit.", "Damit du vom ersten Moment an ankommen kannst."],
  },
};

export const CTAS = [
  "Kommentiere ANKOMMEN und ich schicke dir meinen Free Guide.",
  "Speicher dir das für einen Abend, an dem du es brauchst.",
  "Schick das einer Frau, die gerade alles trägt.",
  "Schreib mir einfach, wenn du Fragen hast.",
  "Komm an. Lass los. Spür dich.",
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
export const tagsFor = (st) => st && st.tagsOn ? String(st.hashtags || HASHTAGS_TEXT).split(/\s+/).filter(x => x.startsWith("#")).slice(0, 5).join(" ") : "";

// Sevdas echte Captions und ihr Maßstab (Instagram, Nov. 2026, gut gelaufen) als Stil-Vorlage für Claude.
export const CAPTION_EXAMPLES = `Morgens bist du Mama.
Tagsüber Kollegin.
Abends Partnerin, Tochter, Freundin.
Immer erreichbar. Immer bereit.

Für dein Nervensystem heißt das: Es gibt keinen Feierabend.
Es bleibt den ganzen Tag in Bereitschaft, falls jemand etwas von dir braucht.
Und dein Körper hält diese Spannung fest.
Im Rücken. Im Bauch. In den Beinen.

Auf meiner Liege musst du keine Rolle mehr spielen.
Mit den Werkzeugen der Maderotherapie gestalte ich meine eigene, auf dich abgestimmte Behandlung.
Meine Tools bewegen sich langsam, in einem ruhigen Rhythmus.
Und dein Nervensystem versteht: Hier darf ich loslassen.

Dein Gewebe gibt nach.
Dein Atem wird tief.
Und unter all den Rollen kommt wieder jemand zum Vorschein: du.

Danach gehst du aufrechter.
Leichter.
Und ein Stück mehr bei dir.

---

Denk einmal kurz zurück.
An die vollen Wochen. An die Nächte, die zu kurz waren.
An alles, was du gestemmt hast, ohne groß darüber nachzudenken.

Dein Körper war immer da.
Er hat getragen, gehalten, weitergemacht.
Auch dann, als du längst eine Pause gebraucht hättest.

Vieles davon hat er gespeichert.
In einem Bauch, der fest geworden ist.
In Beinen, die abends schwer sind.
In einem Nervensystem, das kaum noch runterfährt.
Und manchmal auch in Gefühlen, die nie Platz hatten.

Vielleicht ist jetzt der Moment, ihn zu fragen:
Was brauchst du von mir?

Vielleicht Ruhe.
Vielleicht Wärme.
Vielleicht einfach jemanden, der dich begleitet, damit du loslassen kannst.

Auf meiner Liege darf dein Körper abgeben, was er dieses Jahr getragen hat.
Mit den Werkzeugen der Maderotherapie gestalte ich meine eigene, auf dich abgestimmte Behandlung.
Gewebe, Nervensystem und auch das, was emotional festsitzt, dürfen sich lösen.
Damit du leichter ins neue Jahr gehst.

---

Die Behandlung ist vorbei.
Und du bleibst noch einen Moment liegen. Einfach so.
Du spürst nach. Wie warm dein Körper ist. Wie ruhig dein Atem geworden ist.
Und wenn du dann aufstehst, siehst du mich an, und ich sehe es in deinen Augen:
Dankbarkeit. Leichtigkeit. Ruhe.
Ein Gefühl, das sich kaum beschreiben lässt. Man muss es spüren.`;
// Aufbau, den Claude und die Vorlagen einhalten sollen
export const CAPTION_RULES = `LEITSATZ (Sevda, 17.12.): Schreibe wie Sevda erzählt: aus einem echten Moment auf ihrer Liege oder aus ihrem eigenen Erleben, in fließenden, warmen Sätzen statt Stakkato, ehrlich (auch wenn etwas spürbar ist), mit einer leisen emotionalen Wendung am Ende, die die Leserin berührt und sich wiedererkennen lässt. Keine erfundenen Zitate.
TON-REGELN FÜR JEDE OSÉA-CAPTION (von Sevda, genau so einhalten):
1. GEFÜHL VOR ERKLÄRUNG: Jede Caption muss sich anfühlen, nicht nur informieren. Die Leserin soll sich wiedererkennen und berührt sein. Erst das Gefühl, dann kurz der Körper bzw. das Nervensystem. Wissen nur als ein, zwei Sätze, nie als Belehrung. Keine Ratgeber-Einstiege wie „Was viele nicht wissen“, „Wusstest du“, „Tipp“, „Fakt ist“.
2. DIREKTE ANSPRACHE: Immer „du“, so als säße sie vor mir. Nie über „Frauen“ oder „sie“ erzählen. Ich-Sicht von Sevda: „auf meiner Liege“, „meine Tools“, „ich spüre“, „ich sehe es in deinen Augen“.
3. AUFBAU (OSÉA-BOGEN): Davor: ein konkreter, ehrlicher Moment aus ihrem Alltag oder Gefühl. Auf der Liege: was ich tue und was sie dabei spürt (Tools, Rhythmus, Atem, Nervensystem fährt runter), mit dem Satz „Mit den Werkzeugen der Maderotherapie gestalte ich meine eigene, auf dich abgestimmte Behandlung.“ Danach: wie sie sich fühlt, wenn sie aufsteht (leicht, still, bei sich, dankbar). Mindestens ein Satz zu Ankommen, Spüren oder Loslassen. Wo es passt: Auch emotionale Blockaden dürfen sich lösen, nicht nur Gewebe (körperlich erklärt, nie esoterisch).
4. SPRACHE: Kurze Zeilen, viele Zeilenumbrüche, ruhiger Rhythmus. Gern Dreier wie „Leicht. Ruhig. Bei dir.“ Warm, nie kitschig. Kein Pathos, keine Ausrufezeichen-Ketten. Ein Satz, der hängen bleibt, gegen Ende (z. B. „Man muss es spüren.“, „Einfach so.“).
5. TEXT AUF DEM VIDEO: Kein Stichwort-Label, sondern ein ganzer, fühlbarer Satz in Ich- oder Du-Form. Er beantwortet den Hook oder führt ihn weiter, wiederholt ihn aber nicht.
6. VERBOTEN: weich werden / weicher, leisten, Was viele nicht wissen, Problemzonen, Cellulite, Abnehmen, Vorher/Nachher, Detox, Garantie, Rabatt, Druck, kaputt, reparieren, Energie, Chakren. „Raum“ nur selten.
7. KEYWORDS AM ENDE: 5 Begriffe in Caps, in Oséa-Sprache statt klinisch, z. B. MADEROTHERAPIE MAINZ · LOSLASSEN · NERVENSYSTEM · ANKOMMEN · AUSZEIT FÜR FRAUEN. Keine Hashtags, kein Gruß mit Namen.
8. MASSSTAB (so soll es klingen): „Die Behandlung ist vorbei. Und du bleibst noch einen Moment liegen. Einfach so. Du spürst nach. Wie warm dein Körper ist. Wie ruhig dein Atem geworden ist. Und wenn du dann aufstehst, siehst du mich an, und ich sehe es in deinen Augen: Dankbarkeit. Leichtigkeit. Ruhe. Ein Gefühl, das sich kaum beschreiben lässt. Man muss es spüren.“`;

// Frage an den Körper (aus Sevdas Caption vom 13.12.), in wechselnden Worten, damit sich nichts wiederholt
export const BODY_QUESTIONS = [
  "Vielleicht ist heute der Moment, deinen Körper zu fragen:\nWas brauchst du gerade?\n\nVielleicht Stille.\nVielleicht einen langen Atemzug.\nVielleicht jemanden, der für eine Stunde für dich da ist.",
  "Und wenn du deinen Körper heute einfach fragst:\nWas tut dir gut?\n\nVielleicht weniger.\nVielleicht langsamer.\nVielleicht eine Hand, die dich hält, statt dich zu brauchen.",
  "Frag deinen Körper mal, ganz leise:\nWas hast du für mich getragen?\n\nVielleicht mehr, als du dachtest.\nVielleicht genau das, wofür du nie Zeit hattest.",
];

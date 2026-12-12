// Fertige Inhalte: ruhige Karussells (nach Sevdas Inspos, in Oséa-Sprache) und eine fertige 4-Wochen-Planung.
// Alles nur Vorlagen. Sevda fügt ihr Video oder Bild hinzu, prüft kurz und teilt selbst.
import { KEYWORDS_TEXT, HASHTAGS_TEXT } from "./profil.js";

const SIGN = "Von Herzen, Sevda 💕";
// Folien kurz schreiben: erste = Titel, letzte = Abschluss (Titel | Pille), dazwischen Text. *kursiv* = betont.
const S = (arr, ctaPill) => arr.map((t, i) => i === 0 ? { layout: "titel", title: t, body: "" }
  : i === arr.length - 1 ? { layout: "cta", title: t, body: ctaPill || "" } : { layout: "text", title: "", body: t });

export const CAROUSELS = [
  { id: "ready-ankommen", name: "Warum du nicht einfach entspannen kannst", theme: "still", goal: "Reichweite + Free Guide",
    caption: ["Du willst abschalten. Und es geht einfach nicht.", "Das liegt nicht an dir.", "Dein Körper hat gelernt, wachsam zu sein. Er darf es auch wieder verlernen. Langsam, in deinem Rhythmus."],
    cta: "Kommentiere ANKOMMEN, und ich schicke dir meinen kostenlosen Guide.",
    slides: S([
      "warum du dich *nicht* einfach entspannen kannst, auch wenn du es so gern würdest",
      "du legst dich abends hin.\nund dein kopf arbeitet weiter.",
      "du nimmst dir einen freien tag.\nund fühlst dich *trotzdem* nicht erholt.",
      "du weißt genau, was dir gut tun würde.\nbadewanne. spazieren. früher ins bett.",
      "*und trotzdem.*",
      "weil entspannung nicht im kopf beginnt.",
      "sie beginnt in deinem *körper*.",
      "dein nervensystem war lange im dauerbetrieb.\nes hat gelernt: ich muss wach bleiben.",
      "das ist kein fehler.\ndas war *schutz*.",
      "und es liegt *nicht an dir*.",
      "dein körper darf erst wieder lernen, dass er sicher ist.\nlangsam. durch berührung. durch stille.",
      "wenn du damit anfangen magst:",
    ], "kommentiere ANKOMMEN") },
  { id: "ready-gespuert", name: "Wann hast du dich zuletzt gespürt?", theme: "still", goal: "Reichweite + Speichern",
    caption: ["Du funktionierst. Jeden Tag.", "Aber wann hast du dich zuletzt gespürt? Nicht deine To-do-Liste. Dich.", "Vielleicht ist das dein leisester Wunsch für das neue Jahr."],
    cta: "Speicher dir das für einen ruhigen Moment 🤍",
    slides: S([
      "du funktionierst.\naber wann hast du dich zuletzt *gespürt*?",
      "morgens bist du schon im kopf bei allen anderen.",
      "mama. partnerin. kollegin. tochter.\nfür alle da.",
      "und abends merkst du:\nich war heute *gar nicht* bei mir.",
      "dein körper zeigt es dir längst.\nschwere beine. fester bauch. schultern bis zu den ohren.",
      "*und trotzdem* machst du weiter.",
      "nicht, weil du stark sein willst.\nsondern weil niemand dir gesagt hat, dass du *anhalten* darfst.",
      "spüren heißt nicht, noch mehr zu *schaffen*.",
      "es heißt: einen moment lang *nichts* tun.\nund bemerken, was da ist.",
      "deine atmung. deine füße. dein herzschlag.",
      "das ist der anfang.\nnicht mehr. nicht weniger.",
      "du darfst wieder *bei dir* ankommen.",
    ], "speicher dir das 🤍") },
  { id: "ready-rauhnacht", name: "Loslassen passiert nicht im Kopf", theme: "still", goal: "Reichweite zu den Rauhnächten",
    caption: ["Die Rauhnächte beginnen. Die stille Zeit zwischen den Jahren.", "Viele schreiben Listen. Ich lade dich zu etwas anderem ein: Spür nach, was dein Körper noch festhält.", "Loslassen passiert nicht im Kopf. Es passiert, wenn du langsam wirst."],
    cta: "Speicher dir das für die nächsten Nächte 🤍",
    slides: S([
      "loslassen passiert *nicht* im kopf",
      "die rauhnächte beginnen.\nzwölf nächte zwischen den jahren.",
      "du kannst dir vornehmen, etwas loszulassen.\nund es bleibt *trotzdem* da.",
      "weil dein körper es noch hält.\nim bauch. im nacken. im kiefer.",
      "*nicht schlimm.*\nnur ehrlich.",
      "darum fang nicht mit einer liste an.\nfang mit deinem *atem* an.",
      "eine hand auf den bauch.\neine hand aufs herz.",
      "frag dich leise:\nwas darf heute gehen?",
      "du musst nichts erzwingen.\nmanches geht erst, wenn du *weich* wirst.",
      "zwölf nächte.\nzwölf kleine momente nur für dich.",
      "das ist dein ritual.\n*langsam. in deinem rhythmus.*",
      "begleitest du dich selbst durch die nächte?",
    ], "speicher dir das 🤍") },
  { id: "ready-verrueckt", name: "Das Verrückte ist", theme: "leise", goal: "Nähe + Teilen",
    caption: ["Manchmal ist es ganz einfach. Und gerade darum so schwer.", "Welcher Satz bleibt bei dir hängen?"],
    cta: "Schick es der Frau, die das heute lesen sollte 🤍",
    slides: [
      { layout: "titel", title: "das *verrückte* ist:", body: "" },
      { layout: "zitat", title: "", body: "du sehnst dich nach ruhe und hast verlernt, wie sie sich *anfühlt*." },
      { layout: "zitat", title: "", body: "du kümmerst dich um alle und wartest darauf, dass *jemand* sich um dich kümmert." },
      { layout: "zitat", title: "", body: "dein körper flüstert seit monaten. und du hörst erst hin, wenn er *laut* wird." },
      { layout: "zitat", title: "", body: "du glaubst, du musst dir pausen verdienen. dabei *darfst* du sie einfach nehmen." },
      { layout: "zitat", title: "", body: "loslassen fühlt sich erst unsicher an. und dann wie *heimkommen*." },
      { layout: "zitat", title: "", body: "du musst nicht stärker werden. du darfst *weich werden*." },
      { layout: "cta", title: "welcher satz ist *deiner*?", body: "schreib mir die zahl" },
    ] },
  { id: "ready-darfst", name: "Du darfst", theme: "leise", goal: "Nähe + Speichern",
    caption: ["Eine kleine Erinnerung für deinen Sonntag.", "Du musst heute nichts mehr schaffen.", "Lies es langsam. Vielleicht zweimal."],
    cta: "Speicher dir das für die Tage, an denen du es vergisst 🤍",
    slides: [
      { layout: "titel", title: "du *darfst*.", body: "" },
      { layout: "text", title: "", body: "du darfst müde sein,\nohne es zu *erklären*." },
      { layout: "text", title: "", body: "du darfst nein sagen,\nauch zu menschen, die du *liebst*." },
      { layout: "text", title: "", body: "du darfst langsamer sein\nals alle anderen." },
      { layout: "text", title: "", body: "du darfst *dich* an erste stelle setzen.\nnur für eine stunde." },
      { layout: "text", title: "", body: "du darfst ankommen,\nbevor du *weitermachst*." },
      { layout: "cta", title: "und du darfst dir das *merken*.", body: "speicher dir das 🤍" },
    ] },
  { id: "ready-neuesjahr", name: "Ein neues Jahr, kein neues Ich", theme: "leise", goal: "Nähe + Teilen",
    caption: ["Überall Vorsätze. Neues Jahr, neues Ich.", "Ich wünsche dir etwas anderes: dass du im neuen Jahr ein bisschen mehr bei dir bist.", "Nicht besser. Nur näher."],
    cta: "Teil das mit einer Frau, die gerade zu viel von sich verlangt 🤍",
    slides: [
      { layout: "titel", title: "ein neues jahr.\n*kein neues ich.*", body: "" },
      { layout: "text", title: "", body: "du musst dich nicht *verbessern*." },
      { layout: "text", title: "", body: "vielleicht darfst du dich\neinfach wieder *spüren*." },
      { layout: "text", title: "", body: "weniger vornehmen.\nmehr *wahrnehmen*." },
      { layout: "cta", title: "nicht besser.\nnur *näher bei dir*.", body: "speicher dir das 🤍" },
    ] },
  { id: "ready-rituale", name: "5 kleine Rituale für dein Nervensystem", theme: "hell", goal: "Speichern + Vertrauen",
    caption: ["Dein Nervensystem braucht keine großen Veränderungen.", "Es braucht kleine Momente, die sich wiederholen. Jeden Tag ein bisschen.", "Such dir eins aus. Nur eins."],
    cta: "Speicher dir die Liste und schreib mir, welches du ausprobierst 🤍",
    slides: [
      { layout: "titel", title: "5 kleine Rituale für dein Nervensystem", body: "Für jeden Tag. Je unter 5 Minuten." },
      { layout: "liste", title: "Morgens", body: "Bevor du aufs Handy schaust: drei lange Atemzüge\nFüße bewusst auf den Boden stellen" },
      { layout: "liste", title: "Zwischendurch", body: "Schultern hochziehen, halten, fallen lassen\nEine Hand auf den Bauch, langsam ausatmen" },
      { layout: "liste", title: "Abends", body: "Beine 5 Minuten an die Wand legen\nLicht dimmen, eine Stunde ohne Bildschirm" },
      { layout: "text", title: "Warum das wirkt", body: "Langes Ausatmen und ruhige Wiederholung zeigen deinem Körper: Ich bin sicher. Ich darf runterfahren." },
      { layout: "cta", title: "Welches probierst du heute?", body: "Speicher dir das 🤍" },
    ] },
  { id: "ready-kommean", name: "Komm an. Lass los. Spür dich.", theme: "leise", goal: "Einladung + Free Guide",
    caption: ["Drei Worte, die alles tragen, was ich tue.", "Komm an. Lass los. Spür dich.", "Wenn du im neuen Jahr damit anfangen magst: Mein kostenloser Guide begleitet dich zuhause, ganz in deinem Tempo."],
    cta: "Kommentiere ANKOMMEN, und ich schicke ihn dir.",
    slides: [
      { layout: "titel", title: "komm an.", body: "" },
      { layout: "text", title: "", body: "lass los." },
      { layout: "text", title: "", body: "*spür dich.*" },
      { layout: "text", title: "", body: "drei worte.\nfür jeden tag, an dem du nur *funktionierst*." },
      { layout: "cta", title: "magst du anfangen?", body: "kommentiere ANKOMMEN" },
    ] },
];

// Fertige Planung: 14.12.2026 bis 10.01.2027, nach Sevdas Wochenrhythmus.
// Roter Faden: Woche 1 Ankommen · Woche 2 Feiertage & Rauhnächte · Woche 3 Loslassen · Woche 4 Sanft beginnen.
// Ziel je Post: Reichweite (neue Frauen), Vertrauen (Wissen, Studio), Nähe (du als Mensch), Einladung (Termin, Guide).
export const PLAN_WEEKS = ["Woche 1 · Ankommen", "Woche 2 · Feiertage und Rauhnächte", "Woche 3 · Loslassen", "Woche 4 · Sanft beginnen"];
const P = (date, kind, title, goal, o) => ({ date, kind, title, goal, ...o });
export const PLAN = [
  // Woche 1: Ankommen
  P("2026-12-14", "Reel", "Warum du nicht abschalten kannst", "Reichweite", {
    hook: "Du liegst endlich auf dem Sofa. Und dein Kopf arbeitet weiter.",
    how: "Sprich in die Kamera, ruhig sitzend, warmes Licht. Sag ungefähr:\n„Kennst du das? Der Tag ist vorbei, und trotzdem kommst du nicht runter. Das liegt nicht an dir. Dein Nervensystem war den ganzen Tag im Dauerbetrieb. Runterfahren passiert nicht im Kopf. Es passiert im Körper. Langsam.“",
    onscreen: "warum du abends nicht abschalten kannst",
    body: ["Der Tag ist vorbei. Und trotzdem kommst du nicht runter.", "Das liegt nicht an dir.", "Dein Nervensystem war den ganzen Tag wach. Es braucht einen Moment, um zu merken: Ich darf jetzt.", "Runterfahren passiert nicht im Kopf. Es passiert im Körper."],
    cta: "Speicher dir das für heute Abend 🤍" }),
  P("2026-12-15", "Reel", "So beginnt eine Behandlung bei mir", "Vertrauen", {
    hook: "Bevor ich dich berühre, passiert etwas anderes.",
    how: "Ohne Sprechen. 4 bis 5 ruhige Clips je 2 bis 3 Sekunden: Tee eingießen, Decke auf der Liege glattstreichen, Tools in Nahaufnahme, deine Hände. Leise Musik.",
    onscreen: "bevor ich dich berühre, darfst du erst mal ankommen.",
    body: ["Du kommst rein. Du ziehst die Schuhe aus.", "Wir trinken einen Tee. Ich frage dich, wie es dir geht, und höre zu.", "Erst dann legst du dich auf meine Liege.", "Dein Nervensystem braucht Sicherheit, bevor es loslassen kann."],
    cta: "Hast du Fragen zum Ablauf? Schreib sie mir in die Kommentare." }),
  P("2026-12-16", "Reel", "Mama, Partnerin, Kollegin. Und du?", "Nähe", {
    hook: "Mama. Partnerin. Kollegin. Tochter. Und wo bist du?",
    how: "Sprich in die Kamera. Sag ungefähr:\n„Du bist für alle da. Jeden Tag. Aber wann warst du zuletzt einfach nur du? Auf meiner Liege musst du keine Rolle spielen. Du darfst einfach liegen.“",
    onscreen: "und wo bist du?",
    body: ["Du bist für alle da. Jeden Tag.", "Aber wann warst du zuletzt einfach nur du? Ohne Rolle. Ohne Aufgabe.", "Auf meiner Liege musst du niemand sein. Du darfst einfach liegen."],
    cta: "Welche Rolle trägst du gerade am meisten? Schreib sie mir 🤍" }),
  P("2026-12-17", "Karussell", "Warum du nicht einfach entspannen kannst", "Reichweite + Free Guide", { car: "ready-ankommen",
    how: "Fertig vorbereitet im Look „Stille Körnung“. Wenn du magst: im Karussell-Studio auf Folie 1 ein ruhiges Foto einsetzen (Hände, Decke, Fenster). Es wird automatisch schwarz-weiß.\nAntworte jeder Frau, die ANKOMMEN kommentiert, mit deinem Guide per Nachricht." }),
  P("2026-12-18", "Reel", "Was ist Maderotherapie eigentlich?", "Vertrauen", {
    hook: "Maderotherapie ist mehr als eine Massage.",
    how: "Sprich in die Kamera, die Tools liegen sichtbar neben dir. Sag ungefähr:\n„Maderotherapie ist eine Behandlung mit Holz-Tools. Bei mir geht es nicht um Formen. Es geht um dein Gewebe, deinen Lymphfluss und dein Nervensystem. Ich arbeite langsam, rhythmisch und behutsam.“\nZum Schluss 2 Sekunden Nahaufnahme der Tools.",
    onscreen: "was ist maderotherapie?",
    body: ["Maderotherapie ist eine Behandlung mit Holz-Tools.", "Bei mir geht es nicht darum, wie du aussiehst. Es geht darum, wie du dich fühlst.", "Ich arbeite langsam, rhythmisch und behutsam. Mit deinem Gewebe, deinem Lymphfluss und deinem Nervensystem.", "Du spürst die Tools. Aber nie mehr, als gut für dich ist."],
    cta: "Was wolltest du schon immer über Maderotherapie wissen? Frag mich 🤍" }),
  P("2026-12-19", "Reel", "Schwere Beine am Abend", "Reichweite", {
    hook: "Deine Beine sind abends schwerer als dein ganzer Tag?",
    how: "Ohne Sprechen. Ein Clip, 6 bis 8 Sekunden: Du legst dich hin und die Beine an die Wand, in Socken, gedimmtes Licht. Nur der Text im Bild.",
    onscreen: "wenn deine beine abends schwerer sind als dein ganzer tag",
    body: ["Dein Körper trägt dich den ganzen Tag. Durch Termine, Wege, Treppen und Gedanken.", "Ein kleines Ritual für heute Abend: Leg deine Beine 5 Minuten an die Wand. Atme langsam aus.", "Nicht als Lösung. Als Moment für dich."],
    cta: "Probier es heute Abend aus und sag mir, wie es sich anfühlt 🤍" }),
  P("2026-12-20", "Karussell", "Du darfst", "Nähe + Speichern", { car: "ready-darfst",
    how: "Fertig vorbereitet im Look „Leise Gedanken“. Einfach teilen. Story dazu: Folie 5 posten mit dem Frage-Sticker „Was darfst du heute?“" }),

  // Woche 2: Feiertage und Rauhnächte
  P("2026-12-21", "Reel", "Alle freuen sich auf Weihnachten. Und du bist müde.", "Reichweite", {
    hook: "Alle freuen sich auf Weihnachten. Und du bist einfach nur müde.",
    how: "Sprich in die Kamera, gern mit Tasse in der Hand. Sag ungefähr:\n„Geschenke, Essen, Familie, Termine. Und irgendwo dazwischen du. Du darfst dieses Jahr weniger machen. Nicht alles muss schön sein. Du darfst einfach da sein.“",
    onscreen: "und du bist einfach nur müde",
    body: ["Geschenke. Essen. Familie. Termine.", "Und irgendwo dazwischen du.", "Vielleicht merkst du gerade, dass dein Körper schon vor den Feiertagen auf Reserve läuft.", "Du darfst dieses Jahr weniger machen. Du darfst einfach da sein."],
    cta: "Schick das der Frau, die gerade alles organisiert 🤍" }),
  P("2026-12-22", "Reel", "Gutschein für die Frau, die immer für alle da ist", "Einladung", {
    hook: "Schenk ihr eine Stunde, in der niemand etwas von ihr will.",
    how: "Ohne Sprechen. Gutschein in Nahaufnahme, deine Hände binden eine Schleife, Kerze im Hintergrund. 3 Clips, ruhig.",
    onscreen: "schenk ihr eine stunde, in der niemand etwas von ihr will.",
    body: ["Für die Frau, die immer für alle da ist.", "Eine Stunde auf meiner Liege. Ankommen, loslassen, sich wieder spüren.", "Ein Gutschein für Oséa ist eine Einladung, nicht noch ein Ding unterm Baum."],
    cta: "Schreib mir GUTSCHEIN als Nachricht, und ich schicke dir alles Weitere." }),
  P("2026-12-23", "Reel", "Drei Atemzüge vor dem Trubel", "Nähe + Speichern", {
    hook: "Bevor morgen der Trubel beginnt: drei Atemzüge nur für dich.",
    how: "Sprich ruhig in die Kamera und mach es vor. Sag ungefähr:\n„Leg eine Hand auf deinen Bauch, eine auf dein Herz. Atme ein. Und noch länger aus. Dreimal. Dein Nervensystem versteht das.“",
    onscreen: "drei atemzüge, bevor der trubel beginnt",
    body: ["Eine Hand auf den Bauch. Eine Hand aufs Herz.", "Einatmen. Und noch länger ausatmen.", "Dreimal. Mehr braucht es nicht für einen kleinen Moment bei dir."],
    cta: "Speicher dir das für morgen früh 🤍" }),
  P("2026-12-24", "Karussell", "Loslassen passiert nicht im Kopf", "Reichweite", { car: "ready-rauhnacht",
    how: "Fertig vorbereitet im Look „Stille Körnung“. Am besten morgens posten. Wenn du magst, ein Kerzenfoto auf Folie 1 einsetzen." }),
  P("2026-12-25", "Reel", "Heute musst du nichts", "Nähe", {
    hook: "Heute musst du nichts.",
    how: "Kurz und leise, 5 bis 8 Sekunden. Kerze, Tasse, Fenster. Du kannst auch nur flüstern: „Heute musst du nichts.“",
    onscreen: "heute musst du nichts.",
    body: ["Kein Programm. Kein Muss.", "Ich wünsche dir einen Moment, in dem du einfach da bist.", "Frohe Weihnachten."],
    cta: "Ich denk an dich 🤍" }),
  P("2026-12-26", "Reel", "Du hast an alle gedacht", "Reichweite", {
    hook: "Du hast an alle gedacht. Hat jemand an dich gedacht?",
    how: "Ohne Sprechen. Ein ruhiger Clip: du mit Tee am Fenster, von hinten oder nur Hände. Nur der Text im Bild.",
    onscreen: "du hast an alle gedacht. hat jemand an dich gedacht?",
    body: ["Geschenke ausgesucht. Essen geplant. Stimmung gehalten.", "Und jetzt, wo es ruhiger wird, merkst du vielleicht, wie müde dein Körper ist.", "Heute darfst du an dich denken. Nur ein bisschen."],
    cta: "Was tust du heute nur für dich? 🤍" }),
  P("2026-12-27", "Karussell", "Das Verrückte ist", "Nähe + Teilen", { car: "ready-verrueckt",
    how: "Fertig vorbereitet im Look „Leise Gedanken“. In der Story eine Folie zeigen mit Umfrage-Sticker „Kennst du das?“" }),

  // Woche 3: Loslassen
  P("2026-12-28", "Reel", "Du musst das Jahr nicht bewerten", "Reichweite", {
    hook: "Du musst dieses Jahr nicht bewerten.",
    how: "Sprich in die Kamera. Sag ungefähr:\n„Zwischen den Jahren fragen sich viele: Was habe ich geschafft? Ich lade dich zu einer anderen Frage ein: Was hat dich getragen? Und was darfst du ablegen?“",
    onscreen: "was hat dich dieses jahr getragen?",
    body: ["Zwischen den Jahren fragen sich viele: Was habe ich geschafft?", "Ich lade dich zu einer anderen Frage ein.", "Was hat dich getragen? Und was darfst du ablegen?"],
    cta: "Schreib mir ein Wort für dein Jahr 🤍" }),
  P("2026-12-29", "Reel", "Dein Lymphsystem mag es langsam", "Vertrauen", {
    hook: "Dein Lymphsystem mag es langsam.",
    how: "Ohne Sprechen oder mit Stimme aus dem Off. Nahaufnahme: Tools gleiten langsam über dein eigenes Bein oder deinen Arm. Keine Kundin zeigen.",
    onscreen: "dein lymphsystem mag es langsam",
    body: ["Dein Lymphsystem hat keine eigene Pumpe.", "Es lebt von Bewegung, von deinem Atem und von sanfter Berührung.", "Darum arbeite ich langsam und rhythmisch. Damit dein Gewebe mitgehen kann."],
    cta: "Speicher dir das und schick es einer Freundin mit schweren Beinen 🤍" }),
  P("2026-12-30", "Reel", "Was ich dieses Jahr loslasse", "Nähe", {
    hook: "Eine Sache lasse ich in diesem Jahr zurück.",
    how: "Sprich in die Kamera, persönlich. Setz dein eigenes Wort ein:\n„Eine Sache lasse ich in diesem Jahr zurück: ____. Nicht, weil ich muss. Sondern weil ich sie nicht mehr tragen will. Und du? Was darf bei dir gehen?“\nBitte nur Echtes sagen.",
    onscreen: "was darf bei dir gehen?",
    body: ["Eine Sache lasse ich in diesem Jahr zurück.", "Nicht, weil ich muss. Sondern weil ich sie nicht mehr tragen will.", "Und du? Was darf bei dir gehen?"],
    cta: "Schreib es mir. Ich lese jede Antwort 🤍" }),
  P("2026-12-31", "Karussell", "Wann hast du dich zuletzt gespürt?", "Reichweite + Speichern", { car: "ready-gespuert",
    how: "Fertig vorbereitet im Look „Stille Körnung“. Am Vormittag posten, abends sind alle unterwegs." }),
  P("2027-01-01", "Reel", "Keine Vorsätze dieses Jahr", "Nähe", {
    hook: "Dieses Jahr fange ich nicht mit Vorsätzen an.",
    how: "Sprich in die Kamera. Sag ungefähr:\n„Dieses Jahr fange ich nicht mit Vorsätzen an. Ich fange mit einer Frage an: Wie will ich mich fühlen? Kein neues Ich. Nur ein bisschen mehr bei mir.“",
    onscreen: "keine vorsätze. eine frage.",
    body: ["Kein neues Ich. Keine lange Liste.", "Nur eine Frage: Wie will ich mich in diesem Jahr fühlen?", "Vielleicht ruhiger. Vielleicht leichter. Vielleicht einfach mehr bei mir."],
    cta: "Wie willst du dich fühlen? Ein Wort reicht 🤍" }),
  P("2027-01-02", "Reel", "Frei gehabt und trotzdem nicht erholt", "Reichweite", {
    hook: "Du hattest frei. Und trotzdem bist du nicht erholt.",
    how: "Ohne Sprechen. Clip: du setzt dich langsam auf die Bettkante oder aufs Sofa und atmest aus. Nur der Text im Bild.",
    onscreen: "du hattest frei. und trotzdem bist du nicht erholt.",
    body: ["Frei haben heißt nicht, dass dein Körper runterfährt.", "Wenn dein Nervensystem lange wach war, braucht es mehr als ein paar freie Tage.", "Es braucht Sicherheit. Und Wiederholung. Ganz in Ruhe."],
    cta: "Kennst du das? Schreib mir ein 🤍" }),
  P("2027-01-03", "Karussell", "Ein neues Jahr, kein neues Ich", "Nähe + Teilen", { car: "ready-neuesjahr",
    how: "Fertig vorbereitet im Look „Leise Gedanken“. Einfach teilen." }),

  // Woche 4: Sanft beginnen
  P("2027-01-04", "Reel", "3 Zeichen für ein Nervensystem im Dauerbetrieb", "Reichweite", {
    hook: "3 Zeichen, dass dein Nervensystem im Dauerbetrieb ist.",
    how: "Sprich in die Kamera, zähl mit den Fingern mit. Sag ungefähr:\n„Du wachst müde auf. Kleine Geräusche machen dich gereizt. Und Ruhe fühlt sich fast unangenehm an. Das ist keine Schwäche. Dein Körper war lange wachsam.“",
    onscreen: "3 zeichen, dass dein nervensystem im dauerbetrieb ist",
    body: ["1. Du wachst schon müde auf.", "2. Kleine Geräusche machen dich gereizt.", "3. Ruhe fühlt sich fast unangenehm an.", "Das ist keine Schwäche. Dein Körper war lange wachsam. Er darf wieder lernen, runterzufahren."],
    cta: "Welches Zeichen kennst du? Schreib mir die Zahl 🤍" }),
  P("2027-01-05", "Reel", "Deine erste Behandlung bei mir", "Einladung", {
    hook: "Du musst nichts mitbringen außer dir.",
    how: "Ohne Sprechen oder mit Stimme aus dem Off. Kleiner Rundgang: Tür, Liege, Decke, Tools, Tee. 5 Clips je 2 Sekunden.",
    onscreen: "deine erste behandlung bei mir",
    body: ["Oséa First Touch ist dein erstes Ankommen bei mir.", "Wir lernen uns kennen. Ich höre dir zu. Und dann darfst du einfach liegen.", "Du musst nichts vorbereiten und nichts erklären können."],
    cta: "Termine findest du über den Link in meinem Profil 🤍" }),
  P("2027-01-06", "Reel", "Die letzte Rauhnacht", "Nähe", {
    hook: "Heute endet die stille Zeit zwischen den Jahren.",
    how: "Sprich leise in die Kamera, Kerze daneben. Sag ungefähr:\n„Heute ist die letzte Rauhnacht. Was nimmst du mit in dein Jahr? Ich nehme mit: ____ .“ (dein eigenes Wort)",
    onscreen: "was nimmst du mit in dein jahr?",
    body: ["Heute endet die stille Zeit zwischen den Jahren.", "Was hast du losgelassen? Und was nimmst du mit?", "Du musst es nicht wissen. Du darfst es spüren."],
    cta: "Schreib mir ein Wort, das du mitnimmst 🤍" }),
  P("2027-01-07", "Karussell", "5 kleine Rituale für dein Nervensystem", "Speichern + Vertrauen", { car: "ready-rituale",
    how: "Fertig vorbereitet in deinem hellen Marken-Look. Einfach teilen. Story: jeden Tag ein Ritual zeigen." }),
  P("2027-01-08", "Reel", "Warum ich langsam arbeite", "Vertrauen", {
    hook: "Warum ich auf meiner Liege so langsam arbeite.",
    how: "Sprich in die Kamera, Tools in der Hand. Sag ungefähr:\n„Viele denken, mehr hilft mehr. Bei mir ist es andersrum. Dein Körper kann nur loslassen, wenn er sich sicher fühlt. Und Sicherheit entsteht durch Langsamkeit.“",
    onscreen: "warum ich so langsam arbeite",
    body: ["Viele denken, mehr hilft mehr.", "Bei mir ist es andersrum.", "Dein Körper kann nur loslassen, wenn er sich sicher fühlt. Und Sicherheit entsteht durch Langsamkeit."],
    cta: "Hättest du das gedacht? Schreib es mir 🤍" }),
  P("2027-01-09", "Reel", "Wo sind deine Schultern gerade?", "Reichweite", {
    hook: "Merkst du gerade, wo deine Schultern sind?",
    how: "Ohne Sprechen. Clip: du ziehst die Schultern hoch, hältst kurz und lässt sie fallen, mit langem Ausatmen. 6 Sekunden.",
    onscreen: "merkst du gerade, wo deine schultern sind?",
    body: ["Vielleicht ganz nah an deinen Ohren.", "Zieh sie einmal hoch. Halte kurz. Und lass sie fallen.", "Dein Körper hält oft fest, ohne dass du es merkst. Lösen beginnt mit Bemerken."],
    cta: "Schick das jemandem, der gerade am Schreibtisch sitzt 🤍" }),
  P("2027-01-10", "Karussell", "Komm an. Lass los. Spür dich.", "Einladung + Free Guide", { car: "ready-kommean",
    how: "Fertig vorbereitet im Look „Leise Gedanken“. Antworte jeder Frau, die ANKOMMEN kommentiert, mit deinem Guide per Nachricht." }),
];

const tags = () => HASHTAGS_TEXT.split(/\s+/).slice(0, 5).join(" ");
export function readyCaption(lines, cta, hook) {
  const parts = [hook, ...(lines || [])].filter(Boolean);
  const uniq = parts.filter((x, i) => parts.indexOf(x) === i);
  return `${uniq.join("\n\n")}\n\n${cta || ""}\n\n${SIGN}\n\n${KEYWORDS_TEXT}\n\n${tags()}`.replace(/\n{3,}/g, "\n\n");
}
export function carCaption(c) { return readyCaption(c.caption, c.cta, ""); }
export function planHow(p) {
  const out = [`Ziel: ${p.goal}`];
  if (p.hook) out.push(`Hook: ${p.hook}`);
  if (p.onscreen) out.push(`Text im Bild: ${p.onscreen}`);
  if (p.how) out.push(`So machst du es: ${p.how}`);
  return out.join("\n");
}

// Ähnlichkeit zweier Texte (für „schon gepostet“): gemeinsame Wortstämme
const STOP = new Set("aber auch dass dein deine deinen deiner dich dir eine einen einer einfach etwas gerade heute immer kein keine mein meine meinen mich mehr nicht noch nur oder schon sich sind über und uns warum was wenn wie wird zum zur dann denn doch hast hat habe ich du sie wir ihr der die das den dem des ein mit von bei auf aus für ist bist war beim mal wieder".split(" "));
function stems(t) { return new Set(String(t || "").toLowerCase().replace(/[^a-zäöüß ]/g, " ").split(/\s+/).filter(w => w.length > 3 && !STOP.has(w)).map(w => w.slice(0, 6))); }
export function similar(a, b) {
  const A = stems(a), B = stems(b); if (A.size < 2 || B.size < 2) return false;
  let n = 0; for (const x of A) if (B.has(x)) n++;
  return n >= 2 && n / Math.min(A.size, B.size) >= 0.6;
}

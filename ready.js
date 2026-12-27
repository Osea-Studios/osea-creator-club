import { MASTER_POSTED } from "./master.js";
// Fertige Inhalte: ruhige Karussells (nach Sevdas Inspos, in Oséa-Sprache) und eine fertige Planung bis Ende Februar 2027.
// Alles nur Vorlagen. Sevda fügt ihr Video oder Bild hinzu, prüft kurz und teilt selbst.
import { KEYWORDS_TEXT, CAPTION_END, suggestKeywords } from "./profil.js";
import { CAPS, ONSCREEN, fullCaption } from "./captions.js";
import { NP } from "./captions-master.js";

// Folien kurz schreiben: erste = Titel, letzte = Abschluss (Titel | Pille), dazwischen Text. *kursiv* = betont.
const S = (arr, ctaPill) => arr.map((t, i) => i === 0 ? { layout: "titel", title: t, body: "" }
  : i === arr.length - 1 ? { layout: "cta", title: t, body: ctaPill || "" } : { layout: "text", title: "", body: t });

// Frage-Folien im Marken-Look: Titel = Frage, Text = Antwort
const Q = (pairs) => pairs.map(([q, a]) => ({ layout: "text", title: q, body: a }));

export const CAROUSELS = [
  { id: "r2-faq", name: "Was ziehe ich an? Und 5 andere Fragen", theme: "hell", goal: "Vertrauen",
    caption: ["Die Fragen, die du dich vor dem ersten Termin vielleicht nicht zu stellen traust.", "Hier sind meine Antworten. Ehrlich und ohne Fachwörter."],
    cta: "Welche Frage fehlt dir noch? Schreib sie mir in die Kommentare.",
    slides: [{ layout: "titel", title: "Was ziehe ich an?", body: "Und 5 andere Fragen, die du dich vielleicht nicht traust." },
      ...Q([["Was ziehe ich an?", "Etwas, in dem du dich wohlfühlst. Den Rest klären wir in Ruhe vor Ort."],
        ["Muss ich reden?", "Nein. Du darfst erzählen. Du darfst auch einfach schweigen."],
        ["Was, wenn ich einschlafe?", "Dann hat dein Körper genau das gebraucht. Ich wecke dich sanft."],
        ["Was, wenn es mir zu viel wird?", "Ein Wort reicht. Ich werde sofort langsamer oder höre auf."],
        ["Muss ich vorher etwas beachten?", "Trink über den Tag genug Wasser. Und plan danach möglichst keinen Termin direkt im Anschluss."]]),
      { layout: "cta", title: "Noch eine Frage offen?", body: "Schreib sie mir 🤍" }] },
  { id: "r2-brief1", name: "Sevda schreibt dir · Heiligabend", theme: "leise", goal: "Nähe",
    caption: ["Der erste Brief aus meiner neuen Reihe „Sevda schreibt dir“.", "Für heute, bevor alles laut wird."],
    cta: "Frohe Weihnachten 🤍",
    slides: S(["liebe du,", "bevor heute alles laut wird,\nein paar zeilen *nur für dich*.",
      "du musst heute nicht alles zusammenhalten.",
      "wenn das essen kalt wird\nund jemand schlechte laune hat,\nist das *nicht deine aufgabe*.",
      "such dir einen moment.\nganz klein.\neine tasse. ein fenster. *drei atemzüge*.",
      "und dann geh zurück zu deinen menschen.\nein bisschen *mehr bei dir*.",
      "frohe weihnachten. *🤍*"], "sevda schreibt dir · 1") },
  { id: "r2-nein", name: "6 Dinge, zu denen dein Körper Nein sagen darf", theme: "still", goal: "Reichweite + Teilen",
    caption: ["Kein Vorsatz für das neue Jahr. Nur sechs kleine Neins.", "Dein Körper sagt sie oft schon lange. Vielleicht darfst du sie jetzt aussprechen."],
    cta: "Schick das einer Frau, die im neuen Jahr öfter Nein sagen will 🤍",
    slides: S(["6 dinge, zu denen dein körper *nein* sagen darf",
      "zum dritten termin\nan einem tag.",
      "zur kleidung,\ndie dich den *ganzen abend* einschnürt.",
      "zum nachschlag,\nnur weil es höflich ist.",
      "zur umarmung,\ndie du gerade *nicht* willst.",
      "zur nachricht um 23 uhr.",
      "zum weitermachen,\nwenn er *längst müde* ist.",
      "welches nein nimmst du mit\nins *neue jahr*?"], "speicher dir das 🤍") },
  { id: "r2-sonntag", name: "3 kleine Rituale für deinen ersten Sonntag im Jahr", theme: "leise", goal: "Speichern",
    caption: ["Der erste Sonntag im neuen Jahr.", "Kein Plan, keine Liste. Nur drei kleine Dinge über den Tag verteilt."],
    cta: "Speicher dir das für jeden Sonntag, an dem du es brauchst 🤍",
    slides: [{ layout: "titel", title: "3 kleine rituale für deinen *ersten sonntag* im jahr", body: "" },
      { layout: "text", title: "", body: "*morgens*\nnoch unter der decke:\nfüße kreisen, dreimal lang ausatmen." },
      { layout: "text", title: "", body: "*mittags*\neine tasse.\nohne handy. nur trinken." },
      { layout: "text", title: "", body: "*abends*\nhände auf den bauch.\nlicht aus. eine lieblingsmusik." },
      { layout: "cta", title: "welches probierst du *heute*?", body: "speicher dir das 🤍" }] },
  { id: "r2-dritte", name: "Erstes, zweites, drittes Mal auf meiner Liege", theme: "hell", goal: "Vertrauen",
    caption: ["Beim ersten Mal ist alles neu. Für dich und für deinen Körper.", "Mit jedem Termin müssen wir weniger von vorne anfangen."],
    cta: "Fragen dazu? Schreib mir eine Nachricht 🤍",
    slides: [{ layout: "titel", title: "Erstes Mal, zweites Mal, drittes Mal", body: "Was sich mit jedem Termin verändert." },
      ...Q([["Beim ersten Mal", "Dein Körper lernt mich kennen. Er ist vorsichtig. Und das ist gut so."],
        ["Beim zweiten Mal", "Er weiß, was kommt. Oft geht das Ankommen schon schneller."],
        ["Ab dem dritten Mal", "Ich kenne deine Stellen. Du kennst den Rhythmus. Wir müssen nicht mehr von vorne anfangen."],
        ["Darum", "empfehle ich am Anfang ein paar Termine in ruhigem Abstand. Nicht als Pflicht. Als Einladung."]]),
      { layout: "cta", title: "Wie viele Termine passen zu dir?", body: "Lass uns darüber reden 🤍" }] },
  { id: "r2-mitbringen", name: "Was du zu mir mitbringen darfst", theme: "hell", goal: "Vertrauen + Nähe",
    caption: ["Du musst nicht erst in Ordnung kommen, um zu mir zu kommen.", "Das hier darfst du alles mitbringen."],
    cta: "Welches davon trägst du gerade mit dir? 🤍",
    slides: [{ layout: "titel", title: "Was du zu mir mitbringen darfst", body: "Du musst nicht erst in Ordnung kommen." },
      ...Q([["Deine Müdigkeit", "Du musst nicht ausgeschlafen sein. Dein Körper darf bei mir einfach müde sein."],
        ["Deinen vollen Kopf", "Er darf noch mitten im Tag sein, wenn du dich hinlegst. Ankommen ist meine Aufgabe."],
        ["Deine Laune", "Gereizt, still, traurig. Du musst bei mir nicht freundlich funktionieren."],
        ["Deine Tränen", "Wenn sie kommen, dürfen sie kommen. Dein Körper lässt dann etwas los."],
        ["Deinen Körper, so wie er heute ist", "Er muss nicht anders sein, um gut behandelt zu werden."]]),
      { layout: "cta", title: "Bring einfach dich mit.", body: "Den Rest machen wir zusammen 🤍" }] },
  { id: "r2-lymph", name: "Maderotherapie oder Lymphaktivierung?", theme: "hell", goal: "Vertrauen",
    caption: ["Die Frage höre ich oft: Was ist der Unterschied?", "Beides ist langsam. Beides hat dein Nervensystem im Blick. Aber es fühlt sich anders an."],
    cta: "Unsicher, was zu dir passt? Das finden wir im First Touch zusammen heraus.",
    slides: [{ layout: "titel", title: "Maderotherapie oder Lymphaktivierung?", body: "Was ist der Unterschied?" },
      ...Q([["Maderotherapie", "Ich arbeite mit Holz-Tools. Rhythmisch, mal tiefer, mal flächig. Im Fokus: dein Gewebe und deine Faszien."],
        ["Lymphaktivierung", "Sehr sanfte, langsame Bewegungen. Im Fokus: dein Lymphfluss. Oft so leicht, dass du fast einschläfst."],
        ["Was beides gemeinsam hat", "Langsamkeit. Ruhe. Und dein Nervensystem, das mitkommen darf."]]),
      { layout: "cta", title: "Welche passt zu dir?", body: "Schreib mir 🤍" }] },
  { id: "r2-verrueckt", name: "Das Verrückte ist", theme: "leise", goal: "Nähe + Teilen",
    caption: ["Manchmal ist es ganz einfach. Und gerade darum so schwer.", "Welcher Satz trifft dich heute?"],
    cta: "Schick es der Frau, die das heute lesen sollte 🤍",
    slides: [{ layout: "titel", title: "das *verrückte* ist:", body: "" },
      { layout: "zitat", title: "", body: "du sehnst dich nach ruhe und füllst jede freie minute mit *noch was*." },
      { layout: "zitat", title: "", body: "du merkst sofort, wenn es anderen nicht gut geht. bei dir *brauchst du wochen*." },
      { layout: "zitat", title: "", body: "du sagst «alles gut» so schnell, dass du es *selbst glaubst*." },
      { layout: "zitat", title: "", body: "du planst urlaub, um dich zu erholen. und brauchst danach *urlaub vom urlaub*." },
      { layout: "zitat", title: "", body: "was dir am meisten gut tut, kostet meistens am wenigsten: *stille*." },
      { layout: "cta", title: "welcher satz ist *deiner*?", body: "schreib mir die zahl" }] },
  { id: "r2-stimmen", name: "Stimmen aus meinem Studio", theme: "leise", goal: "Vertrauen",
    caption: ["Nach jeder Behandlung bitte ich um eine kleine Rückmeldung.", "Ein paar dieser Sätze teile ich heute mit dir. Ohne Namen, mit Erlaubnis."],
    cta: "Danke für euer Vertrauen 🤍",
    slides: [{ layout: "titel", title: "was frauen mir *danach* schreiben", body: "" },
      { layout: "zitat", title: "", body: "ich hab mich *direkt* sehr wohl bei dir gefühlt." },
      { layout: "zitat", title: "", body: "noch keine starke müdigkeit, *eher lockerung*." },
      { layout: "zitat", title: "", body: "dankeschön meine liebe, es war toll, *habe sehr gut geschlafen*." },
      { layout: "zitat", title: "", body: "deine behandlung wirkt jetzt noch nach und ich bin wirklich *tiefenentspannt* und noch ganz beseelt." },
      { layout: "zitat", title: "", body: "mir geht es bestens, ich schlafe super und die beine sind *federleicht*." },
      { layout: "zitat", title: "", body: "i didn't even know i needed *that release*." },
      { layout: "cta", title: "danke für *euer vertrauen*.", body: "sanft · begleitend · bewusst" }] },
  { id: "r2-zyklus", name: "Dein Zyklus und dein Körpergefühl", theme: "leise", goal: "Speichern + Nähe",
    caption: ["Du bist nicht jeden Tag gleich. Musst du auch nicht sein.", "Viele Frauen merken: Ihr Körper hat einen eigenen Rhythmus. Wenn du ihn kennst, kannst du freundlicher mit dir sein.", "Das ist keine Regel, nur eine Einladung zum Beobachten."],
    cta: "Speicher dir das und beobachte dich einen Monat lang 🤍",
    slides: S(["dein zyklus und dein *körpergefühl*",
      "während deiner tage\nwünscht sich dein körper oft *mehr ruhe*.",
      "danach kommt bei vielen\nwieder *antrieb* und lust auf neues.",
      "um die zyklusmitte\nfühlen sich manche *offener* und geselliger.",
      "vor deinen tagen\nwird vieles *dünnhäutiger*. auch das darf sein.",
      "und an manchen tagen\nweißt du selbst nicht, warum.\n*sei geduldig mit dir.*",
      "du musst nicht jeden tag\n*gleich viel* schaffen."], "speicher dir das 🤍") },
  { id: "r2-kakao", name: "Zeremonieller Kakao: was ist das?", theme: "still", goal: "Speichern + Einladung",
    caption: ["Zeremonieller Kakao ist kein heißer Kakao mit Sahne.", "Er ist herb, ehrlich und langsam. Und für mich ein Ritual, das dich zu dir zurückholt."],
    cta: "Über das Jahr wird es mehrere Kakao-Abende geben. Schreib mir KAKAO, dann sag ich dir Bescheid, sobald die Termine stehen.",
    slides: S(["zeremonieller kakao ist *kein* heißer kakao",
      "er wird aus ganzen kakaobohnen gemacht.\nkaum verarbeitet. *ohne zucker*.",
      "er schmeckt herb.\nein bisschen bitter. *ehrlich*.",
      "man trinkt ihn langsam.\n*nicht nebenbei*.",
      "vorher nimmst du dir einen moment:\nwofür trinke ich heute?",
      "für mich ist er kein getränk.\nsondern ein *ritual*.",
      "magst du einmal dabei sein?"], "schreib mir KAKAO") },
  { id: "r2-neinsaetze", name: "5 Sätze für ein freundliches Nein", theme: "hell", goal: "Speichern + Teilen",
    caption: ["Nein sagen fühlt sich für viele Frauen an wie unhöflich sein.", "Ist es nicht. Hier sind fünf Sätze, die freundlich bleiben und trotzdem klar sind."],
    cta: "Speicher dir die Sätze für den nächsten Moment, in dem du eigentlich Nein meinst 🤍",
    slides: [{ layout: "titel", title: "5 Sätze für ein freundliches Nein", body: "Zum Abspeichern." },
      { layout: "liste", title: "Für Termine", body: "Das schaffe ich diese Woche nicht.\nIch melde mich morgen dazu." },
      { layout: "liste", title: "Für Menschen, die du magst", body: "Danke, dass du an mich denkst. Diesmal nicht.\nDas passt gerade nicht für mich." },
      { layout: "liste", title: "Für dich selbst", body: "Ich brauche heute einen Abend für mich." },
      { layout: "text", title: "Und dann?", body: "Nichts erklären. Kurz durchatmen. Fertig." },
      { layout: "cta", title: "Welcher Satz fällt dir am schwersten?", body: "Speicher dir das 🤍" }] },
  { id: "r2-fruehling", name: "Dein Frühlings-Ritual: 4 Wochen, 4 kleine Schritte", theme: "leise", goal: "Speichern",
    caption: ["Der Frühling kommt nicht über Nacht. Du auch nicht.", "Vier Wochen, jede Woche ein kleiner Schritt. Mehr nicht."],
    cta: "Speicher dir das und fang am Montag an 🤍",
    slides: S(["dein frühlings-ritual:\n*4 wochen, 4 kleine schritte*",
      "woche 1\njeden morgen *fünf minuten* länger\nim bett liegen bleiben.",
      "woche 2\njeden tag *zehn minuten* draußen gehen.\nohne kopfhörer.",
      "woche 3\neine sache aussortieren,\ndie dich *jeden tag* nervt.",
      "woche 4\neine stunde in der woche,\ndie *nur dir* gehört.",
      "nicht schneller.\nnur ein bisschen *leichter*."], "speicher dir das 🤍") },
];

// Fertige Planung: 14.12.2026 bis 28.02.2027, nach Sevdas Wochenrhythmus
// (Mo/Mi/Fr Sprechen in die Kamera, Di Behandlung, Do Wissen, Sa Schmerzpunkt, So Inspiration).
// Abgeglichen mit ihrem Feed-Inventar (184 Beiträge): neue Wortwahl, Lücken genutzt, mehr Behandlungsvideos in Ich-Sicht und Sprechen,
// wenige Textbilder. Ziel je Post: Reichweite, Vertrauen, Nähe, Einladung.
export const PLAN_WEEKS = [
  "Woche 1 · Einblicke und Rauhnächte-Abende", "Woche 2 · Feiertage und Nachklang", "Woche 3 · Zwischen den Jahren", "Woche 4 · Ankommen bei mir",
  "Woche 5 · Dein Körper im Winter", "Woche 6 · Vertrauen: so arbeite ich", "Woche 7 · Als Frau in deinem Rhythmus", "Woche 8 · Rituale und Ruhe",
  "Woche 9 · Fastnacht, Fastenzeit und Valentinstag", "Woche 10 · Nein sagen dürfen", "Woche 11 · Langsam in den Frühling",
];
const MIC = "Sprich in die Kamera, mit Mikro, ruhiges Licht. Sag es in deinen Worten, ungefähr so:";
// t = Sprechen (Text wird zum Sprechtext), v = Video ohne Sprechen, c = fertiges Karussell
const t = (title, goal, hook, onscreen, body, cta, extra) => ({ kind: "Reel", title, goal, hook, onscreen, body, cta, how: `${MIC}\n„${[hook, ...body].join(" ")}“` + (extra ? `\n${extra}` : "") });
const v = (title, goal, hook, onscreen, scene, body, cta) => ({ kind: "Reel", title, goal, hook, onscreen, body, cta, how: scene });
const c = (car, how) => { const x = CAROUSELS.find(y => y.id === car); return { kind: "Karussell", title: x.name, goal: x.goal, car, how: how || `Fertig gestaltet. Wenn du magst, im Karussell-Studio noch ein eigenes Foto einsetzen.` }; };
const ICH = "Ich-Sicht ohne Sprechen: Kamera über deiner Schulter oder auf dem Stativ, nur Hände, Tools und Haut (dein eigenes Bein oder eine Frau mit ihrer Erlaubnis, ohne Gesicht). Ruhige Musik.";

const WEEKS = [
  [ // Woche 1 · 14.12.
    t("Tut Maderotherapie weh?", "Vertrauen", "Tut Maderotherapie weh? Meine ehrliche Antwort.", "tut das weh?",
      ["Du spürst die Tools. Das gehört dazu.", "Manche Stellen sind empfindlicher, oft genau dort, wo dein Körper viel hält.", "Ich frage dich zwischendurch, wie es sich anfühlt. Ein Wort reicht, und ich werde langsamer.", "Du bestimmst das Tempo. Immer."],
      "Welche Frage traust du dich nicht zu stellen? Schreib sie mir."),
    v("Unterer Rücken, Becken, Hüfte", "Vertrauen", "Wenn du abends nicht mehr weißt, wie du sitzen sollst.", "unterer rücken. becken. hüfte.",
      "Du hast dazu schon einen fertigen Post. Füg ihn einfach hier hinzu.\nSonst: " + ICH + " Tools langsam am unteren Rücken.",
      ["Stundenlang sitzen. Kinder auf der Hüfte. Heben, tragen, aushalten.", "Dein unterer Rücken und dein Becken machen das alles mit, oft ohne dass du es merkst.", "Mit meinen Tools arbeite ich hier besonders langsam. Damit das Gewebe nachgeben kann, statt sich zu wehren."],
      "Wo sitzt es bei dir: Rücken, Becken oder Hüfte?"),
    t("Zeremonieller Kakao", "Nähe", "Zeremonieller Kakao ist kein heißer Kakao.", "was ist zeremonieller kakao?",
      ["Er wird aus ganzen Kakaobohnen gemacht, kaum verarbeitet, ohne Zucker.", "Er schmeckt herb. Man trinkt ihn langsam, nicht nebenbei.", "Für mich ist er ein Ritual: ein Moment, in dem du dich fragst, wofür du heute hier bist."],
      "Schreib mir KAKAO, wenn du noch dabei sein magst."),
    c("r2-faq", "Fertig gestaltet in deinem hellen Marken-Look. Bitte einmal lesen, ob die Antworten zu deinem Ablauf passen."),
    v("Studio-Vorbereitung", "Nähe", "Was ich mache, während du noch auf dem Weg zu mir bist.", "während du noch unterwegs bist",
      "Mehrere kurze Clips, Stimme aus dem Off (mit Mikro): Fenster auf, Liege frisch beziehen, Tools aus dem Tuch, Kerze an, Tee aufsetzen. Sag dazu ungefähr: „Bevor du kommst, bereite ich alles vor. Und dann werde ich selbst erst mal still, damit ich ganz bei dir sein kann.“",
      ["Frische Wäsche. Tools, die ich nach jeder Frau reinige. Eine Kerze. Tee.", "Und dann werde ich selbst erst mal still.", "Damit ich ganz bei dir sein kann, wenn du durch die Tür kommst."],
      "Was soll ich dir als Nächstes aus dem Studio zeigen?"),
    v("Rauhnächte-Abend mit Nadine", "Nähe + Collab", "Heute Abend bleibt das Handy in der Tasche.", "heute abend: rauhnächte",
      "Kurze Clips vom Vorbereiten: Kakao, Kerzen, Decken, Zettel für die Wünsche. Keine Gesichter ohne Erlaubnis. Wenn ihr zusammen postet: Nadine als Mitwirkende einladen.",
      ["Heute ist unser erster Rauhnächte-Abend in Mainz.", "Kakao, Kerzen, Stille. Und Frauen, die das Jahr in Ruhe verabschieden wollen.", "Ich freu mich auf euch."],
      "Morgen gibt es noch einen Abend. Schreib mir, wenn du dabei sein magst."),
    v("Rauhnächte-Abend mit Linn", "Reichweite + Collab", "Ein Abend, bevor die stillen Nächte beginnen.", "ein abend vor den stillen nächten",
      "Kurze Clips vom Abend, ohne erkennbare Gesichter (oder nur mit Erlaubnis). Als Collab mit Linn und connecting people teilen, das lief bei dir bisher besonders gut.",
      ["Gestern und heute haben wir das Jahr gemeinsam verabschiedet.", "Mit Kakao, mit Stille, mit Wünschen auf kleinen Zetteln.", "Danke an jede Frau, die dabei war. Und danke an Linn für diesen Abend."],
      "Warst du dabei? Erzähl mir, was du mitgenommen hast 🤍"),
  ],
  [ // Woche 2 · 21.12.
    t("Dezember tut nur ruhig", "Reichweite", "Dezember ist kein ruhiger Monat. Er tut nur so.", "dezember tut nur ruhig",
      ["Lichter, Musik, Kerzen. Alles sieht nach Ruhe aus.", "Und gleichzeitig: Geschenke, Essen planen, Familie, Jahresende im Job.", "Dein Körper merkt den Unterschied. Vielleicht schläfst du schlechter, vielleicht ist dein Kiefer fest.", "Gönn dir diese Woche einen Moment, der wirklich ruhig ist. Nicht nur so aussieht."],
      "Schick das der Frau, die gerade alles organisiert 🤍"),
    v("Gutschein: das Geschenk zum Nicht-Auspacken", "Einladung", "Das Geschenk, das man nicht auspacken kann.", "das geschenk, das man nicht auspacken kann",
      "Ich-Sicht: du schreibst einen Gutschein mit der Hand, Umschlag, Tools daneben, Kerze im Hintergrund. 3 ruhige Clips.",
      ["Kein Ding, das im Schrank landet.", "Eine Stunde auf meiner Liege, für eine Frau, die du liebst.", "Oder für dich selbst. Auch das ist erlaubt."],
      "Gutscheine bekommst du per Nachricht, auch noch kurzfristig."),
    t("So gehen die 13 Wünsche", "Reichweite + Speichern", "Morgen beginnen die Rauhnächte. So gehen die 13 Wünsche.", "die 13 wünsche, einfach erklärt",
      ["Du schreibst 13 Wünsche auf kleine Zettel und faltest sie.", "In jeder der zwölf Nächte verbrennst du einen, ohne ihn zu lesen.", "Der letzte Zettel bleibt übrig. Um diesen Wunsch kümmerst du dich selbst.", "Ich mag daran: Du gibst ab und behältst trotzdem etwas in der Hand."],
      "Speicher dir das für morgen Abend 🤍"),
    c("r2-brief1", "Fertig gestaltet im Look „Leise Gedanken“. Der Start deiner neuen Reihe „Sevda schreibt dir“. Am besten morgens posten."),
    t("Heute kein Tipp", "Nähe", "Ich hab heute keinen Tipp für dich.", "heute kein tipp",
      ["Kein Ritual. Keine Übung.", "Nur einen Wunsch: dass du heute irgendwann merkst, wie es dir eigentlich geht.", "Frohe Weihnachten."],
      "Ich denk an dich 🤍", "Ganz kurz halten, 10 bis 15 Sekunden, Kerze oder Tannenzweig im Bild."),
    v("Ring geht morgens nicht über den Finger", "Reichweite", "Morgens geht der Ring nicht über den Finger?", "morgens geht der ring nicht über den finger?",
      "Ohne Sprechen. Nahaufnahme: Hand mit Ring, der hakt. Dann ein Glas Wasser, das gefüllt wird. Nur der Text im Bild.",
      ["Nach den Feiertagen merken es viele: Hände, die morgens spannen. Ein Gesicht, das sich voll anfühlt.", "Viel Salz, wenig Bewegung, kurze Nächte. Dein Körper hält gerade Wasser fest.", "Trink über den Tag verteilt, beweg dich ein bisschen und gib ihm Zeit. Und wenn es dich länger begleitet, sprich mit deiner Ärztin."],
      "Kennst du das? Schreib mir ein 💧"),
    v("Was mit meinen Tools passiert, wenn du gehst", "Vertrauen", "Was mit meinen Tools passiert, wenn du gegangen bist.", "nach jeder frau",
      "Ich-Sicht, sehr ruhig, fast ohne Musik: Tools werden gereinigt, abgetrocknet, auf ein Tuch gelegt. Die Geräusche wirken lassen.",
      ["Jedes Holz wird nach jeder Frau gereinigt und getrocknet.", "Dann bekommt es seinen Platz.", "Sorgfalt fängt für mich nicht erst auf der Liege an."],
      "Hättest du gedacht, wie viel Pflege in den Tools steckt?"),
  ],
  [ // Woche 3 · 28.12.
    v("Mein Jahr 2026 bei Oséa", "Nähe", "Mein Jahr 2026 bei Oséa in 30 Sekunden.", "mein jahr 2026",
      "Schnelle, aber ruhige Clips aus deiner Galerie: Studio, Tools, Kakao, Collabs, Rauhnächte (niemanden ohne Erlaubnis zeigen). Stimme aus dem Off: „Danke für jede Frau, die sich getraut hat zu kommen.“",
      ["Ein Jahr voller stiller Momente auf meiner Liege, Kakao-Abende, neue Begegnungen.", "Danke für jede Frau, die sich getraut hat zu kommen.", "Und danke, dass du hier mitliest."],
      "Was war dein schönster ruhiger Moment in diesem Jahr?"),
    v("72 Stunden nach dem Termin", "Vertrauen", "Tag 1, Tag 2, Tag 3 nach deiner Behandlung.", "tag 1. tag 2. tag 3.",
      ICH + " Drei Clips, jeweils mit Text im Bild: Tag 1, Tag 2, Tag 3.",
      ["Tag 1: Vielleicht bist du müde und sehr ruhig. Gönn dir einen frühen Abend.", "Tag 2: Dein Körper arbeitet weiter. Trink genug, geh ein paar Schritte.", "Tag 3: Achte darauf, wie du schläfst und wie du dich bewegst. Schreib es dir auf, das hilft uns beim nächsten Mal.", "Alles darf, nichts muss."],
      "Speicher dir das für nach deinem Termin 🤍"),
    t("Dein Körper ist nicht jede Woche derselbe", "Reichweite", "Dein Körper ist nicht jede Woche derselbe. Und das ist kein Zufall.", "nicht jede woche derselbe",
      ["Als Frau lebst du in Zyklen, auch wenn dein Kalender das nicht tut.", "Mal hast du Kraft, mal brauchst du mehr Ruhe.", "In den Wechseljahren verschiebt sich vieles noch einmal.", "Du musst nicht an jedem Tag gleich viel schaffen."],
      "Merkst du das bei dir auch? Erzähl es mir."),
    c("r2-nein", "Fertig gestaltet im Look „Stille Körnung“. Am Vormittag posten, abends sind alle unterwegs."),
    t("Keine Vorsätze dieses Jahr", "Nähe", "Dieses Jahr fange ich nicht mit Vorsätzen an.", "keine vorsätze. eine frage.",
      ["Ich fange mit einer Frage an: Wie will ich mich in diesem Jahr fühlen?", "Kein neues Ich. Keine lange Liste.", "Vielleicht ruhiger. Vielleicht leichter. Vielleicht einfach näher bei mir."],
      "Wie willst du dich fühlen? Ein Wort reicht 🤍"),
    v("Kaum frei, meldet sich alles", "Reichweite", "Kaum hast du frei, meldet sich dein ganzer Körper.", "kaum hast du frei …",
      "Ohne Sprechen. Ein Clip: du setzt dich langsam aufs Sofa, Decke über die Beine, Hand in den Nacken. Nur der Text im Bild.",
      ["Wochenlang hat er durchgehalten.", "Jetzt, wo es ruhiger wird, kommt alles hoch: Kopf, Nacken, Müdigkeit.", "Das ist kein schlechtes Timing. Dein Körper holt nach, wofür vorher keine Zeit war."],
      "Kennst du das? Dann bist du nicht allein 🤍"),
    c("r2-sonntag", "Fertig gestaltet im Look „Leise Gedanken“. Story dazu: jedes Ritual als eigene Story mit Umfrage „Machst du mit?“"),
  ],
  [ // Woche 4 · 4.1.
    t("Eine Minute am Tag", "Reichweite + Mitmachen", "Kein 30-Tage-Programm. Nur eine Minute am Tag.", "eine minute am tag. machst du mit?",
      ["Im Januar soll alles neu und schneller werden. Ich mache das Gegenteil.", "Jeden Tag eine Minute: Hand auf den Bauch, langsam ausatmen, spüren, wie es dir geht.", "Mehr nicht. Eine Woche lang."],
      "Schreib MIT in die Kommentare, wenn du dabei bist. Am Sonntag frag ich nach 🤍"),
    v("Meine Tools und ihre Aufgaben", "Vertrauen", "Jedes Holz hat bei mir eine eigene Aufgabe.", "jedes holz hat eine aufgabe",
      "Halte jedes Tool kurz in die Kamera und zeig in 2 Sekunden, wie du es bewegst. Schreib in den Text im Bild jeweils ein Wort dazu (z. B. „flächig“, „punktuell“). Nimm deine eigenen Worte.",
      ["Manche Hölzer nehme ich für große Flächen, manche für kleine, feste Stellen.", "Manche rollen, manche gleiten.", "Welches ich nehme, entscheidet dein Körper. Nicht ein fester Plan."],
      "Welches Tool sieht für dich am spannendsten aus?"),
    t("Der dreizehnte Wunsch", "Nähe", "Heute endet die letzte Rauhnacht. Der dreizehnte Wunsch gehört dir.", "der 13. wunsch gehört dir",
      ["Zwölf Wünsche hast du abgegeben.", "Einer ist übrig. Um ihn kümmerst du dich selbst.", "Vielleicht ist er klein. Vielleicht ist er mutig. Er gehört dir."],
      "Magst du mir verraten, worum es in deinem geht?"),
    c("r2-dritte", "Fertig gestaltet in deinem hellen Marken-Look."),
    t("So läuft eine Kakao-Zeremonie ab", "Einladung", "So läuft eine Kakao-Zeremonie bei mir ab.", "so läuft eine kakao-zeremonie ab",
      ["Wir sitzen zusammen, jede bekommt ihre Tasse.", "Bevor wir trinken, nehmen wir uns einen Moment für eine Absicht.", "Dann trinken wir langsam. Danach ist Zeit für Stille, Musik, manchmal Schreiben.", "Niemand muss etwas teilen. Du darfst einfach dabei sein."],
      "Über das Jahr plane ich mehrere Kakao-Abende. Schreib mir KAKAO, dann sag ich dir Bescheid, sobald die Termine stehen.", "Es steht noch kein Termin fest, darum nennt der Beitrag keinen. Pass den Ablauf an deinen eigenen an."),
    v("17 Uhr, erstes Glas Wasser", "Reichweite", "17 Uhr. Erstes Glas Wasser des Tages.", "17 uhr. erstes glas wasser.",
      "Ohne Sprechen. Schreibtisch, Laptop, Uhr zeigt 17 Uhr, Hand greift zum vollen Glas. Nur der Text im Bild.",
      ["Kaffee am Morgen, Termine, kein Mittag.", "Und erst am Nachmittag merkst du, dass dein Körper den ganzen Tag gewartet hat.", "Stell dir morgen früh ein Glas Wasser an den Platz. Klein, aber es zählt."],
      "Wie viel hast du heute schon getrunken? Ehrlich 😉"),
    v("Sevda schreibt dir · ein Brief an die stille Mitleserin", "Einladung", "Ein Brief an die Frau, die mir schon lange still folgt.", "sevda schreibt dir",
      "Stimme aus dem Off (Mikro), dazu ein ruhiger Clip: Hände mit Tasse, Fenster, Decke. Lies den Text aus der Caption langsam vor.",
      ["Liebe du, vielleicht liest du hier schon lange mit. Ohne Like, ohne Kommentar. Das ist völlig in Ordnung.", "Ich wollte dir nur sagen: Ich sehe dich trotzdem.", "Und wenn du irgendwann den ersten kleinen Schritt machen magst, ist meine Tür offen."],
      "Kommentiere ANKOMMEN, und ich schicke dir meinen kostenlosen Guide. Ganz ohne Termin."),
  ],
  [ // Woche 5 · 11.1.
    t("Im Winter merkt dein Gewebe das", "Vertrauen", "Im Winter bewegst du dich weniger. Dein Gewebe merkt das.", "dein gewebe im winter",
      ["Kürzere Tage, mehr Sitzen, weniger Wege.", "Dein Lymphsystem lebt von Bewegung. Darum fühlen sich viele im Winter steifer an.", "Du brauchst kein Sportprogramm. Zehn Minuten gehen am Tag, die Beine abends hoch, genug trinken.", "Klein, aber regelmäßig."],
      "Speicher dir das für die grauen Wochen 🤍"),
    v("So arbeite ich an deinem Nacken", "Vertrauen", "So arbeite ich an deinem Nacken. Ganz ohne Eile.", "dein nacken. ohne eile.",
      ICH + " Tools langsam an Nacken und oberem Rücken, ein langer Clip ohne viele Schnitte.",
      ["Der Nacken bekommt bei mir viel Zeit.", "Hier merke ich oft, wie viel Verantwortung jemand trägt.", "Ich arbeite langsam, damit sich nichts wehren muss."],
      "Wie fühlt sich dein Nacken gerade an? Von 1 bis 10?"),
    t("Es ist das fehlende Licht", "Reichweite", "Es ist nicht nur der Januar. Es ist das fehlende Licht.", "das fehlende licht",
      ["Morgens dunkel, abends dunkel. Dein Körper richtet sich nach Licht.", "Geh tagsüber raus, auch nur zehn Minuten. Am besten mittags.", "Und sei nachsichtig mit dir, wenn du gerade langsamer bist."],
      "Wann warst du heute schon draußen?"),
    t("Du schämst dich für deinen Körper?", "Vertrauen + Einladung", "Du traust dich nicht zu mir, weil du dich für deinen Körper schämst?", "du traust dich nicht?",
      ["Ich höre das oft. Meistens erst nach der ersten Behandlung.", "Auf meiner Liege bewertet niemand. Ich sehe Gewebe, Spannung und Atmung. Nicht Formen.", "Du bist zugedeckt, wo ich gerade nicht arbeite. Und du sagst, was sich gut anfühlt."],
      "Wenn dich das betrifft: Schreib mir einfach. Wir reden zuerst."),
    t("Wie Oséa entstanden ist", "Nähe", "Oséa habe ich zuerst im Traum gesehen.", "oséa kam im traum",
      ["Ich heiße Sevda. Sevda bedeutet Liebe.", "Eines Nachts habe ich ein Wort geträumt: Oséa. Es ist aus meinem eigenen Namen entstanden.", "Um zwei Uhr nachts saß ich wach und habe die Domain gekauft. Und gleich alles festgemacht.", "Das war die Geburt von Oséa. Ein Ort, der aus Liebe gewachsen ist."],
      "Hättest du gedacht, dass Oséa so entstanden ist? 🤍", "Erzähl es frei, so wie es war. Die Sätze sind nur eine Stütze."),
    v("Merkst du, dass du die Luft anhältst?", "Reichweite", "Merkst du gerade, dass du die Luft anhältst?", "merkst du, dass du die luft anhältst?",
      "Ohne Sprechen. Clip: jemand liest am Handy, Schultern fest, dann ein langer Ausatmer, Schultern sinken. Nur der Text im Bild.",
      ["Beim Lesen von Nachrichten. Beim Tippen von Mails. Beim Warten auf eine Antwort.", "Viele halten dabei unbewusst kurz die Luft an.", "Atme jetzt einmal langsam aus. Länger als du einatmest."],
      "Schick das jemandem, der gerade Mails liest 😉"),
    v("Die Musik auf meiner Liege", "Nähe", "Das läuft, während du auf meiner Liege liegst.", "das läuft bei mir",
      "Lautsprecher, Liege, Kerze, ruhige Clips. Im Text im Bild 3 Lieder oder Künstlerinnen, die du wirklich spielst.",
      ["Musik ist bei mir kein Hintergrund.", "Sie gibt den Rhythmus vor. Für meine Hände und für deinen Atem.", "Hier sind drei Lieder, die du bei mir oft hörst."],
      "Welches Lied bringt dich runter? Ich sammle für meine Playlist."),
  ],
  [ // Woche 6 · 18.1.
    t("Was ich nie tun würde", "Vertrauen", "Drei Dinge, die ich in meiner Arbeit nie tun würde.", "das würde ich nie tun",
      ["Ich würde dir nie versprechen, dass du nach einer Behandlung ein anderer Mensch bist.", "Ich würde dich nie zu einem Paket überreden.", "Und ich würde nie weitermachen, wenn du sagst, es ist zu viel."],
      "Was ist dir bei einer Behandlung am wichtigsten?"),
    v("Hände, die den ganzen Tag halten", "Vertrauen", "Wie oft hattest du heute etwas in der Hand?", "deine hände halten den ganzen tag",
      ICH + " Tools sanft an Unterarm und Hand, Finger, die sich öffnen.",
      ["Handy, Tasche, Einkauf, Kind, Laptop.", "Deine Hände greifen den ganzen Tag. Und deine Unterarme halten mit.", "Auf meiner Liege dürfen sie endlich offen liegen."],
      "Was hattest du heute am längsten in der Hand?"),
    v("Ein ganz normaler Studiotag", "Nähe", "Ein ganz normaler Studiotag. Ohne Filter.", "ein studiotag ohne filter",
      "Tagesablauf in 8 bis 10 kurzen Clips, Stimme aus dem Off: Ankommen, Tee, Vorbereiten, Behandlungen (ohne erkennbare Frauen), Pause, Wäsche, Abend. Sag ehrlich, wie der Tag war.",
      ["Mein Tag beginnt nicht mit der ersten Frau, sondern mit einer Tasse Tee.", "Dazwischen: Wäsche, Nachrichten, Vorbereiten, Stille.", "Und am Abend bin ich dankbar. Und auch müde. Beides darf sein."],
      "Was möchtest du noch über meinen Alltag wissen?"),
    c("r2-lymph", "Fertig gestaltet in deinem hellen Marken-Look. Bitte kurz prüfen, ob die Beschreibung zu deiner Arbeit passt."),
    v("Stimmen aus meinem Studio", "Vertrauen", "Was Frauen mir schreiben, wenn sie wieder zuhause sind.", "was frauen mir danach schreiben",
      ICH + " Darüber nacheinander 3 Sätze als Text im Bild, je 3 Sekunden:\n„Ich hab mich direkt sehr wohl bei dir gefühlt.“\n„Noch keine starke Müdigkeit, eher Lockerung.“\n„I didn't even know I needed that release.“\nKeine Chat-Screenshots, keine Namen. Bitte die Frauen vorher kurz fragen, ob du ihre Worte teilen darfst.",
      ["„Ich hab mich direkt sehr wohl bei dir gefühlt.“", "„Es war sehr wohltuend gestern und soweit ist alles gut bei mir, noch keine starke Müdigkeit, eher Lockerung.“", "„I didn't even know I needed that release.“", "Nach jeder Behandlung bitte ich um eine kleine Rückmeldung. Diese Nachrichten lese ich immer wieder. Danke für euer Vertrauen."],
      "Magst du auch erzählen, wie es dir bei mir ging? Schreib mir."),
    v("Dein Nacken knirscht, du lachst", "Reichweite", "Du lachst darüber, aber dein Nacken knirscht bei jeder Drehung.", "dein nacken knirscht und du lachst",
      "Ohne Sprechen. Clip: Kopf langsam zur Seite drehen, Hand an den Nacken. Nur der Text im Bild.",
      ["„Das ist halt so“, sagst du.", "Vielleicht. Oder dein Nacken trägt seit Monaten mehr, als er möchte.", "Dreh deinen Kopf heute einmal ganz langsam. Und hör hin."],
      "Knirscht es bei dir auch? Schreib mir 🙋‍♀️"),
    c("r2-verrueckt", "Fertig gestaltet im Look „Leise Gedanken“. In der Story eine Folie zeigen mit Umfrage „Kennst du das?“"),
  ],
  [ // Woche 7 · 25.1.
    t("Wechseljahre beginnen leiser", "Reichweite", "Die Wechseljahre beginnen oft leiser und früher, als viele denken.", "leiser und früher, als du denkst",
      ["Schlechter schlafen. Schneller gereizt. Der Körper fühlt sich anders an.", "Viele Frauen merken erste Veränderungen schon Anfang oder Mitte 40.", "Das ist keine Diagnose, dafür ist deine Ärztin da.", "Aber es ist ein guter Grund, freundlicher mit deinem Körper zu sein."],
      "Wie alt warst du, als du das erste Mal etwas gemerkt hast?"),
    v("Deine Füße bekommen bei mir Zeit", "Vertrauen", "Deine Füße bekommen bei mir mehr Zeit, als du denkst.", "deine füße bekommen zeit",
      ICH + " Tools sanft an Fußsohle und Knöchel, warme Decke drumherum.",
      ["Sie tragen dich von morgens bis abends. Und bekommen dafür fast nie Aufmerksamkeit.", "Bei mir fängt Ankommen oft bei den Füßen an.", "Weil sich dein ganzer Körper sicherer fühlt, wenn er Boden spürt."],
      "Bist du eher kalte Füße oder warme Füße?"),
    t("Warum ich nur mit Frauen arbeite", "Nähe", "Warum ich nur mit Frauen arbeite.", "warum nur frauen?",
      ["Weil viele Frauen erst hier merken, wie viel sie halten.", "Weil es Dinge gibt, die man lieber einer Frau erzählt.", "Und weil Oséa ein Ort sein soll, an dem du nichts erklären musst."],
      "Teil das mit einer Freundin, die genau so einen Ort braucht 🤍"),
    c("r2-zyklus", "Fertig gestaltet im Look „Leise Gedanken“."),
    t("Würdest du so mit deiner Freundin reden?", "Reichweite", "Würdest du so mit deiner besten Freundin reden?", "würdest du so mit ihr reden?",
      ["„Stell dich nicht so an.“ „Andere schaffen das auch.“ „Du bist einfach zu faul.“", "Zu ihr würdest du so etwas nie sagen.", "Warum dann zu dir?"],
      "Schreib einen Satz, den du dir heute stattdessen sagst 🤍"),
    v("Ein paar Tage ist dir alles zu laut", "Reichweite", "Ein paar Tage im Monat ist dir einfach alles zu laut?", "ein paar tage ist alles zu laut",
      "Ohne Sprechen. Clip: Hände drücken Kopfhörer auf, Augen zu, dann langsames Ausatmen. Nur der Text im Bild.",
      ["Geräusche, Fragen, Nachrichten. Alles ist plötzlich zu viel.", "Bei vielen Frauen hängt das mit dem Zyklus zusammen.", "Du bist an diesen Tagen nicht schwierig. Du bist feiner eingestellt."],
      "Kennst du diese Tage? Ein 🤍 reicht."),
    v("Januar war lang", "Nähe", "Januar war lang. Atme einmal mit mir aus.", "januar war lang.",
      "Sehr kurz, 6 bis 8 Sekunden: Fenster, Kerze oder deine Hand auf der Decke. Ein langer Ausatmer hörbar.",
      ["Einatmen.", "Und ganz lang ausatmen.", "Der Februar darf leichter werden."],
      "Wie war dein Januar, in einem Wort?"),
  ],
  [ // Woche 8 · 1.2.
    t("Rituale statt Routinen", "Reichweite", "Warum ich Rituale lieber mag als Routinen.", "ritual oder routine?",
      ["Eine Routine machst du, damit es erledigt ist.", "Ein Ritual machst du, damit du da bist.", "Gleiche Tasse Tee. Aber du trinkst sie anders."],
      "Hast du schon ein kleines Ritual? Erzähl es mir."),
    v("Eine Minute, kein Schnitt", "Vertrauen", "Eine Minute. Kein Schnitt. Nur Holz und Rücken.", "eine minute. kein schnitt.",
      ICH + " Wirklich ein einziger Clip, eine Minute lang, gleichmäßige Bewegungen am Rücken. Behandlungsvideos in Ich-Sicht laufen bei dir am besten.",
      ["Kein Schnitt. Keine Musik, die etwas überdeckt.", "Nur der Rhythmus, in dem ich arbeite.", "Schau es dir an, wenn du heute einen ruhigen Moment brauchst."],
      "Hast du beim Zusehen ausgeatmet? 🤍"),
    t("Drei Fragen am Abend", "Speichern", "Drei Fragen, die ich mir jeden Abend stelle.", "drei fragen am abend",
      ["Was hat mir heute gut getan?", "Wo habe ich mich übergangen?", "Was brauche ich morgen?", "Dauert keine zwei Minuten. Und verändert, wie du den nächsten Tag beginnst."],
      "Speicher dir die drei Fragen für heute Abend 🤍"),
    c("r2-kakao", "Fertig gestaltet im Look „Stille Körnung“. Ein Foto deiner Kakao-Tasse auf Folie 1 macht es noch schöner."),
    t("Was wünschst du dir für meine Kakao-Abende?", "Nähe + Einladung", "Ich plane meine Kakao-Abende für dieses Jahr. Was wünschst du dir?", "was wünschst du dir?",
      ["Mehr Stille? Mehr Austausch? Schreiben, Musik oder einfach nur liegen?", "Ich möchte, dass die Abende zu euch passen.", "Darum frag ich lieber, statt zu raten."],
      "Schreib mir deinen Wunsch in die Kommentare. Ich lese alles."),
    v("Wochenende verschlafen", "Reichweite", "Du freust dich die ganze Woche aufs Wochenende. Und dann verschläfst du es.", "und dann verschläfst du es",
      "Ohne Sprechen. Clip: Wecker zeigt 11 Uhr, Decke über dem Kopf, Hand tastet nach dem Handy. Nur der Text im Bild.",
      ["Du hast dich so auf freie Zeit gefreut.", "Und dann brauchst du sie komplett, um wieder auf null zu kommen.", "Das ist kein Faulsein. Das ist ein Körper, der zu lange auf Reserve lief."],
      "Wie war dein Samstagmorgen? 😴"),
    v("Ein Fußbad-Ritual für zuhause", "Speichern", "Eine Schüssel, warmes Wasser, zehn Minuten.", "dein fußbad-ritual",
      "Ich-Sicht ohne Sprechen: Schüssel, warmes Wasser, eine Handvoll Salz, Füße hinein, Handtuch, Decke. Nur der Text im Bild.",
      ["Eine Schüssel warmes Wasser. Eine Handvoll Salz, wenn du magst.", "Zehn Minuten. Kein Handy. Nur deine Füße und dein Atem.", "Danach Socken an, Beine hoch. Das ist dein Sonntag."],
      "Speicher dir das für heute Abend 🤍"),
  ],
  [ // Woche 9 · 8.2. (Rosenmontag in Mainz)
    t("Helau, und an alle, denen es heute zu laut ist", "Nähe", "Helau aus Mainz. Und an alle, denen heute alles zu laut ist.", "helau. und hallo stille.",
      ["Mainz feiert. Und das ist schön.", "Und wenn du heute lieber auf dem Sofa liegst, ist das genauso richtig.", "Beides gehört zu dieser Stadt."],
      "Bist du heute auf der Straße oder auf dem Sofa? 🎭"),
    v("Valentinstag ist nicht nur für Paare", "Einladung", "Valentinstag ist nicht nur für Paare.", "valentinstag für dich",
      "Ich-Sicht: zwei Tassen, ein Gutschein, Tools, Kerze. Ruhige Clips.",
      ["Schenk deiner Freundin eine Stunde nur für sie.", "Oder schenk sie dir selbst. Auch das ist Liebe.", "Gutscheine gibt es bei mir per Nachricht, auch kurzfristig."],
      "Wem würdest du ihn schenken? Markier sie 🤍"),
    t("Fasten, aber anders", "Reichweite", "Was, wenn du in der Fastenzeit nicht beim Essen verzichtest?", "fasten, aber anders",
      ["Sondern auf das, was dich jeden Tag Kraft kostet.", "Das Handy im Bett. Das Ja, das eigentlich ein Nein ist. Der Termin ohne Pause dazwischen.", "40 Tage. Such dir eins aus."],
      "Worauf verzichtest du? Schreib es mir, dann halten wir uns gegenseitig dran."),
    t("Warum ich dich so oft ausatmen lasse", "Vertrauen", "Warum ich dich auf meiner Liege so oft ausatmen lasse.", "warum ausatmen?",
      ["Ein langer Ausatem ist eines der einfachsten Signale an dein Nervensystem: Du bist sicher.", "Darum sage ich dir zwischendurch: Atme aus. Länger als du einatmest.", "Das kannst du auch zuhause. Jetzt gleich."],
      "Probier es aus und sag mir, wie es sich anfühlt."),
    t("Drei Sätze an deinen Körper", "Nähe + Mitmachen", "Schreib deinem Körper zum Valentinstag drei Sätze.", "drei sätze an deinen körper",
      ["Nicht über ihn. An ihn.", "Zum Beispiel: Danke, dass du mich trägst. Es tut mir leid, dass ich so selten zuhöre. Ich versuche es.", "Du musst sie niemandem zeigen. Aber du darfst."],
      "Wenn du magst, schreib mir einen deiner Sätze 🤍"),
    v("Müde und scrollst trotzdem", "Reichweite", "Du bist so müde und scrollst trotzdem noch eine Stunde.", "so müde und trotzdem noch eine stunde",
      "Ohne Sprechen. Clip: dunkles Schlafzimmer, Handylicht im Gesicht, Daumen scrollt. Dann Handy weg, Licht aus. Nur der Text im Bild.",
      ["Weil das die einzige Stunde am Tag ist, die niemand von dir will.", "Das verstehe ich. Aber dein Körper bräuchte sie eigentlich für etwas anderes.", "Vielleicht holst du dir diese Stunde ab morgen am Abend früher. Ohne Bildschirm."],
      "Ertappt? Ein 🙈 reicht."),
    v("Sevda schreibt dir · zum Valentinstag", "Nähe", "Ein Brief zum Valentinstag. An dich.", "sevda schreibt dir",
      "Stimme aus dem Off (Mikro), dazu ein ruhiger Clip: Kerze, Hände, Blumen. Lies den Text aus der Caption langsam vor.",
      ["Liebe du, heute geht es überall um Liebe für jemand anderen.", "Ich wünsche dir, dass ein kleiner Teil davon heute bei dir bleibt.", "Nicht als großes Gefühl. Als ein Moment, in dem du freundlich zu dir bist."],
      "Ich denk heute an dich 🤍"),
  ],
  [ // Woche 10 · 15.2.
    t("Ein Nein zu anderen", "Reichweite", "Ein Nein zu anderen ist oft ein Ja zu deinem Körper.", "nein zu anderen. ja zu dir.",
      ["Jedes Mal, wenn du Ja sagst, obwohl du nicht kannst, zahlt dein Körper dafür.", "Mit Müdigkeit. Mit festen Schultern. Mit kurzen Nächten.", "Ein Nein ist manchmal das Freundlichste, was du für dich tun kannst."],
      "Wem hast du diese Woche schon Nein gesagt?"),
    v("Stopp ist kein schwieriges Wort", "Vertrauen", "Stopp ist bei mir kein schwieriges Wort.", "stopp darf gesagt werden",
      ICH + " Tools halten mitten in der Bewegung an, Hand bleibt ruhig liegen. Text im Bild: „du sagst stopp. ich höre auf.“",
      ["Du kannst bei mir jederzeit sagen, dass es zu viel ist.", "Ich halte an. Ohne Diskussion, ohne Augenrollen.", "Weil dein Körper nur loslässt, wenn er weiß, dass er gehört wird."],
      "Fällt es dir schwer, Stopp zu sagen?"),
    t("Warum Nein sagen im Körper schwerfällt", "Reichweite", "Warum sich ein Nein für dich wie Herzklopfen anfühlt.", "nein fühlt sich an wie herzklopfen",
      ["Wenn du jahrelang gelernt hast, gefällig zu sein, reagiert dein Körper auf ein Nein mit Unruhe.", "Das heißt nicht, dass es falsch ist.", "Es heißt nur, dass es neu ist. Fang klein an."],
      "Speicher dir das für dein nächstes Nein 🤍"),
    c("r2-neinsaetze", "Fertig gestaltet in deinem hellen Marken-Look."),
    t("Schlechtes Gewissen auf dem Sofa", "Reichweite", "Du liegst endlich auf dem Sofa, und sofort meldet sich das schlechte Gewissen?", "und sofort das schlechte gewissen",
      ["Die Wäsche. Die Mails. Die Nachricht, die du noch nicht beantwortet hast.", "Das Gewissen ist laut, weil Ruhe für dich ungewohnt ist.", "Bleib trotzdem liegen. Fünf Minuten länger als es sich gut anfühlt."],
      "Bleibst du heute liegen? 🛋️"),
    v("Das Handy vibriert, der Bauch zieht sich zusammen", "Reichweite", "Dein Handy vibriert, und dein Bauch zieht sich zusammen.", "das handy vibriert …",
      "Ohne Sprechen. Clip: Handy auf dem Tisch vibriert, Hand legt sich auf den Bauch. Nur der Text im Bild.",
      ["Noch bevor du weißt, wer schreibt.", "Dein Körper ist auf ständige Erreichbarkeit eingestellt.", "Probier heute eine Stunde Flugmodus. Und spür, was dein Bauch dazu sagt."],
      "Schaffst du eine Stunde? ✈️"),
    v("Fenster auf, drei Atemzüge", "Nähe", "Fenster auf. Kalte Luft. Drei Atemzüge.", "fenster auf. drei atemzüge.",
      "Sehr kurz, 8 Sekunden: Hand öffnet das Fenster, Vorhang bewegt sich, hörbares Ausatmen.",
      ["Fenster auf.", "Kalte Luft auf der Haut.", "Drei Atemzüge. Dann darf die Woche kommen."],
      "Machst du heute mit?"),
  ],
  [ // Woche 11 · 22.2.
    t("Die Tage werden länger", "Reichweite", "Die Tage werden länger, und du wirst trotzdem nicht wacher?", "länger hell, trotzdem müde?",
      ["Viele merken gerade jetzt: Der Winter steckt noch im Körper.", "Dein Rhythmus braucht ein paar Wochen, um umzustellen.", "Geh raus, so oft es geht. Und erwarte nicht, dass du sofort im Frühling bist."],
      "Wie wach fühlst du dich gerade, von 1 bis 10?"),
    v("Mein Lieblingsholz", "Nähe", "Dieses Holz nehme ich fast bei jeder Frau.", "mein lieblingsholz",
      ICH + " Zeig dein Lieblings-Tool in der Hand und dann in langsamer Bewegung. Im Text im Bild in einem Satz, warum (deine echten Worte).",
      ["Es liegt am besten in meiner Hand.", "Und ich spüre damit am genauesten, wo dein Körper gerade nachgibt.", "Jede Therapeutin hat so eins. Das ist meins."],
      "Hast du gedacht, dass es so eins gibt?"),
    t("Frühjahrsputz für dein Nervensystem", "Speichern", "Frühjahrsputz für dein Nervensystem: drei Dinge zum Aussortieren.", "frühjahrsputz für dein nervensystem",
      ["Eine Benachrichtigung, die dich jeden Tag stört.", "Ein Termin in der Woche, der nur aus Gewohnheit da ist.", "Ein Satz, den du dir ständig sagst und der nicht stimmt."],
      "Was sortierst du als Erstes aus?"),
    c("r2-fruehling", "Fertig gestaltet im Look „Leise Gedanken“. Am besten mit einem Blumen- oder Fensterfoto auf Folie 1."),
    t("Was passiert, wenn du mir schreibst", "Einladung", "Du überlegst seit Wochen, ob du kommst? Das passiert, wenn du mir schreibst.", "was passiert, wenn du schreibst",
      ["Du schreibst mir. Ich antworte dir persönlich.", "Wir finden zusammen einen Termin, in Ruhe.", "Vorher bekommst du ein paar Fragen, damit ich dich ein bisschen kennenlerne. Mehr nicht."],
      "Hast du noch eine Frage, bevor du schreibst? Stell sie mir hier in den Kommentaren 🤍"),
    v("Erste warme Tage, Körper noch im Winter", "Reichweite", "Die ersten warmen Tage, und dein Körper fühlt sich noch wie Winter an.", "draußen frühling. drinnen winter.",
      "Ohne Sprechen. Clip: Sonne im Fenster, du im dicken Pulli mit Tee, streckst dich langsam. Nur der Text im Bild.",
      ["Draußen wird es hell, und du kommst noch nicht hinterher.", "Das ist kein Rückstand. Dein Körper braucht einfach etwas länger.", "Lass ihn nachkommen."],
      "Fühlst du dich schon nach Frühling? 🌱"),
    v("Sevda schreibt dir · drei Monate später", "Einladung", "Ein Brief für den Übergang in den Frühling.", "sevda schreibt dir",
      "Stimme aus dem Off (Mikro), dazu ein ruhiger Clip: Fenster, Licht, Hände. Lies den Text aus der Caption langsam vor.",
      ["Liebe du, wir haben den Winter zusammen geschafft. Die stillen Nächte, den langen Januar, die grauen Wochen.", "Ich hoffe, du hast in dieser Zeit ein paar Momente gefunden, die nur dir gehört haben.", "Wenn du in den Frühling nicht allein starten willst: Ich bin da."],
      "Kommentiere ANKOMMEN, und ich schicke dir meinen kostenlosen Guide."),
  ],
];
const START = new Date(2026, 11, 14);
const isoD = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const OLD_PLAN = WEEKS.flatMap((w, wi) => w.map((x, di) => { const d = new Date(START); d.setDate(START.getDate() + wi * 7 + di); const date = isoD(d); return { ...x, how: spokenHow(x, date), onscreen: ONSCREEN[date] || x.onscreen, date, week: wi }; }));
// 27.12.2026: Neuer Plan ab heute (captions-master.js). Alte Einträge davor bleiben nur zum Nachschlagen.
export const PLAN_FROM = "2026-12-27";
const GOALS = ["Inspiration", "Nähe", "Vertrauen", "Nähe", "Speichern + Vertrauen", "Nähe", "Reichweite"]; // So..Sa
const EGO = "Ich-Sicht ohne Sprechen: Kamera über deiner Schulter oder auf dem Stativ, nur Hände, Tools und Haut (eine Frau mit ihrer Erlaubnis, ohne Gesicht, mit Decke). Langsame Bahnen, ein langer Clip ohne viele Schnitte. Nur der Text im Bild.";
const CLIP = "Ohne Sprechen. Ein ruhiger Clip, der zum Text im Bild passt (zum Beispiel Hände, Tasse, Fenster, Liege, Tools). Nur der Text im Bild.";
function howFor(n) {
  if (n.fmt === "car") return "Fertig gestaltet. Wenn du magst, im Karussell-Studio noch ein eigenes Foto einsetzen.";
  if (n.fmt === "ego") return EGO;
  if (n.fmt === "clip") return CLIP;
  const paras = n.cap.split(/\n\s*\n/).filter(p => !/\?\s*(🤍)?$/.test(p.trim()) && !/^(Von Herzen|deine Sevda|Liebe du)/.test(p.trim()));
  return `${MIC}\n„${paras.join(" ").replace(/\s*\n\s*/g, " ")}“`;
}
const weekOf = (date) => Math.floor((new Date(date + "T12:00") - new Date(2026, 11, 14, 12)) / (7 * 864e5));
const NEW_PLAN = NP.map(n => ({ kind: n.kind, title: n.title, goal: GOALS[new Date(n.date + "T12:00").getDay()], hook: n.hook, onscreen: n.on, ...(n.car ? { car: n.car } : {}), how: howFor(n), date: n.date, week: weekOf(n.date), ...(n.date === "2026-12-29" ? { time: "19:00" } : n.date === "2027-01-01" ? { time: "10:00" } : {}) }));
export const PLAN = [...OLD_PLAN.filter(p => p.date < PLAN_FROM && !(p.car && NP.some(n => n.car === p.car))), ...NEW_PLAN];
// Sprech-Text für Talking-Head-Reels kommt aus der aktuellen Caption (Sevdas Ton-Regeln), ohne Aufruf am Ende
function spokenHow(x, date) {
  if (!CAPS[date] || !String(x.how || "").startsWith(MIC)) return x.how;
  const paras = CAPS[date][1].split(/\n\s*\n/).filter(p => !/(Kommentiere|Schreib mir|Schreib MIT|Speicher dir|Schick das|Teil das|Markier|Erzähl|Ein 🤍|Ein 🙈|Machst du|Schaffst du|Bleibst du|Wie war|Wie viel|Wie fühlt|Wie wach|Wann warst|Welche|Welches|Was war|Was sortierst|Wem |Worauf|Fällt es|Knirscht|Kennst du das\?|Hast du|Bist du|Fühlst du|Probier es aus|Magst du|Hättest du)/.test(p));
  const extra = String(x.how).split("\n").slice(2).join("\n");
  return `${MIC}\n„${paras.join(" ").replace(/\s*\n\s*/g, " ")}“` + (extra ? `\n${extra}` : "");
}

// Hashtags nur, wenn tg übergeben wird (Einstellung „Hashtags anhängen“). Standard: keine.
// Beiträge, die an ihren Tag gebunden sind (Feiertage, Rauhnächte, Wochentag, Jahreszeit). Sie rutschen nicht nach hinten.
// Sevda hat diese Themen schon über ihr anderes Projekt gepostet (15.12. unterer Rücken am 16.12.): nicht mehr einplanen
export const DROPPED = new Set(["2026-12-15"]);
export const FIXED_DATES = new Set(["2026-12-19", "2026-12-20", "2026-12-21", "2026-12-22", "2026-12-23", "2026-12-24", "2026-12-25", "2026-12-26",
  "2026-12-28", "2026-12-31", "2027-01-01", "2027-01-02", "2027-01-03", "2027-01-04", "2027-01-06", "2027-01-08", "2027-01-31", "2027-02-05", "2027-02-06", "2027-02-07",
  "2027-02-08", "2027-02-09", "2027-02-10", "2027-02-12", "2027-02-14", "2027-02-21", "2027-02-22", "2027-02-24", "2027-02-25", "2027-02-27", "2027-02-28"]);
for (const n of NP) { if (n.fixed) FIXED_DATES.add(n.date); else FIXED_DATES.delete(n.date); }
export function readyCaption(lines, cta, hook, end = CAPTION_END, kw = KEYWORDS_TEXT, tg = "") {
  const parts = [hook, ...(lines || [])].filter(Boolean);
  const uniq = parts.filter((x, i) => parts.indexOf(x) === i);
  const tagLine = String(tg || "").split(/\s+/).filter(x => x.startsWith("#")).slice(0, 5).join(" ");
  return [uniq.join("\n\n"), cta, end, kw, tagLine].map(x => String(x || "").trim()).filter(Boolean).join("\n\n");
}
// Fertige Caption für einen Plan-Beitrag (Sevdas Aufbau aus captions.js)
export function planCaption(p, end, tg = "") {
  if (CAPS[p.date]) return fullCaption(p.date, end || CAPTION_END, tg);
  const c = p.car && CAROUSELS.find(x => x.id === p.car);
  return c ? carCaption(c, end, "", tg) : readyCaption(p.body, p.cta, p.hook, end || CAPTION_END, suggestKeywords([p.title, p.hook, ...(p.body || [])].join(" ")), tg);
}
export function carCaption(c, end, kw, tg) {
  const p = PLAN.find(x => x.car === c.id);
  if (p && CAPS[p.date]) return fullCaption(p.date, end || CAPTION_END, tg);
  return readyCaption(c.caption, c.cta, "", end || CAPTION_END, kw || suggestKeywords([c.name, ...(c.caption || [])].join(" ")), tg);
}
export function planHow(p) {
  const out = [`Ziel: ${p.goal}`];
  if (p.hook) out.push(`Hook: ${p.hook}`);
  if (p.onscreen) out.push(`Text im Bild: ${p.onscreen}`);
  if (p.how) out.push(`So machst du es: ${p.how}`);
  return out.join("\n");
}

// Ähnlichkeit zweier Texte (für „schon gepostet“): gemeinsame Wortstämme
const STOP = new Set("aber auch dass dein deine deinen deiner dich dir eine einen einer einfach etwas gerade heute immer kein keine mein meine meinen mich mehr nicht noch nur oder schon sich sind über und uns warum was wenn wie wird zum zur dann denn doch hast hat habe ich du sie wir ihr der die das den dem des ein mit von bei auf aus für ist bist war beim mal wieder darf darfst dürfen körper deinem nach einer heute endlich".split(" "));
function stems(t) { return new Set(String(t || "").toLowerCase().replace(/[^a-zäöüß ]/g, " ").split(/\s+/).filter(w => w.length > 3 && !STOP.has(w)).map(w => w.slice(0, 6))); }
export function similar(a, b) {
  const A = stems(a), B = stems(b); if (A.size < 2 || B.size < 2) return false;
  let n = 0; for (const x of A) if (B.has(x)) n++;
  return n >= 2 && n / Math.min(A.size, B.size) >= 0.6;
}
// Sevdas bisher gepostete Hooks (Feed-Inventar vom 12.12.2026, wörtlich). Dienen nur zum Abgleich, damit nichts doppelt kommt.
const OLD_POSTED = "Dein Körper und deine Seele gehören zusammen. Wenn einer leidet, spürt es der andere.\nDeine Seele möchte noch so viel – aber sie steckt in einem erschöpften Körper fest.\nDu wachst auf – und bist schon müde, bevor der Tag begonnen hat.\nWarum sich meine Behandlung anders anfühlt.\nDie meisten Frauen werden auf meiner Liege das erste Mal seit Langem still.\nDer erste Schritt für dich braucht Mut. Aber er darf klein sein.\nVor meiner Behandlung. Und danach. Zwei verschiedene Frauen.\nDu darfst dich ausruhen, bevor du zusammenbrichst. Nicht erst danach.\nDieser Moment, in dem der Körper zum ersten Mal wieder durchatmet.\nDu gönnst allen anderen eine Pause. Nur dir nicht.\nSchau, was passiert, wenn dein Körper endlich loslässt.\nWann hast du dich das letzte Mal wirklich entspannt gefühlt?\nBei mir darfst du loslassen. An einem Ort, an dem du dich safe fühlst.\nDein Körper hat alles gespeichert, was du nie loslassen durftest.\nManche Frauen haben vergessen, wie sich Leichtigkeit anfühlt.\nMan sieht es dir an, oder? Auch wenn du sagst, es geht schon.\nDein Baby ist da. Aber du fühlst dich selbst kaum noch.\nSie lag auf meiner Liege und wurde ganz still.\nDein Körper spricht mit dir. Meistens flüsternd.\n„Ich wusste gar nicht mehr, wie sich Leichtigkeit anfühlt.“\n5 Zeichen, dass dein Körper Entlastung braucht.\n8 Stunden gesessen – und dein Körper fühlt sich an wie zugemauert?\nTodmüde – und kaum liegst du, dreht dein Kopf auf?\nDer erste Schritt zu mir ist kein Buchen.\nDu darfst loslassen, was du lange gehalten hast.\nSie sagte: „Abends sind meine Beine so schwer, ich will nur noch liegen.“\nWarum deine Behandlung länger wirkt, als du denkst.\nEin sanfter Einstieg in die Maderotherapie.\nWann hast du dich zuletzt bei dir bedankt?\nDu fühlst dich in deinem eigenen Körper wie zu Gast?\nDein Bauch ist morgens flach, abends aufgebläht wie ein Ballon?\nIch behandle dich nicht wie alle anderen.\nSpürst du, wie die Schwere geht?\nAbdrücke von Socken, die einfach nicht weggehen?\nDein Körper wartet nur darauf, dass du hinhörst.\nNicht jede Erschöpfung sieht man dir an.\nManchmal fließen auch Tränen. Und auch das darf hier sein.\nDu gibst so viel. Wann nimmst du dir mal Zeit für dich?\nWie oft solltest du eigentlich kommen?\nDu darfst langsamer werden, ohne etwas zu verpassen.\nIch weiß, wie es ist, sich selbst zu verlieren.\nManchmal ist es mehr als Anspannung. Manchmal auch das, was lange gehalten wurde.\nGeschwollene Beine, die abends spannen?\nWarum eine Maderotherapie mehr kann als eine normale Massage.\nSo viele Frauen durfte ich begleiten. Zurück zu sich selbst.\nSo fühlt sich Loslassen an.\nDein Kopf macht nie Pause, oder?\nDein Körper flüstert dir zu. Heute darfst du zuhören.\nDein Körper verändert sich. Das heißt nicht, dass du dich verlierst.\nWann hast du deinem Körper zuletzt etwas Gutes getan?\nWas nach deiner Behandlung passiert und warum die Wirkung erst beginnt.\nIch sehe dich, auch wenn du stark wirkst.\nWas dich bei einer Behandlung erwartet.\nBei Oséa darfst du loslassen.\nAuch Ausruhen ist ein Weg zurück zu dir.\nWann bist du einfach nur du?\nDer sanfteste Weg, Oséa kennenzulernen.\nSchwere Beine am Abend? Das steckt dahinter.\nSchritt für Schritt darf dein Körper loslassen.\nRuhe ist kein Stillstand. Sie ist ein Anfang.\nDein Körper flüstert, bevor er schreit.\nFür die Frauen, die still kämpfen.\nIch kenne den Weg, weil ich ihn selbst gegangen bin.\nHier verlierst du Raum und Zeit.\nNach der Geburt darfst du auch empfangen.\nAlle fragen, wie es dem Baby geht. Aber wie geht es dir?\nWelche Begleitung passt zu dir: Mama Flow oder Postpartum?\nGetragen werden, während du trägst.\nDu bist für alle erreichbar. Nur für dich nicht.\nSo darf dein Körper loslassen.\nSchwere Beine sind kein Schicksal.\nWas nach einer Behandlung passiert.\nBevor du zu mir kommst, das darfst du wissen.\nWie eine Behandlung weitergeht.\nSo beginnt eine Behandlung.\nLove Yourself.\nBei dir ankommen.\nSpür dich. Spür dich.\nKlassische vs. brasilianische Maderotherapie. Kennst du den Unterschied?\nDeine Beine schreien am Abend – und du nennst es „einfach müde“.\nDas passiert, wenn dein Körper endlich Raum bekommt.\nDu dehnst dich, du bewegst dich – und trotzdem bleibt die Spannung?\nEs gibt einen Grund, warum es Oséa gibt.\nDu musst nicht gleich buchen. Du darfst erstmal nur ankommen.\nDie wenigsten schaffen überhaupt acht Stunden Schlaf.\nFünf Minuten sind auch ein Weg. Und den darfst du dir nehmen, ohne dich dabei schlecht zu fühlen.\nDu merkst nicht mal, dass du deine Schultern seit Stunden hochziehst.\nWann hat dich zuletzt jemand berührt, ohne dass du etwas leisten musstest?\nWeichwerden fühlt sich erst fremd an, wenn du jahrelang hart warst.\n5 Sätze, mit denen du deinen Körper seit Jahren überhörst.\nWie schlimm muss es noch werden, bevor du dir helfen lässt?\nDu bist nicht zu empfindlich. Du bist seit Jahren erschöpft.\nHeute musst du für niemanden funktionieren. Nicht mal für dich.\nDu bist müde, aber dein Körper weiß nicht, wie er abschalten soll.\nDas ist keine normale Massage – das ist gezielte Arbeit an deinem Nervensystem.\nDu denkst, du bist entspannt. Dein Körper sagt etwas anderes.\nWas macht das Holz eigentlich mit deinem Nervensystem?\nEntspannen musst du nicht können. Das ist meine Aufgabe, nicht deine.\nDein Körper ist seit Jahren im Alarmmodus. Das fühlt sich irgendwann wie „normal“ an.\nHeute darf dein Nervensystem einfach nur: nichts.\nAlle bekommen dein Bestes. Dein Körper bekommt den Rest.\nSolange du funktionierst, merkt niemand, dass du leidest.\nIrgendwann ist nie. Irgendwann ist die Ausrede, die dich Jahre kostet.\nDu hältst seit Jahren still, was hier endlich raus darf.\nStell dir vor: Eine Stunde, in der niemand etwas von dir braucht.\nWenn du dich nicht für dich entscheidest, wird es niemand tun.\nDer Sonntagabend gehört nicht der neuen Woche. Er gehört dir.\nSchritt für Schritt in den Ruhemodus.\nDein Nervensystem kennt gerade nur einen Zustand: Alarm.\nManche Körper warten jahrelang darauf, dass endlich jemand hinschaut.\nLoslassen fühlt sich erst fremd an, wenn du jahrelang funktioniert hast.\nHeimkommen beginnt nicht im Studio. Es beginnt in dir.\nDu hältst alle. Wer hält dich?\nDu musst nicht wissen, was du brauchst. Ich erkenne es.\nWas in deinem Körper passiert, wenn festgehaltenes Gewebe endlich losgelassen wird.\nManche Frauen kommen wegen der Beine. Sie bleiben wegen etwas anderem.\nMein Safe Space. Hier darfst du einfach du sein.\n„Ich lese nicht nur deinen Körper. Ich höre ihm zu.“\nDu bist stark. Aber wer trägt dich?\nDeine Anspannung sitzt tiefer, als du denkst.\nWann hast du zuletzt etwas nur für dich getan?\nWas in deinem Körper geschehen darf.\nWann hast du dich zuletzt einfach nur gespürt?\nAnkommen. Loslassen. Spüren.\nFirst Touch.\nZwei Frauen. Zwei Welten. Ein Ort für dich in Mainz.\nKleiner, aber wichtiger Tipp nach deiner Behandlung.\nHi, ich bin Sevda.\nWas meine Behandlung anders macht als andere.\nWas dein Nervensystem im Dauerbetrieb macht und was in der Behandlung passiert.\nDu ziehst deinen Bauch ein, seit du denken kannst.\nDu wartest darauf, dass dir jemand die Hand reicht.\nFast jede Frau sagt bei mir als Erstes: Entschuldigung.\nIn jeder Lebensphase braucht dein Körper beides: Kraft und Entlastung.\nDu springst für alle auf. Wann bleibst du mal für dich liegen?\nDeine Woche wird wieder voll. Wo kommst du darin vor?\nMit meinen Tools finde ich die Blockaden in deinem Gewebe, von denen du nichts weißt.\nDeine Beine tragen dich jeden Tag. Heute kümmere ich mich um sie.\nDu wohnst in deinem Körper. Aber du lebst nicht mehr darin.\nBevor ich mit dem Holz beginne, will ich wissen, wie es dir wirklich geht.\nWenn du ausfällst, läuft nichts. Genau deshalb fällst du nie aus.\nDein Kalender ist voll. Dein Akku ist leer.\nDein Körper schreit. Und du sagst: Ich hab grad keine Zeit.\nIch zeige dir, wie du heute Abend bei dir ankommst. Ohne Termin.\nVerspannt ist nicht immer der Muskel. Oft ist es das Gewebe drumherum.\nLoslassen ist keine Schwäche. Es ist das Mutigste, was du heute tust.\nDie Frauen, die zu mir kommen, wollen nicht verwöhnt werden. Sie wollen sich wieder spüren.\nDu bist nicht für alles verantwortlich. Aber für dich.\nDu musst nicht stärker werden. Du musst dich endlich selbst wählen.\nDer größte Luxus ist kein Spa-Tag. Es ist, dich wieder zu spüren.\nDu darfst dich ausruhen, ohne es dir verdient zu haben.\nIch spüre den Moment, in dem dein Körper mir vertraut.\nEs gibt einen Atemzug in jeder Behandlung, auf den ich warte.\nSpüren ist der erste Schritt zum Loslassen.\nDein Körper kämpft jeden Tag. Auch wenn du nur auf dem Sofa sitzt.\nDeine Beine sind nicht schwer, weil du zu viel läufst. Sondern weil in ihnen nichts mehr fließt.\nSorgen, Zyklus, Verantwortung. Als Frau trägst du so vieles in deinem Bauch.\ndein alltag ist voll. dein bauch fest. deine beine schwer. und du? kaum noch da.\nMama, Partnerin, Kollegin, Tochter. Du trägst so viele Rollen. Und dein Körper trägt sie mit.\nKein Handy. Kein Gespräch. Kein Gedanke an morgen. Nur fünf Minuten Stille.\nIch begleite deinen Körper behutsam. Weil dein Nervensystem nur so versteht, dass es loslassen darf.\nSeit meiner Kakao-Ausbildung lässt mich ein Gedanke nicht los.\nViele Frauen schlafen nach meiner Behandlung so tief wie seit Monaten nicht mehr.\nEin Licht für dich, bevor du für alle anderen leuchtest.\nSchenk ihr, was sie sich selbst nie gönnen würde.\nDein Gewebe erzählt mir, wie voll dein Jahr war.\nDein Körper ist nicht müde von heute. Er ist müde, weil du ihn so lange weggedrückt hast.\n2 Rauhnächte-Abende in Mainz – Sa 19.12. mit Nadine, So 20.12. mit Linn\nBevor der Sonntag vorbei ist: Wie fühlt sich dein Körper gerade an?\nVielleicht weinst du auf meiner Liege. Nicht vor Schmerz. Sondern weil du merkst, dass du dir nie einen Moment geschenkt hast.\nDu kommst mit einem vollen Kopf. Und gehst mit einem stillen.\nWas möchtest du loslassen, damit Neues Platz hat?\nNach der Behandlung bleibst du noch liegen. Und willst eigentlich gar nicht mehr aufstehen.\nDenk einmal kurz zurück. An die vollen Wochen. An die Nächte, die zu kurz waren.";
// Seit 26.12.2026: Hook-Liste aus Teil 9 des Master-Prompts, dazu die älteren Einträge, die dort fehlen.
export const POSTED_HOOKS = [...MASTER_POSTED, ...OLD_POSTED.split("\n").filter(x => !MASTER_POSTED.includes(x))].join("\n");

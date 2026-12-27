// Fertige Captions für die Planung 14.12.2026 bis 28.02.2027, nach Sevdas Ton-Regeln (16.12.2026):
// Gefühl vor Erklärung. Immer „du“. Oséa-Bogen: Davor (ehrlicher Moment aus ihrem Alltag) → Auf der Liege (was ich tue, was du spürst,
// mit dem Maderotherapie-Satz) → Danach (wie du aufstehst). Mindestens ein Satz zu Ankommen, Spüren oder Loslassen.
// Ein Satz, der hängen bleibt, gegen Ende. Keine Ratgeber-Einstiege. Danach hängt die App den festen Abschluss und die Keywords an.
import { MP } from "./captions-master.js";
import { MASTER_END, MASTER_END_EVENT, MASTER_END_GRUSS } from "./master.js";
export const M = "Mit den Werkzeugen der Maderotherapie gestalte ich meine eigene, auf dich abgestimmte Behandlung.";

// Text auf dem Video: ein ganzer, fühlbarer Satz in Ich- oder Du-Form, der den Hook weiterführt.
export const ONSCREEN = {
  "2026-12-14": "Du bestimmst das Tempo. Immer.",
  "2026-12-15": "Dein Rücken trägt mehr, als du ihm zeigst.",
  "2026-12-16": "Eine Tasse, die dich langsamer macht.",
  "2026-12-18": "Wenn du reinkommst, ist alles schon für dich bereit.",
  "2026-12-19": "Heute Abend darfst du das Jahr ablegen.",
  "2026-12-20": "Danke, dass ihr da wart.",
  "2026-12-21": "Du darfst diesen Monat langsamer sein.",
  "2026-12-22": "Eine Stunde nur für dich. Ganz ohne Grund.",
  "2026-12-23": "Du darfst abgeben und trotzdem etwas behalten.",
  "2026-12-25": "Heute musst du gar nichts.",
  "2026-12-26": "Dein Körper hält gerade fest. Du darfst ihm helfen.",
  "2026-12-27": "Ich bereite alles für dich vor.",
  "2026-12-28": "Danke für jeden stillen Moment mit dir.",
  "2026-12-29": "Dein Körper arbeitet weiter, auch wenn du schon zuhause bist.",
  "2026-12-30": "Du musst nicht jeden Tag gleich viel schaffen.",
  "2027-01-01": "Wie willst du dich dieses Jahr fühlen?",
  "2027-01-02": "Dein Körper holt nach, was keinen Platz hatte.",
  "2027-01-04": "Eine Minute am Tag. Nur für dich.",
  "2027-01-05": "Dein Körper entscheidet, welches Holz ich nehme.",
  "2027-01-06": "Dieser eine Wunsch gehört nur dir.",
  "2027-01-08": "Du darfst einfach dabei sein.",
  "2027-01-09": "Dein Körper wartet schon den ganzen Tag auf dich.",
  "2027-01-10": "Ich sehe dich, auch wenn du nur still mitliest.",
  "2027-01-11": "Du darfst wieder in Fluss kommen.",
  "2027-01-12": "Hier darf dein Kopf endlich schwer werden.",
  "2027-01-13": "Du darfst gerade langsamer sein.",
  "2027-01-14": "Bei mir musst du nichts verstecken.",
  "2027-01-15": "Oséa ist aus Liebe entstanden.",
  "2027-01-16": "Atme einmal aus. Länger als du einatmest.",
  "2027-01-17": "Die Musik gibt meinen Händen den Rhythmus.",
  "2027-01-18": "Du bekommst nur das, was du heute brauchst.",
  "2027-01-19": "Deine Hände dürfen endlich offen liegen.",
  "2027-01-20": "Zwischen zwei Terminen werde ich selbst still.",
  "2027-01-22": "Diese Nachrichten lese ich immer wieder.",
  "2027-01-23": "Dein Nacken trägt mehr, als du zugibst.",
  "2027-01-25": "Du darfst freundlicher mit dir sein.",
  "2027-01-26": "Ankommen beginnt bei deinen Füßen.",
  "2027-01-27": "Hier musst du nichts erklären.",
  "2027-01-29": "Sprich mit dir wie mit deiner besten Freundin.",
  "2027-01-30": "Du bist nicht schwierig. Du bist feiner eingestellt.",
  "2027-01-31": "Atme einmal mit mir aus.",
  "2027-02-01": "Ein Ritual macht man, damit man da ist.",
  "2027-02-02": "Schau einfach zu und atme mit.",
  "2027-02-03": "Drei Fragen, und der Tag darf gehen.",
  "2027-02-05": "Ich frag dich lieber, statt zu raten.",
  "2027-02-06": "Du bist nicht faul. Du bist erschöpft.",
  "2027-02-07": "Zehn Minuten nur für deine Füße.",
  "2027-02-08": "Du darfst heute auch die Stille feiern.",
  "2027-02-09": "Schenk eine Stunde, in der jemand einfach sein darf.",
  "2027-02-10": "Lass weg, was dich jeden Tag Kraft kostet.",
  "2027-02-11": "Mit jedem Ausatmen lässt du ein Stück mehr los.",
  "2027-02-12": "Danke, dass du mich trägst.",
  "2027-02-13": "Diese eine Stunde gehört eigentlich deinem Schlaf.",
  "2027-02-14": "Heute darf ein bisschen Liebe bei dir bleiben.",
  "2027-02-15": "Dein Nein schützt deinen Körper.",
  "2027-02-16": "Ein Wort reicht, und ich halte an.",
  "2027-02-17": "Dein Nein ist neu. Nicht falsch.",
  "2027-02-19": "Bleib liegen. Du darfst das.",
  "2027-02-20": "Dein Bauch hält fest, noch bevor du schaust.",
  "2027-02-21": "Drei Atemzüge, und die Woche darf kommen.",
  "2027-02-22": "Dein Körper braucht noch ein paar Wochen.",
  "2027-02-23": "Mit diesem Holz spüre ich dich am genauesten.",
  "2027-02-24": "Was darf diesen Frühling gehen?",
  "2027-02-26": "Das Überlegen dauert länger als das Ankommen.",
  "2027-02-27": "Du darfst langsam in den Frühling kommen.",
  "2027-02-28": "Ich bin da, wenn du in den Frühling startest.",
};

// Datum: [Keywords (Oséa-Sprache, mit Mainz), Text bis vor den festen Abschluss]
export const CAPS = {
  "2026-12-14": ["MADEROTHERAPIE MAINZ · LOSLASSEN · NERVENSYSTEM · ANKOMMEN · AUSZEIT FÜR FRAUEN", `Fast jede Frau stellt mir diese Frage, bevor sie sich hinlegt.
Tut das weh?

Und ich verstehe sie so gut.
Wenn du ein ganzes Jahr lang nur funktioniert hast,
willst du nicht auch noch hier etwas aushalten müssen.

Deshalb sage ich dir ganz ehrlich:
Ja, es gibt Stellen, die du spürst.
Dort, wo dein Körper lange festgehalten hat.
Aber du bist nie allein damit.
Ich frage dich, ich höre dir zu, und ich passe mich deinem Körper an.

Und dann passiert etwas, das ich jedes Mal wieder berührend finde:
Irgendwann fragst du nicht mehr.
Dein Atem wird tief, dein Bauch lässt los,
und du merkst, dass du gerade zum ersten Mal seit Langem einfach nur da bist.

Manchmal kommen Tränen. Manchmal ein tiefes Ausatmen.
Weil sich mit dem Gewebe auch das löst, was du so lange getragen hast.

Und wenn du aufstehst, weißt du die Antwort selbst.
Es hat nicht wehgetan.
Es hat gutgetan.`],
  "2026-12-15": ["MADEROTHERAPIE MAINZ · RÜCKEN ENTSPANNEN · LOSLASSEN · ANKOMMEN · AUSZEIT FÜR FRAUEN", `Es ist meistens am Abend.
Du sitzt erst auf dem Sofa, dann auf dem Stuhl,
dann stehst du doch wieder auf, weil sich nichts mehr richtig anfühlt.

Ich kenne dieses Gefühl gut.
Und ich sehe es oft schon, wenn du dich auf meine Liege legst
und dein Rücken einfach nicht ankommen will.

Dein unterer Rücken trägt so viel, ohne dass du es merkst.
Das lange Sitzen, das Kind auf der Hüfte, das Heben und Tragen,
und oft auch das, was du den ganzen Tag still aushältst.

Auf meiner Liege bekommt genau dieser Bereich Zeit.
Mit den Werkzeugen der Maderotherapie gestalte ich meine eigene, auf dich abgestimmte Behandlung.
Ich arbeite dort ganz langsam, im Rhythmus deines Atems,
und spüre, wie dein Becken nach und nach schwer wird
und dein Körper aufhört, sich festzuhalten.

Wenn du danach aufstehst, stehst du anders.
Aufrechter, ruhiger, ein bisschen mehr bei dir.
Und manchmal merkst du erst in diesem Moment,
wie lange du alles allein getragen hast.`],
  "2026-12-16": ["ZEREMONIELLER KAKAO · KAKAO MAINZ · ANKOMMEN · VERBUNDENHEIT · AUSZEIT FÜR FRAUEN", `Als ich bei meiner Ausbildung das erste Mal zeremoniellen Kakao getrunken habe,
habe ich etwas gespürt, das ich so nicht erwartet hatte.

Ich hielt die warme Tasse in beiden Händen,
und plötzlich war da nichts anderes mehr.
Kein Handy, keine Liste, kein Gedanke an morgen.
Nur ich. Und dieser Moment.

Ich habe mich verbunden gefühlt.
Mit mir, mit meinem Körper
und mit Mutter Natur, aus der diese kleine Bohne kommt.

Was genau in diesem Moment in mir passiert ist,
behalte ich noch ein bisschen für mich.
Manche Dinge muss man selbst erleben.

Nur so viel:
Es war eine ganz besondere Erfahrung für mich.
Und sie begleitet mich bis heute,
auch auf meiner Liege, wenn ich dich langsam zurück in deinen Körper begleite.

Vielleicht kennst du so einen Moment.
In dem du plötzlich einfach nur da bist. 🤍`],
  "2026-12-17": ["MADEROTHERAPIE MAINZ · ERSTE BEHANDLUNG · VERTRAUEN · ANKOMMEN · AUSZEIT FÜR FRAUEN", `Vielleicht schreibst du mir vor deinem ersten Termin eine Nachricht,
und ganz am Ende steht, ein bisschen verschämt, diese eine kleine Frage:
Was ziehe ich eigentlich an?

Ich mag diese Fragen sehr.
Weil ich darin spüre, wie viel Mut es kostet, sich das erste Mal hinzulegen
und einem fremden Menschen den eigenen Körper anzuvertrauen.

Darum findest du in diesem Beitrag meine ehrlichen Antworten,
auch auf die Fragen, die du dich vielleicht nicht zu stellen traust.

Auf meiner Liege musst du nichts wissen und nichts können.
${M}
Ich erkläre dir alles in Ruhe, bevor ich beginne,
und dann darfst du einfach liegen und ankommen.

Und spätestens nach ein paar Minuten
ist keine dieser Fragen mehr wichtig.

Welche Frage hast du dich bisher nicht getraut? Schreib sie mir gern.`],
  "2026-12-18": ["MADEROTHERAPIE MAINZ · ANKOMMEN · ZEIT FÜR DICH · NERVENSYSTEM · AUSZEIT FÜR FRAUEN", `Kurz bevor du durch die Tür reinkommst, wird es in meinem Studio ganz still.

Ich lege meine Tools bereit, mache die Liege für dich fertig
und denke einen Moment an dich.
An das, was du mir beim letzten Mal erzählt hast.
Oder, wenn du zum ersten Mal kommst,
an das, was du mir vorher geschrieben hast.

Du bist zu dieser Zeit meistens noch unterwegs.
Du suchst einen Parkplatz, tippst schnell die letzte Nachricht,
und dein Kopf ist noch mitten in deinem Tag.

Das ist in Ordnung.
Du musst nicht entspannt bei mir ankommen.
Dafür bin ich da.

Auf meiner Liege beginne ich erst, wenn du wirklich da bist.
${M}
Ich arbeite langsam, im Rhythmus deines Atems,
bis ich spüre, wie dein Körper mir nach und nach vertraut.

Und am Ende sehe ich es oft in deinen Augen.
Du bereitest jeden Tag alles für alle anderen vor.
Hier war einmal alles nur für dich bereit.`],
  "2026-12-19": ["KAKAOZEREMONIE MAINZ · RAUHNÄCHTE MAINZ · FRAUENABEND MAINZ · LOSLASSEN · AUSZEIT FÜR FRAUEN", `Heute Abend bleibt das Handy in der Tasche.

Während ich die Kerzen anzünde und den Kakao vorbereite,
denke ich an euch, die ihr gleich durch die Tür kommt.
Mit vollen Köpfen, mit kalten Händen, mit einem ganzen Jahr auf den Schultern.

Und ich weiß schon jetzt, wie es sich gleich anfühlen wird,
wenn alle sitzen, die Tasse in den Händen halten
und es zum ersten Mal ganz still wird.

So vieles hast du dieses Jahr getragen,
und so selten hast du es bewusst abgelegt.
Heute Abend darfst du das, gemeinsam mit Nadine und mir.

Ich freu mich auf jede Einzelne von euch. 🤍`],
  "2026-12-20": ["KAKAOZEREMONIE MAINZ · RAUHNÄCHTE MAINZ · FRAUENABEND MAINZ · DANKBARKEIT · LOSLASSEN", `Gestern und heute haben wir das Jahr gemeinsam verabschiedet,
mit Kakao, mit Stille und mit Wünschen auf kleinen Zetteln.

Ich habe in diesen zwei Abenden so viel gesehen.
Schultern, die langsam sinken.
Einen Atem, der tiefer wird, ohne dass es jemand verlangt.
Und wie aus Fremden für einen Abend ein stiller Kreis wurde,
still miteinander verbunden.

Es gibt Momente, die kann man kaum beschreiben.
Man muss sie spüren.

Danke an jede Frau, die da war und sich das geschenkt hat.
Und danke an Linn und @connectingpeople.community für diesen Abend.

Warst du dabei? Erzähl mir, was du mitgenommen hast. 🤍`],
  "2026-12-21": ["MADEROTHERAPIE MAINZ · NERVENSYSTEM · LOSLASSEN · ZEIT FÜR DICH · AUSZEIT FÜR FRAUEN", `Vielleicht kennst du diesen Moment.
Es ist Abend, die Kerzen brennen, die Lichterkette leuchtet.
Alles sieht so friedlich aus.
Und du sitzt da und merkst plötzlich, wie müde du bist.

Alle sagen, das ist die ruhigste Zeit im Jahr.
Aber in dir ist es alles andere als ruhig.
Die Geschenke, das Essen, die Familie, der Jahresabschluss.
Dein Kopf plant schon das Nächste, bevor das Erste erledigt ist.

Und genau jetzt, wo es endlich ruhiger werden dürfte,
spürst du, wie viel dein Körper dieses Jahr getragen hat.

Das ist der Moment, in dem ich dich auf meiner Liege empfangen möchte.
Mit den Werkzeugen der Maderotherapie gestalte ich meine eigene, auf dich abgestimmte Behandlung.
Ganz langsam, im Rhythmus deines Atems.
Und ich spüre, wie dein Körper nach und nach nachgibt.
Erst das Gewebe. Dann dein Atem.
Und irgendwann auch das, was dich innerlich so lange festgehalten hat.

Wenn die Behandlung vorbei ist, bleibst du oft noch einen Moment liegen.
Einfach so.
Und zum ersten Mal in diesem Dezember ist es in dir wirklich still.

Vielleicht kennst du eine Frau, die gerade alles für alle organisiert.
Schick ihr das. 🤍`],
  "2026-12-22": ["GUTSCHEIN MAINZ · MADEROTHERAPIE MAINZ · AUSZEIT VERSCHENKEN · WEIHNACHTSGESCHENK · AUSZEIT FÜR FRAUEN", `Vielleicht bist du die Frau, die in diesen Tagen für alle etwas besorgt.
Die an jeden denkt, jedes Geschenk liebevoll einpackt
und auf ihrem eigenen Wunschzettel nichts stehen hat.

Ich kenne das gut.
Und ich sehe auf meiner Liege oft, wie überrascht du bist,
wenn du merkst, wie lange niemand mehr etwas nur für dich getan hat.

Darum gibt es bei mir ein Geschenk, das man nicht auspacken kann.
Eine Stunde, in der du nichts tun, nichts erklären und nicht funktionieren musst.
${M}
Ganz ruhig, im Rhythmus deines Atems,
bis du spürst, wie viel Müdigkeit du eigentlich mit dir herumgetragen hast.

Vielleicht schenkst du sie einer Frau, die genau so ist wie du.
Oder du schenkst sie dir selbst. Auch das darfst du.

Meine Gutscheine bekommst du per Nachricht an mich, digital als PDF oder zum Abholen im Studio, auch noch kurzfristig. 🤍`],
  "2026-12-23": ["RAUHNÄCHTE · 13 WÜNSCHE · RITUALE FÜR DICH · LOSLASSEN · AUSZEIT FÜR FRAUEN", `Morgen beginnen die Rauhnächte, und ich liebe ein Ritual daraus ganz besonders.

Du schreibst 13 Wünsche auf kleine Zettel und faltest sie, ohne sie noch einmal anzusehen.
In jeder der zwölf Nächte verbrennst du einen davon, ohne ihn zu lesen.
Der letzte Zettel, der am Ende übrig bleibt,
ist der Wunsch, um den du dich selbst kümmern darfst.

Es ist gar nicht so leicht,
einen Wunsch einfach abzugeben, ohne zu wissen, welcher es ist.
Und genau darin liegt für mich das Schöne:
Du darfst abgeben und trotzdem etwas in der Hand behalten.

Vielleicht nimmst du dir heute Abend zehn Minuten.
Eine Kerze, einen Stift und dich.
Manchmal beginnt Loslassen auf einem ganz kleinen Zettel.

Speicher dir das für morgen Abend. 🤍`],
  "2026-12-24": ["HEILIGABEND · ANKOMMEN · AUSZEIT FÜR FRAUEN · LOSLASSEN · MADEROTHERAPIE MAINZ", `Heute beginnt meine neue Reihe „Sevda schreibt dir“,
und mein erster Brief ist für dich, ganz früh an diesem Heiligabend.

Bevor alles laut wird.
Bevor das Essen auf den Tisch muss und alle etwas von dir brauchen.

Ich habe ihn so geschrieben, wie ich mit dir reden würde,
wenn du gerade bei mir auf der Liege liegst und wir noch einen Moment Zeit haben.

Lies ihn in Ruhe, vielleicht mit einer warmen Tasse in der Hand,
und nimm dir daraus nur das, was du heute brauchst.

Frohe Weihnachten. Ich denk an dich. 🤍`],
  "2026-12-25": ["WEIHNACHTEN · ANKOMMEN · AUSZEIT FÜR FRAUEN · SPÜREN · MADEROTHERAPIE MAINZ", `Ich hab heute keinen Tipp für dich.
Kein Ritual und keine Übung, nichts, was du heute noch schaffen musst.

Ich habe heute Morgen an dich gedacht.
Vielleicht stehst du gerade in einer Küche, deckst den Tisch und denkst an alle,
nur nicht an dich selbst.

Und ich habe nur einen Wunsch für dich:
Dass du irgendwann heute einen Moment hast, in dem du spürst, wie es dir eigentlich geht.
Vielleicht zwischen Essen und Geschirr, vielleicht auf der Heimfahrt.

Und wenn du in diesem Moment merkst, dass du müde bist,
dann ist das kein Fehler.
Es ist einfach ehrlich.

Frohe Weihnachten. 🤍`],
  "2026-12-26": ["LYMPHAKTIVIERUNG MAINZ · SCHWERE BEINE · MADEROTHERAPIE MAINZ · LEICHTIGKEIT · LOSLASSEN", `Du willst morgens deinen Ring anziehen,
und er geht einfach nicht mehr über den Finger.
Deine Hände spannen, dein Gesicht fühlt sich voll an,
und die Beine sind schwer, obwohl du kaum gelaufen bist.

Nach den Feiertagen höre ich das oft.
Viel Sitzen, kurze Nächte, anderes Essen als sonst,
und dein Körper hält gerade fest, was sonst ganz von allein fließt.

Auf meiner Liege bringe ich wieder Bewegung hinein.
${M}
Ich arbeite in einem ruhigen Rhythmus vom Knöchel aufwärts,
und oft spüre ich schon nach einigen Minuten, wie dein Atem tiefer wird
und dein Körper aufhört, sich festzuhalten.

Und wenn du danach aufstehst und die ersten Schritte gehst,
schaust du manchmal ganz überrascht auf deine Beine.
Als hättest du vergessen, wie leicht sie sein können.

Wenn dich die Schwellung länger begleitet, sprich bitte mit deiner Ärztin.`],
  "2026-12-27": ["MADEROTHERAPIE MAINZ · HOLZMASSAGE MAINZ · VERTRAUEN · SORGFALT · AUSZEIT FÜR FRAUEN", `Wenn du nach deiner Behandlung gegangen bist,
bleibe ich noch einen Moment in meinem Studio.

Du bist dann schon auf dem Heimweg,
noch ein bisschen müde und ganz bei dir.
Und ich reinige jedes einzelne Holz, trockne es,
schaue es mir an und lege es zurück an seinen Platz.

Das sieht niemand.
Aber für mich gehört es dazu,
genauso wie das, was auf der Liege passiert.

${M}
Und wenn du das nächste Mal kommst,
liegt alles wieder bereit, als hätte es nur auf dich gewartet.

Vielleicht spürst du das, ohne es zu wissen.
Dass hier jemand an dich gedacht hat, auch als du gar nicht da warst.`],
  "2026-12-28": ["MADEROTHERAPIE MAINZ · DANKBARKEIT · RÜCKBLICK 2026 · ANKOMMEN · AUSZEIT FÜR FRAUEN", `Als ich für dieses Video durch meine Bilder von 2026 gegangen bin,
musste ich ein paar Mal innehalten.

So viele stille Momente auf meiner Liege.
Kakao-Abende, Rauhnächte, neue Begegnungen.
Und so oft habe ich gesehen, wie du mit vollem Kopf zu mir gekommen bist
und mit ruhigem Atem wieder gegangen bist.

Ich durfte sehen, wie Schultern sinken.
Wie Tränen fließen dürfen, ohne dass jemand fragt, warum.
Wie du nach einer Stunde aufstehst und mich ansiehst,
und ich sehe es in deinen Augen: Dankbarkeit. Leichtigkeit. Ruhe.

Danke, dass du dich getraut hast.
Danke für jede Nachricht danach.
Und danke, dass du hier mitliest, auch wenn wir uns vielleicht noch nie begegnet sind.

Was war dein schönster ruhiger Moment in diesem Jahr?`],
  "2026-12-29": ["MADEROTHERAPIE MAINZ · NACH DER BEHANDLUNG · TIEFER SCHLAF · LOSLASSEN · SPÜREN", `Wenn du von meiner Liege aufstehst, ist deine Behandlung eigentlich noch nicht vorbei.
Dein Körper arbeitet weiter, auch wenn du schon längst zu Hause bist.

Am ersten Tag bist du vielleicht müde und ganz ruhig,
und manchmal musst du öfter zur Toilette.
Das ist dein Körper, der in Fluss kommt.
Gönn dir an diesem Abend etwas Ruhe.

Am zweiten Tag tut es dir gut, genug zu trinken und ein paar Schritte zu gehen.
Und viele erzählen mir, dass ihre Nacht anders war als sonst. Tiefer.

Am dritten Tag lohnt es sich, kurz hinzuspüren,
wie du dich bewegst und wie du dich fühlst.
Erzähl es mir beim nächsten Mal, das hilft uns beiden.

Ich gebe dir dazu immer einen Satz mit, der mir sehr wichtig ist:
Alles darf, nichts muss.

Speicher dir das für die Tage nach deinem Termin. 🤍`],
  "2026-12-30": ["MADEROTHERAPIE MAINZ · ZYKLUS · WECHSELJAHRE · KÖRPERGEFÜHL · AUSZEIT FÜR FRAUEN", `In einer Woche schaffst du alles, ohne nachzudenken.
In der nächsten ist dir schon der Einkauf zu viel,
und du fragst dich abends, was eigentlich mit dir los ist.

Ich möchte dir an dieser Stelle etwas sagen, das ich auf meiner Liege oft sage:
Mit dir ist nichts falsch.
Du lebst in Zyklen, auch wenn dein Kalender das nicht tut.
Und in den Wechseljahren verschiebt sich vieles noch einmal ganz neu.

Darum frage ich dich am Anfang jeder Behandlung: Wie geht es dir heute?
${M}
An manchen Tagen arbeite ich etwas kräftiger, an anderen ganz behutsam,
weil ich spüre, was dein Körper gerade braucht.

Und vielleicht ist das schon das Wichtigste.
Dass du nicht an jedem Tag gleich viel schaffen musst,
um gut genug zu sein.

Merkst du das bei dir auch? Erzähl es mir gern.`],
  "2026-12-31": ["SILVESTER · NEIN SAGEN · LOSLASSEN · SELBSTFÜRSORGE · AUSZEIT FÜR FRAUEN", `Kein Vorsatz für das neue Jahr, nur sechs kleine Neins.

Dein Körper sagt sie dir schon lange,
mit Müdigkeit, mit festen Schultern, mit Nächten, die zu kurz sind.
Ich höre sie oft auf meiner Liege, noch bevor du ein Wort sagst.

Vielleicht darfst du sie jetzt zum ersten Mal selbst aussprechen.

Lies sie langsam,
und behalte das eine, bei dem du gerade ganz leise gedacht hast:
Das bin ich.

Schick das einer Frau, die im neuen Jahr öfter Nein sagen darf. 🤍`],
  "2027-01-01": ["NEUES JAHR · ANKOMMEN · SPÜREN · SELBSTFÜRSORGE · AUSZEIT FÜR FRAUEN", `Dieses Jahr fange ich nicht mit Vorsätzen an.

Vielleicht kennst du das auch.
Am 1. Januar steht da eine lange Liste, ein neues Ich, ein neuer Plan,
und im Februar weißt du schon nicht mehr, was darauf stand.

Ich fange lieber mit einer einzigen Frage an:
Wie will ich mich in diesem Jahr fühlen?

Vielleicht legst du für einen Moment die Hand auf deinen Bauch
und fragst dich das auch.
Vielleicht ruhiger. Vielleicht leichter.
Vielleicht einfach ein bisschen näher bei dir.

Dein Körper kennt die Antwort oft schon.
Er wartet nur darauf, dass du ihm zuhörst.

Wie willst du dich fühlen? Ein Wort reicht. 🤍`],
  "2027-01-02": ["ERSCHÖPFUNG · MADEROTHERAPIE MAINZ · NERVENSYSTEM · LOSLASSEN · AUSZEIT FÜR FRAUEN", `Kaum hast du endlich frei, meldet sich dein ganzer Körper.
Ein fester Nacken, Kopfschmerzen,
und eine Müdigkeit, die selbst nach zehn Stunden Schlaf nicht gehen will.

Vielleicht erzählst du mir das fast entschuldigend.
Als hättest du etwas falsch gemacht.

Dabei ist es ganz ehrlich:
Wochenlang hast du durchgehalten,
und jetzt, wo es ruhiger wird, holt dein Körper nach, wofür vorher kein Platz war.

Auf meiner Liege darf er das in Ruhe.
${M}
Langsam und behutsam, bis ich spüre, wie dein Nervensystem runterfährt
und dein Körper nicht mehr festhalten muss.

Und wenn du danach aufstehst, verstehst du vielleicht,
dass das keine Schwäche war.
Es war Erschöpfung, die endlich gesehen werden wollte.`],
  "2027-01-03": ["SONNTAGSRITUAL · SELBSTFÜRSORGE · ANKOMMEN · RITUALE FÜR DICH · AUSZEIT FÜR FRAUEN", `Der erste Sonntag im neuen Jahr.
Du wachst auf, und da ist noch kein Plan und keine Liste, nur dieser eine Tag.

Ich habe dir drei kleine Rituale mitgebracht,
die ich selbst an solchen Sonntagen mag.
Über den Tag verteilt, und keins davon kostet Zeit, die du nicht hast.

Jedes davon sagt deinem Körper ganz leise:
Heute musst du nicht funktionieren.

Speicher sie dir, vielleicht brauchst du sie an einem ganz normalen Sonntag noch einmal. 🤍`],
  "2027-01-04": ["NERVENSYSTEM · ATMUNG · SELBSTFÜRSORGE · ANKOMMEN · MADEROTHERAPIE MAINZ", `Kein 30-Tage-Programm, nur eine Minute am Tag.

Im Januar soll alles neu werden, schneller und besser.
Ich möchte mit dir das Gegenteil machen.

Leg jeden Tag einmal die Hand auf deinen Bauch,
atme langsam aus, ein bisschen länger, als du einatmest,
und spür kurz hin, wie es dir gerade geht.

Dieser lange Ausatem sagt deinem Nervensystem: Du bist sicher.
Ich sehe es jeden Tag auf meiner Liege,
wie sich mit einem einzigen tiefen Atemzug die Schultern senken
und der Bauch aufhört, sich festzuhalten.

Bei mir passiert das tiefer und länger.
Aber anfangen kannst du heute, ganz allein, zu Hause.

Eine Minute. Mehr braucht es nicht, um dir selbst wieder ein bisschen näher zu kommen.

Schreib MIT in die Kommentare, wenn du dabei bist. Am Sonntag frag ich nach. 🤍`],
  "2027-01-05": ["MADEROTHERAPIE MAINZ · HOLZMASSAGE MAINZ · NERVENSYSTEM · LOSLASSEN · AUSZEIT FÜR FRAUEN", `Wenn du auf meiner Liege liegst, hörst du manchmal nur,
wie ich leise das Holz wechsle.

Manche meiner Tools sind groß und flächig,
manche klein, für die Stellen, an denen du besonders festhältst.
Manche rollen, manche gleiten.

Welches ich nehme, entscheidet kein fester Plan.
Das entscheidet dein Körper.
${M}
Ich spüre mit jedem Holz, wo du festhältst,
und bleibe dort, bis dein Gewebe von selbst nachgibt
und dein Atem langsam meinem Rhythmus folgt.

Du musst nichts davon verstehen.
Irgendwann merkst du einfach, dass du gar nicht mehr zuhörst,
weil du längst losgelassen hast.

Welches Tool sieht für dich am spannendsten aus?`],
  "2027-01-06": ["RAUHNÄCHTE · 13 WÜNSCHE · NEUES JAHR · SPÜREN · AUSZEIT FÜR FRAUEN", `Heute endet die letzte Rauhnacht,
und vielleicht liegt jetzt nur noch ein einziger Zettel vor dir.

Zwölf Wünsche hast du abgegeben, zwölf Mal losgelassen.
Und dieser eine ist geblieben.

Vielleicht ist er klein.
Vielleicht ist er mutig,
und du hast ihn dir lange nicht erlaubt.

Halt ihn einen Moment in der Hand, bevor du ihn öffnest,
und spür, was er in dir auslöst.

Dieser Wunsch gehört dir.
Und du darfst ihn genauso ernst nehmen,
wie du die Wünsche aller anderen immer ernst genommen hast.

Magst du mir verraten, worum es in deinem geht?`],
  "2027-01-07": ["MADEROTHERAPIE MAINZ · ERSTE BEHANDLUNG · VERTRAUEN · ANKOMMEN · LOSLASSEN", `Beim ersten Mal auf meiner Liege ist alles neu, für dich und für deinen Körper.
Du liegst da und bist noch ein bisschen wachsam,
und dein Nervensystem prüft ganz leise: Bin ich hier sicher?

Beim zweiten Mal erinnert sich dein Körper.
Du kommst schneller an, und ich spüre, wie du früher loslässt.

Und beim dritten Mal sinkst du oft fast von allein in die Liege,
noch bevor ich richtig angefangen habe.

${M}
Mit jedem Termin lerne ich dich ein bisschen besser kennen.
Und du dich auch.

Vertrauen kann man nicht erzwingen.
Es wächst langsam, im Körper, Termin für Termin.

Hast du Fragen dazu? Schreib mir gern eine Nachricht. 🤍`],
  "2027-01-08": ["KAKAOZEREMONIE MAINZ · FRAUENABEND MAINZ · RITUALE FÜR DICH · ANKOMMEN · AUSZEIT FÜR FRAUEN", `Viele fragen mich, was bei einer Kakao-Zeremonie eigentlich passiert.
Und ich merke, dass hinter der Frage oft eine kleine Unsicherheit steckt:
Muss ich da etwas können?

Nein. Gar nichts.

Du kommst rein, und es ist warm.
Kerzen brennen, du suchst dir einen Platz und bekommst deine Tasse.
Bevor wir trinken, nehmen wir uns einen Moment und fragen uns,
wofür wir heute hier sind.

Dann trinken wir langsam.
Danach ist Zeit für Stille, für Musik, manchmal für ein paar Zeilen auf Papier.
Du musst nichts teilen und nichts erklären.
Du darfst einfach dabei sein.

Und genau das ist für viele das Schönste an diesem Abend.

Über das Jahr wird es mehrere Kakao-Abende geben. Schreib mir KAKAO, dann sag ich dir Bescheid, sobald die nächsten Termine stehen.`],
  "2027-01-09": ["SELBSTFÜRSORGE · LYMPHAKTIVIERUNG MAINZ · ERSCHÖPFUNG · SPÜREN · AUSZEIT FÜR FRAUEN", `Es ist 17 Uhr, und du trinkst dein erstes Glas Wasser an diesem Tag.

Davor gab es Kaffee, Termine, Nachrichten
und irgendwo dazwischen ein Mittagessen, das ausgefallen ist.
Und erst jetzt merkst du, dass dein Körper den ganzen Tag auf dich gewartet hat.

Er hat nicht gemeckert.
Er hat einfach weitergemacht, genau wie du.

Darum gebe ich dir nach jeder Behandlung auf meiner Liege mit:
Trink genug und gönn dir Ruhe.
Ich bringe deine Lymphe in Fluss,
und danach darfst du deinem Körper helfen, weiterzumachen.

Vielleicht stellst du dir morgen früh ein Glas Wasser an deinen Platz.
Es ist klein.
Aber es ist ein Zeichen an dich selbst, dass du auch noch da bist.

Wie viel hast du heute schon getrunken? Ganz ehrlich. 😉`],
  "2027-01-10": ["MADEROTHERAPIE MAINZ · ERSTER SCHRITT · ANKOMMEN · AUSZEIT FÜR FRAUEN · NERVENSYSTEM", `Ein Brief an dich, die mir hier schon lange still folgt.

Liebe du,
vielleicht liest du schon eine ganze Weile mit,
ohne Like, ohne Kommentar, und das ist völlig in Ordnung.
Ich wollte dir nur sagen, dass ich dich trotzdem sehe.

Vielleicht wartest du auf den richtigen Moment.
Vielleicht fragst du dich, ob du das wirklich brauchst,
oder es fühlt sich komisch an, dir etwas nur für dich zu nehmen.

Auf meiner Liege musst du das alles vorher nicht geklärt haben.
${M}
Wir beginnen genau da, wo du gerade stehst.

Und wenn du erst einmal ganz klein anfangen magst,
schreib ANKOMMEN in die Kommentare,
dann schicke ich dir meinen kostenlosen Guide. Ganz ohne Termin.

Ich freu mich, dass du da bist. 🤍`],
  "2027-01-11": ["LYMPHAKTIVIERUNG MAINZ · SCHWERE BEINE · MADEROTHERAPIE MAINZ · LEICHTIGKEIT · AUSZEIT FÜR FRAUEN", `Im Winter bewegst du dich weniger, und dein Körper merkt das.

Die Tage sind kurz, du sitzt mehr, die Wege werden weniger.
Und irgendwann fühlst du dich steif und schwer,
als wäre in dir etwas ins Stocken geraten.

Ich spüre das oft schon beim ersten Berühren deiner Beine.
Dein Körper ist für Bewegung gemacht,
und wenn sie fehlt, fließt auch in dir weniger.

Auf meiner Liege kommt wieder Bewegung hinein.
${M}
Ich arbeite in einem ruhigen Rhythmus, dorthin, wo deine Lymphe abfließen kann,
und dein Atem wird dabei ganz von allein tiefer.

Und wenn du danach wieder hinaus in die Kälte gehst,
fühlen sich deine Beine wieder an wie deine.
Leichter, wacher, angekommen.

Für zu Hause: jeden Tag ein paar Minuten gehen, abends die Beine hochlegen, genug trinken.`],
  "2027-01-12": ["MADEROTHERAPIE MAINZ · NACKEN UND SCHULTERN · LOSLASSEN · NERVENSYSTEM · AUSZEIT FÜR FRAUEN", `Du hast deinen Nacken heute bestimmt schon oft gespürt.
Am Laptop, im Auto, beim Tragen,
und jedes Mal sind deine Schultern ein kleines Stück höher gewandert.

Wenn du auf meiner Liege liegst, sehe ich das oft als Erstes.
Dein Nacken trägt nicht nur deinen Kopf.
Er trägt auch die Verantwortung, die du jeden Tag mit dir nimmst.

Darum bekommt er bei mir ganz viel Zeit.
${M}
Meine Tools gleiten ruhig vom Nacken zu den Schultern,
und ich spüre, wie dein Kopf nach und nach schwerer wird
und du aufhörst, ihn selbst zu halten.

Und wenn du danach aufstehst und den Kopf vorsichtig drehst,
merkst du plötzlich, wie viel Platz da wieder ist.
Platz, von dem du gar nicht mehr wusstest, dass er fehlt.

Wie fühlt sich dein Nacken gerade an?`],
  "2027-01-13": ["ERSCHÖPFUNG · NERVENSYSTEM · MADEROTHERAPIE MAINZ · SPÜREN · AUSZEIT FÜR FRAUEN", `Du gehst im Dunkeln los und kommst im Dunkeln wieder heim.
Und dazwischen kommt dein Körper einfach nicht richtig in Gang.

Vielleicht fühlst du dich gerade faul.
Dabei bist du es nicht.
Dein Körper richtet sich nach dem Licht, und wenn es fehlt, läuft alles langsamer.

Vielleicht gehst du tagsüber für zehn Minuten raus, auch wenn es grau ist,
und bist ein bisschen nachsichtiger mit dir.

Bei mir darfst du langsam sein.
${M}
Ruhig und gleichmäßig,
bis du spürst, dass du gerade nichts und niemandem hinterherrennen musst.

Langsam ist auch ein Tempo.
Und manchmal genau das richtige.

Warst du heute schon draußen?`],
  "2027-01-14": ["MADEROTHERAPIE MAINZ · ERSTE BEHANDLUNG · SICHERHEIT · ANKOMMEN · AUSZEIT FÜR FRAUEN", `Vielleicht willst du schon so lange etwas für dich tun.
Und dann kommt dieser eine Gedanke: Aber nicht so. Nicht mit diesem Körper.

Ich weiß, wie viel Mut es kostet, sich trotzdem hinzulegen.
Darum möchte ich dir sagen, wie es bei mir ist.

Auf meiner Liege bewertet dich niemand.
Ich sehe Spannung und Atem, keine Formen.
Du bist zugedeckt, wo ich gerade nicht arbeite,
und du sagst mir jederzeit, was sich gut anfühlt.

${M}
Langsam und behutsam,
bis dein Nervensystem merkt: Hier passiert mir nichts. Ich bin sicher.

Und vielleicht spürst du danach zum ersten Mal seit Langem,
dass dein Körper nicht dein Gegner ist.
Er hat die ganze Zeit nur auf dich gewartet.

Wenn du dich darin wiedererkennst, schreib mir einfach. Wir reden zuerst.`],
  "2027-01-15": ["OSÉA STUDIOS · MADEROTHERAPIE MAINZ · OSÉA WELT · ANKOMMEN · AUSZEIT FÜR FRAUEN", `Oséa habe ich zuerst im Traum gesehen.

Ich heiße Sevda, und Sevda bedeutet Liebe.
Eines Nachts habe ich ein Wort geträumt, das aus meinem eigenen Namen entstanden ist: Oséa.
Ich bin aufgewacht, und um zwei Uhr nachts saß ich da und habe die Domain gekauft.

Das war die Geburt von Oséa.
Ein Ort, der aus Liebe gewachsen ist.

Und genau das möchte ich dir geben, wenn du auf meiner Liege liegst.
${M}
Mit Ruhe, mit Zeit und mit ganz viel Herz,
damit du bei dir ankommen darfst.

Manchmal denke ich an diese Nacht zurück,
wenn du nach deiner Behandlung noch einen Moment liegen bleibst.
Dann weiß ich, warum ich damals nicht weitergeschlafen habe. 🤍`],
  "2027-01-16": ["NERVENSYSTEM · ATMUNG · LOSLASSEN · MADEROTHERAPIE MAINZ · AUSZEIT FÜR FRAUEN", `Merkst du gerade, dass du die Luft anhältst?

Beim Lesen von Nachrichten, beim Tippen einer Mail,
beim Warten auf eine Antwort.
Ganz kurz und ganz unbewusst,
und dein Nervensystem versteht: Achtung, bleib wachsam.

Auf meiner Liege ist der Atem oft das Erste, was sich verändert.
${M}
Meine Tools bewegen sich langsam,
und irgendwann kommt dieser eine tiefe Atemzug, auf den ich jedes Mal warte.
Dein Bauch hebt sich, deine Schultern sinken,
und du lässt los, ohne es zu merken.

Atme jetzt einmal langsam aus, ein bisschen länger, als du eingeatmet hast.

Spürst du es?

Schick das einer Frau, die gerade wieder Mails liest. 😉`],
  "2027-01-17": ["MADEROTHERAPIE MAINZ · ENTSPANNUNG · NERVENSYSTEM · ANKOMMEN · AUSZEIT FÜR FRAUEN", `Am Anfang hörst du die Musik in meinem Studio noch ganz bewusst.
Nach ein paar Minuten nur noch von fern,
und irgendwann gar nicht mehr.

Das ist für mich der Moment, in dem ich weiß, dass du angekommen bist.

Musik ist bei mir kein Hintergrund.
Sie gibt den Rhythmus vor, für meine Hände und für deinen Atem.
${M}
Meine Tools bewegen sich im Takt der Musik,
dein Herzschlag wird ruhiger, und dein Atem folgt ganz von allein.

In diesem Video hörst du ein paar Lieder, die bei mir oft laufen.
Vielleicht schließt du kurz die Augen dabei.

Welches Lied bringt dich runter? Ich sammle gerade für meine Playlist.`],
  "2027-01-18": ["MADEROTHERAPIE MAINZ · VERTRAUEN · SICHERHEIT · ANKOMMEN · AUSZEIT FÜR FRAUEN", `Es gibt drei Dinge, die ich in meiner Arbeit nie tun würde.

Ich würde dir nie versprechen, dass du nach einer Behandlung ein anderer Mensch bist.
Ich würde dich nie zu einem Paket überreden.
Und ich würde nie weitermachen, wenn du sagst, dass es zu viel ist.

Weil ich weiß, wie oft du schon überredet wurdest.
Zu mehr, zu schneller, zu noch einem Termin.

Auf meiner Liege bekommst du genau das, was du heute brauchst.
${M}
Nicht mehr und nicht weniger, in deinem Tempo.

Denn dein Körper lässt nur dann los, wenn er sich sicher fühlt.
Und Sicherheit beginnt damit, dass du gehört wirst.

Was ist dir bei einer Behandlung am wichtigsten?`],
  "2027-01-19": ["MADEROTHERAPIE MAINZ · LOSLASSEN · NERVENSYSTEM · ALLTAG · AUSZEIT FÜR FRAUEN", `Wie oft hattest du heute etwas in der Hand?
Das Handy, die Tasche, den Einkauf, dein Kind, den Laptop.

Deine Hände greifen den ganzen Tag,
und deine Unterarme halten still mit, bis es sich ganz normal anfühlt.

Wenn ich auf meiner Liege deine Hände nehme,
spüre ich oft, wie schwer es ihnen fällt, einfach offen zu liegen.
${M}
Ich arbeite langsam an deinen Unterarmen und Händen,
und nach und nach lösen sich deine Finger,
und deine Schultern sinken ganz von allein mit.

Und dann siehst du vielleicht auf deine offenen Hände
und merkst, wie lange du eigentlich festgehalten hast.

Was hattest du heute am längsten in der Hand?`],
  "2027-01-20": ["MADEROTHERAPIE MAINZ · OSÉA WELT · STUDIO MAINZ · ANKOMMEN · AUSZEIT FÜR FRAUEN", `Ein ganz normaler Tag in meinem Studio, ohne Filter.

Mein Tag beginnt nicht mit dir, sondern mit ein paar ruhigen Minuten für mich.
Dann kommen Wäsche, Nachrichten, Vorbereiten,
und irgendwann gehst du durch die Tür, mit vollem Kopf.

Und eine Stunde später gehst du mit ruhigem Atem wieder hinaus.
${M}
Jede Behandlung ist anders,
und darum brauche ich auch zwischen den Terminen meine stillen Momente.
Damit ich bei dir wieder ganz da sein kann.

Am Abend bin ich dankbar und auch müde.
Beides darf sein.
Und ich glaube, genau das darfst du bei mir auch lernen.

Was möchtest du noch über meinen Alltag wissen?`],
  "2027-01-21": ["LYMPHAKTIVIERUNG MAINZ · MADEROTHERAPIE MAINZ · OSÉA FIRST TOUCH · ANKOMMEN · AUSZEIT FÜR FRAUEN", `Maderotherapie oder Lymphaktivierung?
Diese Frage bekomme ich oft, und meistens kommt sie von einer Frau,
die spürt, dass sie etwas braucht, aber noch nicht weiß, was.

Und das musst du auch nicht wissen.

Beides ist langsam, und beides hat dein Nervensystem im Blick.
In den Folien zeige ich dir, wie sich beides anfühlt.

Auf meiner Liege entscheide ich nicht nach Schema.
${M}
Manchmal mehr Lymphe, manchmal mehr Gewebe,
oft beides, im Rhythmus deines Körpers.

Du darfst einfach kommen.
Was du brauchst, finden wir gemeinsam heraus.

Unsicher, was zu dir passt? Im First Touch schauen wir zusammen.`],
  "2027-01-22": ["MADEROTHERAPIE MAINZ · ERFAHRUNGEN · TIEFER SCHLAF · DANKBARKEIT · AUSZEIT FÜR FRAUEN", `Manchmal bekomme ich abends eine Nachricht, wenn eine Frau wieder zu Hause ist.
Und ich lese sie dann oft mehr als einmal.

„Ich hab mich direkt sehr wohl bei dir gefühlt.“

„Es war sehr wohltuend gestern und soweit ist alles gut bei mir, noch keine starke Müdigkeit, eher Lockerung.“

„I didn't even know I needed that release.“

Diese Sätze zeigen mir, was auf meiner Liege passieren darf,
wenn du dich sicher fühlst.
${M}
Und dann darfst du einfach loslassen.

Danke für euer Vertrauen.
Jede dieser Nachrichten trage ich ein Stück mit mir. 🤍`],
  "2027-01-23": ["MADEROTHERAPIE MAINZ · NACKEN UND SCHULTERN · LOSLASSEN · NERVENSYSTEM · AUSZEIT FÜR FRAUEN", `Du lachst darüber, wenn dein Nacken bei jeder Drehung knirscht.
„Das ist halt so“, sagst du, und ziehst die Schultern wieder hoch.

Vielleicht.
Oder dein Nacken trägt seit Monaten mehr, als er möchte,
und du hast dich einfach daran gewöhnt.

Auf meiner Liege bekommt er Zeit.
${M}
Langsame, gleichmäßige Bewegungen, es wird warm,
und dein Kopf darf endlich schwer werden, weil du ihn nicht mehr halten musst.

Wenn du danach aufstehst, drehst du ihn ganz vorsichtig,
fast so, als würdest du ihm nicht trauen.
Und dann lachst du wieder.
Aber diesmal anders.

Knirscht es bei dir auch? Schreib mir. 🙋‍♀️`],
  "2027-01-24": ["SELBSTFÜRSORGE · ERSCHÖPFUNG · SPÜREN · LOSLASSEN · AUSZEIT FÜR FRAUEN", `Das Verrückte ist: Manchmal ist es ganz einfach.
Und gerade darum so schwer.

In diesen Folien stehen ein paar Sätze, die ich auf meiner Liege immer wieder spüre,
oft noch bevor eine Frau ein einziges Wort gesagt hat.
Und ich kenne sie auch von mir selbst.

Lies sie langsam,
und bleib bei dem einen, der dich trifft.

Vielleicht merkst du dann, dass du mit diesem Gefühl nie so allein warst,
wie du dachtest.

Welcher Satz bist heute du?

Schick ihn der Frau, die ihn heute lesen sollte. 🤍`],
  "2027-01-25": ["WECHSELJAHRE · MADEROTHERAPIE MAINZ · NERVENSYSTEM · KÖRPERGEFÜHL · AUSZEIT FÜR FRAUEN", `Die Wechseljahre beginnen oft leiser und früher, als du denkst.

Du schläfst schlechter, bist schneller gereizt,
und dein Körper fühlt sich manchmal an, als gehöre er jemand anderem.
Und irgendwann stehst du vor dem Spiegel und fragst dich: Bin das noch ich?

Ja. Du bist es.
Dein Körper verändert sich, und dein Nervensystem reagiert feiner als früher.
Du brauchst mehr Ruhe, um wirklich runterzukommen.
Für alles Medizinische ist deine Ärztin da.

Auf meiner Liege bekommst du diese Ruhe.
${M}
Ganz behutsam, in deinem Tempo,
bis dein Atem tiefer wird und du dich wieder spürst.

Und wenn du danach aufstehst,
fühlt sich dein Körper vielleicht wieder ein bisschen mehr nach dir an.

Du darfst freundlicher mit dir sein, gerade jetzt.`],
  "2027-01-26": ["MADEROTHERAPIE MAINZ · ANKOMMEN · ERDUNG · NERVENSYSTEM · AUSZEIT FÜR FRAUEN", `Deine Füße tragen dich von morgens bis abends,
durch jeden Termin, jede Treppe, jeden Einkauf.
Und sie bekommen dafür fast nie Aufmerksamkeit.

Auf meiner Liege beginne ich oft genau dort.
${M}
Langsam und mit ruhigen Bewegungen,
und nach ein paar Minuten werden deine Füße warm
und deine Beine schwer.

Ich mag diesen Moment sehr.
Weil ich spüre, wie dein Körper versteht: Ich habe Boden unter mir. Ich bin hier.

Ankommen beginnt manchmal ganz unten.
Bei dem Teil von dir, der dich den ganzen Tag getragen hat, ohne je zu fragen.

Bist du eher kalte Füße oder warme Füße?`],
  "2027-01-27": ["MADEROTHERAPIE MAINZ · AUSZEIT FÜR FRAUEN · SICHERHEIT · ANKOMMEN · OSÉA WELT", `Manchmal fragen mich Menschen, warum ich nur mit Frauen arbeite.

Weil du vielleicht erst hier merkst, wie viel du eigentlich hältst.
Weil es Dinge gibt, die du lieber einer Frau erzählst.
Und weil Oséa ein Ort sein soll, an dem du nichts erklären musst.

Auf meiner Liege musst du keine Rolle spielen.
Du musst nicht stark sein, nicht freundlich sein, nicht funktionieren.
${M}
Meine Tools bewegen sich langsam, in einem ruhigen Rhythmus,
bis dein Nervensystem versteht: Hier darf ich loslassen.

Und oft ist genau das der Moment, in dem du tief ausatmest,
als hättest du darauf schon sehr lange gewartet.

Teil das mit einer Freundin, die genau so einen Ort braucht. 🤍`],
  "2027-01-28": ["ZYKLUS · KÖRPERGEFÜHL · SPÜREN · SELBSTFÜRSORGE · AUSZEIT FÜR FRAUEN", `An manchen Tagen willst du die ganze Welt umarmen,
und an anderen nur unter die Decke.
Und oft verstehst du selbst nicht, warum.

Dein Körper hat seinen eigenen Rhythmus.
Wenn du ihn ein bisschen kennst,
kannst du so viel freundlicher mit dir sein.

In diesen Folien findest du keine Regeln.
Nur eine Einladung, dich einen Monat lang ganz bewusst zu spüren.

Speicher dir das und schau einmal, was dir dein Körper in diesem Monat erzählt. 🤍`],
  "2027-01-29": ["SELBSTFÜRSORGE · ERSCHÖPFUNG · LOSLASSEN · MADEROTHERAPIE MAINZ · AUSZEIT FÜR FRAUEN", `„Stell dich nicht so an.“
„Andere schaffen das auch.“
„Du bist einfach zu faul.“

Würdest du so mit deiner besten Freundin reden?
Zu ihr würdest du so etwas nie sagen.
Und trotzdem sagst du es zu dir, manchmal mehrmals am Tag.

Dein Körper hört jeden dieser Sätze mit.
Und hält ein bisschen fester.

Auf meiner Liege musst du dich für nichts rechtfertigen,
nicht für deine Spannung und nicht für deine Müdigkeit.
${M}
Langsam und freundlich, so, wie du mit dir selbst reden dürftest.

Und vielleicht spürst du dabei, wie gut es tut,
einmal nicht bewertet zu werden.
Auch nicht von dir.

Schreib mir einen Satz, den du dir heute stattdessen sagst. 🤍`],
  "2027-01-30": ["ZYKLUS · NERVENSYSTEM · STILLE · MADEROTHERAPIE MAINZ · AUSZEIT FÜR FRAUEN", `Es gibt diese Tage im Monat, an denen dir einfach alles zu laut ist.
Die Fragen, die Nachrichten, selbst das Klappern in der Küche.
Und du würdest am liebsten für eine Weile verschwinden.

Du bist an diesen Tagen nicht schwierig.
Dein Nervensystem ist feiner eingestellt,
und oft hängt das mit deinem Zyklus zusammen.

Auf meiner Liege wird es still.
${M}
Leise Musik, langsame Bewegungen,
und ein Körper, der endlich nichts mehr filtern muss.

Ich sehe dann oft, wie sich die Stirn entspannt
und der Kiefer loslässt, den du den ganzen Tag zusammengehalten hast.

Kennst du diese Tage? Ein 🤍 reicht.`],
  "2027-01-31": ["NERVENSYSTEM · ATMUNG · LOSLASSEN · SELBSTFÜRSORGE · AUSZEIT FÜR FRAUEN", `Der Januar war lang.
Magst du einmal mit mir ausatmen?

Atme ein,
und dann ganz lang wieder aus.
Und noch einmal.

Spürst du, wie deine Schultern ein kleines Stück tiefer sinken
und dein Bauch loslässt?

Das ist dein Nervensystem, das für einen Moment durchatmen darf.
So fängt es auf meiner Liege auch an.
Mit einem einzigen Atemzug, der dir zeigt, wie viel du gehalten hast.

Der Februar darf leichter werden.

Wie war dein Januar, in einem Wort?`],
  "2027-02-01": ["RITUALE FÜR DICH · SELBSTFÜRSORGE · ANKOMMEN · NERVENSYSTEM · MADEROTHERAPIE MAINZ", `Eine Routine machst du, damit etwas erledigt ist.
Ein Ritual machst du, damit du da bist.

Es kann dieselbe Tasse Tee sein.
Aber du trinkst sie anders,
mit beiden Händen und einem tiefen Atemzug davor.

Dein Nervensystem liebt solche Momente, immer gleich und immer ruhig.
Und irgendwann reicht schon der Duft vom Tee, und du kommst runter.

Darum beginnen auch meine Behandlungen jedes Mal auf dieselbe Weise.
${M}
Damit dein Körper sich erinnert und schneller ankommt,
manchmal schon, bevor du richtig liegst.

Hast du schon ein kleines Ritual? Erzähl es mir.`],
  "2027-02-02": ["MADEROTHERAPIE MAINZ · HOLZMASSAGE MAINZ · RÜCKEN ENTSPANNEN · LOSLASSEN · NERVENSYSTEM", `Eine Minute, kein Schnitt.
Nur Holz und Rücken, im Rhythmus, in dem ich arbeite.

Ich wollte dir einmal zeigen, wie ruhig es auf meiner Liege wirklich ist.
Ohne schnelle Wechsel und ohne Musik, die etwas überdeckt.

${M}
Meine Tools gleiten langsam über den Rücken,
der Atem wird tiefer,
und das Nervensystem bekommt ganz leise das Signal, dass es loslassen darf.

Schau es dir an, wenn du heute einen ruhigen Moment brauchst.
Vielleicht atmest du beim Zusehen mit, ohne es zu merken.

Hast du ausgeatmet? 🤍`],
  "2027-02-03": ["ABENDRITUAL · SELBSTFÜRSORGE · TIEFER SCHLAF · LOSLASSEN · AUSZEIT FÜR FRAUEN", `Drei Fragen, die ich dir für deinen Abend mitgeben möchte.

Was hat mir heute gut getan?
Wo habe ich mich heute übergangen?
Was brauche ich morgen?

Stell sie dir im Bett, mit der Hand auf dem Bauch.
Es dauert keine zwei Minuten.

Und oft passiert dabei etwas Schönes:
Die Gedanken müssen nicht mehr kreisen, weil sie gehört wurden.
Der Tag darf gehen.

Und du schläfst anders ein.
Leichter, ruhiger und ein bisschen mehr bei dir.

Speicher dir die drei Fragen für heute Abend. 🤍`],
  "2027-02-04": ["KAKAOZEREMONIE MAINZ · RITUALE FÜR DICH · ZEREMONIELLER KAKAO · ANKOMMEN · AUSZEIT FÜR FRAUEN", `Zeremonieller Kakao ist kein heißer Kakao mit Sahne.
Er ist herb, ehrlich und langsam.

Wenn du die Tasse zum ersten Mal in beiden Händen hältst,
spürst du die Wärme und merkst, wie du von allein langsamer wirst.
Ich erinnere mich noch gut an dieses Gefühl bei meiner ersten Tasse.

In den Folien erzähle ich dir, woher er kommt
und warum man ihn langsam trinkt.

Für mich ist er ein Ritual, das dich zu dir zurückholt.

Über das Jahr wird es mehrere Kakao-Abende geben. Schreib mir KAKAO, dann sag ich dir Bescheid, sobald die Termine stehen.`],
  "2027-02-05": ["KAKAOZEREMONIE MAINZ · FRAUENABEND MAINZ · OSÉA WELT · ANKOMMEN · AUSZEIT FÜR FRAUEN", `Ich plane gerade meine Kakao-Abende für dieses Jahr,
und ich möchte dich etwas fragen, statt einfach zu raten.

Was wünschst du dir?
Mehr Stille oder mehr Austausch?
Schreiben, Musik, oder einfach nur liegen und nichts tun?

Ich möchte, dass sich diese Abende nach dir anfühlen.

Stell dir einen Abend vor, an dem du nichts musst.
Wie sieht er aus?
Und wie fühlt es sich an, dort anzukommen?

Schreib mir deinen Wunsch in die Kommentare. Ich lese jeden einzelnen.`],
  "2027-02-06": ["ERSCHÖPFUNG · TIEFER SCHLAF · MADEROTHERAPIE MAINZ · NERVENSYSTEM · AUSZEIT FÜR FRAUEN", `Du freust dich die ganze Woche aufs Wochenende.
Und dann verschläfst du es.

Samstag bis elf im Bett, Sonntag auf dem Sofa,
und am Montag fühlst du dich, als wärst du nie weg gewesen.

Und vielleicht erzählst du es mir mit einem schlechten Gewissen.
Dabei bist du nicht faul.
Dein Körper lief einfach zu lange auf Reserve,
und zwei Tage reichen nicht für Wochen voller Anspannung.

Auf meiner Liege kommst du tiefer zur Ruhe als auf jedem Sofa.
${M}
Langsam löse ich, was festhält,
und du spürst, wie du schwer wirst und dein Nervensystem wirklich runterfährt.

Und vielleicht merkst du in der Nacht danach,
wie erholsam Schlaf wieder sein kann.

Wie war dein Samstagmorgen? 😴`],
  "2027-02-07": ["FUSSBAD RITUAL · SONNTAGSRITUAL · SCHWERE BEINE · SELBSTFÜRSORGE · AUSZEIT FÜR FRAUEN", `Eine Schüssel, warmes Wasser und zehn Minuten nur für dich.

Du setzt dich hin, stellst die Füße hinein
und spürst, wie die Wärme langsam in deine Beine steigt.
Eine Handvoll Salz, wenn du magst.
Kein Handy, nur deine Füße und dein Atem.

Es ist so ein kleines Ritual.
Und trotzdem merkst du, wie deine Beine leichter werden
und dein Kopf ganz ruhig.

Danach Socken an und die Beine hoch.
Mehr braucht dein Sonntag heute nicht.

Speicher dir das für heute Abend. 🤍`],
  "2027-02-08": ["MAINZ · ROSENMONTAG · STILLE · AUSZEIT FÜR FRAUEN · ANKOMMEN", `Helau aus Mainz.
Und an alle, denen heute alles ein bisschen zu laut ist.

Draußen ist Musik, sind Farben und ganz viele Menschen.
Mainz feiert, und das ist schön.

Und wenn du heute lieber auf dem Sofa liegst,
mit Tee, mit Decke und mit Stille,
dann ist das genauso richtig.

Beides gehört zu dieser Stadt.
Und beides darfst du sein.

Bist du heute auf der Straße oder auf dem Sofa? 🎭`],
  "2027-02-09": ["GUTSCHEIN MAINZ · VALENTINSTAG · MADEROTHERAPIE MAINZ · AUSZEIT VERSCHENKEN · AUSZEIT FÜR FRAUEN", `Valentinstag ist nicht nur für Paare.

Vielleicht denkst du gerade an deine Freundin, an deine Schwester oder an deine Mama.
An die eine Frau, die immer für alle da ist
und selbst nie etwas für sich einfordert.

Oder du denkst an dich. Auch das ist Liebe.

Auf meiner Liege muss niemand etwas tun.
${M}
Meine Tools bewegen sich ruhig, der Atem wird tiefer,
und für eine Stunde darf man einfach nur empfangen.

Und ich sehe es danach oft in den Augen,
wie berührt man ist, wenn einem jemand so eine Stunde schenkt.

Meine Gutscheine bekommst du per Nachricht an mich, digital als PDF oder zum Abholen im Studio.

Wem würdest du ihn schenken? Markier sie. 🤍`],
  "2027-02-10": ["FASTENZEIT · SELBSTFÜRSORGE · NERVENSYSTEM · LOSLASSEN · AUSZEIT FÜR FRAUEN", `Was wäre, wenn du in der Fastenzeit nicht beim Essen verzichtest,
sondern bei dem, was dich jeden Tag Kraft kostet?

Das Handy im Bett.
Das Ja, das eigentlich ein Nein ist.
Der Termin ohne Pause dazwischen.

Vielleicht spürst du schon beim Lesen dieses kleine Ziehen im Bauch.
Genau da ist es.

Dein Körper erholt sich nicht nur durch das, was du tust,
sondern auch durch das, was du weglässt.

40 Tage. Such dir eine Sache aus und lass sie los.

Worauf verzichtest du? Schreib es mir, dann halten wir uns gegenseitig dran.`],
  "2027-02-11": ["NERVENSYSTEM · ATMUNG · LOSLASSEN · MADEROTHERAPIE MAINZ · AUSZEIT FÜR FRAUEN", `Atme aus. Etwas länger, als du einatmest.
Das sage ich auf meiner Liege oft ganz leise zu dir.

Und dann spürst du es.
Dein Herzschlag wird langsamer,
deine Muskeln hören auf, sich bereitzuhalten,
und dein Nervensystem versteht: Ich bin sicher.

${M}
Meine Tools folgen deinem Atem,
und mit jedem Ausatmen lässt du ein Stück mehr los,
bis dein Körper vom Funktionieren ins Erholen wechselt.

Das Schöne ist: Diesen Atemzug nimmst du mit nach Hause.
Du kannst ihn jederzeit wiederfinden, auch jetzt gleich.

Probier es aus und sag mir, wie es sich anfühlt.`],
  "2027-02-12": ["SELBSTLIEBE · KÖRPERGEFÜHL · VALENTINSTAG · SPÜREN · AUSZEIT FÜR FRAUEN", `Was wäre, wenn du deinem Körper zum Valentinstag drei Sätze schreibst?
Nicht über ihn, sondern an ihn.

Vielleicht so:
Danke, dass du mich trägst.
Es tut mir leid, dass ich so selten zuhöre.
Ich versuche es.

Vielleicht kommen dir beim Schreiben die Tränen.
Das darf sein.

Auf meiner Liege spüre ich oft, wie lange ein Körper nur benutzt wurde.
Und wie viel sich verändert, wenn du anfängst, ihm zuzuhören,
manchmal schon in einem einzigen Atemzug.

Du musst diese Sätze niemandem zeigen.
Aber dein Körper wird sie spüren.

Wenn du magst, schreib mir einen deiner Sätze. 🤍`],
  "2027-02-13": ["ERSCHÖPFUNG · TIEFER SCHLAF · ABSCHALTEN · NERVENSYSTEM · MADEROTHERAPIE MAINZ", `Du bist so müde und scrollst trotzdem noch eine Stunde.
Weil es die einzige Stunde am Tag ist, in der niemand etwas von dir will.

Ich verstehe dich so gut.
Aber dann liegst du da und kommst nicht zur Ruhe,
das Licht und die vielen Bilder halten dich wach,
und am nächsten Morgen bist du noch müder als vorher.

Auf meiner Liege bekommst du diese Stunde zurück.
${M}
Keine Bilder, kein Licht, nur langsame Bewegungen und dein Atem,
bis du spürst, wie sich echte Ruhe anfühlt.

Vielleicht ist es gar nicht die Zeit am Handy, die dir fehlt.
Vielleicht ist es nur eine Stunde, die wirklich dir gehört.

Ertappt? Ein 🙈 reicht.`],
  "2027-02-14": ["VALENTINSTAG · SELBSTLIEBE · ANKOMMEN · AUSZEIT FÜR FRAUEN · MADEROTHERAPIE MAINZ", `Ein Brief zum Valentinstag. An dich.

Liebe du,
heute geht es überall um die Liebe zu jemand anderem,
um Blumen, Karten und Tische für zwei.

Ich wünsche dir, dass ein kleiner Teil davon heute bei dir bleibt.
Nicht als großes Gefühl,
sondern als ein Moment, in dem du freundlich zu dir bist.
Eine Tasse Tee, die du trinkst, solange sie noch warm ist.
Ein Abend, an dem du einfach früher ins Bett gehst.

Ich sehe auf meiner Liege so oft, wie viel Liebe du gibst,
und wie wenig davon bei dir selbst ankommt.

Spür heute einmal hin, was dir gut tut.
Du bist es wert. Einfach so. 🤍`],
  "2027-02-15": ["NEIN SAGEN · GRENZEN · LOSLASSEN · NERVENSYSTEM · MADEROTHERAPIE MAINZ", `Du sagst Ja,
und im selben Moment spürst du, wie sich dein Bauch zusammenzieht.
Weil du eigentlich nicht mehr kannst.

Dein Körper zahlt für jedes dieser Jas,
mit Müdigkeit, mit festen Schultern, mit Nächten, die zu kurz sind.
Ich spüre das oft unter meinen Händen, lange bevor du es mir erzählst.

Auf meiner Liege musst du zu nichts Ja sagen.
${M}
Langsam löse ich, was sich angesammelt hat,
und du spürst, wie es ist, wenn für eine Stunde nichts von dir verlangt wird.

Ein Nein zu anderen ist manchmal das Freundlichste,
was du für deinen Körper tun kannst.

Wem hast du diese Woche schon Nein gesagt?`],
  "2027-02-16": ["MADEROTHERAPIE MAINZ · SICHERHEIT · VERTRAUEN · LOSLASSEN · AUSZEIT FÜR FRAUEN", `Vielleicht kennst du das.
Es ist dir zu viel, aber du sagst nichts.
Du hältst einfach aus, so wie immer.

Bei mir musst du das nicht.
Stopp ist auf meiner Liege kein schwieriges Wort.
Ein Wort reicht, und ich halte an, ohne Diskussion und ohne dass du dich erklären musst.

${M}
Ich frage nach, ich höre hin,
und genau deshalb kannst du loslassen.

Denn dein Körper lässt nur dann los, wenn er weiß, dass er gehört wird.
Und manchmal ist das das erste Mal seit Langem,
dass jemand wirklich darauf wartet, was du brauchst.

Fällt es dir schwer, Stopp zu sagen?`],
  "2027-02-17": ["NEIN SAGEN · GRENZEN · NERVENSYSTEM · SPÜREN · SELBSTFÜRSORGE", `Du willst Nein sagen.
Dein Mund wird trocken, dein Bauch zieht sich zusammen,
und am Ende sagst du doch wieder Ja.

Wenn du jahrelang gelernt hast, es allen recht zu machen,
kennt dein Körper das Nein einfach nicht.
Er reagiert mit Unruhe, mit Herzklopfen, mit diesem Ziehen im Bauch.

Das heißt nicht, dass dein Nein falsch ist.
Es heißt nur, dass es neu ist.

Fang ganz klein an, mit einem Nein, das nicht viel kostet,
und spür danach in deinen Körper hinein.

Vielleicht ist da Herzklopfen.
Und darunter, ganz leise, Erleichterung.

Speicher dir das für dein nächstes Nein. 🤍`],
  "2027-02-18": ["NEIN SAGEN · GRENZEN · SELBSTFÜRSORGE · LOSLASSEN · AUSZEIT FÜR FRAUEN", `Nein sagen fühlt sich für dich an wie unhöflich sein?
Ich verstehe das so gut.
Und ich möchte dir zeigen, dass es auch anders geht.

In diesen Folien findest du fünf Sätze,
die freundlich bleiben und trotzdem klar sind.

Lies sie einmal laut
und spür, welcher sich nach dir anfühlt.
Vielleicht probierst du genau den diese Woche aus.

Speicher dir die Sätze für den nächsten Moment, in dem du eigentlich Nein meinst. 🤍`],
  "2027-02-19": ["RUHE · NERVENSYSTEM · ERSCHÖPFUNG · LOSLASSEN · MADEROTHERAPIE MAINZ", `Du liegst endlich auf dem Sofa,
und sofort meldet sich das schlechte Gewissen.
Die Wäsche, die Mails, die Nachricht, die du noch nicht beantwortet hast.

Es ist so laut, weil Ruhe für dich ungewohnt ist.
Dein Körper hat irgendwann gelernt, dass Stillstand nicht erlaubt ist.

Auf meiner Liege darfst du das neu lernen.
${M}
Langsam und gleichmäßig, bis die Gedanken leiser werden
und irgendwann nur noch dein Atem da ist.

Und vielleicht merkst du danach,
dass du eine ganze Stunde lang nicht an deine Liste gedacht hast.

Bleib heute trotzdem liegen.
Fünf Minuten länger, als es sich gut anfühlt.
Du darfst.`],
  "2027-02-20": ["BAUCH ENTSPANNEN · NERVENSYSTEM · ABSCHALTEN · MADEROTHERAPIE MAINZ · LOSLASSEN", `Dein Handy vibriert, und dein Bauch zieht sich zusammen.
Noch bevor du weißt, wer schreibt, noch bevor du überhaupt hinschaust.

Dein Körper ist auf ständige Erreichbarkeit eingestellt.
Jeder Ton ist ein kleines Achtung,
und dein Bauch hält fest, den ganzen Tag.

Auf meiner Liege ist das Handy weit weg.
${M}
Ich arbeite ganz behutsam an deinem Bauch, mit langsamen, kreisenden Bewegungen,
und dein Atem fließt wieder bis tief nach unten.

Und dann spüre ich, wie dein Bauch unter meinen Händen warm wird und nachgibt.
Als hätte er nur darauf gewartet, endlich nicht mehr bereit sein zu müssen.

Probier heute eine Stunde Flugmodus und spür, was dein Bauch dazu sagt. ✈️`],
  "2027-02-21": ["SONNTAGSRITUAL · ATMUNG · ANKOMMEN · SELBSTFÜRSORGE · AUSZEIT FÜR FRAUEN", `Mach heute Morgen einmal das Fenster auf.

Die Luft ist kalt auf deiner Haut,
und für einen Moment ist alles ganz klar.

Atme ein.
Atme aus.
Und noch zweimal.

Mehr braucht es manchmal nicht, damit dein Körper merkt:
Ich bin da. Ich bin angekommen.

Ich liebe diese kleinen Momente,
weil sie dir zeigen, dass Ruhe nicht weit weg ist.
Sie wartet manchmal nur hinter einem offenen Fenster.

Dann darf die Woche kommen.

Machst du heute mit?`],
  "2027-02-22": ["MADEROTHERAPIE MAINZ · LYMPHAKTIVIERUNG MAINZ · ERSCHÖPFUNG · LEICHTIGKEIT · AUSZEIT FÜR FRAUEN", `Draußen wird es endlich heller,
und drinnen fühlst du dich immer noch wie im Januar.
Du fragst dich, warum du einfach nicht hinterherkommst.

Dein Rhythmus braucht ein paar Wochen, um sich umzustellen.
Der Winter steckt noch in dir, im Schlaf, im Atem, in deinen Beinen.
Ich spüre das gerade oft auf meiner Liege.

Ich helfe deinem Körper, ganz sanft aufzuwachen.
${M}
Deine Lymphe kommt in Fluss, dein Atem wird tiefer,
und du spürst, wie viel leichter du sein kannst.

Du musst nicht schon Frühling sein, nur weil draußen Frühling ist.
Du darfst langsam nachkommen.

Wie wach fühlst du dich gerade, von 1 bis 10?`],
  "2027-02-23": ["MADEROTHERAPIE MAINZ · HOLZMASSAGE MAINZ · LOSLASSEN · NERVENSYSTEM · AUSZEIT FÜR FRAUEN", `Dieses Holz nehme ich fast bei jeder Behandlung.
Vielleicht hast du es schon auf deinem Rücken gespürt,
ganz am Anfang, wenn du noch nicht ganz da bist.

Es liegt am besten in meiner Hand,
und ich spüre damit am genauesten, wo du gerade festhältst.

${M}
Langsam gleitet es über deinen Rücken,
und ich merke, wo es noch fest ist und wo du schon nachgibst.

Ich glaube, jede von uns hat so ein Lieblingsstück,
etwas, das sich einfach richtig anfühlt.
Das hier ist meins.
Und vielleicht ist es auch ein kleines bisschen deins, ohne dass du es wusstest.

Hättest du gedacht, dass es so eins gibt?`],
  "2027-02-24": ["NERVENSYSTEM · FRÜHLING · LOSLASSEN · SELBSTFÜRSORGE · AUSZEIT FÜR FRAUEN", `Frühjahrsputz, aber diesmal für dein Nervensystem.

Eine Benachrichtigung, die dich jeden Tag stört.
Ein Termin in der Woche, der nur noch aus Gewohnheit da ist.
Ein Satz, den du dir ständig sagst und der einfach nicht stimmt.

Einzeln sind sie nicht schlimm.
Aber zusammen machen sie dich müde, Tag für Tag.

Wenn du drei davon gehen lässt, wird es ruhiger in dir.
Nicht sofort, aber spürbar.

Loslassen muss nicht groß sein.
Manchmal beginnt es mit einem einzigen Häkchen in den Einstellungen.

Was sortierst du als Erstes aus?`],
  "2027-02-25": ["FRÜHLINGSRITUAL · SELBSTFÜRSORGE · RITUALE FÜR DICH · ANKOMMEN · AUSZEIT FÜR FRAUEN", `Der Frühling kommt nicht über Nacht. Und du auch nicht.

Vielleicht spürst du schon, dass sich in dir etwas bewegen will,
aber du weißt noch nicht, wo du anfangen sollst.

In diesen Folien findest du vier Wochen mit je einem kleinen Schritt.
Kein Programm und kein Muss,
nur eine Einladung, langsam wieder in deinem Körper anzukommen.

Speicher dir das und fang am Montag an. 🤍`],
  "2027-02-26": ["MADEROTHERAPIE MAINZ · ERSTER SCHRITT · OSÉA FIRST TOUCH · ANKOMMEN · AUSZEIT FÜR FRAUEN", `Vielleicht überlegst du schon seit Wochen, ob du zu mir kommst.
Du hast mein Profil gespeichert, eine Nachricht angefangen und wieder gelöscht.

Darum erzähle ich dir, was passiert, wenn du mir schreibst.
Ich antworte dir persönlich,
und wir finden in Ruhe einen Termin, der zu dir passt.
Vorher bekommst du ein paar Fragen, damit ich dich ein bisschen kennenlerne.
Mehr nicht.

Und dann liegst du auf meiner Liege.
${M}
Ich beginne langsam, dein Atem wird tiefer,
und du lässt los, was du so lange gehalten hast.

Und irgendwann merkst du,
dass das Überlegen viel länger gedauert hat als das Ankommen.

Hast du noch eine Frage, bevor du schreibst? Stell sie mir gern hier. 🤍`],
  "2027-02-27": ["SCHWERE BEINE · LYMPHAKTIVIERUNG MAINZ · MADEROTHERAPIE MAINZ · LEICHTIGKEIT · FRÜHLING", `Die ersten warmen Tage sind da, alle sind draußen,
und du fühlst dich, als wärst du noch mitten im Winter.
Deine Beine sind schwer, und dein Kopf ist müde.

Nach Monaten mit wenig Bewegung braucht dein Körper Zeit.
Das ist kein Rückstand.
Er braucht einfach etwas länger als der Kalender.

Auf meiner Liege darf er nachkommen.
${M}
Ich arbeite vom Knöchel aufwärts, in einem ruhigen Rhythmus,
bis deine Beine leichter werden und dein Atem tiefer.

Und wenn du danach hinausgehst in die Sonne,
merkst du vielleicht, dass deine Beine dich wieder tragen,
statt dass du sie tragen musst.

Fühlst du dich schon nach Frühling? 🌱`],
  "2027-02-28": ["MADEROTHERAPIE MAINZ · AUSZEIT FÜR FRAUEN · FRÜHLING · ANKOMMEN · LOSLASSEN", `Ein Brief für den Übergang in den Frühling.

Liebe du,
wir haben diesen Winter zusammen geschafft.
Die stillen Nächte, den langen Januar, die grauen Wochen.

Ich hoffe, du hast in dieser Zeit ein paar Momente gefunden,
die nur dir gehört haben.
Und wenn nicht, dann ist das auch in Ordnung.
Der Frühling ist ein guter Anfang.

Auf meiner Liege bist du jederzeit willkommen.
${M}
Langsam und in deinem Tempo,
damit du leichter in die neue Jahreszeit gehst.

Ich bin da, wenn du so weit bist.

Wenn du ganz klein anfangen magst, kommentiere ANKOMMEN, und ich schicke dir meinen kostenlosen Guide. 🤍`],
};

// Fertige Caption: Text + fester Abschluss + Keywords. Hashtags nur, wenn in den Einstellungen eingeschaltet.
// Master-Prompt (27.12.): neu geschriebene Captions ersetzen die alten. Dritter Wert = Art des Schlusses.
for (const [d, x] of Object.entries(MP)) { CAPS[d] = [x.kw, x.cap, x.t]; if (x.on) ONSCREEN[d] = x.on; }
function endFor(kind, end) {
  const e = String(end || MASTER_END);
  if (kind === "gruss") return MASTER_END_GRUSS;
  if (kind === "event") return e.trim() === MASTER_END.trim() ? MASTER_END_EVENT : e.split("\n\n").filter(p => !/ersten Schritt/i.test(p)).join("\n\n");
  return e;
}
export function fullCaption(date, end, tags) {
  const x = CAPS[date]; if (!x) return "";
  return [x[1], endFor(x[2], end), x[0], tags].map(s => String(s || "").trim()).filter(Boolean).join("\n\n");
}

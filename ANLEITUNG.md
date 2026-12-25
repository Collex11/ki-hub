# KI-Hub – alle KIs, ein Gedächtnis

**Starten:** Doppelklick auf `KI-Hub starten.bat` oder auf deine Verknüpfung **KI-Hub**. Es öffnet sich ein eigenes Fenster. Wenn du es schließt, ist die App beendet. Nur mit verbundenem Handy läuft sie unsichtbar weiter, damit das Handy sie erreicht.
Läuft die App schon, öffnet ein zweiter Doppelklick einfach ein weiteres Fenster. Startet sie einmal nicht, steht der Grund in `fehler.log`. Wie du KI-Hub auf einem neuen PC einrichtest, steht in der `README.md`.

## KI-Hub auf dem Handy
KI-Hub liegt als App auf deinem Startbildschirm, mit denselben Chats, demselben Gedächtnis und allen deinen KIs. Das geht mit iPhone und Android.

**Einrichten (einmal, ein paar Minuten):** Links **Aufs Handy holen** anklicken, dann **Handy verbinden**. Die Seite führt dich durch drei Schritte und hakt sie selbst ab:
1. **Tailscale auf dem PC.** Das ist ein Programm, das deine eigenen Geräte privat miteinander verbindet, für dich allein gratis. Installieren, anmelden, einmal zustimmen.
2. **Tailscale auf dem Handy.** Die App installieren und mit **demselben Konto** anmelden.
3. **KI-Hub aufs Handy.** Den QR-Code mit der Handykamera öffnen. Danach zeigt dir das Handy, wie KI-Hub auf den Startbildschirm kommt.

**Gut zu wissen:**
- **Der PC muss an sein und Internet haben**, denn dort entstehen die Antworten. Zugeklappt darf er sein, solange er dabei nicht in den Energiesparmodus geht. Läuft gerade eine Antwort, hält KI-Hub ihn wach.
- **Mit Windows starten:** Klick darauf in der KI-Zentrale im Reiter „Handy“. Damit läuft KI-Hub nach dem Einschalten unsichtbar mit. Sonst findet ihn das Handy nach einem Neustart des PCs erst wieder, wenn du ihn dort öffnest.
- **Du kannst das Handy sperren oder die App schließen**, während eine KI schreibt. Die Antwort läuft auf dem PC weiter und steht beim nächsten Öffnen da. Ein grüner Punkt am Menü zeigt, dass eine fertig ist, ein gelber, dass eine auf dein Okay wartet.
- **Updates kommen von selbst.** Das Handy lädt KI-Hub vom PC. Ändert sich dort etwas, lädt sich die offene App neu, sobald du gerade nichts schreibst. Am PC steht im Reiter „Handy“, ob das Handy schon auf dem neuesten Stand ist.
- **Tailscale muss auf dem Handy an bleiben.** Ist es aus, sagt dir KI-Hub, dass es den PC nicht findet. Auf dem iPhone bleibt es so von selbst an: in der App Tailscale oben rechts auf dein Profilbild tippen, dann auf **VPN On Demand**, es einschalten und bei Wi-Fi und Cellular **Always** wählen.

**Bedienen:**
- **Nach rechts wischen** öffnet das Menü mit deinen Chats, nach links wischen schließt es. Bei Android geht überall auch die Zurück-Geste.
- **＋** neben dem Eingabefeld: Kamera, Fotos, Dateien, Im Web suchen, Bild malen, Skills und Werkzeuge.
- **Die drei Punkte** neben einem Chat: anheften, umbenennen, teilen, löschen.
- **Teilen:** Antworten, Bilder, Artefakte und ganze Chats gehen über das normale Teilen-Menü an andere Apps oder in deine Dateien.
- **Eigene Nachricht antippen:** kopieren oder bearbeiten.
- **Sprechen:** Der Knopf mit der Welle geht auch hier. Auf dem iPhone erlaubt Apple die Spracherkennung in Apps vom Startbildschirm nicht immer. Dann hilft das Mikrofon der Tastatur.
- **Nur am PC gehen:** KIs anmelden und Keys eintragen, Dateien im Ordner zeigen und weitere Handys verbinden.

**Sicherheit:**
- KI-Hub steht nie offen im Internet. Erreichen können ihn nur Geräte in deinem eigenen Tailscale-Konto, und jedes Handy muss zusätzlich einmal mit einem Code vom PC verbunden werden. Der Code gilt zehn Minuten und nur einmal.
- Die Verbindung ist verschlüsselt. Deine Chats, Bilder und Keys bleiben auf dem PC, das Handy speichert sie nicht.
- **Handy verloren?** Am PC im Reiter „Handy“ auf **Entfernen** klicken, dann kommt es nicht mehr hinein. Nimm es auch in deinem Tailscale-Konto heraus.
- Damit die Adresse sicher ist, steht der Name deines PCs aus Tailscale in einem öffentlichen Verzeichnis für Zertifikate. Vorher bietet dir KI-Hub an, ihn neutral „ki-hub“ zu nennen.
- **Ausschalten:** Reiter „Handy“, dann **Ausschalten**. Danach endet KI-Hub wieder mit dem Fenster.

## Automatische KI-Wahl
Oben links steht standardmäßig **Automatisch**. Bei jeder Nachricht schätzt die App zuerst ein, wie aufwendig sie ist:

| Aufwand | Beispiele | Wer antwortet |
|---|---|---|
| Leicht | Smalltalk, kurze Fragen, schnelle Fakten | schnellste Gratis-KI (Groq) |
| Mittel | Erklärungen, Texte, kleiner Code | beste Gratis-KI dafür (Gemini, für Texte Mistral) |
| Schwer | großer Code, Analysen, lange Texte | dein Abo (Claude, bei Wissen und Mathe ChatGPT) |
| Aktuelles | Preise, Wetter, Nachrichten, neue Versionen | die App sucht zuerst gratis im Web, dann antwortet die passende KI |
| Bilder | „Mal mir …“, Thumbnail, Poster | ChatGPT malt mit deinem Abo |
| Deine Projekte | „Wie läuft mein Blender-Projekt?“, „Mach dort weiter“ | Claude sieht in Claude Code nach oder arbeitet dort weiter (siehe unten) |

- Über jeder Antwort siehst du, welche KI gewählt wurde und warum.
- Klappt eine KI nicht (z. B. Gratis-Limit erreicht), übernimmt automatisch die nächstbeste. Eine KI mit Problem lässt „Automatisch“ eine Weile aus; in der KI-Zentrale steht dann „Problem“ mit dem Grund.
- **Bricht eine Antwort mittendrin ab**, schreibt die nächstbeste KI sie zu Ende. Sie macht ab dem letzten ganzen Satz weiter; ein halber Satz verschwindet dabei kurz. Über der Antwort steht dann z. B. „Gemini brach ab, Groq schrieb weiter“. Das gilt für normale Antworten. Hat Claude schon mit Werkzeugen gearbeitet oder Dateien erstellt, bleibt die halbe Antwort stehen, weil eine andere KI diese Arbeit nicht fortsetzen kann.
- Du kannst oben links auch eine feste KI wählen oder den **KI-Rat** (siehe unten).
- Wie oft „Automatisch“ eine KI nimmt, stellst du in der **KI-Zentrale** mit „Einsatz“ ein (siehe unten).
- Die Einschätzung macht eine schnelle Gratis-KI. Ist keine eingerichtet, schätzt die App selbst nach Faustregeln.

- Unter vielen Antworten stehen bis zu drei **Vorschläge** zum Weiterfragen. Ein Klick schickt den Vorschlag ab.
- **Startseite:** Die vier Ideen passen zu dem, was im Gedächtnis steht. Einmal am Tag denkt sich eine Gratis-KI neue aus. „Andere Ideen“ zeigt die nächsten vier.

## KI-Rat: alle KIs zusammen fragen
- **Einschalten:** oben links **KI-Rat** wählen. Darunter klickst du an, wer im Rat sitzt (mindestens zwei KIs).
- Alle KIs bekommen deine Frage gleichzeitig, und du siehst sie nebeneinander schreiben. Danach macht die stärkste daraus **eine gemeinsame Antwort**. Oben steht, ob sie sich einig, teils einig oder uneinig waren und worin.
- **Klick auf eine Karte** zeigt die ganze Antwort dieser KI. Gefällt sie dir besser, nimm **Diese Antwort nehmen**. Mit „Zurück zur gemeinsamen“ geht es wieder zurück.
- **Jetzt zusammenfassen** wartet nicht länger auf die langsamen KIs. Mistral braucht meist am längsten.
- Der Rat lohnt sich für wichtige Fragen und Entscheidungen. Eine kurze Antwort dauert rund 15 bis 30 Sekunden, eine lange auch mehr, und sie nutzt auch deine Abos und Geminis Wochenlimit. „Automatisch“ nimmt den Rat darum nie von allein.
- Eine fertige Antwort kannst du mit **Andere KI › KI-Rat** noch einmal vom ganzen Rat beantworten lassen.

## Websuche mit Quellen
- Fragst du nach etwas Aktuellem, sucht die App von allein im Web. Mit dem Knopf **Web** im Eingabefeld sucht sie auf jeden Fall. Bei Ollama sucht sie nur mit diesem Knopf.
- Über der Antwort stehen die Quellen als Karten. Die kleinen Zahlen im Text zeigen, was aus welcher Quelle stammt; ein Klick öffnet die Seite.
- Die Suche läuft gratis über Groq, egal welche KI danach antwortet. Ist Groq gerade am Limit, suchen Claude oder ChatGPT selbst (über dein Abo).
- KIs können Quellen falsch verstehen. Schau bei wichtigen Angaben selbst nach.

## Bilder malen
- Schreib einfach „Mal mir …“ oder klick auf **Bild**. Dort wählst du auch das Format: Quadrat, Quer (z. B. YouTube-Thumbnail) oder Hoch (z. B. TikTok).
- Es malt immer ChatGPT, mit deinem ChatGPT-Abo. Ein Bild dauert etwa eine halbe bis eine ganze Minute und zählt zu deinem ChatGPT-Limit. Bis zu vier Bilder auf einmal gehen auch („Mal mir drei Varianten …“).
- **Klick auf das Bild** zeigt es groß. Dort kannst du es ändern lassen, kopieren, im passenden Programm öffnen oder im Ordner zeigen.
- **Ändern:** „Etwas daran ändern …“ hängt das Bild an die nächste Nachricht. Schreib dazu, was anders werden soll. Mit einem eigenen angehängten Foto geht das auch.
- Die Bilder liegen als PNG im Ordner des Chats unter `Dateien` und in der Bibliothek.

## Sprechen: mit den KIs reden
- Der Knopf mit der **Welle** neben „Senden“ öffnet den Sprachmodus. Sprich einfach los; machst du eine kurze Pause, kommt die Antwort, und die App liest sie dir vor. Danach hört sie wieder zu.
- In der Mitte siehst du eine Welle. Sie schlägt aus, wenn du sprichst, und bekommt die Farbe der KI, die dir antwortet. **Tippen auf die Welle** unterbricht die Antwort oder schickt deine Frage sofort ab. **Pause** schaltet das Mikrofon aus. Esc, ✕ oder „Stopp“ sagen beendet das Gespräch. Alles steht danach normal im Chat.
- Beim ersten Mal fragt das Fenster nach dem Mikrofon. Hast du es aus Versehen gesperrt, erlaubst du es über das Symbol oben im Fenster.
- Aus Sprache Text macht die Spracherkennung von Microsoft Edge. Sie braucht Internet, und deine Stimme geht dafür an Microsoft. KI-Hub selbst nimmt nichts auf.

## Dateien, Bilder, Ton und Video
- **Anhängen:** Klick auf die Büroklammer unten im Eingabefeld, zieh Dateien ins Fenster oder füge ein Bild mit Strg+V ein. Pro Nachricht gehen bis zu 20 Dateien. Du kannst auch nur Dateien ohne Text schicken.
- **Was geht:** Bilder, PDFs, Ton, Video, Word, Excel, PowerPoint (auch LibreOffice) sowie Text- und Code-Dateien.
- **Wer was lesen kann:**
  - Bilder: Claude, ChatGPT, Groq, Gemini (mit Gratis-Key) und manche Ollama-Modelle.
  - PDFs: Claude, und Gemini mit Gratis-Key.
  - Ton und Video: nur Gemini, und nur mit Gratis-Key (siehe „Gemini“ unten).
  - Office- und Textdateien: liest die App selbst aus, damit geht jede KI.
- „Automatisch“ nimmt nur KIs, die deine Dateien auch lesen können. Bei Ton und Video schreibt Groq zusätzlich auf, was gesagt wird, außer Ollama ist gewählt.
- **Ansehen:** Ein Klick auf eine Datei im Chat öffnet sie rechts in der Vorschau. Von dort kannst du sie im passenden Programm öffnen oder im Ordner zeigen.
- Alle Dateien bleiben lokal im Ordner `Dateien\Uploads`.

## Skills und Werkzeuge (über Claude)
- **Skill wählen:** Klick auf **Skills** oder tipp `/` ins Eingabefeld. Dann siehst du deine Claude-Code-Skills (z. B. dataviz, pdf, docx). Wähl einen aus und schreib deine Aufgabe dazu. Kurz geht auch `/name Aufgabe`.
- **Mit Werkzeugen arbeiten** (ganz oben in der Liste): Claude darf dann Dateien erstellen, Befehle ausführen und im Web suchen. Bei „Automatisch“ merkt die App oft selbst, dass eine Aufgabe Werkzeuge braucht (z. B. „Erstelle eine Datei …“).
- Skills und Werkzeuge laufen immer über Claude, also über dein Abo.
- **Arbeitsordner:** Jeder Chat bekommt einen eigenen Ordner `Dateien\<Datum> <Chat-Titel>`. Darin darf Claude ohne Nachfrage Dateien anlegen und ändern. Neue Dateien erscheinen als Karten unter der Antwort.
- **Freigaben:** Bevor Claude einen Befehl ausführt oder außerhalb seines Ordners etwas liest oder ändert, erscheint eine Karte mit drei Knöpfen:
  - **Erlauben**
  - **In diesem Chat immer erlauben** (gilt, bis du die App schließt)
  - **Ablehnen**

  Bei der Arbeit an einem Projekt aus Claude Code gibt es dazu **Diesem Projekt vertrauen** (siehe [Projekte aus Claude Code](#projekte-aus-claude-code-nachsehen-und-weitermachen)).

  Solange eine Freigabe wartet, steht im Fenstertitel „● Freigabe nötig“. Ohne Antwort gilt sie nach 15 Minuten als abgelehnt.
- **Ohne Nachfrage** darf Claude: Skills benutzen, im Web suchen, Helfer starten und Dateien im Ordner `Dateien` und in deinen Skills lesen.
- Ein Klick auf „… Arbeitsschritte“ zeigt, was Claude gemacht hat. Der Stopp-Knopf bricht alles sofort ab.
- Claude bekommt in KI-Hub keine Verbindungen zu anderen Diensten (z. B. Social Media), nur die Werkzeuge oben.

## Projekte aus Claude Code: nachsehen und weitermachen
KI-Hub weiß, woran du in Claude Code arbeitest. Du kannst nach dem Stand fragen und Claude von hier aus weiterarbeiten lassen.

**Nachsehen:** Frag zum Beispiel „Wie läuft mein Blender-Projekt?“, „Ist der Render schon fertig?“ oder „Schau in Claude Code nach“. Mit `Strg+K` → **Stand meiner Projekte in Claude Code** geht es ohne Tippen.
- Zu jedem Projekt kommt eine Karte: läuft es gerade, wartet es auf dich oder ruht es, und wie viele Schritte sind fertig? Hat eine Karte oben rechts einen Pfeil, öffnet ein Klick den Chat in der Claude-App.
- Claude darf dabei im Projektordner nur lesen, nichts ändern.

**Weitermachen:** Sag zum Beispiel „Mach bei meinem Blender-Projekt weiter“ oder „Mach im Weltraumhasen-Projekt den Hut rot“. Claude weiß, was in Claude Code zuletzt geschah, und arbeitet direkt im Projektordner. Passt deine Bitte auf mehrere Projekte, fragt KI-Hub zuerst, welches du meinst. Danach reicht im selben Chat „Mach dort weiter“.

Jeden Teil macht die KI, die ihn am besten kann. Das stärkste Modell kommt nur dran, wenn es wirklich nötig ist:

| Aufgabe | Wer |
|---|---|
| 3D-Modelle, Rigs, Animationen, Kamera, Licht, schwieriger Code | Claude Opus 5.6 |
| Kleine Änderungen, einfache Teile, Nachsehen | Claude Sonnet 5.6 |
| Texturen, Hintergründe und Vorlagen malen | ChatGPT |
| Videos ansehen und Ton anhören | Gemini (nur mit Gratis-Key) |

- **Arbeitsplan:** Bei größeren Aufträgen siehst du live, welche Teile es gibt, wer sie macht und was schon fertig ist.
- **Freigaben:** Dateien im Projektordner liest und ändert Claude ohne Nachfrage. Befehle, die etwas ausführen (zum Beispiel ein Rendern), und alles, was an eine andere KI gehen soll, musst du zuerst erlauben. Du siehst vorher genau, was passiert und was hingeht. Harmlose Befehle, etwa Dateien im Projektordner auflisten, laufen ohne Rückfrage.
- **Diesem Projekt vertrauen:** Mit diesem Knopf auf der Freigabe-Karte laufen Befehle in diesem einen Projekt ohne Nachfrage, auch in neuen Chats und nach einem Neustart. Das passt zum Beispiel fürs Rendern und für Prüfskripte.
  - **Fragt weiterhin:** wenn KI-Hub erkennt, dass ein Befehl löscht, installiert, ins Internet geht, in Windows eingreift oder den Projektordner verlässt. Auch Aufträge an andere KIs fragt es weiter ab.
  - **Risiko:** Du siehst die Befehle vorher nicht, und KI-Hub erkennt nicht jeden gefährlichen Befehl, zum Beispiel wenn er in einem Skript steckt. Schalte es nur bei Projekten ein, von denen du eine Kopie hast oder die du verschmerzen kannst.
  - **Ausschalten:** **KI-Zentrale** → **Automatisch** → **Vertraute Projekte**.
- **Sicherung:** Bevor Claude eine Datei ändert, legt KI-Hub die alte Fassung in `Dateien\Projekt-Sicherungen` ab. Unter der Antwort öffnet das Ordner-Symbol diese Kopien. Was ein Befehl selbst überschreibt, ist nicht dabei; Claude soll davon vorher eine Kopie machen.
- **Nie doppelt:** Arbeitet Claude Code gerade selbst an dem Projekt, fängt KI-Hub dort nicht an. Sonst würden sich beide die Dateien überschreiben.
- **Stoppen:** Der Stopp-Knopf beendet nach wenigen Sekunden auch einen laufenden Befehl, zum Beispiel ein Rendern. Was schon geändert ist, bleibt. Mit **Mach dort weiter** geht es an derselben Stelle weiter.
- **Fenster offen lassen:** Schließt du KI-Hub, hört die Arbeit auf. Ein einzelner Befehl darf höchstens eine Stunde dauern. Ein langes 4K-Rendern startest du besser in Claude Code.
- **Was geschützt ist:** Dateien mit Zugangsdaten (`.env`, Schlüssel) bleiben zu. An KI-Hub selbst und in großen Sammelordnern wie „Dokumente“ arbeitet Claude von hier aus nicht.
- **Wer was sieht:** In deine Claude-Code-Chats schaut nur Claude. Die anderen KIs bekommen nur, was du freigibst, und was schon im selben KI-Hub-Chat steht.

## Artefakte: kleine Apps, Seiten und Diagramme
- Bittest du um eine kleine App, ein Spiel, eine Webseite, ein Diagramm oder eine Grafik, baut die KI ein **Artefakt**. Es erscheint als Karte im Chat und öffnet sich rechts in der Vorschau, schon während es entsteht.
- Es gibt diese Arten: HTML-Seite, React-App, SVG-Grafik, Diagramm (Mermaid), Dokument und Code.
- Oben in der Vorschau kannst du:
  - zwischen **Vorschau** und **Code** umschalten,
  - die Vorschau neu laden,
  - den Code kopieren,
  - das Artefakt herunterladen,
  - es **im eigenen Fenster** öffnen.
- **Versionen:** Sag einfach, was anders werden soll (z. B. „Mach es grün“). Dann entsteht Version 2. Mit ‹ › blätterst du zwischen den Versionen.
- **Fehler:** Hat ein Artefakt einen Fehler, steht er unten in der Vorschau. „Beheben lassen“ schickt ihn an die KI.
- Codeblöcke mit HTML, SVG, Mermaid oder React haben einen Knopf **Vorschau**.
- Die Breite der Vorschau änderst du am linken Rand. Ein Doppelklick dort stellt die Standardbreite wieder her. Esc oder ✕ schließt die Vorschau.
- **Sicherheit:** Artefakte laufen abgeschottet und kommen nicht an deine Chats, Dateien, Keys oder das Gedächtnis.
- React, Tailwind und Diagramme laden ihre Bausteine aus dem Internet. Dafür braucht es eine Verbindung.
- Jedes Artefakt landet außerdem in der **Bibliothek** (siehe unten).

## Bibliothek: alles, was die KIs gemacht haben
- **Öffnen:** links **Bibliothek** oder Strg+Umschalt+B. Die Zahl daneben sagt, wie viele Einträge es gibt.
- Hier sammeln sich automatisch die Artefakte aus allen Chats, die gemalten Bilder und die Dateien, die Claude erstellt hat, das Neueste zuerst. Apps, Seiten, Bilder und Diagramme zeigen eine echte kleine Vorschau, Dokumente und Code einen Ausschnitt.
- **Filter** oben: Apps, Bilder, Diagramme, Dokumente, Code, Dateien und Favoriten, jeweils mit Anzahl. Das Suchfeld durchsucht Titel, Chat-Namen und KI, bei Dokumenten und Code auch den Anfang des Inhalts.
- **Favoriten:** Klick auf den Stern einer Karte. Unter „Favoriten“ findest du sie schnell wieder.
- **Versionen:** Wurde ein Artefakt im selben Chat geändert, steht es nur einmal da, mit „2 Versionen“ usw. In der Vorschau blätterst du mit ‹ › zwischen den Versionen.
- Klick auf eine Karte öffnet das Artefakt rechts in der Vorschau, ein Bild in groß. Fährst du über eine Karte, erscheinen Knöpfe:
  - im eigenen Fenster öffnen,
  - herunterladen (bei Bildern und Dateien: im Ordner zeigen),
  - **im Chat zeigen**: springt zu der Antwort, in der es entstanden ist.
- Esc oder ✕ schließt die Bibliothek. Löschst du einen Chat, verschwinden auch seine Artefakte aus der Bibliothek.

## Chats: suchen, ordnen, nachbessern
- **Suchen:** Strg+K oder links **Suchen**. Die Suche findet Chats, Nachrichten und Artefakte; Groß- und Kleinschreibung ist egal. Enter öffnet den Treffer, im Chat sind die Fundstellen markiert. Ohne Suchwort zeigt sie deine letzten Chats und Befehle wie „Neuer Chat“, „Ein Bild malen lassen“ oder den KI-Rat. Tippst du z. B. „Winter“ oder „Abend“, kannst du damit die Landschaft im Hintergrund umstellen.
- **Namen:** Einem neuen Chat gibt eine Gratis-KI nach ein paar Sekunden einen kurzen, passenden Namen. Bei Ollama heißt er einfach wie dein erster Satz.
- **Ordnen:** Fährst du links über einen Chat, erscheinen drei Knöpfe:
  - **Anheften:** Der Chat bleibt oben unter „Angeheftet“.
  - **Umbenennen** (oder Doppelklick auf den Namen): Enter speichert, Esc bricht ab.
  - **Löschen:** zweimal klicken, damit nichts aus Versehen verschwindet.
- **Unter jeder Antwort** (bei der letzten immer, bei älteren, wenn du darüberfährst):
  - **Kopieren**
  - **Vorlesen:** liest die Antwort mit einer deutschen Stimme vor. Nochmal klicken stoppt.
  - **Neu erzeugen** (bei der letzten Antwort): Die Antwort wird ersetzt.
  - **Andere KI** (bei der letzten Antwort): wie Neu erzeugen, aber du wählst, welche KI es versucht.
- **Frage bearbeiten:** Unter deiner letzten Frage steht **Bearbeiten**. Text ändern, Enter drücken, und die Antwort entsteht neu.
- **Diktieren:** Das Mikrofon im Eingabefeld schreibt mit, was du sagst. Beim ersten Mal fragt das Fenster nach dem Mikrofon. Die Spracherkennung von Edge braucht Internet.
- **Speichern:** Der Pfeil-Knopf oben rechts speichert den ganzen Chat als Markdown-Datei in deinen Downloads, Artefakte als Code.

## Aussehen und Animationen
- **Die Blockwelt:** Hinter der ganzen App liegt eine lebendige Landschaft aus Blöcken, mit See, Hütte, Wald, Bergen und Polarlicht. Sie folgt der echten Uhrzeit und Jahreszeit: Abends gehen in der Hütte die Lichter an, im Winter liegt Schnee.
- **Selbst einstellen:** Der Knopf mit dem **Berg** oben rechts öffnet das Menü „Aussehen“. Dort wählst du eine feste Tageszeit (Morgen, Tag, Abend, Nacht) und eine feste Jahreszeit. „Auto“ folgt wieder der echten Zeit. Es geht auch mit Strg+K: z. B. „Winter“ tippen, Enter.
- **Ruhiger Hintergrund** (im selben Menü): Die Welt steht still. Das spart Akku und Leistung, z. B. während Blender rendert.
- **Im Chat** fährt die Kamera nach oben, und die Welt wird dunkel und unscharf, damit du gut lesen kannst. Das Polarlicht bekommt die Farbe der KI, die gerade antwortet. In der **Bibliothek** schwenkt die Kamera zur Hütte.
- **Farben:** Jede KI hat einen kleinen Würfel in ihrer Farbe, z. B. Blau für Gemini und Orange für Claude. Du findest ihn überall wieder, wo sie vorkommt.
- **Vorspann:** Beim Öffnen des Fensters läuft über dem See ein kurzer Zeitraffer bis zur Tageszeit von jetzt. Ein Klick oder eine Taste überspringt ihn. Er kommt einmal pro Fenster, beim Neuladen (F5) nicht.
- Deine Nachricht fliegt vom Eingabefeld in den Chat. Merkt sich eine KI etwas, fliegt ein Lichtpunkt ins Gedächtnis.
- **Schmales Fenster:** Ist zu wenig Platz, verschwindet die linke Spalte. Der Menü-Knopf oben links holt sie hervor. Ist es so schmal wie ein Handy, sieht KI-Hub auch so aus.
- **Leistung:** Der Hintergrund läuft über die Grafikkarte. Am Akku und wenn das Fenster nicht im Vordergrund ist, zeichnet er weniger Bilder pro Sekunde. Hat der PC sehr viel zu tun, wird die Landschaft gröber und danach von selbst wieder scharf. Ohne passende Grafik erscheint ein einfacher Himmel.
- Hast du in Windows **Animationseffekte** ausgeschaltet (Einstellungen › Barrierefreiheit › Visuelle Effekte), bleibt alles ruhig: kein Vorspann, keine Bewegung.

## So funktioniert das Gedächtnis
- Jede KI bekommt vor jeder Antwort alles, was im Gedächtnis steht (rechte Spalte).
- Lernt eine KI etwas Wichtiges über dich, merkt sie es sich selbst ("Gemerkt: …"). Danach wissen es **alle** KIs.
- Du kannst selbst Einträge hinzufügen oder mit ✕ löschen. Gelöschtes kommt nicht von allein zurück.
- Du kannst mitten im Chat die KI wechseln. Die neue KI sieht den ganzen Verlauf.
- Alles liegt nur lokal auf deinem PC in `gedaechtnis.db`.

### Wissen aus Claude Code und Codex
Der Knopf ↻ oben in der Gedächtnis-Spalte holt, was **Claude Code** und **Codex** über dich wissen. Das erste Mal startest du selbst. Danach schaut die App beim Start (und höchstens alle 10 Minuten) von allein, ob es dort etwas Neues gibt.

- **Gelesen wird:** die Notizen, die sich Claude Code über dich gemacht hat, die Erinnerungen von Codex (falls eingeschaltet) und deine eigenen Nachrichten in beiden. Antworten der KIs und die automatischen Prüf-Chats von Codex werden dafür nicht gelesen. (Nur wenn du nach einem Projekt fragst, liest Claude auch, was Claude Code dort zuletzt geschrieben hat, siehe „Projekte aus Claude Code“.)
- **Wer liest:** Claude liest nur die Claude-Code-Daten, ChatGPT nur die Codex-Daten. Vorher werden Keys, Tokens und E-Mail-Adressen entfernt.
- **Was ins Gedächtnis kommt:** nur kurze Fakten (z. B. „Lernt gerade Gitarre“), markiert mit „Claude Code“ oder „Codex“. Schon Gelesenes wird nicht nochmal gelesen.

## Anmelden: Konto statt Key
Öffne die **KI-Zentrale** (unten links). Bei jeder KI steht, wie sie angemeldet ist. Wo der Anbieter es erlaubt, meldest du dich mit deinem Konto an und brauchst keinen Key.

| KI | So meldest du dich an | Hinweis |
|---|---|---|
| Claude | mit deinem Claude-Konto | dein Abo, über das Programm `claude` |
| ChatGPT | mit deinem ChatGPT-Konto | dein Abo, über die Codex-CLI |
| Mistral | mit deinem Mistral-Konto | gratis über Mistral Vibe, siehe unten |
| OpenRouter | mit deinem OpenRouter-Konto im Browser | gratis, nutzt automatisch Gratis-Modelle |
| Gemini | mit deinem Google-Konto | gratis über Googles Programm Antigravity, siehe unten |
| Groq | Gratis-Key von https://console.groq.com/keys | gratis mit Limit, sehr schnell |
| Ollama | keine Anmeldung, nur einmal ein Modell laden | gratis, läuft auf deinem PC, siehe unten |

- **Claude und ChatGPT:** Steht dort „Angemeldet mit …“, ist alles bereit. **Neu anmelden** öffnet das Anmeldefenster des Programms, z. B. für ein anderes Konto. Dort anmelden, KI-Hub merkt es von selbst.
- **OpenRouter:** **Mit OpenRouter anmelden** öffnet deinen Browser. Dort anmelden und „Authorize“ klicken. KI-Hub holt sich den Zugang selbst, du kopierst nichts. **Abmelden** (zweimal klicken) entfernt den Zugang aus KI-Hub; ganz löschen kannst du ihn bei OpenRouter unter „Keys“. Ein eigener Key geht weiterhin über „Lieber einen eigenen Key einfügen“.
- **Groq** bietet keine Anmeldung mit Konto an, nur Gratis-Keys: Link „Gratis-Key holen“, Key kopieren, einfügen, Speichern. Die App testet einen neuen Key sofort.

Je mehr KIs eingerichtet sind, desto besser kann „Automatisch“ wählen. Keys und der OpenRouter-Zugang liegen nur in `config.json` auf deinem PC. Gib diese Datei nicht weiter.

### Mistral (gratis über Mistral Vibe)
Mistrals Gratis-Konto enthält die API nicht mehr (Stand Dezember 2026), wohl aber ein Monatsguthaben (zurzeit 10 $) für Mistrals Programm **Vibe**. KI-Hub lässt Mistral deshalb über Vibe antworten. Wie du Vibe installierst, steht in der `README.md`; deine Anmeldung bei Mistral liegt im Ordner `vibe-home`.
- **Einmal anmelden:** KI-Zentrale → bei Mistral **Anmelden**. Es öffnet sich ein Fenster: Enter drücken, „Mistral AI“ wählen, dann „Launch browser“ und im Browser bei Mistral anmelden. Ist das Fenster zu, prüft KI-Hub Mistral gleich selbst.
- **Modell:** Im Gratis-Plan sind zurzeit **Mistral Medium 3.5** (Standard) und **Mistral 5 Nano** enthalten. Die anderen Modelle in der Liste brauchen einen höheren Mistral-Plan; wählst du trotzdem eins, sagt KI-Hub dir das und nennt die Gratis-Modelle.
- **Denkstärke:** Bei Mistral Medium 3.5 antwortet *Aus* schneller, *Hoch* denkt vorher nach. Mistral 5 Nano kennt Niedrig, Hoch und Max.
- **Langsamer als die anderen:** Eine Antwort dauert rund 12 bis 18 Sekunden, weil Vibe jedes Mal neu startet, und sie erscheint am Stück statt Wort für Wort. „Automatisch“ nimmt Mistral darum eher für Texte als für schnelle Fragen.
- **Sicher eingestellt:** Vibe ist eigentlich ein Programmier-Werkzeug. In KI-Hub darf es nur antworten: keine Befehle, kein Zugriff auf deine Dateien, kein Web, keine Erweiterungen, keine Telemetrie.
- **Guthaben:** Wie viel vom Monatsguthaben verbraucht ist, steht in der KI-Zentrale bei Mistral und im Reiter „Nutzung“ unter den Limits. KI-Hub liest das mit einem Mistral-API-Key aus `config.json`, falls dort einer steht (nur lesen). Eine kurze Nachricht kostet rund 0,1 % des Guthabens, weil Vibe jeder Nachricht eigene Anweisungen mitschickt. Das reicht für grob 1000 Nachrichten im Monat; lange Chats brauchen mehr. Ist das Guthaben aufgebraucht, lässt „Automatisch“ Mistral bis zum nächsten Monat aus.
- **Abmelden:** den Ordner `vibe-home` löschen. Den Schlüssel, den Vibe in der Windows-Anmeldeinformationsverwaltung abgelegt hat, entfernst du dort (Einträge mit „ai.mistral.vibe“).

### Gemini (gratis über Google Antigravity)
Gemini antwortet über Googles Programm **Antigravity** und dein Google-Konto, ganz ohne Key, sobald das Programm installiert ist (siehe `README.md`). Ohne Antigravity antwortet Gemini über einen Gratis-Key.
- **Modelle:** Gemini Helium (Standard) und Gemini 4 Hydrogen, je mit vier Denkstärken.
- **Kleines Wochenlimit:** Google gibt Gratis-Konten nur ein kleines Kontingent pro Woche. Wie viel verbraucht ist, steht in der KI-Zentrale bei Gemini und im Reiter „Nutzung“. Ist es aufgebraucht, antworten die anderen KIs. Bezahlte Guthaben von Google benutzt KI-Hub nie.
- **Nur Text:** Für Bilder, PDFs, Ton und Video braucht Gemini zusätzlich einen Gratis-Key: in der KI-Zentrale bei Gemini „Zusätzlich einen Gratis-Key einfügen“ (https://aistudio.google.com/apikey). Ist einer gespeichert, springt er auch ein, wenn das Wochenlimit leer ist.
- **Risiko:** Googles Bedingungen erlauben eigene Oberflächen für Antigravity, verbieten aber, die Anmeldung außerhalb von Googles Programm zu benutzen. KI-Hub startet nur Googles Programm. Ob das so in Ordnung ist, entscheidet trotzdem Google. Im schlimmsten Fall sperrt Google deinen Zugang zu Antigravity. Willst du das nicht riskieren, lass Antigravity weg: KI-Hub schließen und den Ordner `agy` löschen oder das Programm deinstallieren. Danach läuft Gemini nur noch über einen Gratis-Key.
- **Datenschutz:** Google darf Gratis-Chats zum Verbessern der Modelle nutzen, und Menschen können sie dabei lesen. Schreib dort also nichts Heikles. Abschalten kannst du das in der Antigravity-App unter Einstellungen › Account („Enable Telemetry“).
- **Aufgeräumt:** KI-Hub löscht jede Unterhaltung nach der Antwort wieder aus Antigravity. KI-Hub benutzt dieselbe Anmeldung wie deine Antigravity-App. Meldest du dich dort ab, ist auch Gemini hier abgemeldet.

### Ollama (läuft auf deinem PC)
Installier Ollama (siehe `README.md`) und klick in der KI-Zentrale bei Ollama auf **Laden**, zum Beispiel beim Modell **Qwen 3.5 klein**. Danach wählst du oben links **Ollama** aus und schreibst los. Das ist gratis, ohne Limit und ohne Internet, und deine Nachrichten verlassen den PC dabei nicht.
- **Was du erwarten kannst:** Ein kleines Modell auf dem eigenen PC ist langsamer und schwächer als die anderen KIs. Im Test kam der Anfang der Antwort nach rund 15 Sekunden, eine kurze Antwort war nach einer knappen halben Minute fertig (ohne Grafikkarte, auf einem gut ausgelasteten PC). Bilder kann es auch lesen. Es macht aber öfter Fehler, auch im Deutschen. Nimm für Wichtiges lieber eine andere KI.
- **Was auf deinem PC bleibt:** Ist Ollama oben links fest gewählt, bekommt keine andere KI deine Nachrichten zu sehen. Läuft Ollama gerade nicht, springt auch keine andere ein. Drückst du selbst auf **Web**, **Bild** oder **Skills**, geht die Nachricht an die KI, die das macht. Zwei Dinge musst du wissen: Was sich Ollama über dich merkt, steht im gemeinsamen Gedächtnis, und das bekommen auch die anderen KIs. Und wechselst du in einem Chat zu einer anderen KI, sieht sie den ganzen Verlauf.
- **Läuft Ollama einmal nicht**, steht in der KI-Zentrale bei Ollama der Knopf **Starten**. Beim ersten Mal nach dem Hochfahren kann das eine Minute dauern.
- **Andere Modelle:** In der KI-Zentrale bei Ollama auf **Laden** klicken. Der Balken zeigt, wie lange es noch dauert; abbrechen geht jederzeit. Größere Modelle antworten besser, aber langsamer. Ein anderes Modell von https://ollama.com lädst du, indem du seinen Namen einträgst.
- **Wechseln und löschen:** Hast du mehrere Modelle, klickst du das an, das antworten soll. Der Papierkorb (zweimal klicken) gibt den Platz wieder frei.

## Deine Abos
- **Claude (Pro/Max):** läuft über das installierte Programm `claude`, das mit deinem Abo angemeldet ist.
- **ChatGPT (Plus/Pro):** läuft über die offizielle Codex-CLI von OpenAI (installiert mit `winget install OpenAI.Codex`). Sie nutzt dieselbe Anmeldung wie deine Codex-App; meldest du dich dort ab, melde dich dort einfach wieder an.
  ChatGPT schreibt Wort für Wort mit und malt die Bilder. Beides zählt zu deinem Limit (5 Stunden und Woche), das unter „Nutzung“ steht. KI-Hub-Chats erscheinen nicht in deiner Codex-App, und deine Codex-Plugins werden dafür nicht gestartet.

## KI-Zentrale: Modell, Denkstärke, Einsatz und Nutzung
Öffnen: unten links **KI-Zentrale** oder oben im KI-Menü „KIs einrichten“ bzw. „Nutzung“.

**Reiter „KIs“:** Links stehen alle KIs mit ihrem Zustand. Klickst du eine an, siehst du rechts alles zu ihr: Zugang, Modell, Denkstärke, Einsatz und Nutzung. **Automatisch** ganz oben erklärt, wie KI-Hub auswählt.
- **Modell:** Klick auf das Modellfeld zeigt die Liste, die der Anbieter gerade anbietet (bei Claude und ChatGPT die Modelle deines Abos). Tippen filtert, Pfeiltasten und Enter wählen aus. Steht ein Modell nicht in der Liste, tippst du den genauen Namen ein und wählst „… verwenden“. „Standard“ ist das Modell, das die App von sich aus nimmt. Nach dem Speichern testet die App ein neues Modell sofort; nicht jedes Modell ist im Gratis-Plan frei.
- **Denkstärke:** „Standard“ lässt das Modell selbst entscheiden. Die Balken stellen ein, wie gründlich es nachdenkt: weniger = schneller, mehr = gründlicher, aber langsamer und bei den Abos mehr vom Limit. Welche Stufen es gibt, hängt von der KI und vom Modell ab. Kann ein Gratis-Modell damit nichts anfangen, lässt die App die Einstellung für dieses Modell weg.
- **Einsatz:** wie oft „Automatisch“ die KI nimmt. *Aus* = nie (direkt wählen geht weiter), *Sparsam* = nur, wenn keine andere passt, *Normal* = nach Aufwand, Gratis zuerst, *Bevorzugt* = zuerst, wenn sie die Aufgabe kann.

**Reiter „Handy“:** KI-Hub aufs Handy holen, verbundene Geräte ansehen oder entfernen (siehe „KI-Hub auf dem Handy“).

**Reiter „Nutzung“:** wie viele Antworten jede KI gegeben hat, der Verlauf, wie viel gratis beantwortet wurde, Tokens, Ausfälle und die Limits, die die Anbieter melden: bei Claude und ChatGPT das Abo-Limit (5 Stunden und Woche), bei Gemini das Wochenlimit, bei Groq das Tageslimit, bei Mistral das Vibe-Guthaben des Monats. Zeitraum oben wählen (Heute, 7 Tage, 30 Tage, Gesamt). „Als Tabelle“ zeigt alle Zahlen. Tokens mit ≈ sind geschätzt (rund 4 Zeichen pro Token), wo ein Anbieter keine Zahlen meldet. Antworten aus der Zeit vor der Zählung sind aus dem Chatverlauf geschätzt.

## Tastenkürzel
| Taste | Was passiert |
|---|---|
| Enter | senden |
| Umschalt+Enter | neue Zeile |
| / | Skill wählen |
| Strg+K | suchen |
| Strg+Umschalt+O | neuer Chat |
| Strg+Umschalt+B | Bibliothek |
| ↑ ↓ | in der KI-Auswahl, der Suche und der Chatliste nach oben und unten |
| ← → | in der Großansicht zum nächsten Bild |
| Tab | zum nächsten Knopf; die ganze App geht auch ohne Maus |
| Esc | Menü, Vorschau, Bibliothek, Großansicht oder Sprachmodus schließen |

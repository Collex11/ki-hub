# KI-Hub

**Alle deine KIs in einem Fenster, mit einem gemeinsamen Gedächtnis.**

KI-Hub ist eine Chat-App für Windows. Du schreibst, und die passende KI antwortet: eine kostenlose bei kleinen Fragen, dein Claude- oder ChatGPT-Abo bei großen. Merkt sich eine KI etwas über dich, wissen es danach alle.

![Startseite von KI-Hub: verschneite Blocklandschaft bei Nacht mit Hütte, See und Polarlicht](bilder/start.jpg)

> **In English:** KI-Hub is a Windows desktop chat app that puts Gemini, Groq, Mistral, OpenRouter, Ollama, Claude Code and Codex (ChatGPT) into one window, with one shared memory stored on your PC. It picks a suitable AI for every message, free ones first. It also runs on your phone as a home screen app, over your own private Tailscale network. It consists of one Python file and one HTML page, without a framework or build step. The interface and the docs are in German.

## Das kann KI-Hub

- **Automatische Wahl:** Eine schnelle Gratis-KI schätzt ein, wie schwer deine Nachricht ist, dann antwortet die passende KI. Fällt eine aus, übernimmt die nächste.
- **Gemeinsames Gedächtnis:** kurze Fakten über dich, die jede KI vor ihrer Antwort bekommt. Du siehst sie alle und kannst jeden löschen.
- **KI-Rat:** Mehrere KIs beantworten dieselbe Frage, und die stärkste macht daraus eine gemeinsame Antwort.
- **Websuche mit Quellen, Bilder malen und Sprechen**, dazu Dateien aller Art: Bilder, PDFs, Ton, Video und Office.
- **Artefakte und Bibliothek:** kleine Apps, Seiten und Diagramme mit Vorschau und Versionen.
- **Projekte aus Claude Code:** nach dem Stand fragen oder daran weiterarbeiten lassen, mit Arbeitsplan, Freigaben und Sicherungskopien.
- **KI-Zentrale:** Anmeldung, Modell, Denkstärke und Verbrauch jeder KI an einem Ort.
- **Auf dem Handy:** als App auf dem Startbildschirm von iPhone oder Android, mit denselben Chats. Das Handy erreicht deinen PC über dein eigenes, privates Netz.
- **Blockwelt:** Die Landschaft im Hintergrund folgt der echten Uhrzeit und Jahreszeit.

Wie alles genau funktioniert, steht in der [Anleitung](ANLEITUNG.md).

**Der KI-Rat:** fünf KIs, eine Antwort

![Der KI-Rat hat eine Frage beantwortet: fünf KIs, darüber steht, dass sie sich teils einig sind](bilder/ki-rat.jpg)

**Arbeit an einem Projekt:** Jeden Teil macht die passende KI, und vor einem Befehl fragt Claude

![Claude arbeitet an einem Blender-Projekt: Arbeitsplan mit drei von vier fertigen Teilen und eine Freigabe-Karte](bilder/projekt.jpg)

**Auf dem Handy:** dieselben Chats, als App auf dem Startbildschirm

![Vier Ansichten von KI-Hub auf dem Handy: Startseite, Menü mit Chats, eine Antwort vom KI-Rat und eine Freigabe bei der Arbeit an einem Projekt](bilder/handy.jpg)

## Installieren

Du brauchst Windows (getestet mit Windows 11) und **Python 3.12 oder neuer**. Der Browser Microsoft Edge zeigt das Fenster an, er ist bei Windows schon dabei.

1. Python installieren, falls es noch fehlt:

   ```powershell
   winget install Python.Python.3.12
   ```

2. KI-Hub holen, entweder mit Git oder oben über **Code › Download ZIP**:

   ```powershell
   git clone https://github.com/Collex11/ki-hub.git
   ```

3. Das ZIP entpacken, falls du es so geholt hast. Dann im Ordner von KI-Hub auf **`KI-Hub starten.bat`** doppelklicken.

Nimm einen Ordner, in den du schreiben darfst, also nicht „Programme“. KI-Hub speichert dort deine Chats und dein Gedächtnis.

Empfohlen, aber nicht nötig: Damit verkleinert KI-Hub große Bilder und bereitet Ton und Video für die KIs vor.

```powershell
python -m pip install pillow imageio-ffmpeg
```

## KIs einrichten

**Eine KI reicht für den Anfang.** Am schnellsten geht Groq: unten links **KI-Zentrale** öffnen, Gratis-Key holen, einfügen, speichern. Je mehr KIs dazukommen, desto besser kann KI-Hub wählen.

| KI | Was du brauchst | Kosten |
|---|---|---|
| Groq | Gratis-Key von [console.groq.com](https://console.groq.com/keys) | gratis mit Limit |
| Gemini | Gratis-Key von [aistudio.google.com](https://aistudio.google.com/apikey), oder dein Google-Konto über `winget install Google.AntigravityCLI` | gratis mit Limit |
| OpenRouter | Konto, Anmeldung im Browser | gratis, nimmt Gratis-Modelle |
| Mistral | Konto und Mistral Vibe (siehe unten) | gratis mit Monatsguthaben |
| Ollama | `winget install Ollama.Ollama`, danach in der KI-Zentrale ein Modell laden | gratis, läuft auf deinem PC |
| Claude | `winget install Anthropic.ClaudeCode`, dazu ein Claude-Abo oder ein API-Key | Abo oder nach Verbrauch |
| ChatGPT | `winget install OpenAI.Codex`, dazu ein ChatGPT-Konto | je nach Abo |

Nach dem Installieren eines Programms KI-Hub neu starten und in der KI-Zentrale bei der KI auf **Anmelden** klicken.

**Mistral Vibe** bekommt eine eigene Umgebung im Ordner von KI-Hub. Öffne dort ein Terminal:

```powershell
python -m venv vibe-cli
vibe-cli\Scripts\python -m pip install mistral-vibe==3.2.7
```

## Aufs Handy holen

Links in KI-Hub auf **Aufs Handy holen** klicken, die Seite führt durch alle Schritte. Du brauchst dafür [Tailscale](https://tailscale.com), ein Programm, das deine Geräte privat verbindet (für dich allein gratis), auf dem PC und auf dem Handy:

```powershell
winget install Tailscale.Tailscale
```

Der PC muss an sein, wenn du KI-Hub am Handy benutzt. Auf einem echten iPhone läuft die App schon, mit Android ist sie bisher nur am PC nachgestellt. Mehr dazu in der [Anleitung](ANLEITUNG.md#ki-hub-auf-dem-handy).

## Was gespeichert wird und was wohin geht

- **Auf deinem PC, im Ordner von KI-Hub:** Chats und Gedächtnis (`gedaechtnis.db`), deine Dateien (`Dateien`) und die Keys (`config.json`). Die Keys stehen dort **unverschlüsselt**. Gib den Ordner nicht weiter, nachdem du KI-Hub benutzt hast.
- **An die KI, die antwortet:** deine Nachricht, der Chatverlauf, die Anhänge und das Gedächtnis.
- **An eine Gratis-KI:** Bei „Automatisch“ schätzt sie zuerst deine Nachricht ein. Außerdem gibt sie neuen Chats einen Namen und denkt sich passend zu deinem Gedächtnis Ideen für die Startseite aus.
- **Gratis hat einen Preis:** Viele Anbieter dürfen Gratis-Chats zum Trainieren benutzen.
- **Heikles schreibst du besser an Ollama.** Ist es oben links fest gewählt, bleiben deine Nachrichten auf deinem PC, solange du nicht selbst auf Web, Bild oder Skills drückst. Was sich Ollama über dich merkt, steht aber im gemeinsamen Gedächtnis, und das bekommen auch die anderen KIs.
- **Sprechen und Diktieren** nutzt die Spracherkennung von Edge, deine Stimme geht dabei an Microsoft.
- **Artefakte** laden Bausteine wie React, Tailwind und Mermaid aus dem Internet.
- **An den Entwickler** geht nichts. KI-Hub hat keinen eigenen Server und keine Statistik. Die App lauscht nur auf `127.0.0.1` und ist aus dem Netzwerk nicht direkt erreichbar.
- **Mit eingeschaltetem Handy-Zugang** reicht Tailscale Anfragen aus deinem privaten Netz an KI-Hub weiter, verschlüsselt und nie aus dem offenen Internet. Hinein kommen nur Handys, die du am PC mit einem Code verbunden hast. Tailscale kennt deine Geräte und ihre Namen, und der Name des PCs steht im öffentlichen Zertifikats-Verzeichnis. KI-Hub bietet dir vorher einen neutralen an.

Claude kann auf Wunsch mit Dateien und Befehlen arbeiten. Wann es vorher fragt, steht in der [Anleitung](ANLEITUNG.md#skills-und-werkzeuge-über-claude).

## Konten und Bedingungen

KI-Hub ist ein privates Projekt und gehört zu keinem der genannten Anbieter. Namen und Marken gehören ihren Inhabern.

Für Claude, ChatGPT, Mistral und Gemini mit Google-Konto startet KI-Hub die offiziellen Programme der Anbieter. Du installierst sie selbst und meldest dich selbst dort an. KI-Hub liest deine Passwörter und Anmeldungen nicht aus. Trotzdem gelten die Bedingungen der Anbieter für **dein** Konto, und nicht jeder sagt klar, ob so eine Oberfläche in Ordnung ist:

- **Claude:** Du darfst dich mit deinem Abo bei Claude Code anmelden. Anthropic erlaubt Entwicklern aber nicht, eine Claude-Anmeldung in ihre Programme einzubauen oder Anfragen über die Abos ihrer Nutzer laufen zu lassen, und verweist sie auf API-Keys. KI-Hub startet nur das Claude Code auf deinem PC. Ob das zählt, entscheidet Anthropic. Auf der sicheren Seite bist du mit einem eigenen API-Key: Setz die Umgebungsvariable `ANTHROPIC_API_KEY`, dann rechnet Claude Code darüber ab statt über dein Abo. ([Regeln](https://code.claude.com/docs/en/legal-and-compliance))
- **ChatGPT:** KI-Hub benutzt den `app-server` von Codex, den OpenAI für die Einbindung in andere Programme anbietet. Ob das auch für die Anmeldung mit einem ChatGPT-Abo gedacht ist, sagt OpenAI nicht eindeutig.
- **Gemini über Antigravity:** Google erlaubt eigene Oberflächen, verbietet aber, die Anmeldung außerhalb von Googles Programm zu benutzen. Bei einem Verstoß kann Google deinen Zugang zu Antigravity sperren. Mit einem Gratis-Key gibt es dieses Risiko nicht. ([Bedingungen](https://antigravity.google/terms))

Im Zweifel lies die Bedingungen selbst. Du benutzt KI-Hub auf eigene Verantwortung.

## Aufbau

| Datei | Inhalt |
|---|---|
| `app.py` | der Server: KIs, Gedächtnis, Chats und Werkzeuge. Braucht nur Python selbst, keine Pakete |
| `index.html` | die ganze Oberfläche samt Blockwelt (WebGL 2), ohne Framework und ohne Build |
| `KI-Hub starten.bat` | startet die App |
| `handy/` | was nur das Handy braucht: Koppel-Seite, Symbole und die Seite für „kein Netz“ |
| `schrift/` | die Schrift Inter |

Zum Entwickeln startet `python app.py --server --port=8766` nur den Server. Die Seite öffnest du dann unter `http://127.0.0.1:8766`.

Nach einer Änderung bringt `python app.py --aktualisieren` die neue Fassung in den laufenden KI-Hub und auf verbundene Handys. Laufende Antworten werden dabei nicht abgebrochen, und startet der neue Code nicht, läuft der alte weiter. Ohne den Befehl übernimmt KI-Hub eine Änderung selbst, sobald sich fünf Minuten lang nichts mehr getan hat.

Was beim Benutzen entsteht, ist privat. Die Datei `.gitignore` lässt deshalb nur die Dateien durch, die zum Programm gehören.

## Lizenz

[MIT](LICENSE). Die Schrift und ein Teil der Symbole stammen aus anderen freien Projekten, siehe [LIZENZEN-DRITTER.md](LIZENZEN-DRITTER.md).

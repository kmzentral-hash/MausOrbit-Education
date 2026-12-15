# Minigame-Testmatrix

Stand: 14.12.2026. **B** = im aktuellen automatisierten Offline-Browserlauf geprüft; **T** = Teilprüfung/Smoke; **O** = offen. Katalogklassen sind die derzeit sichtbare Produktangabe, keine fachliche NRW-Freigabe. Die Matrix behauptet keine physische Geräte-, Screenreader- oder Fachabnahme.

| Spiel | Katalogklassen | Ziel/Inhalt fachlich | Tastatur / Touch | Setup / Start | Antwort / Feedback / Ergebnis | Neustart / Rückkehr | Audio / reduzierte Bewegung |
|---|---|---:|---:|---:|---:|---:|---:|
| Alphabet Galaxy 3D | 1–2 | O | B / T | B | T | B | O |
| Mathematik Racer | 1–4 | O | T / O | B | T | T | O |
| Wörter Racer | 1–4 | O | B / B | B | B | B | T |
| Leseabenteuer | 1–3 | O | T / O | B | T | O | O |
| English Galaxy | 3–4 | O | T / O | B | T | O | T |
| Geometry Galaxy | 1–4 | O | B / O | B | T | B | O |
| Money Galaxy | 1–4 | O | T / O | B | T | O | O |
| Time Explorer | 1–3 | O | T / O | B | T | O | O |
| Body Explorer | 1–4 | O | T / O | B | T | O | O |
| Junior Science Lab | 2–4 | O | T / O | B | T | O | O |
| Ocean Explorer | 1–4 | O | T / O | B | T | O | O |
| Space Explorer | 1–4 | O | T / O | B | T | O | O |
| Tierdetektiv | 1–3 | O | T / O | B | T | O | O |
| World Explorer | 2–4 | O | B / T | B | B | B | T |
| Memory Galaxy | 1–4 | O | B / T | B | B | B | T |
| Music Galaxy | 1–4 | O | T / O | B | B | T | B / O |
| Insel der Gefühle | 1–4 | O | T / O | B | B (unbewertet) | T | O |

## Noch offene gemeinsame Prüfungen

- Alle 17 Spiele bei 320/390 px und Desktop mit Browserzoom, sichtbarem Fokus und vollständigem Tastaturpfad; Touch auf echten Geräten.
- Screenreader, einschließlich Vorlesen ohne installierte deutsche Stimme; physische Hörprüfung und tatsächliches Stoppen von Musik/Spielaudio.
- Canvas-Animationen separat auf reduzierte Bewegung prüfen. CSS allein pausiert keine JavaScript-Animation.
- Flugbahn-Quiz vollständig auf Tastatur, kleinen Viewports, Textumbruch langer Antwortoptionen, Touch und sichtbarem Fokus prüfen; bisheriger automatisierter Lauf deckt Rendering in Edge und den Modus „Bewegung reduzieren“ ab.
- Einzeln richtige und falsche Antwort, Erklärung, Abschluss/Ergebnis, Neustart und Rückkehr für die mit **O** markierten Zellen.
- Fachliche Einzelprüfung, stabile Aufgaben-IDs und Zuordnung der Lernziele zu offiziellen NRW-Primarstufenkompetenzen. Es werden keine jahrgangsscharfen Vorgaben aus der Katalogklasse abgeleitet.
- WebGL-Ausfall, Zoom und Offline-Betrieb auf Geräten außerhalb des geprüften Edge-Desktops.

## Ausgeführte automatisierte Läufe

`node --test`, die Racer- und Flugbahn-Quiz-Regressionen, `node scripts/build.mjs --check`, `node scripts/build-alphabet.mjs --check` sowie die Python-Tests `offline.py`, `background-audio.py`, `word-racer.py` und `alphabet-racer.py` mit `BROWSER_CHANNEL=msedge`. Einzelresultate und nicht bestandene/abgebrochene Läufe sind im Abschlussbericht dieses Arbeitsstands festzuhalten; ein bloßer Konsolentext wird nicht als Beweis gewertet.

## Flugbahn-Mehrfachauswahl

Zehn Spiele mit je einer eindeutig markierten richtigen Antwort verwenden vier animierte Antwortspuren. Die Frage bleibt außerhalb der Spuren sichtbar. Die komplette Spaltenfläche reagiert auf Maus und Touch; die Spur ist zugleich ein Tastatur-Button. Bei reduzierter Bewegung bleiben die Antworten statisch. Browser-Smoke-Test: `npm run test:flying-answers`. Insel der Gefühle bleibt unbewertet, World Explorer behält die geografische Kartensuche; beide werden deshalb nicht in eine Einzellösungsspur umgedeutet.

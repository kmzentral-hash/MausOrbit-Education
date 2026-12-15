# Versionshistorie

## Unveröffentlicht · Audiozufall und Standardlautstärke (14.12.2026)

- Standardlautstärke des Hintergrundtracks auf das Reglermaximum von 100 Prozent gesetzt.
- Manuelle Titelauswahl entfernt; vier Soundtracks werden je Spiel zufällig aus einem gemischten Stapel gewählt, ohne Wiederholung bis alle vier abgespielt wurden.
- Audio-Browserregression prüft Standardlautstärke, Trackfolge, Lautstärkeregler, Stoppen beim Schließen und Offlinebetrieb.

## Unveröffentlicht · Spiele-Autofix, Vorstart-Einstellungen und World Explorer (14.12.2026)

- Alle 17 aktiven Spiele zeigen vor dem Start Alter, Klassenstufe, Spielwelt und eine passende Spieleinstellung; die Auswahl wird an die isolierte Spielansicht übergeben.
- World Explorer verwendet einen langsam drehbaren, beleuchteten 3D-Globus mit 177 eingebetteten Ländergrenzen, Länderfragen ohne Wiederholung und Vorstart-Auswahl von 25, 50 oder 100 Runden.
- Tastaturantworten, Touch-/Maus-Drehung, falsche Antwortversuche, Neustart und Skin-Auswahl im World Explorer abgedeckt.
- Halbierungsfolgen runden ungerade Zahlen nicht ab; Ablenker werden ohne Materialisierung des gesamten Zahlenraums gezogen.
- MausOrbit-Education-Theme aus Trackwahl, Autoplay-Auswahl und gebündeltem Offline-Build entfernt; vier weitere Tracks verbleiben.
- Automatisierte Offline-Regressionsprüfungen für den Vorstartdialog, 25 eindeutige Länderfragen, Rundenlängen, Audio und alle 17 Launcher-Titel erweitert.
- Memory Galaxy verwendet Fisher–Yates und löscht veraltete Timer; Music Galaxy trennt Abspiel-/Eingabephasen und pausiert Ambient-Audio. RoboCoder ist aus dem aktiven Katalog entfernt.
- Mathematik Racer stoppt ungültige Halbierungsmissionen, statt ungerade Zahlen abzurunden; Ablenkerwahl ist für große Zahlenräume speichereffizient.
- Browser-Zoom ist in allen 17 aktiven Spielen auf Mobilgeräten wieder verfügbar.

## Unveröffentlicht · Wörter Racer Wiedergabe, Silben und Einstellungen (14.12.2026)

- Wörter Racer startet beim Spielaufruf direkt; Einstellungen sind weiter über das Pause-Menü erreichbar.
- Vorlesen auf Abruf von automatischem Vorlesen und Stummschaltung getrennt; ein fehlendes deutsches lokales TTS wird erklärt.
- Einstellungen bleiben trotz sandboxbedingtem `localStorage`-Ausschluss über erneute Starts erhalten; der Launcher persistiert nur bereinigte, erlaubte Wörter-Racer-Werte lokal.
- Schreibschrift wird über Caveat lokal/offline eingebettet; Quelle und OFL 1.1 dokumentiert.
- Stufe 2 zeigt Silbengrenzen zwischen Buchstaben; 4/8/12-Buchstaben-Ablenker, ruhige Bewegung, respektierte reduzierte Bewegung und Kleinbuchstabensteuerung korrigiert.
- „Silben verbinden“ nutzt Silbenkacheln und „Fehlende Buchstaben“ zeigt echte Lücken im Wort.
- Neue Offline-Playwright-Prüfung für Autostart, Klasse 2, Silbentrennung, Schreibschrift, Vorlesen, Ablenker und Kleinbuchstaben ergänzt.

## Unveröffentlicht · Globales Curriculum-/Gameplay-Audit (14.12.2026)

- Startseitenprofil auf Alter 6–10 und Klassen 1–4 begrenzt; lokale Datenlöschung für bekannte Profil- und Spielschlüssel ergänzt.
- Neun Quizspiele nutzen Fisher–Yates für Fragen und Antwortoptionen, wobei die Lösung an der Option verankert bleibt.
- Insel der Gefühle auf 52 nicht bewertende Reflexionssituationen mit 13 Einträgen je Klassenprofil erweitert.
- Lokale gemeinsame Task Engine mit deterministischem Shuffle, strikter Klassenselektion, Zahlenfolgen-/Ablenkerfunktionen und Schema-Prüfung ergänzt; Mathematik Racer nutzt die Sequenzfunktion im Launcher.
- Audit, NRW-Curriculum-Matrix, Inhaltsinventar, Qualitätsbericht, offene Punkte, Testbericht und Roadmap dokumentiert. Fachliche Prüfung und Gesamtabnahme stehen aus.

## Unveröffentlicht · Lernprofil und Wörter Racer

- Startseite und Launcher um lokal gespeichertes Alter/Klassenprofil erweitert; Profilwerte werden an gestartete Spiele übergeben.
- Wörter Racer erhält fünf frei wählbare Lernstufen, 13 klar gekennzeichnete Zielmodi, Wortfilter und zusätzliche Anzeige-/Audiohilfen.
- NRW-Lehrplanrecherche und Umsetzungsgrenzen in `docs/WOERTER-RACER-LERNSTUFEN-ROADMAP.md` dokumentiert. Die Bestandswortliste und mehrere Modusmechaniken bleiben fachlich bzw. technisch offen.

## 0.1.0 · Lokale Entwicklungsvorschau

- Reproduzierbarer Single-File-Build aus modularen Quellen und 18 Bestandsprototypen.
- Fünf Three.js-Weltstudien mit HDR-Panorama, GLB und statischer Darstellung als Fallback.
- Sandbox im Launcher, lokale Auswahl von Browserstimmen und erste vollständige Tastaturtests.

## Aktueller Arbeitsstand · 14. Dezember 2026

- Die Vorstartmaske zeigt pro Spiel passende Einstellungen; alle 17 Spiele erhalten ihr Profil und die gewählte Spieloption.
- Quiz-, Wort- und Melodienrunden unterstützen 8/25/50. Klasse 1–2 startet mit 25, Klasse 3–4 mit 50; World Explorer bietet 25/50/100 Länder, Memory ein Einsteiger- oder Standardpaket.
- Klassenprofil übernimmt vorhandene Schwierigkeits-/Stufenauswahl; eine fachliche Item-Zuordnung für alle Quizpools bleibt offen.
- RoboCoder wurde aus dem aktiven Katalog und der ausgelieferten Offline-Seite entfernt.
- Build, Unit-Tests und Microsoft-Edge-Offline-Smoke für alle 17 Spiele bestanden.

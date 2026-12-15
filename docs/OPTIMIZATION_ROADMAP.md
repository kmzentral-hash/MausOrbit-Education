# Optimierungsroadmap – Globales Curriculum und Gameplay

Stand 14.12.2026. Ziel ist eine belegte Freigabe für Klasse 1–4 NRW. Keine Freigabe wird aus Code-Tests oder internen Stufen abgeleitet.

## Abgeschlossen / laufend

- [x] Projektdatei und Quellkatalog von 17 Spielen inventarisiert.
- [x] Voränderungs-Checkpoint unter `docs/checkpoints/before-global-curriculum-audit-2026-12-14.zip` erstellt.
- [x] Offizielle NRW-Quellen und Englischstart in Klasse 3 recherchiert; offizielle Endpunkte von interner Progression getrennt.
- [x] Lernprofil Alter 6–10 / Klassen 1–4; bekannte lokale Daten löschbar.
- [x] Quiz-Antwort-/Fragenmischen für neun statische Quizquellen korrigiert.
- [x] Insel der Gefühle auf 52 nicht bewertende Reflexionssituationen erweitert.
- [x] Gemeinsame Task-Engine-Grundfunktionen; Integration Mathematik Racer begonnen.
- [ ] Neuer Build, automatisierte Tests und Offline-Regressionslauf dokumentieren.

## P0 – fachliche Sicherheit und funktionsfähige Aufgaben

1. Alle 17 Spiele einzeln praktisch starten und je Kernmechanik vollständige Runde ausführen.
2. Fragen, Antworten, Wortlisten, Bilder, Rechenfolgen, Kartendaten und Rückmeldungen mit Primärquellen bzw. fachkundiger Prüfung versehen.
3. Unlösbare/mehrdeutige Aufgaben, Antwortcues und fachlich falsche Aussagen vor visuellen Extras beheben.
4. Jede Klassenwahl auf einen ausgewiesenen Inhaltspool abbilden; kein stiller Rückfall auf andere Klassen.

## P1 – Curriculum Engine und Inhaltsabdeckung

1. Metadatenschema/Validator für echte Aufgabenpools pflegen.
2. Pro Aufgabe Lernziel, Kompetenzbereich, Thema, Klasse, Voraussetzungen, Antwortregeln, Quelle, Prüfstatus und Version ausweisen.
3. Kompetenzmatrix für 17 Spiele vervollständigen; offizielle Endpunkte Schuleingangsphase/Klasse 4 getrennt von internen Jahresstufen führen.
4. Aufgaben pro Klasse/Modus automatisiert zählen und Abdeckungslücken sichtbar machen.

## P2 – Gameplay, Differenzierung und Inklusion

1. Adaptive Schwierigkeit ohne Altersdiagnose, Punktabzug oder Zwangstimer.
2. Tastatur, Touch, große Ziele, reduzierte Bewegung, Kontrast, Lesbarkeit und Screenreader-Semantik spielweise prüfen.
3. Echte andere Lernaufgaben bauen, nicht nur Geschwindigkeit/Antwortzahl variieren.
4. Fachbegleitete, freiwillige Usability-Praxistests dokumentieren.

## P3 – Plattform und Release

1. Welten, Audio-Loops, Offline-Verhalten, Speicherlöschung, Single-HTML und `start.bat` regressionsprüfen.
2. Bundlegröße, Ladezeit und niedrige Hardware messen und protokollieren.
3. Lizenz-/Herkunftsnachweise der Assets vervollständigen.
4. Freigabekriterien pro Spiel belegen; 90/100-Ziel nur mit rubric-basierter Evidenz bewerten.
5. Keine eigenständige Veröffentlichung ohne Freigabe.

## Freigabestatus

Aktuell kein Spiel durch diesen Gesamtauftrag freigegeben. Nächster Gate: Build/Test, danach Interaktionsregression für die fünf profilabhängigen Spiele und Offline-Smoke für alle 17.

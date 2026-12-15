# Bekannte Probleme und offene Punkte

Stand 14.12.2026.

## Bestätigt

- Die neu erweiterten 50er-Aufgabenpools sind noch nicht vollständig fachlich einzeln geprüft. World Explorer bietet 177 Länderziele sowie Rundenlängen von 25, 50 und 100.
- Klassenprofil wird vor jedem Spiel gesetzt. Umfang und Stufenvorgabe reagieren auf Klasse 1–2 bzw. 3–4; eine itemgenaue fachliche Differenzierung bleibt bei mehreren Quizspielen offen.
- Interne Spielprogressionen sind keine offiziellen jahrgangsspezifischen Lehrpläne. Grenzen stehen in `NRW_GRUNDSCHULE_CURRICULUM_MATRIX.md`.
- RoboCoder wurde aus dem aktiven Spielkatalog entfernt. Memory Galaxy bietet 6- bzw. 8-Paar-Pakete. Music Galaxy besitzt 50 eindeutige algorithmisch erzeugte Sequenzen je Klassenprofil; Instrumente, Rhythmusmodi und Ergebnisdetails bleiben offen.
- Alle Spielinhalte benötigen dokumentierte fachliche Einzelprüfung; keine Releasefreigabe liegt vor.

## Technisch umgesetzt und im Browser geprüft (14.12.2026)

- Verzerrtes Mischen in neun Quizquellen durch Fisher–Yates ersetzt; Korrekt-Markierung bleibt an Optionen gebunden.
- Insel der Gefühle: 52 Reflexionsszenen ohne richtig/falsch-Score.
- Profiloptionen auf 6–10 Jahre und Klassen 1–4 begrenzt; lokale Löschung bekannter Profil-/Spielschlüssel ergänzt.
- Task Engine ergänzt; Mathematik Racer ist an Sequenzfunktion angebunden und weist unlösbare Halbierungsmissionen vor dem Start zurück. Build- und Laufzeitprüfung bestanden.
- Memory Galaxy mischt Fisher–Yates und räumt ausstehende Fehlversuch-/Ergebnis-Timer bei Neustart und Menüwechsel auf.
- Leseabenteuer, English Galaxy, Geometry Galaxy, Money Galaxy, Time Explorer, Body Explorer, Junior Science Lab, Ocean Explorer, Space Explorer und Tierdetektiv liefern 50 Aufgaben je Runde. Rundenzähler und Antwortschema sind im Quelltest abgedeckt.
- Music Galaxy erzeugt 50 eindeutige klassenabhängige Sequenzen, unterbindet Eingaben während des Hörens und beendet Timer beim Menüwechsel; Launcher-Hintergrundmusik wird während der Hörmission stummgestellt.
- World Explorer: flache Kontinent-SVG-Karte durch drehbaren Globus mit eingebetteten Natural-Earth-Ländergrenzen ersetzt; vorgeschaltete Welt-/Runden-Auswahl und Tastaturauswahl ergänzt.
- MausOrbit-Education-Theme aus Trackauswahl, Auto-Playlist und Single-File-Build entfernt.

## Offen

- Acht kurze Quizpools und mehrere Prototypen brauchen weitere Aufgaben und Spielmodi. Weitere 25/50/100-Rundenoptionen werden erst aktiviert, wenn dafür genug unterschiedliche Aufgaben vorliegen.
- Klassenbezogene fachliche Aufgabenpools und Metadaten sind nicht in allen 17 Spielen implementiert.
- Aufgabenzahlen pro Klasse/Modus dynamischer Generatoren müssen reproduzierbar inventarisiert werden.
- Wörter Racer: Datenbankprüfung/200 fachlich geprüfte Wörter und konkrete Mechanismen fehlen; siehe `WOERTER-RACER-LERNSTUFEN-ROADMAP.md`.
- Tastatur-/Touch-/Screenreader-, reduzierte Bewegung, Audio, kleine Displays, Performance und alle Spielskins benötigen aktuelle Regression.
- Kinder- und Fachpersonen-Praxiserprobung ist weder durch Code-Tests noch durch diese Dokumentation belegt.
- Single-HTML/Offline-Build muss nach Änderungen neu gebaut und geprüft werden.

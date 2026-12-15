# Minigame-Audit – MausOrbit Education

Stand: 14. Dezember 2026. Umfang: aktueller Launcher-Katalog in `src/games.json` (17 Einträge). Dies ist ein reproduzierbarer Code- und Funktionsaudit, keine pädagogische Freigabe und kein Ersatz für Spieltests mit Kindern oder Lehrkräften.

## Methode und Nachweisgrenzen

- Katalogumfang und Quelldateien werden durch `tests/build.test.mjs` geprüft.
- Alle 17 HTML-Quellen liegen einzeln vor; `scripts/build.mjs` bettet sie in die Offline-Startseite ein.
- Aktuelle Regressionstests decken Starts aller 17 Titel, pro Spiel passende Vorstart-Einstellungen (Rundenlänge, Spielmodus, Schwierigkeitsgrad oder Paket), Profilübergabe und gradeabhängige Voreinstellungen, Skin-Übergabe, World-Explorer-Runden, mehrere Prototyp-Timer und Offline-Betrieb ab. Das ist keine fachliche oder geräteübergreifende Freigabe.
- Keine eigenständige pädagogische Fachprüfung, Kindererprobung oder unabhängige Qualitätsbewertung ist belegt. Qualitätsdimensionen werden deshalb nicht mit erfundenen Punkten versehen.

## Katalogbefund pro Spiel

| Minigame (Quelldatei) | Aktueller Umfang / belegte Mechanik | Klassenprofil und Curriculumstatus | Festgestellter nächster Schritt | Freigabe |
|---|---|---|---|---|
| Alphabet Galaxy 3D (`Alphabet Racer.html`) | Buchstaben-Rennspiel, fünf Skin-Welten; vier interne Startstufen für Klasse 1–4 | Profilsensitive Auswahl; Stufen intern, fachliche Zuordnung ungeprüft | Aufgabenmenge je Stufe zählen, Buchstaben-/Lautziele itemweise prüfen, echtes Touch-/Tastatur-Gameplay in allen Skins | Nicht freigegeben |
| Mathematik Racer (`Mathematik Racer.html`) | Zahlenfolgen und Ausweichspuren; Folgen bis zum Profil-Zahlenraum begrenzt | Vier Klassenprofile und profilabhängiger Zahlenraum vorhanden | Folgearten, erreichbare Endfolgen und Ablenker je Profil ausführen; Aufgabenvielfalt erfassen | Nicht freigegeben |
| Wörter Racer (`Wörter Racer.html`) | 13 Menüpunkte, fünf Übungsstufen; 50 unterschiedliche Wörter je Runde möglich (8/25/50) | Profil gibt eine veränderbare interne Startstufe vor; frühere Stufen fließen als Wiederholung ein | Wortform, Silben, Bildzuordnung, Rechtschreibung und Nutzbarkeit der Modi fachlich prüfen; Ziel von 200 geprüften Wörtern offen | Nicht freigegeben |
| Leseabenteuer (`leseabenteuer.html`) | 50 Verständnisfragen aus 10 Texten; 8/25/50 wählbar | Profilvorgabe: Klasse 1–2 startet mit 25, Klasse 3–4 mit 50; Itemklassifizierung bleibt offen | Lesetexte und Antwort-Eindeutigkeit fachlich prüfen; Wortschatz und Fragen pro Klassenstufe erweitern | Nicht freigegeben |
| English Galaxy (`english-galaxy.html`) | Drei Stufenpools; Profil wählt passende Stufe; Klasse 1–2 optional markiert | Reguläres Englisch ab Klasse 3; Aufgabenpool intern | Wortschatz, Aussprache, Übersetzungen und Niveau je Item fachlich prüfen | Nicht freigegeben |
| Geometry Galaxy (`geometry-galaxy.html`) | 50 Fragen; 8/25/50 wählbar; historischer vollständiger Tastaturdurchlauf | Profilvorgabe: Klasse 1–2 startet mit 25, Klasse 3–4 mit 50; Itemklassifizierung bleibt offen | Begriffe, Körper-/Flächendarstellung und Distraktoren prüfen; Inhaltspools pro Profil bauen | Nicht freigegeben |
| Money Galaxy (`money-galaxy.html`) | 50 Fragen; 8/25/50 wählbar | Profilvorgabe: Klasse 1–2 startet mit 25, Klasse 3–4 mit 50; Itemklassifizierung bleibt offen | Euro-/Cent-Darstellung, Geldwerte und Rechenwege prüfen; Aufgaben nach Inhaltsprogression erweitern | Nicht freigegeben |
| Time Explorer (`time-explorer.html`) | 50 Fragen; 8/25/50 wählbar | Profilvorgabe: Klasse 1–2 startet mit 25, Klasse 3–4 mit 50; Itemklassifizierung bleibt offen | Uhrdarstellung, Tageszeiten und Zeitspannen prüfen; Klassenprogression testen | Nicht freigegeben |
| Body Explorer (`body-explorer.html`) | 50 Fragen; 8/25/50 wählbar | Profilvorgabe: Klasse 1–2 startet mit 25, Klasse 3–4 mit 50; Itemklassifizierung bleibt offen | Sachunterrichtliche Aussagen/Bilder verifizieren; Begriffe und Antwortoptionen prüfen | Nicht freigegeben |
| Junior Science Lab (`junior-science-lab.html`) | 50 Fragen; 8/25/50 wählbar | Katalog empfiehlt Klasse 2–4; Profilvorgabe steuert kürzere/längere Runde, Aufgabenstufung offen | Auf Grundschul-Sachunterricht prüfen; Profilwahl tatsächlich in Aufgaben umsetzen | Nicht freigegeben |
| Ocean Explorer (`ocean-explorer.html`) | 50 Fragen; 8/25/50 wählbar | Profilvorgabe: Klasse 1–2 startet mit 25, Klasse 3–4 mit 50; Itemklassifizierung bleibt offen | Sachunterrichtliche Aussagen und Bild-Text-Zuordnung prüfen; Quellen an Aussagen binden | Nicht freigegeben |
| Space Explorer (`space-explorer.html`) | 50 Fragen; 8/25/50 wählbar | Profilvorgabe: Klasse 1–2 startet mit 25, Klasse 3–4 mit 50; Itemklassifizierung bleibt offen | Aussagen auf Grundschul-Sachunterricht begrenzen und verifizieren; Pool je Stufe entwickeln | Nicht freigegeben |
| Tierdetektiv (`tierdetektiv.html`) | 50 Fragen; 8/25/50 wählbar | Katalog empfiehlt Klasse 1–3; Profilvorgabe steuert Rundenumfang, Aufgabenstufung offen | Tieraussagen/Bilder prüfen, Distraktoren altersgerecht halten, Klasse 4 begründen oder Grenze setzen | Nicht freigegeben |
| World Explorer (`world-explorer.html`) | 177 Länder-/Gebietsziele aus Natural Earth; 25/50/100 einzigartige Zielländer pro Runde; drehbarer Globus und Tastaturauswahl | Katalog empfiehlt Klasse 2–4; keine Profilfilterung belegt | Namen/Schwierigkeit für Klassen fachlich prüfen und Touch-/Tastatur-/Screenreaderabnahme durchführen | Nicht freigegeben |
| Memory Galaxy (`memory-galaxy.html`) | 6- bzw. 8-Paar Starter-/Standardpaket; Profil wählt altersnähere Voreinstellung; Fisher–Yates und Timerbereinigung | Profilvorgabe: Klasse 1–2 startet mit 25, Klasse 3–4 mit 50; Itemklassifizierung bleibt offen | Variable Kartengrößen, geprüfte Inhalte und Touch-/Tastaturabnahme ergänzen | Nicht freigegeben |
| Music Galaxy (`music-galaxy.html`) | 50 eindeutige, deterministisch erzeugte Tonfolgen je Profilstufe; 3–7 Töne; Wiedergabe-/Eingabephase getrennt | Spielprogression nach Klassenprofil; Musikspiel pausiert Hintergrundtrack | Rhythmus-/Klangfarbenmodi, Ergebnisansicht und Zugänglichkeit prüfen | Nicht freigegeben |
| Insel der Gefühle (`insel-der-gefuehle.html`) | 52 Situationen, 13 pro Klasse; 8/25/50 je Runde; 13 Profil-Situationen zuerst; drei plausible Wahlmöglichkeiten; keine Richtig/Falsch-Punkte | Profilfiltert Inhalte; interne Progression | Szenen mit Fachpersonen auf Vielfalt, Sicherheit und fehlende implizite Diagnose prüfen; Tastatur/Touch durchspielen | Nicht freigegeben |

## Gemeinsame Änderungen in diesem Arbeitsstand

- elf Quizspiele mit 50 Fragen je Pool und wählbarer Rundenlänge: Fragefolge nutzt Fisher–Yates statt verzerrtem `sort(() => Math.random() - .5)`; Antwortoptionen tragen ihre Korrekt-Markierung beim Mischen mit.
- Insel der Gefühle: von fünf bewerteten Quizfragen auf 52 nicht bewertende Reflexionssituationen erweitert.
- Task Engine: deterministisches Mischen, klassengebundene Auswahl ohne stillen Rückfall auf andere Klassen, Zahlenfolgen, Ablenker und Datenvalidierung; lokal in Spiele gebündelt. Die Überführung bestehender Inhalte ist noch nicht plattformweit erfolgt.
- Lernprofil der Startseite auf Alter 6–10 und Klassen 1–4 begrenzt; Löschschaltfläche für bekannte lokale Profil-/Spielschlüssel ergänzt.
- Viewport-Einstellungen aller 17 Spiele sperren Browser-Zoom nicht mehr.
- World Explorer mit vorgeschalteter Spielwelt-/Rundenwahl und drehbarer Länderkarte ausgestattet. Bis zu 100 verschiedene Zielländer pro Runde.
- MausOrbit-Education-Theme aus der Audioliste und Offline-Datei entfernt.
- RoboCoder aus dem aktiven Katalog und dem Offline-Build entfernt.
- Memory Galaxy, Music Galaxy und Mathematik Racer auf die im aktuellen Audit bestätigten Timer-, Shuffle-, Eingabe- und Zahlenfolgenfehler geprüft und korrigiert.

Curriculumbezüge und Grenzen stehen in `NRW_GRUNDSCHULE_CURRICULUM_MATRIX.md`. Bestehende Inhalte gelten bis zur Einzelprüfung als Entwurf.

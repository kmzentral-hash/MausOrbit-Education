# Wörter Racer: Lernprofil, NRW-Bezug und Ausbauplan

Stand: 14. Dezember 2026

## Ziel und fachlicher Rahmen

Wörter Racer wird als frei auswählbare Übungsumgebung für frühe Schrift- und Wortarbeit weiterentwickelt. Alter und Klassenstufe dienen nur als Orientierung für eine Startauswahl. Sie sind keine Diagnose und keine automatische Einstufung des Kindes.

Der zum Recherchezeitpunkt im Dezember 2026 in BASS NRW ausgewiesene Erlass „15-1 Primarstufe“ datiert vom 01.07.2021; die darin festgesetzten Lehrpläne gelten aufsteigend für Kinder, die ab 01.08.2022 in Klasse 1 eingetreten sind. Die offizielle Deutsch-Vorgabe bündelt Kompetenzerwartungen am Ende der **Schuleingangsphase** (Klasse 1/2) und am Ende von Klasse 4. Wo eine Erwartung nicht getrennt ausgewiesen wird, soll sie in der Schuleingangsphase angebahnt und in Klasse 3/4 erweitert und vertieft werden. Der Lehrplan beschreibt außerdem Druckschrift als Ausgangsschrift und eine gut lesbare verbundene Handschrift als Entwicklung bei zunehmendem Schreibfluss. Die Spielstufen unten sind deshalb eine **eigene, veränderbare Übungsprogression**, keine offiziellen NRW-Klassenstufen oder Pflichtabfolge.

Primärquellen: [BASS NRW 15-1: Primarstufe – Richtlinien und Lehrpläne](https://bass.schule.nrw/19449.htm) (Geltungsangaben) und [Lehrplan Deutsch Primarstufe, 2021, Einzeldatei](https://www.schulentwicklung.nrw.de/lehrplaene/lehrplan/283/ps_lp_d_einzeldatei_2021_08_02.pdf) (insbesondere S. 11–17 und 19–24). Der Lehrplannavigator ist über [Schulentwicklung NRW / QUA-LiS](https://www.schulentwicklung.nrw.de/lehrplaene/) zugänglich.

Für die Schuleingangsphase nennt der Lehrplan unter anderem Lautprinzip der deutschen Orthographie, Rechtschreibstrategien, Arbeit mit Rechtschreibwortschatz sowie das Erlesen von Wörtern und Sätzen. Daraus folgt keine Freigabe für beliebige Wortlisten, Silbentrennungen, Strichfolgen oder Lautaufnahmen. Diese brauchen jeweils eigene redaktionelle und fachliche Prüfung.

## Bereits umgesetzt

- Startseite: Alter 6–10 und Klassenstufe 1–4 wählbar und lokal gespeichert.
- Spielstart-Leiste: Profil für jede gestartete Anwendung einsehbar und änderbar; Änderungen werden an das laufende Spiel gesendet.
- Launcher-Übergabe: jedes Spiel erhält `window.__MAUSORBIT_LEARNER_PROFILE__` mit `age` und `grade`. Alphabet Racer, Mathematik Racer, Wörter Racer, English Galaxy und Insel der Gefühle reagieren derzeit auf die Klassenstufe. Bei den übrigen 13 Spielen ist eine echte Veränderung der Aufgabeninhalte noch offen.
- Wörter Racer: Profil schlägt eine veränderbare Übungsstufe vor; die fünf Karten können unabhängig vom Vorschlag gewählt werden. Die Klassen-Zuordnung ist eine interne Startstufe, keine NRW-Vorgabe.
- Wörter Racer: 13 Modus-Einträge, Schriftbildwahl, Wortfilter, optionale TTS, Hilfen, reduzierte Bewegung, hoher Kontrast, große Schrift, weniger Ablenker und abschaltbare Punktanzeige.
- Fehlversuche ziehen keine Punkte ab und werden nicht mehr mit roter Fehleranzeige oder Fehlerton markiert.
- Alphabet Racer reagiert inzwischen auf die Klassenstufe mit einer internen Startstufe; diese Progression ist nicht als verbindliche NRW-Zuordnung ausgewiesen.
- Wörter Racer startet beim Öffnen einer Runde direkt; die Konfiguration bleibt über Pause → Hauptmenü erreichbar.
- Vorlesen ist per Lautsprechertaste jederzeit auf Abruf verfügbar. Automatisches Vorlesen neuer Wörter ist separat einstellbar; Stummschaltung schaltet auch Spieltöne stumm, aber die Sprachausgabe-Option allein nicht mehr.
- Stufe 2 zeigt silbische Trennstriche zwischen den passenden Buchstabenpositionen und den Silbenhinweis standardmäßig. Die vorhandenen Trennungen sind weiterhin redaktionelle Entwürfe.
- Schreibschrift-Auswahl rendert Caveat statt einer nicht verlässlichen System-Cursive-Schrift. Schriftdatei und SIL OFL 1.1 liegen lokal bei; das macht Caveat nicht zu einer NRW-Schulausgangsschrift.
- Buchstaben-Ablenker 4/8/12 ändern nun tatsächlich die Anzahl zusätzlicher Kacheln und behalten die vorhandenen Einstellungswerte bei. Groß-/Kleinmodus erhält passend formatierte Ablenker und Tastatureingaben.
- „Silben verbinden“ baut mehrsilbige Wörter jetzt mit vollständigen Silbenkacheln; „Fehlende Buchstaben“ lässt abwechselnde Buchstabenfelder offen und verlangt deren Ergänzung. Der Modus „Wörter hören“ spricht neue Wörter automatisch, wenn eine lokale deutsche Stimme vorhanden ist.
- Ruhiger Modus verlangsamt Umgebungsbewegung; Systemeinstellung und Schalter „Reduzierte Bewegung“ stoppen sie. Zufällige Fragenfolge nutzt Fisher–Yates statt des verzerrten Sortiertricks.
- Spieloptionen bleiben über mehrere Launcher-Starts hinweg erhalten: Da das sicher sandboxte Spielframe keinen eigenen `localStorage`-Zugriff hat, übergibt und speichert der Launcher nur erlaubte Wörter-Racer-Einstellungen lokal.

## Fehleranalyse Wörter Racer

Im aktuellen Quellcode wurden folgende reproduzierbare Mängel gefunden und behoben:

| Befund | Korrektur | Nachweis |
|---|---|---|
| Spiel wartete nach dem Start des Games auf einen zweiten Startknopf | Spielrunde startet beim Laden des Spiels automatisch; Einstellungen lassen sich über Pause → Hauptmenü ändern | Playwright-Regression `tests/word-racer.py` |
| Sprachausgabe-Option schaltete zugleich sämtliche Soundeffekte stumm und blendete den Vorleseknopf aus | Automatisches Vorlesen und Stummschaltung getrennt; Vorlesen auf Abruf bleibt verfügbar | Playwright mit lokaler deutscher Teststimme |
| „Schreibschrift“ fiel auf die jeweilige Betriebssystemschrift zurück | Caveat-Font unter OFL 1.1 eingebettet; Offline-HTML hat keine Schrift-Netzwerkabhängigkeit | Browser lädt `MausOrbitCaveat` erfolgreich |
| Stufe 2 zeigte nur einen Silbenhinweis oben, keine Worttrennung im Buchstabenfeld | Silbengrenzen werden im Wortslot als Trennzeichen sichtbar und bleiben über die Hilfe schaltbar | Test mit „Gar-ten“ prüft Trennstelle nach 3 Buchstaben |
| Buchstaben-Ablenker-Auswahl wurde gespeichert, aber ignoriert; statisch vier Ablenker | 4/8/12 zusätzliche Buchstabenkacheln werden wirklich erzeugt | Test prüft Kachelzahl für „Garten“ |
| Kleinbuchstabenmodus konnte durch Großbuchstaben-Ablenker/Tastaturkonvertierung verraten bzw. unbedienbar sein | Kacheln und Tastatur vergleichen case-konform; Antwort bleibt ohne falsche Groß-/Kleinhinweise | Playwright prüft Kleinschreibung und Eingabe |
| „Ruhiger Modus“ hatte keinen sichtbaren Effekt; `prefers-reduced-motion` stoppte Sterne nicht | Langsamere Bewegung im ruhigen Modus und vollständiger Bewegungsstopp bei Systemeinstellung/Schalter | Codeprüfung; Browserregression läuft im Wort-Racer-Test |
| Sandbox blockierte `localStorage`; gespeicherte Einstellungen gingen nach erneutem Start verloren | Launcher reicht bereinigte, erlaubte Wörter-Racer-Einstellungen beim Start durch und speichert sie lokal nach einer Spieländerung | Regression schließt das Spiel und prüft Stummschaltung, Schriftbild, Ablenkerzahl und Filter beim Neustart |

Weitere konkrete Grenzen: Wörterpool-/Silbentrennungsinhalte sind fachlich nicht einzeln geprüft; mehrere der 13 angebotenen Modi bleiben Ziel-/Variantenbeschreibungen statt eigener, vollständig entwickelter Mechaniken. Caveat ist eine echte handgeschriebene Schrift, aber keine zertifizierte LA-/VA-/SAS-/Grundschrift. Die Spielrunde bleibt ein Buchstaben-Kachelspiel und bietet keine Stift-/Strichfolgeeingabe.

## Fünf frei wählbare Übungsstufen

1. Buchstaben entdecken: Groß-/Kleinbuchstaben und Formen
2. Buchstaben erkennen und schreiben
3. Silben erkennen und verbinden
4. Einfache Wörter lesen und bilden
5. Wörter richtig schreiben

Der Bestand enthält nun 120 Datensätze über fünf interne Übungsstufen (80 ältere Einträge, 10 Einträge der fünften Stufe und 30 ergänzte kurze Wörter in Stufe 1). Eine eigene Rundeneinstellung bietet 8, 25 oder 50 Wörter. Für 25/50 Wörter nimmt der Pool die ausgewählte Stufe und ihre vorausgehenden Stufen als Wiederholung zusammen; doppelte Wortformen werden im Pool entfernt. Ein Wortfilter kann die Runde auf weniger Wörter begrenzen; das Spiel zeigt diese Verkürzung an. Die Wörter, Bilder und Silbentrennungen sind **noch nicht fachlich einzeln freigegeben**. Daher wird das Ziel von mindestens 200 geprüften Wörtern nicht als erreicht ausgegeben. Alters-/Klassenprofil und Stufenvorschlag ersetzen weder Lernstandsbeobachtung noch pädagogische Auswahl.

## Modus-Matrix und offene Arbeit

| Modus | Aktueller Stand | Nächster fachlich sauberer Schritt |
|---|---|---|
| Großbuchstaben | Wortbildung in Versalien | Alphabet-Aufgaben als einzelne Items ergänzen |
| Kleinbuchstaben | Modus vorhanden; Umwandlung der Wortaufgabe | Buchstaben-Items und gezielte Verwechslungsaufgaben ergänzen |
| Groß/Klein | Mischschreibung als Wortbildungsaufgabe | Eindeutige Paar-Zuordnung (A/a usw.) bauen |
| Block-/Druckschrift | Druckschrift-/Serif-/Systemfont auswählbar | Glyphenlesbarkeit testen und lizenzierte Schriftdateien dokumentieren |
| Schreibschrift | System-Cursive nur als Vorschau gekennzeichnet | LA/VA/SAS/Grundschrift erst nach Schrift- und Lizenzprüfung integrieren |
| Schreiben/Nachzeichnen | Buchstabenfolge wird mit Kacheln gebaut, Stiftstrich selbst wird nicht erfasst | Canvas-/Touch-Eingabe, Vorlage und Linien; Strichfolge nur aus geprüfter Quelle |
| Buchstaben und Laute | Lokale Browser-TTS kann Wörter vorlesen | Geprüfte Offline-Audioaufnahmen bzw. geprüfte Phonemquelle; Buchstabenname und Laut strikt trennen |
| Silben Racer | Silbenhinweis aus Bestandsdaten | Datensatz und Aufgabenformat extern fachlich gegenprüfen; erst dann als geprüfte Übung freigeben |
| Silben verbinden | Für mehrsilbige Wörter: Silbenkacheln statt einzelner Buchstaben; bei Wörtern ohne hinterlegte Trennstelle normaler Buchstabenpool | Silbentrennung fachlich prüfen und Ein-Silben-Rückmeldung gestalten |
| Wörter aus Buchstaben | Bestehendes Spielprinzip | Wortliste aus geprüfter Quelle ergänzen |
| Bild und Wort | Lokale Symbolbilder begleiten Wörter | Eindeutigkeit und Bild-Wort-Zuordnung itemweise prüfen |
| Fehlende Buchstaben | Lässt aktuell abwechselnde Buchstabenfelder offen und ergänzt diese aus dem Kachelpool | Lückenpositionen variieren und plausible Distraktoren fachlich kuratieren |
| Richtige Schreibweise | Exakte Wortform wird aus Buchstabenkacheln aufgebaut; noch kein Vergleich mehrerer Schreibweisen | Rechtschreibmuster und plausible, fachlich richtige Distraktoren kuratieren |

Die 13 Einträge im Spielmenü kennzeichnen das Zielangebot. Wo ein eigener Aufgabenmechanismus fehlt, ist das im jeweiligen Hinweis offengelegt. Schrift- und Lautkompetenzen werden nicht durch Browser-TTS oder eine generische Kursivschrift vorgetäuscht.

## Ausbau-Roadmap in Einzelschritten

### Phase 1 – Lernprofil und sichere Grundlagen (erledigt / abnehmen)

1. Profilfelder auf der Startseite und im Launcher vorsehen.
2. Profil offline lokal speichern und jedem Spiel beim Start übergeben.
3. Im Wörter Racer einen änderbaren Vorschlag für eine Übungsstufe anzeigen.
4. Freie Wahl, ohne Zeitdruck, Punktabzug und negative Fehlerrückmeldung sicherstellen.
5. Launcher-Durchlauf in Online- und Offline-Build prüfen.

### Phase 2 – Datenqualität (offen)

1. Wortdaten in eine lokale, versionierte JSON-Datenbank auslagern.
2. Für jeden Eintrag Wortform, Stufe, Silben, Wortart/Übungsziel, Bild-ID, Aussprachestatus, Quelle und Prüfstatus festhalten.
3. Quellen pro Behauptung und Item dokumentieren; keine Lehrplanbezüge erfinden.
4. Silbengliederung, Orthografie und altersgerechte Verwendung durch fachkundige Person prüfen lassen.
5. Auf mindestens 200 geprüfte Wörter erweitern; ungeprüfte Altbestände bis dahin als Entwurf behandeln.
6. Prüfskript für Duplikate, ungültige Zeichen, fehlende Bild-IDs und Statusfelder ergänzen.

### Phase 3 – Eigene Aufgabenmechanismen (offen)

1. Buchstabenkarte für A–Z plus Ä/Ö/Ü und ß mit geprüfter Groß-/Kleinschreibung.
2. Paar-Zuordnung und gezielte, neutrale b/d/p/q-Aufgaben.
3. Separate Silbenkacheln und eindeutige Wortbildung.
4. Lückentext und Schreibweisen-Auswahl mit prüfbaren, eindeutigen Antworten.
5. Bild-Wort-Aufgaben mit bestätigten lokalen Abbildungen.
6. Maus-/Touch-/Stift-Nachzeichnen als eigener ruhiger Modus; geometrische Toleranz mit Kinder-/Gerätetests justieren.
7. Audio- und Schreibvarianten erst nach Ressourcen-, Rechte- und Fachprüfung aktivieren.

### Phase 4 – Gestaltung und Anpassung (offen)

1. 3D-Spuren und Kameradistanz als echte, bedienbare Einstellungen entwickeln; die bisherige Wortstation besitzt keine Racer-Spursteuerung.
2. Geschwindigkeit und Elementmenge an tatsächliche Spielmechanik koppeln; keine Scheineinstellungen darstellen.
3. Fünf MausOrbit-Welten auf Textkontrast, Lesbarkeit, Bewegung und ruhigen Schreibmodus prüfen.
4. `prefers-reduced-motion`, Hochkontrast, Tastatur, Touch und große Schrift praktisch testen.
5. Layout für kleine Displays, Querformat und Desktop vergleichen.

### Phase 5 – Qualität und Integration (offen)

1. Aufgaben für alle 13 Modi und fünf Stufen automatisiert auf Antwort-Eindeutigkeit prüfen.
2. TTS- und Audioverfügbarkeit ohne Netzwerk prüfen; kein Remote-Fallback.
3. Offline-Integration über `start.bat`, zentrale `index.html` und gebündelte Version prüfen.
4. Regressionen für alle anderen Spiele ausschließen; Alphabet Racer ist seit dem globalen Curriculum-Auftrag profilabhängig und muss in die Regression einbezogen werden.
5. Fachliche Sichtprüfung und kindgerechte Usability-Tests protokollieren.
6. Erst nach bestandener Prüfung Version, Changelog und Freigabestatus aktualisieren.

## Versions- und Freigabehinweis

Diese Änderung ist ein Zwischenstand, keine fachliche Freigabe des Wortbestands und keine vollständige Umsetzung aller 13 Spielmechaniken. Die vorgenannten Prüfschritte bleiben sichtbar offen. Das gemeinsame Profil ist lokal; es übermittelt keine personenbezogenen Daten an Server.

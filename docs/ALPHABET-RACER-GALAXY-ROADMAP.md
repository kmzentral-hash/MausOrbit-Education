# Alphabet Racer: Galaxy Universe – Mini-Roadmap

## Ziel und Rahmen

Das Minigame bleibt ein Lernspiel zum Erkennen und Einsammeln von Buchstaben. Die beigefügte Vorschau definiert die visuelle Richtung: ein Flug durch eine Weltraumumgebung, eine leuchtende mehrspurige Strecke, große gut erkennbare Buchstaben und eine klar lesbare Lernmission. Spielregeln, Eingabemethoden und bestehende Welten bleiben dabei erhalten.

Die Roadmap baut auf einer ersten umgesetzten Vertikalscheibe auf. Aus der Vorschau entstand eine bereinigte Kulisse ohne statische UI, Buchstaben oder Schiff; das WebP wird eingebettet und offline ausgeliefert. Strecke, Buchstaben, Lichtspuren, Schiff und ein ruhiger Drift der Außenkulisse werden zur Laufzeit gezeichnet. Dadurch wirkt die Umgebung wie ein stilisierter 2.5D-Flug, ohne die bestehende Buchstabenlogik durch eine neue 3D-Engine zu ersetzen.

## Prinzipien für die Umsetzung

- **Lernen zuerst:** Ziele und Ablenkungen müssen unterscheidbar bleiben; ein Buchstabe darf nie nur durch seine Farbe identifiziert werden.
- **Eingaben bleiben verlässlich:** Tastatur, Touch und bestehende Steuerung wählen dieselbe Spur und dieselbe Buchstabenaktion.
- **Lesbarkeit vor Effekten:** Missionsfortschritt und Zielbuchstabe bleiben auch auf schmalen Displays sichtbar; Glow und Bewegung sind begrenzt.
- **Motion respektieren:** Nur die Außenkulisse dreht und driftet leicht. Die Option im Spiel oder die Betriebssystemeinstellung für reduzierte Bewegung hält sie ruhig.
- **Offline-first:** Das Spiel und seine lokalen Bildressourcen benötigen im Lauf keinen Netzabruf.
- **Inkrementell liefern:** Jede Stufe ist lauffähig, abnehmbar und bei Problemen zurücksetzbar.
- **Keine Wirkungsbehauptungen ohne Messung:** Leistungs- und Lernwirkungen werden erst nach dokumentierten Messungen bewertet.

## Schritte und Aufgaben

### 0. Ausgangslage und Referenz sichern — erledigt

1. Eigenständiges Alphabet-Racer-Spiel, Weltenauswahl, Eingaben und Laufzeitaufbau lokalisieren.
2. Vorschau-PNG als visuelle Referenz festlegen und unverändert sichern.
3. Spiel-, Asset- und Build-Ausgangsstand sichern.
4. Qualitätsziele für Spielstart, Lesbarkeit, Bedienung und Offline-Auslieferung notieren.

**Abnahme:** Das Originalspiel und die Referenz bleiben nachvollziehbar; Änderungen sind dem Minigame zuzuordnen.

### 1. Galaxy-Universe-Vertikalscheibe — umgesetzt und technisch abgenommen

1. Vorschaugrafik als Gestaltungsreferenz verwenden, anschließend eingebettete Bedienfelder, Titel, Buchstaben und Schiff aus dem Hintergrund entfernen.
2. Bereinigte Panorama-Kulisse in ein effizientes lokales Webformat umwandeln.
3. Perspektivische Fünf-Spur-Strecke, mit der Kulisse ausgerichtete Spurmarkierungen und dezente Kamerafahrt ergänzen.
4. Eigenständige, animierte Schiffsilhouette mit Triebwerkslicht einsetzen.
5. Galaxy Universe als Startwelt setzen und bisherige fünf Weltenkarten einschließlich der vier vorhandenen Welten weiter anbieten.
6. HUD und Buchstaben-Missionslogik der bestehenden Spielschleife verwenden.
7. Kamerafahrt und Hintergrund-Parallaxe mit der Einstellung „Reduzierte Bewegung“ koppeln.
8. Eigenständige Offline-HTML mit eingebettetem WebP erzeugen.

**Abnahme:** Spiel startet in Galaxy Universe, die Buchstabensteuerung bleibt in Betrieb, die Mission ist sichtbar, und die lokale Standalone-Datei funktioniert ohne Netz.

### 2. Funktion und Bedienung absichern — automatisierte Abnahme erledigt

1. Automatisierte Browserläufe für Quell- und Standalone-Fassung auf Desktop- und Mobilansicht ausführen.
2. Spielstart, Pausieren/Fortsetzen, Tastaturpause, Rückkehr zum Menü und Einstellungsdialog prüfen.
3. Konsole auf Laufzeitfehler und Netzwerkprotokoll auf unerwartete externe Anforderungen prüfen.
4. Responsive HUD- und Missionskarten in repräsentativen Größen visuell prüfen.
5. Screenshotnachweise und Testergebnis mit Datum und Laufumgebung dokumentieren.

**Abnahme:** Die Bedienungswege funktionieren ohne Fehler; Kerntexte und Missionsbuchstaben bleiben lesbar und erreichbar.

### 3. Lernfluss und Trefferfeedback — nächste Produktstufe

1. Spielziel, aktiver Zielbuchstabe und Fortschritt über alle Missionszustände hinweg prüfen.
2. Treffer-, Fehlspur-, Combo- und Levelaufstieg mit klar unterscheidbaren, kurzen Rückmeldungen versehen.
3. Partikel, Blitze und Audiohinweise auf Dauer, Lautstärke und gleichzeitige Anzeige begrenzen.
4. Farbunabhängige Hinweise für Treffer und Fehler sicherstellen.
5. Pause und Einstellungen im Spielzustand testen; Wiederaufnahme darf den Missionsfortschritt nicht verändern.
6. Einen vollständigen Alphabetdurchlauf sowie Sieg- und Ergebniszustände prüfen.

**Abnahme:** Lernziel, Reaktion auf Eingaben, Fortschritt und Abschluss sind für die Zielgruppe verständlich; keine visuellen Effekte verdecken Zielbuchstaben oder wichtige Texte.

### 4. Grafikqualität und Performance abstimmen — nach Basismessung

1. Referenz gegen Desktop, mobiles Hochformat und breites Fenster vergleichen.
2. Perspektive, Spurabstände, Kontrast, HUD-Sicherheitsabstände und Textgrößen iterativ justieren.
3. Bildrate, Ladezeit und GPU/CPU-Auslastung auf mindestens einem Desktop- und einem Mobilgerät messen.
4. Bei Bedarf Partikeleffekte und Auflösung nach Geräteleistung staffeln.
5. Systemeinstellung „Bewegung reduzieren“ zusätzlich zum Spielschalter berücksichtigen, sofern der bestehende Laufzeitaufbau dies sauber unterstützt.

**Abnahme:** Messwerte, Testgeräte und Qualitätsstufe sind dokumentiert; Text und Trefferzonen bleiben unabhängig von der Qualitätsstufe gleich.

### 5. Freigabe und wiederverwendbares Skin-Muster

1. Barriere-, Responsive-, Offline- und Browserabnahme anhand der Statusdatei ausführen.
2. Referenzabweichungen, bekannte Einschränkungen und Freigabeentscheidung dokumentieren.
3. Erst nach der Alphabet-Racer-Abnahme wiederverwendbare Trennung von Spielmechanik, Weltgrafik, Skin-Assets und HUD konkretisieren.
4. Weitere Skins als austauschbare Ressourcen anschließen, ohne je Spiel duplizierte Buchstabenlogik.

**Abnahme:** Ein dokumentierter Releasekandidat ist rücksetzbar, der Offline-Build stimmt mit dem Quellstand überein, und bekannte Einschränkungen sind transparent.

## Definition of Done für den ersten Galaxy-Releasekandidaten

- Galaxy Universe startet standardmäßig; vorhandene Weltwahl und Spielmodi funktionieren weiter.
- Die Alphabeteingabe, Spurwahl, Mission, Pause und Ergebnisnavigation funktionieren.
- Desktop- und Mobilansicht lassen sich ohne verdeckte zentrale Bedienelemente bedienen.
- Eingestellte reduzierte Bewegung deaktiviert die starke Flugbewegung.
- Quell- und Standalone-Ausgabe enthalten denselben Spielstand; die Standalone-Ausgabe lädt offline.
- Build-, Browser- und Offline-Prüfungen sind nachvollziehbar dokumentiert.
- Referenz- und aktuelle Spielaufnahmen sind für den visuellen Vergleich abgelegt.

## Noch offen

- Vollständiger Missionsdurchlauf mit richtigen und falschen Buchstaben einschließlich Ergebnisbildschirm.
- Visuelle Abnahme gegen die Referenz auf einem realen Touchgerät.
- Leistungswerte auf Zielgeräten und eventuelle adaptive Qualitätsstufen.
- Freigabe der Stilrichtung und der endgültigen visuellen Abstände.

# Antwortflug: gemeinsame Strecke statt Antwortmenü

Der alte Quiz-Effekt verschob Text kurz innerhalb einzelner gerahmter Felder. Nach weniger als einer Sekunde standen optisch vier Antwortfelder da. Die neue Darstellung hat einen gemeinsamen Horizont und eine perspektivische Strecke. Die Antwortschaltflächen selbst bewegen sich über etwa 2,45 Sekunden aus der Ferne nach vorn, anstatt nur ihren Text zu animieren. Nach der Landung bleiben alle Entscheidungen offen, ohne Countdown.

## Anwendung in den Spielen

- Die zehn Einzelantwort-Quizspiele verwenden dieselbe Strecke. Richtig/Falsch wird erst nach der Wahl dargestellt. „Einflug abspielen“ zeigt die Animation erneut, ohne Antwort, Punktestand oder Runde zu ändern.
- Wörter Racer: Buchstaben oder Silben fliegen bei jedem neuen Wort ein. Die Anzeige baut sich beim Auswählen oder Rückgängig nicht erneut animiert auf.
- Memory Galaxy: Neue Karten kommen verdeckt an. Normales Umdrehen startet die Animation nicht neu und zeigt keine Paare im Voraus.
- Music Galaxy: Die spielbaren Tonfelder haben einen Einflug. Die Hörphase bleibt getrennt und nicht bedienbar.
- Insel der Gefühle: Die neutralen Handlungsoptionen fliegen ein; keine Richtig/Falsch-Wertung.
- World Explorer 3D: „Antwortflug“ ist ein zusätzlicher wählbarer Umrissmodus. Er zeigt vier Länderoptionen zu einem frischen, nicht bereits verratenen Ziel. Die direkte Globus-Auswahl und die Tastaturliste bleiben verfügbar.
- Alphabet Galaxy 3D und Mathematik Racer behalten ihre vorhandene Flugmechanik.

## Prüfung und Grenzen

Die Offline-Browsertests messen tatsächlichen Weg und Größenänderung der Karten, nicht nur den Namen der CSS-Animation. Die Spezialspiele haben einen separaten Test, einschließlich Richtig-Ergebnis und Rückweg zum Globus. Reduzierte Bewegung ist standardmäßig ohne automatischen Einflug; nur eine ausdrückliche Betätigung von „Einflug abspielen“ in den gemeinsamen Quizspielen zeigt ihn einmal. Keine Veröffentlichung und kein Wechsel der bisherigen Medien.


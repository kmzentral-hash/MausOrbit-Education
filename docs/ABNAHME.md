# Abnahme der lokalen Vorschau 0.1.0

Datum 14. Dezember 2026.

| Prüfung | Beobachtung |
|---|---|
| Produktionsbuild und Reproduzierbarkeit | Build und Bytevergleich von Root- und dist-Ausgabe erfolgreich. Node 24.20.0 |
| Unit-Tests | 3 von 3 bestanden. Eindeutiger Spielekatalog, unterschiedliche Szenengeometrie und gültiger GLB-Header mit internem Puffer |
| Windows-Starter | Beide Modi `--check-only` und `--no-browser` erfolgreich. Der normale Browserstart per Starter ist separat auf Zielgeräten zu prüfen |
| Standalone-Bestand | Alle 17 Spiele einzeln im installierten Microsoft Edge geöffnet. Keine unbehandelten JS-Fehler beim Öffnen |
| Single-File-Browser | Microsoft Edge öffnete eine isolierte Kopie aus einem leeren Ordner mit deaktiviertem Netz über file://. GLB geladen, alle fünf Szenen auswählbar, 17 Launcher-Einstiege und Fokus-Rückgabe geprüft. Keine externen Unterressourcen, unbehandelten Fehler oder CSP-Verletzungen im Ablauf |
| Spielmechanik | World Explorer per Tastatur vollständig mit 80/80 Punkten, Fehlversuch und Neustart. Geometry Galaxy per Tastatur vollständig mit 60/60 Punkten und Neustart |
| Download | Im Offline-Browser erzeugte HTML-Kopie erneut per file:// geöffnet. 17 Katalogeinträge und eingebettetes GLB verfügbar |
| Fallback | Touch-Start bei 390 CSS-Pixeln mit emuliertem WebGL2-Ausfall. Kein horizontaler Seitenüberlauf |
| 360°-Referenz | Bei der Nachbarwebsite 4 von 4 Asset-Checks und 9 von 10 Experience-Tests bestanden. Cybermouse-/Sprachguide-Test nach 30 Sekunden abgebrochen |

Die Aufnahmen zeigen den tatsächlich geöffneten Build unter Edge. [Galaxy](screenshots/galaxy.jpg), [Ocean](screenshots/ocean.jpg), [Desert](screenshots/desert.jpg), [Rainbow](screenshots/rainbow.jpg), [Candy](screenshots/candy.jpg).

## Offene Release-Gates

- Premiumqualität, fertige Weltproduktion, 3D-Gameplay in den Racern, vollständiges SDK und Browser-Integration der übrigen Spieltypen.
- Vollständige Spiel-, Modus- und Fachprüfung, Inhaltsumfang pro Klassenstufe und Freigabe durch pädagogische Fachkräfte.
- Geräte- und Browsertests auf physischen Mobilgeräten, Screenreader, Animation und Audio in den Spielen, Prüfung nach WCAG 2.2, Zielhardware und Laufzeitmessungen.
- Vertiefte Sicherheitsprüfung und Datenflüsse auf der tatsächlichen Hosting-Umgebung, Rechteprüfung des Altbestands, Bestätigung der Betreiberangaben und Rechtsfreigabe.
- CI auf GitHub, bestätigte Webadresse, Integration ins bestehende Portfolio-Panel und öffentliche Abnahme durch den Projekteigentümer.

# Bestandsaufnahme und Referenzarchitektur

Stand 14. Dezember 2026. Gesichert vor Umbau unter `../MausOrbit-Backups/education-m0-20261214-153401536`.

| Ressource | Befund | Weiterverwendung |
|---|---|---|
| Ursprüngliche index.html | Funktionierender Launcher mit eingebetteten Spielkopien, Rechtsentwürfen und Shader für eine bildschirmfüllende Fläche | Oberfläche, Katalog, Offline-Download und Launcher als modulare Quellen übernommen |
| Spielehandbuch, 35 Seiten, v1.1 | Planung für zwei Ausgangsspiele und 16 weitere Konzepte mit gesonderten Lernzielen, Generator-Prompts und Offline-Gates. Katalog gegen HTML-Dateien abgeglichen | Anforderungen für Fach- und Spielprüfung |
| MausOrbit-Logo PNG, 1,98 MB | Vorhanden. Rechte am Grafikbestand und Verwendung in der Veröffentlichung ungeprüft | Original bleibt lokal. Aktueller Build übernimmt das vorhandene Orbit-Zeichen der Oberfläche |
| Alphabet Racer, Mathematik Racer, Wörter Racer | Separate HTML-Spiele mit Canvas-Projektion, Eingaben und Menüs. Start im Browser geprüft. Vollständige Runden und alle Modi offen | Alphabet und Mathematik zuerst für SDK und 3D-Integration migrieren. Wörter für Wortpool- und Sprachtests |
| English Galaxy, Memory Galaxy, Music Galaxy | Separate Prototypen für Wortwahl, Kartenpaare und Tonfolgen. Start geprüft | Jeden Modus gegen die Spielanforderungen prüfen |
| Geometry Galaxy, Time Explorer, Money Galaxy, LeseAbenteuer, Body Explorer, Junior Science Lab, Ocean Explorer, Space Explorer, Tierdetektiv, Insel der Gefühle | Separate HTML-Prototypen. Gemeinsames Quizmuster mit Fragen, CSS-Skin und Canvas-Sternen. Start geprüft | Geometry-Runde zusätzlich getestet. Die spielspezifischen Handbuchfunktionen sind nur teilweise vorhanden |
| World Explorer | Separate schematische Vektorkarte mit Kontinent-Quiz. Start und vollständige Tastaturrunde geprüft | Erhält Test für falsche Antwort und Neustart |
| Karaoke Galaxy | Aus Handbuch 1.1 entfernt | Ausgeschlossen |

Der Vergleich umfasste den aktiven Projektordner, relevante Nachbarn, das referenzierte LocalOffice-Archiv sowie die identifizierten Studio-M360- und 360°-Quellen. Weitere Archive bleiben unverifiziert und wurden nicht als aktuelle Quelle eingebunden.

| Referenz | Beobachtete Struktur und Startentscheidung |
|---|---|
| UpdatePilot-AI | `start.bat` validiert Argumente und delegiert an Startlogik. Projektpaket, Tests, Lockdatei, GitHub- und Sicherheitsdokumente |
| PerformancePilot-AI | Schlanker Starter sucht vorhandenes Python, unterbindet Runtime-Installation. Separate Tests, Lizenz und Release-Hinweise |
| LocalOffice AI unter `ARCHIV!` | Backend, Frontend, Spikes und Tests. Starter bevorzugt lokale venv und prüft dann explizit Python ≥3.12. Archivstand |
| BackupPilot-AI | Starter delegiert an Payload-Starter. Release- und Lizenzdateien im äußeren Projekt |
| BelegFlow-AI | Strukturierter Starter mit Prüf- und Headless-Modus, isolierter venv, separaten Anforderungen und Abnahmebericht |
| STUDIO-M360-STARTSTANDARD.md | Kurzer Erstcheck, feste Exitcodes und bekannte reversible Reparaturen. Education baut nur projektlokale Artefakte. Das Startskript prüft vorhandene Werkzeuge und führt keine Installation durch |
| MausOrbit Experience Hall | Three.js 0.187.0, modulare Kamerabewegung, React-basierte Hallenansicht, HDRI-Konvertierung, Blender-Interior-Builder und Godot-Benchmark. Gleiche Three.js-Version und geprüftes lokales HDRI wiederverwendet |
| Experience Hall Tests | 9 von 10 Node-Tests bestanden. Der Cybermouse-/Sprachguide-Test lief in einen Timeout. Die 4 Asset-Checks bestanden. Avatar, Sprachausgabe und Hallenoberfläche wurden nicht portiert |
| Website-Integration | `../MausOrbit/shared/content/portfolio.json` und vorhandene Website-Vorschauen identifiziert. Änderung am gültigen Portfolio-Panel bleibt nach fachlicher Freigabe und Festlegung des Ziel-Links offen |

| Skin-Vorschauen | Fünf PNGs für Galaxy, Ocean, Desert, Rainbow und Candy unter assets/Vorschau Skins | Eingebettet als optimierte WebP-Daten | Rechteprüfung offen |

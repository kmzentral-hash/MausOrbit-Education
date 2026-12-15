# Lernbilder: Einbau und lokale Abnahme

## Umfang

- 64 Originalmotive wurden anhand des Katalogs und vorhandener Prüfsummen erfasst. Der gebaute Katalog enthält 64 optimierte transparente PNGs. Die Original-PNGs bleiben separat.
- 14 Spiele haben Bildzuordnungen. Mathematik Racer, Geometry Galaxy und Space Explorer verwenden weiterhin ihre vorhandenen Darstellungen. Die CC-BY-Planetendarstellungen sind nicht in diesem Paket.
- Mit Daten-URLs im Offline-Build. Jeder isolierte Spiel-iframe erhält nur seine Bildliste. Bilder werden nicht von einem Server nachgeladen. Fehlende Bilder lassen die vorhandenen Text-, Emoji- oder SVG-Alternativen bestehen.
- Die Zuordnung erfolgt nach Aufgaben-/Motiv-ID oder eindeutigem Begriff, nie nach dem zufälligen Rundenindex. Memory zeigt Bilder erst auf aufgedeckten Karten. Leseabenteuer zeigt freigegebene Bilder erst nach richtiger Antwort; ein Weiter-Knopf lässt Zeit zum Ansehen.
- Insel der Gefühle bleibt unbewertet. Die 8- oder 13er-Runde enthält nur Situationen der ausgewählten Klasse. Pro Klasse haben drei Situationen ein Bild.

## Bewusst ausgenommen

Die ursprünglich unpassenden Fassungen von L01, L02, L08 und L09 bleiben aus dem Spiel. Die vier korrigierten Motive zeigen Mila und ihren Vater, Ben und seine Oma, Pia in der Bücherei sowie Malik und seine Mutter. Sie werden, wie die anderen sechs Lesemotive, erst nach einer richtigen Antwort sichtbar. Die ursprünglichen Dateien wurden nicht überschrieben.

## Rechte und Freigabe

Die ergänzten Bilder haben einzeln dokumentierte Herkunft und Prüfsumme. CC0-Medien und projektbezogene KI-Ausgaben sind getrennt erfasst; die Bilder werden nicht als MIT umetikettiert. Rechte an bereits vorhandener Startkunst, Skins und Audio, Betreiber-/Datenschutzhinweise, reale Mobilgeräte, Screenreader und eine fachliche Lerninhaltsfreigabe bleiben separate Abnahmepunkte. Keine Veröffentlichung und kein Push.

## Reproduzieren

`npm run build`, `npm run quality`, `npm test`, `npm run check`. Browserprüfung an der ausgelieferten Offline-Datei: `python tests/picture-integration.py`, optional mit `--mobile`; der allgemeine Durchlauf ist `python tests/offline.py`. Paket: `python scripts/package.py`. Das Quell-ZIP schließt die aktiven PNGs ein, nicht die Recherche- und Arbeitsordner. Der Browser-Smoke testet vorhandene Bedienwege, keine vollständige curriculare Abnahme.


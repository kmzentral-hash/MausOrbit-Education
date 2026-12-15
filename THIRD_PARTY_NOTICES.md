# Medienvorschau: Provenienzhinweis

Dieses getrennte Vorschauprofil ersetzt Bild- und Audio-Slots durch eigenständige prozedurale Kandidaten. Aktuelle Slot-Hashes und Herkunft: [MEDIENVORSCHAU.md](docs/MEDIENVORSCHAU.md). Nachfolgende Bestandsdokumentation zum ursprünglichen Medienbestand ist historisch und kein Freigabebeleg.

# Asset- und Lizenzinventar

## Eingebettete Schreibschrift

Die Datei `assets/fonts/caveat/Caveat-Regular.ttf` wird im Wörter Racer als handgeschriebene Schrift eingebettet, damit sie auch in der Single-HTML- und Offline-Fassung verfügbar ist. Caveat stammt von Pablo Impallari / Caveat Project Authors und steht unter SIL Open Font License 1.1. Die unveränderte Lizenz liegt neben der Schrift unter `assets/fonts/caveat/OFL.txt`. Quelle: [googlefonts/caveat](https://github.com/googlefonts/caveat).

| Asset-ID | Datei | Quelle und Urheber | Lizenz | Kommerziell und weiterverteilbar | Namensnennung | Status |
|---|---|---|---|---|---|---|
| radkow-lake | assets/radkow_lake_1k.hdr | [Poly Haven, Grzegorz Wronkowski](https://polyhaven.com/a/radkow_lake) | [CC0 1.0](https://polyhaven.com/license) | Ja | Freiwillig | Eintrag überprüft. SHA-256 mit lokaler Referenz abgeglichen und im Build geprüft |
| three | HTML-Bundle, Paket 0.187.0 | [Three.js r187](https://github.com/mrdoob/three.js/tree/r187) | MIT | Ja | Copyright und Lizenztext erforderlich | Originaler Paketlizenztext in der HTML-Datei eingebettet |
| learning-crystal | Generiertes GLB im HTML-Build | Projektgeometrie aus scripts/model.mjs | MIT für eigenen freigegebenen Code und daraus erzeugte Geometrie | Ja, soweit Rechte freigegeben | MIT-Lizenzhinweis | Technisch geprüft |
| world-studies | src/worlds.js | Prozedurale Projektgeometrie | MIT für eigenen freigegebenen Code | Ja, soweit Rechte freigegeben | MIT-Lizenzhinweis | Technisch geprüft |
| legacy-content | 18 HTML-Quelldateien | Lokaler Bestand, inklusive Emoji-/Systemschriftzeichen und synthetischer Audiosequenzen | MIT-Ziel für eigenen freigegebenen Code. Einzelprüfung der Altinhalte offen | Offen bis Freigabe | Offen | Entwicklungsvorschau |
| brand-logo | mausorbit-logo.png | Lokaler Markenbestand | Rechteprüfung offen | Offen | Offen | Kein Bestandteil des HTML-Builds |
| game-soundtracks | assets/audio/*.mp3 | Vom Nutzer bereitgestellte MP3-Dateien; Metadaten nennen „lumoswuppertal“ als Künstler | Nicht verifiziert | Nutzung im lokalen Entwicklungsbuild vom Nutzer angefordert; Weiterveröffentlichungsrechte offen | Nicht geklärt | Vier Titel stehen zur automatischen oder manuellen Auswahl im Launcher bereit; das MausOrbit-Education-Theme ist entfernt |
| world-country-map | assets/world-countries-110m.json | [Natural Earth](https://www.naturalearthdata.com/downloads/110m-cultural-vectors/), Ländergeometrien 1:110m | Public Domain | Ja | Freiwillig | Lokal in World Explorer eingebettet; reduzierte Kartendaten für 177 Länder/Hoheitsgebiete |
| alphabet-world-previews | assets/alphabet-skins/*.webp | Vier komprimierte WebP-Kopien bereitgestellter Skinbilder sowie eine komprimierte Kopie der bereinigten Galaxy-Spielgrafik | Nicht verifiziert | Nutzung im lokalen Entwicklungsbuild vom Nutzer angefordert; Weiterveröffentlichungsrechte offen | Nicht geklärt | In Launcher, Spielwelten, Auswahlkarten und Offline-Dateien eingebettet; keine Urheberangabe ergänzt |
| landing-galaxy-art | assets/mausorbit-landing-galaxy.webp | Neu erzeugte Artwork-Bearbeitung der vom Nutzer bereitgestellten Referenz `assets/Vorschau Skins/mausorbit_education_startseite.png` | Generierte Projektgrafik; Rechteprüfung vor externer Veröffentlichung offen | Vom Nutzer zur lokalen Vorschau angefordert; Weiterveröffentlichung offen | Keine Quellen-Nennung in der Grafik | Bild enthält keine eingebetteten Texte oder UI; Darstellungstexte werden als HTML gerendert |
| handwriting-caveat | `assets/fonts/caveat/Caveat-Regular.ttf` | Caveat Project Authors / Pablo Impallari; [offizielles Google Fonts GitHub-Repository](https://github.com/googlefonts/caveat) | SIL Open Font License 1.1, vollständige Lizenzdatei lokal mitgeliefert | Einbettung und Weiterverteilung mit der Anwendung erlaubt, Schriftdatei nicht separat verkaufen | Copyright und OFL neben der Schrift mitgeliefert | Im Offline-Build als Data-URL für Wörter Racer gebündelt; keine externen Schriftabrufe |

## Bereitgestellte Skin-Vorschauen

Die Skinbilder stammen aus dem bereitgestellten Projektordner. Vier Vorschaubilder und die Galaxy-Spielgrafik werden als optimierte WebP-Dateien in der globalen Spieleumgebung verwendet. Urheberschaft und Weiterverwendungsrechte bleiben vor Veröffentlichung zu prüfen. Das MausOrbit-Logo wird nicht eingebettet.

# Startseite und Galaxy-Racer im Spiele-Launcher

## Gemeinsame Umgebungen für alle Spiele

- Alle 17 Titel haben im gemeinsamen Launcher dieselbe Auswahl: Galaxy Universe, Ozeanwelten, Wüstenrennen, Regenbogeninseln und Candy World.
- Vor jedem Spielstart erscheint ein Vorbereitungsschritt mit Alter, Klassenstufe und Spielwelt. Die Werte werden lokal gespeichert und in das Spiel übergeben.
- Die Auswahl wechselt den lokalen Skin direkt im aktiven Spiel. HTML-Spielflächen zeigen die Umgebung als ruhige animierte Hintergrundkulisse; Mathematik Racer, Wörter Racer und English Galaxy zeichnen sie direkt in ihre Canvas-Hintergründe. Alphabet Galaxy 3D behält seine eigenen fünf Weltkarten und synchronisiert sie mit dem Launcher.
- Mathematik Racer bietet jetzt dieselben fünf Namen, Kurzbeschreibungen und Vorschaubilder wie Alphabet Galaxy 3D. Der bisherige Satz Galaxy Nebula, Hyperraum, Planetenwelten und Cyber City ist entfernt.
- Vier MP3-Soundtracks werden beim bestätigten Spielstart zufällig aus einem gemischten Stapel ohne Wiederholung bis zum Verbrauch aller vier ausgewählt und geloopt. Während Music Galaxy pausiert der Hintergrundtrack, damit die Tonaufgaben hörbar bleiben. Standardlautstärke 30 Prozent. Das MausOrbit-Education-Theme wurde aus dem Build entfernt.
- Bild- und Audiodaten liegen lokal in der Offline-Datei; die Umgebung respektiert `prefers-reduced-motion`.

## Umgesetzt

- Start-Build öffnet die aktualisierte Spielebibliothek mit einer bereinigten Galaxy-Universe-Heldenillustration. Überschriften, Knöpfe und Laufzeittexte bleiben echte HTML-Elemente.
- Die Weltvorschau verwendet für Galaxy, Ocean, Desert, Rainbow und Candy exakt die jeweils eingebettete Originalansicht. Die Bilder werden ohne Beschnitt angezeigt und bewegen sich sanft; der Bewegungsschalter hält diese Vorschau an. Die synthetische Landschaft wird nicht mehr als Weltansicht ausgegeben.
- Der Website-Build bindet `assets/alphabet-racer-galaxy-clean.webp` zusätzlich als Daten-URL in die Spielkarte des Alphabet Racers ein. So bleibt das Bild im abgeschotteten `srcdoc`-Frame verfügbar.
- Der Launcher macht den Frame vor dem Laden sichtbar. Der Alphabet Racer misst seine Canvas nach dem ersten Layout erneut, damit die Spielfläche im isolierten Frame nicht bei 0×0 startet.
- Beim Alphabet-Racer-Start wird die neue Galaxy-Fahrt mit der vorhandenen Missionslogik und dem bestehenden HUD geöffnet.
- Der Offline-Einzeldatei-Download enthält die Startgrafik und den eingebetteten Spielhintergrund weiterhin ohne externe Unterressourcen.

## Browserabnahme

- Microsoft Edge, offline, Desktop und 390px Mobilansicht.
- Startgrafik und alle fünf Original-Weltvorschauen wurden geladen; die Weltwahl aktualisiert Bild und Welt-ID synchron.
- Alle 17 Spielkarten lassen sich im isolierten Launcher öffnen und schließen.
- Alle 17 Spiele empfangen die ausgewählte lokale Skinwelt; alle fünf Auswahlkarten und der Missionsstart wurden für Mathematik Racer geprüft.
- Beim Alphabet Racer wurde die eingebettete Auswahl aller fünf Skins samt Missionsstart in der Website getestet; Galaxy-Hintergrund (1672×941) und HUD sind aktiv.
- Zufallsmodus, Loop, Lautstärkeregler und Stopp beim Schließen sind automatisiert geprüft.
- Keine unerwarteten externen Unterressourcen oder unbehandelten Browserfehler.
- Projekttests: 3/3 bestanden.

## Aufnahmen

- [Startseite Desktop](screenshots/homepage-galaxy-desktop.jpg)
- [Startseite Lernweltenbereich](screenshots/homepage-galaxy-worlds.jpg)
- [Startseite Mobil](screenshots/homepage-galaxy-mobile.jpg)
- [Alphabet Racer im Launcher, während der Mission](screenshots/alphabet-racer-in-library-flight.jpg)
- [Mathematik Racer mit Ozeanwelt-Kulisse](screenshots/mathematik-racer-ocean-gameplay.jpg)
- [Geometry Galaxy mit Galaxy-Universe-Kulisse](screenshots/geometry-galaxy-universe-menu.jpg)

## Grenzen

- Die Startseitenvorschau ist eine langsame Bildbewegung des Original-Artworks, keine interaktive 3D-Szene. Die tatsächlich laufenden Spiele behalten ihre jeweiligen Welt-Renderer und Skin-Auswahl.
- Auf einem physischen Mobilgerät wurde nicht getestet.
- Die Rechte zur externen Veröffentlichung der bereitgestellten Referenz und der daraus erzeugten Artwork-Bearbeitung wurden nicht geprüft; siehe [Asset-Inventar](../THIRD_PARTY_NOTICES.md).

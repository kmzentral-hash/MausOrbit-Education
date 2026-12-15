# Masterkonzept

**Zielversion 1.0.0.** Die Vorschau 0.1.0 weist Single-File-Build und eingebettete 3D-Assets nach. Die Release-Abnahme umfasst fertig entwickelte Premium-Welten, fachlich geprüfte Spiele und bestätigte Rechtsangaben.

## Architektur

- Der Build bündelt JS-Module mit esbuild 0.28.2 als klassisches Skript. CSS, Katalog, Spiele, HDR und GLB liegen in derselben Datei. Der Renderer liest Binärdaten direkt aus dem Dokument.
- Three.js 0.187.0 übernimmt WebGL2. Bei fehlendem oder verlorenem Grafik-Kontext zeigt dasselbe Element eine statische Farbfläche. Die Vorschau respektiert die Systemeinstellung für reduzierte Bewegung und stoppt während des Spiels sowie bei verborgenem Dokument.
- Die fünf Szenen verwenden eigene räumliche Anordnungen und Standardmaterialien. Radkow Lake liefert Umgebungslicht und ist in Rainbow als Panorama hinter der Geometrie sichtbar. Der GLB-Lernkristall wird beim Build erzeugt. Die Szenen sind stilisierte Studien.
- Der Launcher bettet Spielquellen per `srcdoc` in einen Frame mit Skriptausführung und isoliertem Ursprung ein. Die CSP untersagt externe Unterressourcen. Alte Speichervorgänge laufen im Launcher über die vorhandenen Fallbacks ohne dauerhaften Speicher. Vorlesefunktionen wählen lokale Stimmen. Künftige SDK-Nachrichten benötigen Quellfensterprüfung und ein enges Schema.
- Eine spätere Environment Factory kann die lokale Blender-Interior-Pipeline und den Godot-Benchmark als Vorlagen verwenden. Als Nächstes fehlen ein allgemeines Weltmanifest, Prüfung externer GLB-Referenzen, Textur- und Geometriebudgets sowie wiederholbare visuelle Abnahme. Ohne nachgewiesenen Nutzen bleiben Codec-Runtimes und Godot-Webexport außen vor.
- SDK-Priorität sind wiederverwendbare Spielzustände, Einstellungen, Eingabe, Pause, Ressourcenfreigabe und barrierearme HTML-Bedienelemente. Alphabet und Mathematik sind die ersten Zieladapter. Weitere Spiele folgen nach Lernziel und Szenentyp.
- [assets/Vorschau Skins/mausorbit_education_startseite.png](../assets/Vorschau%20Skins/mausorbit_education_startseite.png) dient als visuelle Designreferenz für die aktuelle und weitere Spiele-Webumgebungen: Weltraumkulisse, leuchtende Flugstrecke, Markenüberschrift und freundliche Lernfiguren an den Seiten. Für die aktuelle Startseite wurde daraus eine textfreie, responsive Galaxy-Heroillustration erstellt.
- Vier lokal eingebettete Spiel-Soundtracks aus `assets/audio/` beginnen beim Spielstart in einer zufälligen, bis zum Verbrauch aller vier Tracks wiederholungsfreien Reihenfolge, laufen in Dauerschleife und stoppen beim Schließen. Standardlautstärke ist 30 Prozent; Browser dürfen die Wiedergabe bis zur Nutzerinteraktion blockieren.
- Alle 17 Website-Spiele können eine der fünf lokal eingebetteten Skinwelten im Launcher auswählen. Die Umgebungsbilder bewegen sich sanft und berücksichtigen `prefers-reduced-motion`; die vorhandenen Lernaufgaben und Steuerungen bleiben erhalten.

## Pädagogische Zuordnung

Prüfhypothesen für Spielinhalte. Die Zuordnung ersetzt keine fachpädagogische Freigabe. Klassenangaben im Katalog stammen aus dem Bestand.

| Spiel | Bezugspunkt für Fachprüfung |
|---|---|
| Alphabet Galaxy 3D | Deutsch, Schriftspracherwerb, Grapheme und Laute |
| Wörter Racer | Deutsch, Schreiben, Rechtschreibstrategien |
| LeseAbenteuer | Deutsch, mit Texten umgehen, Informationen entnehmen |
| ZahlenRacer 3D | Mathematik, Zahlen und Operationen |
| Geometry Galaxy | Mathematik, Raum und Form, Symmetrie |
| Time Explorer | Mathematik, Größen und Messen |
| Money Galaxy | Mathematik, Rechnen mit Geld und Größen |
| English Galaxy | Englisch, Wortschatz und Hörverstehen, Einsatz in Klasse 3–4 abgleichen |
| Memory Galaxy | Überfachliche Konzentration und Merkstrategien |
| Music Galaxy | Musik, hören und unterscheiden, Rhythmus und Tonfolgen |
| Space Explorer | Sachunterricht, Sonnensystem als Vertiefung, thematische Grenzen prüfen |
| Body Explorer | Sachunterricht, Körper und Gesundheit |
| Ocean Explorer | Sachunterricht, Natur und Umwelt, Lebensräume |
| World Explorer | Sachunterricht, Raum und Orientierung, Kartenmodelle |
| Tierdetektiv | Sachunterricht, Tiere, Anpassungen und Lebensräume |
| Junior Science Lab | Sachunterricht, untersuchen, beobachten und erklären |
| Insel der Gefühle | Sachunterricht, Zusammenleben, Perspektiven und Gefühle |

## Recherchequellen

Abruf am 14. Dezember 2026.

- [Three.js WebGLRenderer](https://threejs.org/docs/pages/WebGLRenderer.html) beschreibt WebGL2. [GLTFLoader](https://threejs.org/docs/pages/GLTFLoader.html) unterstützt die Verarbeitung eingebetteter Modelldaten. [Three.js r187 MIT-Lizenz](https://github.com/mrdoob/three.js/blob/r187/LICENSE).
- [Khronos glTF 2.0.1](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html) beschreibt GLB und das PBR-Materialformat. [Khronos Blender-Exporter](https://github.com/KhronosGroup/glTF-Blender-IO) und [Godot 4.7 glTF-Export](https://docs.godotengine.org/en/4.7/tutorials/assets_pipeline/exporting_3d_scenes.html) liefern die Grundlage für Authoring-Versuche.
- [MDN zu iframe und srcdoc](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/iframe) beschreibt die Sandbox. [OWASP Cheat Sheet Series](https://owasp.org/projects/cheat-sheet-series) ist Referenz für die spätere vertiefte Sicherheitsprüfung.
- [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/) bildet den Prüfkatalog für Fokus, Bedienbarkeit, Kontrast, Ziele und Bewegung. Geltungsgrundlage sind [BASS NRW 15-1](https://bass.schule.nrw/19449.htm) sowie der dort referenzierte [Lehrplan Deutsch Primarstufe 2021](https://www.schulentwicklung.nrw.de/lehrplaene/lehrplan/283/ps_lp_d_einzeldatei_2021_08_02.pdf); fachbezogene Zuordnungen bleiben bis zum Item-Audit Prüfhypothesen.
- [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) dokumentiert statische Auslieferung. Vor der Veröffentlichung sind konkrete Host-Konfiguration, Datenerhebung und Betreiberangaben zu prüfen. [§ 5 DDG](https://www.gesetze-im-internet.de/ddg/__5.html), [§ 25 TDDDG](https://www.gesetze-im-internet.de/ttdsg/__25.html), [DSGVO](https://eur-lex.europa.eu/legal-content/dE/LSU/?uri=CELEX%3A32016R0679) und [BFSG](https://www.gesetze-im-internet.de/bfsg/index.html) sind Prüfreferenzen. Verantwortliche Stelle, Kontakt und die Anwendbarkeit einzelner Anforderungen brauchen Bestätigung.

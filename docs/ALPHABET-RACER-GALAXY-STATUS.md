# Alphabet Racer – Galaxy Universe und Skinwelten

## Stand

Die Fünf-Welten-Auswahl im Alphabet Racer verwendet jetzt passende Namen, Kurzbeschreibungen und die bereitgestellten Skin-Vorschaubilder. Die vorhandenen Lern- und Flugmechaniken bleiben erhalten.

| Skin | Kurzbeschreibung | Visual |
|---|---|---|
| Galaxy Universe | Leuchtende Neon-Rennstrecke durch Sternenfelder, vorbei an Planeten, Asteroiden und Warp-Toren. | Bereinigte Alphabet-Racer-Galaxy-Vorschau |
| Ozeanwelten | Rennstrecke durch Korallenriffe, Fische und klares blaues Wasser. | Unterwasserwelt-Vorschau |
| Wüstenrennen | Neonpfad durch Sanddünen, Felsbögen und eine sonnenwarme Oase. | Wüstenstrecke-Vorschau |
| Regenbogeninseln | Schwebende Inseln, Wasserfälle, Kristalle und ein leuchtender Regenbogen. | Regenbogeninseln-Vorschau |
| Candy World | Süße Neonstrecke zwischen Lutschern, Cupcakes und Schokolade. | Candy-Rennstrecke-Vorschau |

Die bisherigen prozeduralen Themen Galaxy Nebula, Hyperraum, Planetenwelten und Cyber City wurden durch diese vier Vorschaubildwelten ersetzt, weil ihre bisherigen Namen und generischen Kulissen keine Übereinstimmung mit den vom Projekt bereitgestellten Skinbildern hatten. Jede Auswahlkarte zeigt jetzt dasselbe Artwork, das während der zugehörigen Mission als Umgebung eingesetzt wird.

## Grafik und Offline-Paket

- Galaxy Universe behält die optimierte Spielgrafik als Hintergrund mit lesbarer, gerenderter Fahrbahn, animiertem Schiff und den Letter-Gates.
- Die vier weiteren Umgebungen verwenden komprimierte WebP-Fassungen der bereitgestellten Vorschaubilder. Die Bildinhalte sind in beiden Offline-Builds eingebettet.
- Die Kulisse bewegt sich sehr langsam mit leichter Kameradrift und Rotation. Die Bewegung wird durch die Einstellung für reduzierte Bewegung und `prefers-reduced-motion` abgeschaltet.
- Die Auswahlkarten enthalten Vorschaubilder und vollständige Kurztexte. Die bisherigen Spielregeln, Buchstabenmissionen, Punktwertung, Steuerung und HUD bleiben bestehen.

## Prüfung

`tests/alphabet-racer.py` prüft Quellfassung und eigenständige Offline-Datei in Edge, schaltet alle fünf Welten durch, startet je eine Mission, prüft die geladene Bildgröße, Pause, Rückkehr zum Menü, reduzierte Bewegung sowie Desktop- und Mobilansicht. Die Browserläufe melden keine JavaScript-Fehler und keine externen HTTP(S)-Anfragen.

| Prüfung | Ergebnis |
|---|---|
| Build und Abgleich der beiden HTML-Ausgaben | bestanden |
| Alle fünf Skinbilder im Auswahlmenü geladen | bestanden |
| Alle fünf Skins in Quell- und Standalone-Fassung gestartet | bestanden |
| Pause, Fortsetzen, Menü und reduzierte Bewegung | bestanden |
| Desktop (1500×940) und Mobilansicht (390×844) | bestanden |
| Vollständige Spielrunde bis zum Ergebnisbildschirm | noch offen |
| Reales Touchgerät und Geräteperformance | noch offen |

## Screenshotnachweise

- Auswahl: `docs/screenshots/alphabet-racer-skin-selection.jpg`
- Galaxy Universe: `docs/screenshots/alphabet-racer-skin-galaxy-flight.jpg`
- Ozeanwelten: `docs/screenshots/alphabet-racer-skin-ocean.jpg`
- Wüstenrennen: `docs/screenshots/alphabet-racer-skin-desert.jpg`
- Regenbogeninseln: `docs/screenshots/alphabet-racer-skin-rainbow.jpg`
- Candy World: `docs/screenshots/alphabet-racer-skin-candy.jpg`

Die Rechte für die bereitgestellten Bilddateien sind vor öffentlicher Weiterverwendung noch zu prüfen; der lokale Build enthält keine erfundene Urheberangabe.

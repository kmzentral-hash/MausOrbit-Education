# MausOrbit Education AI

### Interaktive Lernwelten für die Grundschule. Lokal und ohne Konto.

**Ein Open-Source-Tool von MausOrbit** · Portfolio-Tool 06 · **Version 0.1.0** · Entwicklungsvorschau

17 Minispiele und fünf interaktive Weltstudien für die Klassen 1 bis 4. Für den Offline-Start genügt ein aktueller Browser. Für das Spielen sind weder ein Konto noch eine Cloud-KI noch eine kostenpflichtige API nötig. KI wurde bei Entwicklung und einzelnen Lernbildern eingesetzt, nicht zur Bewertung der Kinder.

## Schnellstart unter Windows

1. [Aktuelles ZIP herunterladen](https://github.com/kmzentral-hash/MausOrbit-Education/archive/refs/heads/main.zip) und vollständig entpacken.
2. Im entpackten Hauptordner **`start.bat` doppelklicken**. Die App öffnet sich im Standardbrowser. Kein Node.js, npm oder Internetzugang nötig.
3. In der Spielebibliothek ein Spiel auswählen und die Runde starten.

Der ältere Release-Download v0.1.0 enthält noch den vorherigen Starter. Für den Ein-Klick-Start bitte das oben verlinkte aktuelle ZIP verwenden.

## Funktionen

- Deutsch, Englisch, Mathematik, Sachkunde, Geografie, Musik und soziale Reflexion
- Antwortoptionen mit klarer Darstellung und Unterstützung für reduzierte Bewegung
- World Explorer mit drehbarem Globus, Länderwahl und Antwortmodus
- Offline-Bilder und -Audio ohne externe Medienabrufe
- Start, Neustart und Rückkehr in die Spielebibliothek

## Selbst bauen

Entwicklungswerkzeuge: Node.js 22 oder neuer und npm; für das Packen Python 3. Abhängigkeiten über `npm ci` aus dem Registry oder einem gefüllten lokalen Cache installieren.

```sh
npm ci
npm run build
npm run build:alphabet
npm run quality
npm test
npm run check
npm run check:alphabet
```

Für einen Neubau unter Windows nach `npm ci` die Option `start.bat --no-browser` verwenden. Danach öffnet `start.bat` den fertigen Build. `python scripts/package.py` erstellt das Quell-ZIP samt SHA-256. Die Downloads und Prüfsummen gehören zur jeweiligen GitHub-Vorabversion, nicht in die Versionshistorie.

## Vorschau und Grenzen

Entwicklungsvorschau, kein als Lehrmittel freigegebenes Produkt. Fachliche Einzelabnahme der bewerteten Aufgaben, reale Mobilgeräte, Screenreader und der öffentliche Bereitstellungsstand sind noch offen. Keine individuellen Schülerkonten und keine Übertragung von Lernfortschritten. Die App ist für lokale Offline-Nutzung vorbereitet; kein öffentliches Webhosting der App in diesem Paket.

Abnahmeübersicht: [Veröffentlichungscheck](docs/RELEASE-CHECK.md) · [Testmatrix](docs/MINIGAME-TESTMATRIX.md)

## Lizenz

Eigener Projektcode unter [MIT](LICENSE). Abweichende Medien- und Drittanbieterlizenzen stehen in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) und in der [Medienherkunft](docs/MEDIENVORSCHAU.md). [MausOrbit](https://mausorbitde.netlify.app/) ist das zugehörige Portfolio.

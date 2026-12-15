# Testbericht

> Adresswechsel am 15.12.2026: Die aktuelle offizielle Hauptseite ist [MausOrbit](https://mausorbitde.netlify.app/). Die unten genannten Adressen dokumentieren den damaligen Stand.

Stand 14.12.2026. Ergebnisse werden nur nach tatsächlicher Ausführung eingetragen.

## Ausgeführt am 14.12.2026 (Windows / Microsoft Edge)

| Prüfung | Befehl | Ergebnis |
|---|---|---|
| Node-Tests | `npm test` | Bestanden: 15 Tests, 0 Fehler; Weltbewegung, reduced-motion-Ruhepose und Integration der Flugbahn-Quizabdeckung enthalten |
| Lint/Format | `npm run quality` | Bestanden: ESLint und Prettier |
| Hauptbuild | `npm run build` | Bestanden: Single-HTML mit 17 Spielen erstellt (40,128,351 Bytes) |
| Build-Reproduzierbarkeit | `npm run check` | Bestanden nach den Änderungen |
| Alphabet Build-Regel | `npm run check:alphabet` | Bestanden nach Aktualisierung des Standalone-Artefakts |
| Alphabet Regression | `BROWSER_CHANNEL=msedge python tests/alphabet-racer.py` | Bestanden: Quelle und Offline-Build, Desktop/Mobil, Pause, Tastatur, Menü, Einstellungen, Assets |
| Alphabet Build-Regel | `npm run check:alphabet` | Bestanden; Offline-Spiel 1,712,307 Bytes |
| Wörter Racer | `npm run test:words` | Bestanden: vorhandene Profil-, Silben-, Schreibschrift-, TTS- und Einstellungsprüfungen |
| Audio | `BROWSER_CHANNEL=msedge python tests/background-audio.py` | Bestanden: vier Tracks zufällig ohne Wiederholung bis zum Stapelende, 100% Standard/Maximum, Lautstärkeregler, Loop, Stopp beim Schließen und offline |
| Racer-Weitklicks | `python tests/racer-click-lanes.py` | Bestanden: Maus am entfernten Spurende löst richtige und falsche Antwort in Alphabet Racer und Mathematik Racer aus |
| Flugbahn-Quiz | `npm run test:flying-answers` | Bestanden: 10 Spiele, vier Spuren je Frage, persistente Fragefläche, reduced-motion-Prüfung in English Galaxy |
| Launcher Offline Smoke | `BROWSER_CHANNEL=msedge python tests/offline.py` | Bestanden nach Anpassung des alten Antwortbutton-Selektors: Vorstartoptionen aller 17 Spiele, Klassenprofile, Länderkarte und 25/50/100 Runden, Memory-Timer, Music Galaxy, Math-Halbierung, keine externen Requests/ungefangenen Fehler; Touch-Fallback |
| Quellpaket | `python scripts/package.py` | Bestanden: ZIP geprüft, 129 Dateien; Download auch in `dist/` vorhanden. SHA-256 steht in der lokalen Sidecar-Datei `MausOrbit-Education-Source.zip.sha256` und im Arbeitslog. |
| ZIP-Neuaufbau | Entpacken, `npm ci --offline`, Tests im entpackten ZIP | Bestanden: 82 Pakete installiert, 0 Audit-Schwachstellen, `quality`, 15 Node-Tests, beide Build-Checks und Offline-Browserprüfungen für zehn Antwortspiele, beide Racer, alle 17 Spiele, Audio, Wörter und Alphabet bestanden; neu erzeugtes ZIP hat denselben SHA-256 wie die Quelle. |
| MausOrbit-Web-Tests | `npm test` in `MausOrbit/web` | 15/16 bestanden. Der Cybermouse-/GLB-Ladetest erreichte in 30 s nicht den erwarteten Ladezustand. `npm run build` und `npm run lint` bestanden. |
| Profilregression | im `tests/offline.py` ergänzt | Bestanden: Klasse 4 vorausgewählt, Mathematik-Racer live auf Klasse 2 wechselbar; English/Wörter Racer/Insel zeigen Klassenprofil; Englisch Klasse 2 wählt optionale Begegnung |
| Vollständige pädagogische Abnahme | alle 17 Spiele | Nicht durchgeführt; fachliche Prüfung/Kindertest ausstehend |
| Fachliche Pädagogik / Kindertest | geeignete Fachbegleitung | Ausstehend; nicht durch Automation ersetzbar |

Der initiale Alphabet-Regressionstest war blockiert, weil kein Playwright-Chromium installiert war. Mit vorhandenem Microsoft Edge bestand derselbe Test. Beim ersten Offline-Lauf fand der neue Laufzeittest, dass die Task Engine wegen eines zu breiten Duplikat-Checks im Mathematik Racer nicht eingebettet wurde. Der Build-Check wurde auf eine dedizierte Script-ID korrigiert; anschließend bestand der vollständige Offline-Lauf. Die erste Englisch-Assertion erwartete Klasse 3 bei Profil Klasse 2; sie wurde fachlich korrekt auf die optionale Begegnung geändert.

Beim Offline-Lauf nach dem Einbau der Flugbahn-Auswahl suchte die bisherige Geometry-Assertion noch nach `.opt-btn`. Der Test wurde auf `.flying-choice-lane` aktualisiert; der erneute 17-Spiele-Lauf bestand. Im Link-Audit antwortet die öffentliche HTTP-Adresse noch mit einer Weiterleitung zur Netlify-Subdomain; Details und erforderliche DNS-/Hostingmaßnahme stehen in [Link-Audit](LINK-AUDIT-2026-12-14.md).

## Neue automatisierte Prüfabdeckung

- Task Engine: deterministisches Mischen, Zahlenfolgenbegrenzung, 1000 Seeds eindeutiger zulässiger Ablenker und strikte Klassenfilterung.
- Schema: als `verified` markierte Aufgabe ohne Quelle/Prüfer wird abgewiesen.
- Katalog: 17 eindeutige Schlüssel und je HTML-Quelldatei.
- Alle 17 Quellspiele behalten die native Browser-Zoomfunktion in der Viewport-Metadatenprüfung.
- Lernprofil-Einstellungen werden vor allen 17 Spielen angezeigt; Änderungen an Alter, Klasse und Welt-Skin kommen im Spiel an.
- World Explorer: 177 Geodatenziele eingebettet, falsche Antwort und Tastaturauswahl geprüft, vollständiger 25er-Lauf mit 25 verschiedenen Ländern; 50er/100er Starts geprüft.
- Memory Galaxy: gegensätzliche Karten, Menürückkehr während Timer und Neustart geprüft.
- Vorstartoptionen: jede der 17 Karten öffnet eine passende Spieleinstellung; Klasse 1–2 setzt 25er-Runden voraus, Klasse 3–4 50er-Runden; Werte werden im Spiel angewendet.
- Music Galaxy: Sequenzwiedergabe blockiert Pads, Stop/Menu räumt Timer auf, Profilpool zeigt 50 Missionen; Hintergrundmusik bleibt während des Musikspiels pausiert.
- Mathematik Racer: ungerade Halbierungsfolge wird nicht abgerundet; zu kurze Missionslänge wird vor Spielstart gemeldet.

## Wörter Racer – Nachtrag

- `npm run test:words` (Microsoft Edge, offline): bestanden. Direkter Spielstart, Klasse-2-Profil, „Gar-ten“-Trenner, Silbenkachelmodus, Lückenmodus, eingebettete Caveat-Schrift, auf Abruf und automatisch gesprochener Worttext, getrennte Stummschaltung, 8 zusätzliche Kacheln bei Auswahl 8, 4 bei Auswahl 4, Schriftbild-/Kontrast-/Großschrift-/Punktoptionen, korrekte Kleinbuchstaben-Kacheln sowie Einstellungen über Schließen/Neustart hinweg; keine JavaScript-Fehler oder externen Requests.
- Die Teststimme ist lokal im Testbrowser simuliert; damit wird der Wörter-Übergabepfad geprüft, nicht die Qualität oder Verfügbarkeit einer installierten Kinderstimme auf jedem Endgerät.

## Link-Audit und Flugbahn-Antworten – 14.12.2026

- Links/Routen wurden im MausOrbit-Education-Projekt, in `MausOrbit/web` sowie im statischen Portfolio `Webseite` geprüft. Der jeweilige Projekt-Routentest für die React-Website und 5/5 Link-/Anker-/Projektkartenprüfungen im statischen Portfolio bestanden.
- Vier GitHub-Projektziele und die referenzierten Asset-/Lizenzseiten antworteten auf den schreibfreien HEAD-Abruf mit 200. EUR-Lex antwortete mit 202. Die Formspree-Formularadresse antwortet auf GET mit 405 (sie nimmt Formular-POSTs entgegen); ein echter POST wurde nicht ausgelöst und ist damit nicht end-to-end geprüft.
- Befund öffentliche MausOrbit-Domain: DNS liefert `mausorbit.de` auf `88.99.101.251`. Dieser nginx-Server gibt `301 Location: https://mausorbit.netlify.app/` zurück; eine HTTPS-Verbindung zu `mausorbit.de:443` kommt aktuell nicht zustande. Die Benutzeroberflächen, Branding-Angabe, `robots.txt` und Sitemap verwenden lokal jetzt die bestätigte Adresse `http://mausorbit.de`, aber die öffentliche Weiterleitung kann nur über DNS-/Server-/Netlify-Konfiguration korrigiert werden. Die Netlify-Verbindung verlangt erneute Authentifizierung; keine Live- oder DNS-Änderung durchgeführt.
- Der Quell-ZIP-Link ist relativ. Das Archiv lag im Projektstamm, aber nicht in `dist/`; `scripts/package.py` kopiert das verifizierte ZIP nun zusätzlich nach `dist/MausOrbit-Education-Source.zip`, damit der Link bei `dist`-Auslieferung existiert.
- Racer-Test: weit entfernte Klicks auf der ganzen Spur zählen jetzt; falsche und richtige Antwort wurden in Alphabet Racer und Mathematik Racer getestet. Für Alphabet-, Mathematik- und Quizspiele bleibt die Racer-/Flugbahn-Funktion eine Teilabnahme, kein kompletter Mobil- oder Barrierefreiheitstest.
- Flugbahn-Regression: zehn Einzelantwort-Quizspiele zeigen vier Antwortspuren und behalten die Frageoberfläche; bei Geometry Galaxy wurde eine falsche und eine richtige Spur über einen Klick am äußersten Spurende ausgelöst. In English Galaxy wurde `prefers-reduced-motion` geprüft. Die zehn Spiele sind keine fachliche oder altersgerechte Freigabe.

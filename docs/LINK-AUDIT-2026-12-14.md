# Link-Audit – 14.12.2026

> Adresswechsel am 15.12.2026: Die aktuelle offizielle Hauptseite ist [MausOrbit](https://mausorbitde.netlify.app/). Die unten genannten Adressen dokumentieren den damaligen Stand.

## Umfang

Geprüft wurden Links und Routen aus den aktiven Quellständen von MausOrbit Education, `MausOrbit/web` sowie dem statischen Portfolio unter `Webseite`. Historische Backups und Archivkopien im Workspace wurden nicht geändert; sie enthalten bewusst ältere Fassungen. Die Prüfung umfasst lokale Route-/Ankerziele, relative Downloads und ausgewählte externe Linkziele.

## Befunde und Änderungen

- MausOrbit Education: Header, Footer und Impressumsangabe verwenden jetzt die bestätigte Adresse `http://mausorbit.de`.
- MausOrbit Website: `brand.json`, die aktive Website-Angabe im Impressum, `robots.txt`, Sitemap, Handover und Masterkonzept zeigen jetzt auf `http://mausorbit.de`.
- Öffentliche Weiterleitung: `mausorbit.de` löst aktuell auf `88.99.101.251` auf. Die dort antwortende nginx-Version liefert `301 Location: https://mausorbit.netlify.app/`. Eine Verbindung zu `mausorbit.de:443` war nicht möglich. Die Domain wird dadurch im Browser gegen die Netlify-Subdomain ausgetauscht. Es gibt keine entsprechende Regel in `MausOrbit/web/public/_redirects`; das Problem liegt außerhalb dieser lokalen Dateien in DNS-/Server-/Netlify-Konfiguration.
- Die Netlify-Projektverbindung im verfügbaren Connector verlangt eine erneute Authentifizierung. DNS-/Hosting-Einstellungen konnten deshalb nicht eingesehen oder geändert werden. Es wurde weder veröffentlicht noch DNS geändert.
- Quell-ZIP: Der Link `MausOrbit-Education-Source.zip` funktioniert vom Projektstamm. Das `dist`-Verzeichnis enthielt vor der Korrektur kein gleichnamiges Archiv. `scripts/package.py` kopiert das erstellte und geprüfte Archiv nun auch nach `dist/MausOrbit-Education-Source.zip`.
- MausOrbit React-Routen und Seitenlinks bestehen die lokalen Tests. Das statische Portfolio besteht 5/5 Link-, Anker-, Asset- und Kartenprüfungen. Vier dort verwendete GitHub-Repositories antworteten bei direkter Abfrage mit HTTP 200.

## Externe Ziele

Schreibfreie HEAD-Abfragen ergaben HTTP 200 für vier GitHub-Repositories sowie die Asset-/Lizenzseiten von Vinish, Creative Commons, ambientCG, Poly Haven und Mint. Die Rechtsquellen des Website-Impressums (Gesetze im Internet) antworteten mit 200; EUR-Lex antwortete mit 202. Der Formular-Endpunkt von Formspree lieferte auf GET 405 und auf HEAD 500. Das ist bei einem POST-Formular kein Nachweis eines defekten Formulars. Ein POST wurde nicht ausgelöst; die Formularübermittlung bleibt deshalb end-to-end ungeprüft.

## Verbleibender Schritt

Damit die Website im Browser unter der eigenen Domain bleibt, müssen die Domain-/DNS-Ziele beim zuständigen DNS-Betreiber (`ns.checkdomain.de`, `ns2.checkdomain.de`) sowie die primäre Domain und das TLS-Zertifikat der Netlify-Site korrekt aufeinander zeigen. Das ist nicht mit einem HTML-Link allein lösbar. Nach erneuter Netlify-Authentifizierung kann der konkrete Site-Status geprüft werden; eine Live-Änderung braucht weiterhin die ausdrücklich festgelegte Freigabe.

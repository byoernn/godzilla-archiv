# Godzilla Archiv

Statische Website mit allen Godzilla-Filmen von 1954 bis heute (chronologisch). Pro Film gibt es eine Anschauen-Seite. Dort wählst du Bild (Original / Colorized / Schwarz-Weiß) und Sprache (SUB / DUB / Deutsch / Original). Die Videos werden direkt vom [Internet Archive](https://archive.org) gestreamt.

- `index.html`: Filmliste mit Suche und Filtern
- `watch.html?film=<id>`: Anschauen-Seite
- `films.js`: Filmdaten mit den archive.org-Quellen (Item, Datei, Fassung)
- `subs/`: Untertitel (WebVTT), umgewandelt aus den SRT-Dateien der archive.org-Items. Sie liegen hier, weil archive.org keine CORS-Header für Untertitel sendet.

Diese Seite hostet keine Videos, sie verlinkt nur auf Uploads beim Internet Archive.

## Lizenz

© 2026 byoernn. Der Code und die eigenen Inhalte stehen unter der [GNU General Public License 3.0](LICENSE). Ausgenommen sind die Untertitel in `subs/`: Sie stammen vom Internet Archive und gehören ihren Rechteinhabern. Das gilt auch für Filmtitel und Filme.

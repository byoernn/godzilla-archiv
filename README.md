# Kaiju Archiv

Statische Website mit Godzilla als Startansicht. Die Chronik sortiert alle Einträge nach Kinostart, der Linienplan zeigt empfohlene Sichtungsfolgen. Durchgezogene Linien stehen für eine Sichtungsfolge. Der gestrichelte Übergang von Mothra (1961) zu Mothra vs. Godzilla (1964) ist optional. Die beiden amerikanischen Umschnitte bleiben separat erreichbar.

- Die Freitextsuche und die Kaiju-Auswahl öffnen von der Startansicht aus das gesamte Archiv. Danach lässt sich die Reihe einschränken.
- Im Linienplan blättert der Player innerhalb einer Folge und überspringt alternative US-Fassungen. Die Einzelgeschichten haben keinen automatischen Nachfolger. In der Gesamtchronik folgt er den Erscheinungsjahren. Über den Rücklink bleiben Filter und Suche erhalten.
- Der Kaiju-Index enthält die wesentlichen Auftritte, keine vollständige Liste aller Archivbilder oder Cameos. Im Auswahlfeld zählt der genaue Name, im Suchfeld auch ein Teil des Namens.
- O-Ton + UT steht für Japanisch mit englischen Untertiteln. DE bezeichnet deutschen Ton. Web schränkt auf Browserquellen ein. Bei externen MKVs muss die Spur im eigenen Player gewählt werden.

## Prüfung der 26 Ergänzungen am 27.12.2026

22 Originalfassungen mit Untertiteln, davon 19 als Browserquelle und drei als externe MKV. Untertitel und Sprachen wurden anhand der Uploadangaben, einzelner Vorschaubilder und bei Mehrspurdateien anhand der Trackdaten beurteilt. Die verknüpften Dateien antworteten bei stichprobenartigen Bereichsabfragen. Kein vollständiger Wiedergabe- oder Synchronitätstest. Die 41 übernommenen Datensätze bleiben unverändert.

Deutscher Ton ist bei Rodan, Varan, Gorath, The War of the Gargantuas und Gamera vs. Barugon verzeichnet. Teilweise weichen die Schnittfassungen ab. Bei Gorath ist die deutsche Spur nur über die MKV eingebunden. Gamera 3 enthält neben englischen auch deutsche Untertitel.

Für Gamera vs. Viras, Gamera vs. Jiger, Gamera: Super Monster und Kong: Skull Island konnte keine passende Kombination aus Originalton und Untertiteln bestätigt werden. Diese Einträge bleiben ohne Player.

## Entwicklung

Lokal mit `python -m http.server` starten. `node check-catalog.cjs` prüft Zuordnungen und neue Untertiteldateien ohne Netzverbindung.

- `extra.js` enthält die Ergänzungen mit Archive.org-Kennung und Dateinamen.
- `paths.js` enthält Sichtungsfolgen, Suchnamen und Kaiju.
- `map.js` zeichnet den responsiven Linienplan. `?view=tree` bleibt für ältere Links gültig.
- `catalog.js` steuert Ansichten, Suche und Filter.
- `index.html`: Filmliste mit Suche und Filtern
- `watch.html?film=<id>`: Anschauen-Seite
- `films.js`: Filmdaten mit den archive.org-Quellen (Item, Datei, Fassung)
- `subs/`: Untertitel (WebVTT), umgewandelt aus den SRT-Dateien der archive.org-Items. Sie liegen hier, weil archive.org keine CORS-Header für Untertitel sendet.

Diese Seite hostet keine Videos, sie verlinkt nur auf Uploads beim Internet Archive.

## Lizenz

© 2026 byoernn. Der Code und die eigenen Inhalte stehen unter der [GNU General Public License 3.0](LICENSE). Ausgenommen sind die Untertitel in `subs/`: Sie stammen vom Internet Archive und gehören ihren Rechteinhabern. Das gilt auch für Filmtitel und Filme.

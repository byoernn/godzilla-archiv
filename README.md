# Kaiju Archiv

Statische Website mit Godzilla als Startansicht. Die Chronik sortiert alle Einträge nach Erscheinungsjahr, der Linienplan zeigt empfohlene Sichtungsfolgen. Durchgezogene Linien stehen für eine Sichtungsfolge. Der gestrichelte Übergang von Mothra (1961) zu Mothra vs. Godzilla (1964) ist optional. Die beiden amerikanischen Umschnitte bleiben separat erreichbar.

- Die Freitextsuche und die Kaiju-Auswahl öffnen von der Startansicht aus das gesamte Archiv. Danach lässt sich die Reihe einschränken.
- Im Linienplan blättert der Player innerhalb einer Folge und überspringt alternative US-Fassungen. Die Einzelgeschichten haben keinen automatischen Nachfolger. In der Gesamtchronik folgt er den Erscheinungsjahren. Über den Rücklink bleiben Filter und Suche erhalten.
- Der Kaiju-Index enthält die wesentlichen Auftritte, keine vollständige Liste aller Archivbilder oder Cameos. Im Auswahlfeld zählt der genaue Name, im Suchfeld auch ein Teil des Namens.
- O-Ton + UT steht für Originalton mit englischen Untertiteln. DE bezeichnet deutschen Ton. „Im Archiv abspielbar“ beschränkt die Auswahl auf den eigenen Webplayer. Bei externen MKVs muss die Spur im eigenen Player gewählt werden.

## Serien und weitere Filme am 28.12.2026

29 Filme, neun Kurzfilme und elf aufklappbare Serien ergänzen den Bestand auf 116 Einträge. Die Godzilla-Startansicht bleibt bei den 41 bisherigen Filmen. Im Linienplan und unter „Alle nach Jahr“ zeigen Serien ihre Staffel- und Folgenliste. Der Rücklink öffnet die gewählte Folge wieder. Die Suche erfasst auch Episodentitel und Codes wie S01E04.

| Serie | Mit Originalton und englischen UT | Erfasst |
| --- | ---: | ---: |
| Zone Fighter | 26 | 26 |
| Ultra Q | 28 | 28 |
| Ultraman (1966) | 39 | 39 |
| Chibi Godzilla Raids Again, Staffel 1 | 13 | 13 |
| Godzilla Singular Point | 3 | 13 |
| Gamera Rebirth | 5 | 6 |
| Godzilla (Hanna-Barbera) | 0 | 26 |
| Godzilla: The Series | 0 | 40 |
| Monarch: Legacy of Monsters | 0 | 20 |
| Skull Island | 0 | 8 |
| Pacific Rim: The Black | 0 | 14 |

114 von 233 Folgen haben eine Quelle. Gamera Rebirth öffnet Folgen 1–3 und 5–6 direkt im Bilibili-Webplayer. Der Kaiju-Index berücksichtigt bei Zone Fighter, Ultra Q, Ultraman und Gamera Rebirth ausgewählte Auftritte pro Folge. Bei den übrigen Serien gilt er für die ganze Serie.

Acht zusätzliche Filme und zwei Kurzfilme haben Quellen. The Lost World ist ein Stummfilm mit englischen Zwischentiteln, auch koloriert verfügbar. Ultra Q Folge 3 bietet zusätzlich eine kolorierte englische Synchronfassung. Fest Godzilla 5 startet im Mitschnitt bei 07:09, die englischen Untertitel wurden maschinell übersetzt.

Für die Ergänzungen wurden 129 MP4-Quellen auf archive.org und fünf Bilibili-Videos im Browser bis zum Wiedergabestart getestet. Sprachangaben beruhen auf Uploadbeschreibungen, Untertiteldateien und Bildstichproben. Kein vollständiger Film- oder Synchronitätstest. Quellen können sich ändern und regional gesperrt sein. Auf BitChute starteten Shin Ultraman und eine zusätzliche kolorierte Fassung von Godzilla (1954) mit sichtbaren englischen Untertiteln. Gammera the Invincible ergänzt Gamera als englischer US-Umschnitt. Bei Shin Ultraman gelang auf archive.org trotz erreichbarer Videodatei kein Start. Dailymotion und YouTube lieferten bei den geprüften Kandidaten keinen bestätigten Start mit passenden Untertiteln.

Neue Tonfilme brauchen zuerst eine Originalfassung mit englischen Untertiteln. Deutsche Synchronfassungen haben danach Vorrang vor englischen. Für die neuen Titel konnte keine passende Kombination mit deutscher Tonspur bestätigt werden. Auch reine Synchronfassungen und unbestätigte Uploads bleiben deshalb außen vor.

## Prüfung der 26 Ergänzungen am 27.12.2026

22 Originalfassungen mit Untertiteln, davon 19 als Browserquelle und drei als externe MKV. Untertitel und Sprachen wurden anhand der Uploadangaben, einzelner Vorschaubilder und bei Mehrspurdateien anhand der Trackdaten beurteilt. Die verknüpften Dateien antworteten bei stichprobenartigen Bereichsabfragen. Kein vollständiger Wiedergabe- oder Synchronitätstest. Die 41 übernommenen Datensätze bleiben unverändert.

Deutscher Ton ist bei Rodan, Varan, Gorath, The War of the Gargantuas und Gamera vs. Barugon verzeichnet. Teilweise weichen die Schnittfassungen ab. Bei Gorath ist die deutsche Spur nur über die MKV eingebunden. Gamera 3 enthält neben englischen auch deutsche Untertitel.

Für Gamera vs. Viras, Gamera vs. Jiger, Gamera: Super Monster und Kong: Skull Island konnte keine passende Kombination aus Originalton und Untertiteln bestätigt werden. Diese Einträge bleiben ohne Player.

## Entwicklung

- `program.js` enthält Filme, Kurzfilme, Serien und Episodentitel. Die Folgenlisten orientieren sich an den Serienartikeln der englischen Wikipedia und den Uploadangaben des Internet Archive.
- `streams.js` ordnet Filme und einzelne Folgen den Dateien im Internet Archive zu.
- `library.js` verbindet Katalog, Kaiju, externe Player und Quellen. `episodes.js` erzeugt die aufklappbaren Listen.
- `watch.html?film=zone&ep=4` öffnet die vierte Folge. Die Nummer zählt staffelübergreifend.

Lokal mit `python -m http.server` starten. `node check-catalog.cjs` prüft Zuordnungen und neue Untertiteldateien ohne Netzverbindung.

- `extra.js` enthält die Ergänzungen mit Archive.org-Kennung und Dateinamen.
- `paths.js` enthält Sichtungsfolgen, Suchnamen und Kaiju.
- `map.js` zeichnet den responsiven Linienplan. `?view=tree` bleibt für ältere Links gültig.
- `catalog.js` steuert Ansichten, Suche und Filter.
- `index.html`: Filmliste mit Suche und Filtern
- `watch.html?film=<id>`: Anschauen-Seite
- `films.js`: Filmdaten mit den archive.org-Quellen (Item, Datei, Fassung)
- `subs/`: Untertitel (WebVTT), umgewandelt aus den SRT-Dateien der archive.org-Items. Sie liegen hier, weil archive.org keine CORS-Header für Untertitel sendet.

Diese Seite hostet keine Videos, sie verweist auf das Internet Archive, Bilibili und BitChute.

## Lizenz

© 2026 byoernn. Der Code und die eigenen Inhalte stehen unter der [GNU General Public License 3.0](LICENSE). Ausgenommen sind die Untertitel in `subs/`: Sie stammen vom Internet Archive und gehören ihren Rechteinhabern. Das gilt auch für Filmtitel und Filme.

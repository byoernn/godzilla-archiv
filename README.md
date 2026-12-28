# Kaiju Archiv

Statische Website mit Godzilla als Startansicht. Die Chronik sortiert alle Einträge nach Erscheinungsjahr, die Kaiju-Karte zeigt empfohlene Sichtungsfolgen. Durchgezogene Linien stehen für eine Sichtungsfolge. Der gestrichelte Übergang von Mothra (1961) zu Mothra vs. Godzilla (1964) ist optional. Die beiden amerikanischen Umschnitte bleiben separat erreichbar.

- Die Freitextsuche und die Kaiju-Auswahl öffnen von der Startansicht aus das gesamte Archiv. Danach lässt sich die Reihe einschränken.
- Auf der Kaiju-Karte blättert der Player innerhalb einer Folge und überspringt alternative US-Fassungen. Die Einzelgeschichten haben keinen automatischen Nachfolger. In der Gesamtchronik folgt er den Erscheinungsjahren. Über den Rücklink bleiben Filter und Suche erhalten.
- Der Kaiju-Index enthält die wesentlichen Auftritte, keine vollständige Liste aller Archivbilder oder Cameos. Im Auswahlfeld zählt der genaue Name, im Suchfeld auch ein Teil des Namens.
- Tags zeigen kurz, was es gibt: JP, EN, KO … für den Originalton, EN-SUB oder DE-SUB für Untertitel, EN-DUB oder DE-DUB für Synchronfassungen, STUMM für Stummfilme. Beispiel: JP · EN-SUB · DE-DUB. „UT offen“ heißt, der Originalton mit Untertiteln fehlt noch. „Quelle offen“ heißt, es gibt noch gar keine Quelle. „Im Archiv abspielbar“ beschränkt die Auswahl auf den eigenen Webplayer. Bei externen MKVs muss die Spur im eigenen Player gewählt werden.

## Serien und weitere Filme am 28.12.2026

29 Filme, neun Kurzfilme und elf aufklappbare Serien ergänzen den Bestand auf 116 Einträge. Die Godzilla-Startansicht bleibt bei den 41 bisherigen Filmen. Auf der Kaiju-Karte und unter „Alle nach Jahr“ zeigen Serien ihre Staffel- und Folgenliste. Der Rücklink öffnet die gewählte Folge wieder. Die Suche erfasst auch Episodentitel und Codes wie S01E04.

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

Diese Regel gilt seit dem Abschnitt „Fassungen und neue Titel“ nicht mehr. Die neue Regel steht dort.

## Japanische Fassungen für Daimajin und Super Monster am 28.12.2026

- Wrath of Daimajin: japanische LaserDisc-Fassung mit eigenen englischen und deutschen Untertiteln (169 Einträge).
- Gamera: Super Monster: japanische Blu-ray-Fassung mit eigenen englischen und deutschen Untertiteln (238 Einträge).
- Beide Untertitel beruhen auf einer Whisper-Mitschrift, übersetzt von Claude (KI). Die Übersetzungen stehen in `tools/untertitel/wrath_text.py` und `super_text.py`.
- Geprüft und verworfen: die MKV-Dateien der Daimajin-Trilogie (nur englischer Ton), eine 90-Minuten-Fassung von Viras und die Jiger-Datei der Gamera-Sammlung (beide englisch synchronisiert).
- Weiter ohne japanische Datei: Gamera vs. Viras, Return of Daimajin. Gamera vs. Jiger gibt es japanisch nur auf Dailymotion, dort lässt sich die Datei nicht für eigene Untertitel laden.

## Eigene Untertitel für The Host am 28.12.2026

- The Host (2006) hat jetzt eigene englische und deutsche Untertitel (451 Einträge). Grundlage ist eine Whisper-Mitschrift des koreanischen Tons, übersetzt von Claude (KI).
- Die Werkzeuge in `tools/untertitel/` nehmen die Sprache jetzt als Argument (`ja` als Standard, `ko` für Koreanisch). Die Übersetzung steht in `host_text.py`.
- Englische Dialoge im Film (US-Ärzte) stehen ebenfalls in beiden Untertiteln.

## Neue Quellen für offene Filme am 28.12.2026

- Neu mit Quelle: The Host (koreanisch, ohne UT), Pacific Rim (englisches Original), Fest Godzilla II: Tokyo Vanishing (mit eigenen englischen und deutschen UT), Monarch: Legacy of Monsters S1 Folgen 1–3 und 7–10 (MKV mit englischem Ton und englischen UT).
- Nicht mehr „UT offen“: The Beast from 20,000 Fathoms (englisches Original in 1080p), Troll (MKV mit norwegischem Originalton und englischen UT), Yongary (koreanisches 48-Minuten-Fragment als MKV mit englischen UT).
- Geprüft und verworfen: spanische Uploads von Singular Point, Pacific Rim: The Black und Troll (nur spanischer Ton), Kinomitschnitte von Pacific Rim und Minus Zero, Trailer und Ausschnitte.
- Weiter ohne Quelle: Kong: Skull Island, Cloverfield (nur Pluto TV), Pacific Rim: Uprising, Rampage sowie Folgen von Singular Point, Monarch, Skull Island, Pacific Rim: The Black, Gamera Rebirth und Ultraseven.
- Weiter ohne Originalton mit UT: Gamera vs. Viras, Gamera vs. Jiger, Gamera: Super Monster, Return of Daimajin, Wrath of Daimajin, Godzilla Minus Zero.

## Anime-Trilogie und Fest-Kurzfilme am 28.12.2026

- Korrigiert: Die 1080p-Fassungen der Anime-Trilogie (Planet of the Monsters, City on the Edge of Battle, The Planet Eater) haben eingebrannte englische Untertitel. Sie stehen jetzt als JP · EN-SUB an erster Stelle.
- Korrigiert: Fest Godzilla II: Shinjuku Burning hat ebenfalls eingebrannte englische Untertitel.
- Neu: Eigene englische und deutsche Untertitel (KI-Übersetzung) für Fest Godzilla 1, 3 und 4.
- Fest Godzilla 2 (Hedorah) hat keinen Dialog. Der Eintrag gilt nicht mehr als „UT offen“.
- `subtitleFiles` in `library.js` kennt jetzt auch Schlüssel der Form `Item|Datei`, für Sammlungen mit mehreren Filmen.
- Weiter ohne Untertitel: Gamera vs. Jiger (japanisch nur auf Dailymotion, nicht herunterladbar) und Godzilla Minus Zero (aktueller Kinofilm, nur Kinomitschnitte, bewusst ausgelassen).

## Eigene Untertitel für Orochi am 28.12.2026

- Orochi, the Eight-Headed Dragon (Yamato Takeru, 1994) hat jetzt englische und deutsche Untertitel zum japanischen Ton. Tags: JP · EN-SUB · DE-SUB.
- Entstanden aus einer Maschinen-Mitschrift (Whisper large-v3) mit KI-Übersetzung. Die Dateien `subs/orochi.eng.vtt` und `subs/orochi.deu.vtt` sagen das in einer NOTE-Zeile.
- Die Anschauen-Seite kann jetzt deutsche Untertitelspuren anzeigen. Behoben: Die Untertitelauswahl hatte eine zweite Namensliste ohne Deutsch.
- Werkzeuge und Anleitung für weitere Filme: `tools/untertitel/`.
- Gamera vs. Jiger war als Pilot geplant. Die archive.org-Datei hat aber den englischen Ton, daher wurde Orochi gewählt.

## Prüfung der Kategorien und Info-Seite am 28.12.2026

- Alle 131 Einträge gehören genau einer Kategorie der Kaiju-Karte an, keiner fehlt, keiner ist doppelt.
- Korrigiert: Gappa (Nikkatsu), The X from Outer Space (Shochiku) und Big Man Japan stehen jetzt in der neuen Kategorie und Reihe „Japan · andere Studios“. Vorher standen sie unter „International“. „International“ enthält nur noch Filme außerhalb Japans.
- Die Reihe „Historisch“ heißt jetzt wie die Kategorie „Vorläufer“. Alte Links mit `line=Historisch` zeigen alle Reihen.
- Genauere Texte für USA 1998 (Fortsetzung als Zeichentrickserie), Minus One (Minus Zero setzt fort), Ultra (Ultraseven gehört zu den Anfängen), Pacific Rim und Gigan Rex (Megalon setzt Gigan Rex fort).
- Neue Seite `info.html` „Kaiju-Karte erklärt“. Sie erklärt Kategorie, Reihe und die Markierungen der Karte. Für jede der 34 Kategorien steht dort, warum sie getrennt ist, welche Handlung sie erzählt und welche Filme dazugehören. Die Texte stehen in `karte-info.js`. Links führen von der Startseite und der Karte („Kategorien erklärt“, „Mehr dazu“) und von der Anschauen-Seite dorthin. `check-catalog.cjs` prüft, dass jede Kategorie eine Erklärung hat.
- Bewusst so gelassen: Die Reihe „King Kong“ enthält nur die Kong-eigenen Filme. King Kong vs. Godzilla, King Kong Escapes und die MonsterVerse-Filme findest du über den Kaiju-Filter „King Kong“. Die Zusammenhänge der Fest-Kurzfilme von 2020 bis 2024 sind nicht im Einzelnen belegt. Sie bleiben eine gemeinsame Kategorie.

## Gesehen-Markierung und Untertitel am 28.12.2026

- Filme und einzelne Folgen lassen sich auf der Anschauen-Seite als gesehen markieren. Ein zweiter Tipp nimmt die Markierung zurück. Liste, Kaiju-Karte und Folgenliste zeigen „✓ Gesehen“, Serien zeigen die Zahl der gesehenen Folgen. Der Filter „Nicht gesehen“ blendet Gesehenes aus.
- Die Markierungen liegen nur im Browser des Geräts (localStorage). Es gibt kein Konto und keine Übertragung. Auf einem anderen Gerät oder nach dem Löschen der Browserdaten sind sie weg.
- Neu mit englischen Untertiteln: Battle in Outer Space (Toho-DVD in japanischer Kinofassung und ein Remaster, jeweils mit SRT aus dem Upload) und der Kurzfilm Godzilla vs. Megalon (2023, 1080p). Die Untertitel liegen als WebVTT in `subs/`.
- Weiter gesucht auf archive.org (mit japanischen und US-Titeln), Odysee und Dailymotion für Gamera vs. Jiger, Viras, Super Monster, die Daimajin-Fortsetzungen, Yongary, Orochi, Troll, die Anime-Trilogie, Minus Zero und die Fest-Kurzfilme. Dort gab es keine weiteren Fassungen mit Originalton und englischen oder deutschen Untertiteln. Die Daimajin-Trilogie liegt als MKV vor. Ob die Dateien Untertitelspuren enthalten, ließ sich ohne Download nicht prüfen.

## Pluto TV, Niconico, Rumble und YouTube am 28.12.2026

- Pluto TV ist als Link eingebunden („Bei Pluto TV ↗“ in Liste und Anschauen-Seite) für 18 Filme und 3 Serien. Dazu gehören die ganze Gamera-Reihe, Invasion of Astro-Monster, Ebirah, All Monsters Attack, Gorgo (4K), King Kong (1976), King Kong Lives, die Kong-Zeichentrickfilme, Cloverfield, Shin Ultraman, Ultraman, Ultra Q und Kong: The Animated Series. Pluto TV ist kostenlos mit Werbung. Es lässt sich nicht einbetten und nennt keine Sprache und keine Untertitel. Deshalb ist es keine Quelle mit Tags. Das Angebot hängt vom Land ab. Die Suche lief im US-Katalog, in Deutschland kann ein Titel fehlen.
- Niconico ist als Plattform mit eingebettetem Player eingebunden. Die offizielle Snapshot-Suche fand fast nur Musik, Talk und Ausschnitte. Neu: King Kong (1933) koloriert mit japanischen Untertiteln.
- Rumble blockt automatische Anfragen mit einer Cloudflare-Prüfung. Eine Suche war nicht möglich.
- YouTube: Es gibt keinen API-Schlüssel. Die Anschauen-Seite hat deshalb den Knopf „Auf YouTube suchen ↗“. Er sucht nach Titel und Jahr, bei Folgen nach Serie und Folgentitel. Eine Websuche nach offiziellen Uploads fand nur Trailer, Ausschnitte und nicht bestätigte Fan-Uploads. Die Godzilla-Fest-Kurzfilme waren früher frei auf Tōhōs Kanal, laut Uploadern sind sie dort nicht mehr. Tsuburaya zeigt neuere Ultraman-Serien (zum Beispiel Ultraman Teo, Blazar) offiziell mit japanischem und englischem Ton. Diese Serien sind nicht im Katalog.
- Streaming-Seiten ohne geprüfte Lizenz (Typ Burning Series, movie4k) sind bewusst nicht eingebunden und wurden nicht durchsucht.

## Websuche und zweiter Suchlauf am 28.12.2026

- Einträge und Folgen ohne Quelle öffnen in Liste, Kaiju-Karte und Folgenliste eine Ecosia-Suche in einem neuen Tab. Gesucht wird nach Titel, Jahr und „stream“, bei Folgen nach Serie, Folgentitel und „stream“. Die Anschauen-Seite zeigt dafür einen Knopf „Bei Ecosia suchen“. Die Suche zeigt auch kostenpflichtige Angebote.
- Zweiter Suchlauf auf Odysee, PeerTube und Dailymotion mit Alternativtiteln (japanische und US-Titel). Neu: Gamera vs. Viras als US-Fassung „Destroy All Planets“ auf vier Plattformen. Der Film steht damit auf „UT offen“ statt „Quelle offen“.
- Für die neueren Hollywood-Filme (Pacific Rim, Kong: Skull Island, Cloverfield, Rampage) und The Host gibt es keine passenden freien Uploads. Wikimedia Commons hat zu den Filmen nur Trailer.

## Weitere Plattformen und Bildqualität am 28.12.2026

- Odysee und PeerTube sind als neue Plattformen eingebunden. Beide laufen wie Dailymotion eingebettet auf der Seite. Gesucht wurde über die öffentlichen Suchschnittstellen (Odysee Lighthouse, PeerTube Sepia Search) und die Dailymotion-API, für alle 118 Filme und Kurzfilme.
- 39 neue Plattform-Quellen für 33 Einträge, jede von Hand geprüft: Titel, Laufzeit und Kanal passen zum Film. Reaktionsvideos, Fan-Schnitte, Podcasts und fremde Synchronfassungen sind aussortiert. Alle Einträge stehen in `plattformen.js`.
- Originalton mit englischen Untertiteln laut Titel: Godzilla vs. Biollante, Shin Godzilla und Godzilla vs. Megalon (Odysee), Gappa (Dailymotion).
- The Beast from 20,000 Fathoms hat jetzt eine Quelle: die deutsche Fassung „Panik in New York“ auf Odysee. Das englische Original fehlt weiter, deshalb steht der Film auf „UT offen“.
- Alle Quellen: Die Anschauen-Seite listet unter dem Player jede Quelle eines Films mit Tags, Qualität und Plattform. Ein Tipp wechselt die Quelle, ↗ öffnet die Seite der Plattform. Fällt ein Link aus, steht die nächste Quelle direkt darunter.
- Bildqualität: Jede Quelle zeigt 240p bis 4K. Die Angabe kommt aus der Bildgröße laut Plattform: archive.org-Metadaten (Breite und Höhe der Datei), Dailymotion-API und Odysee-Claim. Breitbild zählt nach der Breite, 1920×800 gilt also als 1080p. Für PeerTube-Instanzen ist die Größe noch unbekannt. Liste und Folgen zeigen die beste vorhandene Qualität. Stand: 157 Quellen in 1080p, 98 in 720p, 276 in 480p, 93 darunter, 5 in 4K, 12 ohne Angabe.
- Acht archive.org-Items sind inzwischen gesperrt und wurden entfernt. Betroffen waren Fassungen von Invasion of Astro-Monster, Destroy All Monsters, Godzilla vs. King Ghidorah und Godzilla vs. Mothra (1992). Für alle vier Filme bleiben andere Quellen.
- Geprüft im mobilen Browsertest ohne Skriptfehler. Die Videos selbst ließen sich in der Testumgebung nicht starten, weil die Videoserver dort gesperrt sind. Die Sprache der Plattform-Videos stammt aus Titel und Beschreibung, nicht aus dem Ton.

## Fassungen und neue Titel am 28.12.2026

Regel: Ein fremdsprachiger Film braucht als Mindestanforderung den Originalton mit englischen oder deutschen Untertiteln. Englische Originale und Stummfilme erfüllen die Regel ohne Untertitel. Synchronfassungen (DUB, Deutsch) und Fassungen ohne Untertitel stehen als zusätzliche Wahl bereit. Fehlt der Originalton mit Untertiteln, zeigen Liste und Karte „UT offen“. Die Rangfolge ist: Originalton mit Untertiteln, englisches Original, EN-DUB, DE-DUB, Originalton ohne Untertitel.

- 15 neue Einträge: Half Human, The H-Man, Battle in Outer Space, The X from Outer Space, Latitude Zero, Gorgo, Reptilicus, It Came from Beneath the Sea, 20 Million Miles to Earth, Big Man Japan, The Mighty Kong, Kong: King of Atlantis, Kong: Return to the Jungle sowie die Serien Ultraseven (49 Folgen) und Kong: The Animated Series (40 Folgen).
- Quellen für 23 bisher leere Einträge, darunter King Kong (1933), Son of Kong, Mighty Joe Young, Them!, Gappa, Yongary, die Daimajin-Fortsetzungen, King Kong (1976, 1986, 2005), Ultraman: Rising, Gamera vs. Jiger, Gamera: Super Monster und sechs Godzilla-Kurzfilme.
- Alle Folgen von Godzilla (Hanna-Barbera) und Godzilla: The Series, die erste Folge von Skull Island und die offizielle Farbfassung von Ultra Q.
- Englische Synchronfassungen für 14 Tōhō- und Gamera-Filme sowie colorized Fassungen von King Kong, Mighty Joe Young, Them!, Varan, Half Human und zwei Harryhausen-Filmen.
- Deutsche Fassungen aus den Anolis-DVDs (Item `godzilla-anolis`) für 18 Filme. Bei Doppel-DVDs ist die deutsche Kinofassung von Disc 2 verknüpft. Bei Einzel-DVDs ist die Tonspur der MP4 noch nicht angehört.
- Ultraseven liegt als MKV mit englischen Untertiteln vor. Die Webfassung derselben Datei hat keine Untertitel. Folge 12 ist seit 1970 gesperrt.
- Dailymotion ist als vierte Plattform eingebunden und läuft eingebettet auf der Seite. Erster Eintrag: die japanische Fassung von Gamera vs. Jiger.

Eine Quelle, aber noch keinen Originalton mit Untertiteln haben Gamera vs. Jiger, Gamera: Super Monster, die Daimajin-Fortsetzungen, Yongary, Orochi, Troll, Battle in Outer Space, die Anime-Trilogie, Godzilla Minus Zero und die sechs Kurzfilme. Ohne jede Quelle bleiben Gamera vs. Viras, The Beast from 20,000 Fathoms, The Host, Cloverfield, beide Pacific-Rim-Filme, Kong: Skull Island, Rampage, Fest Godzilla II: Tokyo Vanishing, Monarch und Pacific Rim: The Black.

Die Dateien wurden über die Metadaten von archive.org ausgewählt: Laufzeit, abspielbare MP4 und Sprachangabe des Uploads. Die Seiten liefen im Browsertest ohne Fehler. Die Videos selbst ließen sich in der Testumgebung nicht abspielen, weil die Videoserver von archive.org dort gesperrt sind.

## Prüfung der 26 Ergänzungen am 27.12.2026

22 Originalfassungen mit Untertiteln, davon 19 als Browserquelle und drei als externe MKV. Untertitel und Sprachen wurden anhand der Uploadangaben, einzelner Vorschaubilder und bei Mehrspurdateien anhand der Trackdaten beurteilt. Die verknüpften Dateien antworteten bei stichprobenartigen Bereichsabfragen. Kein vollständiger Wiedergabe- oder Synchronitätstest. Die 41 übernommenen Datensätze bleiben unverändert.

Deutscher Ton ist bei Rodan, Varan, Gorath, The War of the Gargantuas und Gamera vs. Barugon verzeichnet. Teilweise weichen die Schnittfassungen ab. Bei Gorath ist die deutsche Spur nur über die MKV eingebunden. Gamera 3 enthält neben englischen auch deutsche Untertitel.

Für Gamera vs. Viras, Gamera vs. Jiger, Gamera: Super Monster und Kong: Skull Island konnte keine passende Kombination aus Originalton und Untertiteln bestätigt werden. Diese Einträge bleiben ohne Player.

## Entwicklung

- `program.js` enthält Filme, Kurzfilme, Serien und Episodentitel. Die Folgenlisten orientieren sich an den Serienartikeln der englischen Wikipedia und den Uploadangaben des Internet Archive.
- `quellen.js` ergänzt weitere archive.org-Fassungen, auch für ältere Einträge.
- `plattformen.js` enthält die Bildgrößen der archive.org-Dateien und die Quellen auf Dailymotion, Odysee und PeerTube.
- `streams.js` ordnet Filme und einzelne Folgen den Dateien im Internet Archive zu.
- `library.js` verbindet Katalog, Kaiju, externe Player und Quellen. `episodes.js` erzeugt die aufklappbaren Listen.
- `watch.html?film=zone&ep=4` öffnet die vierte Folge. Die Nummer zählt staffelübergreifend.

Lokal mit `python -m http.server` starten. `node check-catalog.cjs` prüft Zuordnungen und neue Untertiteldateien ohne Netzverbindung.

- `extra.js` enthält die Ergänzungen mit Archive.org-Kennung und Dateinamen.
- `paths.js` enthält Sichtungsfolgen, Suchnamen und Kaiju.
- `info.html` und `karte-info.js`: Erklärungen zu den Kategorien der Kaiju-Karte.
- `map.js` zeichnet die responsive Kaiju-Karte (früher „Linienplan“). `?view=tree` bleibt für ältere Links gültig.
- `catalog.js` steuert Ansichten, Suche und Filter.
- `index.html`: Filmliste mit Suche und Filtern
- `watch.html?film=<id>`: Anschauen-Seite
- `films.js`: Filmdaten mit den archive.org-Quellen (Item, Datei, Fassung)
- `subs/`: Untertitel (WebVTT), umgewandelt aus den SRT-Dateien der archive.org-Items. Sie liegen hier, weil archive.org keine CORS-Header für Untertitel sendet.

Diese Seite hostet keine Videos, sie verweist auf das Internet Archive, Dailymotion, Odysee, PeerTube, Niconico, Bilibili, BitChute und Pluto TV.

## Lizenz

© 2026 byoernn. Der Code und die eigenen Inhalte stehen unter der [GNU General Public License 3.0](LICENSE). Ausgenommen sind die Untertitel in `subs/`: Sie stammen vom Internet Archive und gehören ihren Rechteinhabern. Das gilt auch für Filmtitel und Filme.

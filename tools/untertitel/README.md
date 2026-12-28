# Eigene Untertitel erzeugen

Mit diesen Werkzeugen entstehen Untertitel für Filme, die es nur mit japanischem Ton ohne Untertitel gibt. Der erste Film war Orochi (Yamato Takeru, 1994).

## Ablauf
1. Film von archive.org laden und den Ton als WAV-Datei mit 16 kHz in Mono speichern:
   `ffmpeg -i film.mp4 -vn -ac 1 -ar 16000 ton.wav`
2. Mitschrift mit Whisper large-v3 erstellen (Paket `faster-whisper`):
   `python3 erkennen.py ton.wav roh.json`
3. Zeiten korrigieren und übersehene Sprachstellen nacherkennen. Die letzte Zahl ist die Sekunde, ab der der Film beginnt (davor kommen zum Beispiel Trailer):
   `python3 zeiten.py ton.wav roh.json film.ja.json MODELLORDNER 300`
4. Die Datei `film.ja.txt` lesen und eine Übersetzungstabelle wie `orochi_text.py` schreiben. Jede Zeile nennt die Nummern der japanischen Zeilen, den englischen und den deutschen Text. Fehlerkennungen, zum Beispiel Liedtexte im Abspann oder erfundene Sätze wie „Danke fürs Zuschauen“, kommen nicht in die Tabelle.
5. VTT-Dateien bauen:
   `python3 vtt.py . film.ja.json ../../subs/NAME.eng.vtt ../../subs/NAME.deu.vtt NAME_text`
6. In `library.js` das archive.org-Item in `subtitleFiles` eintragen (bei Sammlungen mit mehreren Filmen als `Item|Datei`) und den Namen in `germanSubtitles` aufnehmen. In `quellen.js` die Sprache auf `sub` setzen.
7. Stichprobe: Mit `ffmpeg -ss SEKUNDE -i film.mp4 -vf subtitles=NAME.eng.vtt -frames:v 1 bild.jpg` Standbilder erzeugen und prüfen, ob Text und Szene passen.

## Hinweise
- Prüfe vorher mit Standbildern, ob schon Untertitel eingebrannt sind. Dann reicht es, die Quelle auf `sub` mit dem Hinweis „englische UT im Bild“ zu setzen.
- Für Kurzfilme mit Sprechertexten wie bei Fest Godzilla siehe `fest_text.py`.
- Die Untertitel sind eine Maschinen-Mitschrift mit KI-Übersetzung. Die VTT-Dateien sagen das in einer NOTE-Zeile.
- Prüfe vorher mit einer Hörprobe, ob die Datei wirklich japanischen Ton hat. Die archive.org-Datei von Gamera vs. Jiger hatte trotz Titel den englischen Ton.
- Rechenzeit ohne Grafikkarte: etwa 12 Minuten für 110 Minuten Film.

## Andere Sprachen

`erkennen.py`, `zeiten.py` und `vtt.py` nehmen die Sprache des Tons als letztes Argument, zum Beispiel `ko` für Koreanisch. Ohne Angabe gilt `ja`.

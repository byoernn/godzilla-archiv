# Baut englische und deutsche VTT-Dateien aus Übersetzungstabelle und Mitschrift.
# Aufruf: python3 vtt.py ORDNER_MIT_TEXTMODUL MITSCHRIFT.json AUS.eng.vtt AUS.deu.vtt [Modulname]
import json, sys
import importlib
sys.path.insert(0, sys.argv[1]); T = importlib.import_module(sys.argv[5] if len(sys.argv) > 5 else 'orochi_text').T
seg = {i: s for i, s in enumerate(json.load(open(sys.argv[2])))}
cues = []
for ids, en, de in T:
    st = seg[ids[0]]['start']; et = seg[ids[-1]]['end']
    cues.append([st, et, en, de])
cues.sort()
for i, c in enumerate(cues):
    n = max(len(c[2]), len(c[3]))
    want = max(1.3, 0.7 + n * 0.055)
    nxt = cues[i+1][0] - 0.05 if i + 1 < len(cues) else c[1] + 5
    if c[1] - c[0] < want: c[1] = min(c[0] + want, nxt)
    c[1] = min(c[1], nxt, c[0] + 8)
def ts(t):
    h = int(t // 3600); m = int(t % 3600 // 60); s = t % 60
    return f"{h:02d}:{m:02d}:{s:06.3f}"
def wrap(t, w=42):
    if len(t) <= w: return t
    words = t.split(' '); best = None
    for k in range(1, len(words)):
        a, b = ' '.join(words[:k]), ' '.join(words[k:])
        d = abs(len(a) - len(b))
        if best is None or d < best[0]: best = (d, a + '\n' + b)
    return best[1]
# Sprache des Tons als 6. Argument: ja (Standard) oder ko.
ton = {'ja': ('Japanese', 'japanischen'), 'ko': ('Korean', 'koreanischen')}[sys.argv[6] if len(sys.argv) > 6 else 'ja']
note = {'en': f'NOTE Machine transcription (Whisper) of the {ton[0]} audio, translated by Claude (AI). Errors are possible.',
        'de': f'NOTE Maschinelle Mitschrift (Whisper) des {ton[1]} Tons, übersetzt von Claude (KI). Fehler sind möglich.'}
for lang, col, out in (('en', 2, sys.argv[3]), ('de', 3, sys.argv[4])):
    with open(out, 'w') as f:
        f.write('WEBVTT\n\n' + note[lang] + '\n\n')
        for c in cues: f.write(f"{ts(c[0])} --> {ts(c[1])}\n{wrap(c[col])}\n\n")
print(len(cues), 'Untertitel', 'erste', ts(cues[0][0]), 'letzte', ts(cues[-1][0]))

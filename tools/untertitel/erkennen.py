# Mitschrift mit Whisper large-v3. Aufruf: python3 erkennen.py TON.wav ROH.json [Sprache, Standard ja]
import sys, json, time, wave
import numpy as np
from huggingface_hub import snapshot_download
from faster_whisper import WhisperModel
path = snapshot_download('Systran/faster-whisper-large-v3')
m = WhisperModel(path, device='cpu', compute_type='int8', cpu_threads=4)
w = wave.open(sys.argv[1]); audio = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
t = time.time(); res = []
segs, info = m.transcribe(audio, language=(sys.argv[3] if len(sys.argv) > 3 else 'ja'), beam_size=5, vad_filter=True,
    vad_parameters={'threshold': 0.3, 'min_silence_duration_ms': 700, 'speech_pad_ms': 300},
    condition_on_previous_text=False, no_repeat_ngram_size=4, compression_ratio_threshold=2.2,
    word_timestamps=True)
with open(sys.argv[2] + '.partial', 'w') as f:
    for s in segs:
        st = s.words[0].start if s.words else s.start; en = s.words[-1].end if s.words else s.end
        res.append({'start': round(st, 2), 'end': round(en, 2), 'text': s.text.strip()})
        f.write(f"{st:8.2f} {en:8.2f} {s.text.strip()}\n"); f.flush()
json.dump(res, open(sys.argv[2], 'w'), ensure_ascii=False, indent=0)
print('fertig', len(res), 'Segmente', round(time.time() - t), 's')

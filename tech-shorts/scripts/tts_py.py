# Fallback TTS engine for make-voice.mjs (--engine py): same Kokoro model, run from Python.
#   pip install kokoro-onnx soundfile
#   model files (from github.com/thewh1teagle/kokoro-onnx/releases, tag model-files-v1.0) in models/:
#     kokoro-v1.0.int8.onnx  and  voices-v1.0.bin
# usage: python scripts/tts_py.py jobs.json outdir   (jobs = [{"text","voice","speed"}])
import json, os, sys
import numpy as np
from kokoro_onnx import Kokoro

jobs, out = json.load(open(sys.argv[1], encoding="utf-8")), sys.argv[2]
here = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
mdir = os.environ.get("KOKORO_MODELS", os.path.join(here, "models"))
k = Kokoro(os.path.join(mdir, "kokoro-v1.0.int8.onnx"), os.path.join(mdir, "voices-v1.0.bin"))
for i, j in enumerate(jobs):
    s, sr = k.create(j["text"], voice=j["voice"], speed=float(j["speed"]), lang="en-gb" if j["voice"][0] == "b" else "en-us")
    assert sr == 24000, sr
    np.asarray(s, dtype=np.float32).tofile(os.path.join(out, f"{i}.f32"))
    print(f"  tts {i}", flush=True)

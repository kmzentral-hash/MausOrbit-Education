"""Produce original Education audio candidates with stdlib and FFmpeg."""
from array import array
import hashlib
import json
from math import sin, tau, exp
from pathlib import Path
import shutil
import subprocess as sp
import sys
import tempfile
import wave

SR = 44100
TRACKS = (
    ("Bouncing Square Bass.mp3", 96, 48, ((0,4,7),(9,12,16),(5,9,12),(7,11,14)), (0, 1.5, 2.5)),
    ("Pixel Bounce.mp3", 104, 55, ((0,4,7),(5,9,12),(2,5,9),(7,11,14)), (.5, 1.5, 3)),
    ("Pixel Dash.mp3", 116, 50, ((0,3,7),(3,7,10),(8,12,15),(10,14,17)), (0, 1, 2, 3.5)),
    ("Pixel Fun.mp3", 100, 53, ((0,4,7),(2,5,9),(5,9,12),(7,11,14)), (0, 1.5, 2, 3)),
)

def synth(bpm, root, chords, accents):
    beat = 60 / bpm
    buf = [0.] * round(SR * 32 * beat)

    def note(at, duration, pitch, volume, harmonic):
        start = round(at * SR)
        freq = tau * 440 * 2 ** ((pitch - 69) / 12)
        for i in range(round(SR * duration)):
            t = i / SR
            env = min(1., t / .017, (duration - t) / .062)
            buf[(start+i) % len(buf)] += volume * env * (
                sin(freq*t) + harmonic * sin(2*freq*t) * exp(-4*t)
            )

    for bar in range(8):
        chord = chords[bar % 4]
        at = 4 * bar * beat
        for degree in chord:
            note(at+.07*beat, 3.63*beat, root+degree+12, .028, .05)
        for count in (0, 2):
            note(at+count*beat, .74*beat, root+chord[0]-12, .175, .18)
        for j, count in enumerate(accents):
            note(at+count*beat, .35*beat, root+chord[(j+bar)%3]+24, .10, .23)
    edge = round(.009 * SR)
    return array("h", (round(32767 * v * min(1., i/edge, (len(buf)-1-i)/edge))
                       for i,v in enumerate(buf)))

def run():
    if not shutil.which("ffmpeg") or not shutil.which("ffprobe"):
        raise SystemExit("Required locally installed: ffmpeg and ffprobe")
    dest = Path(__file__).resolve().parents[1] / "assets" / "provenance-audio-candidate"
    dest.mkdir(exist_ok=False)
    report = []
    with tempfile.TemporaryDirectory() as work:
        wav = Path(work) / "music.wav"
        for name, bpm, root, chords, accents in TRACKS:
            pcm = synth(bpm, root, chords, accents)
            if sys.byteorder == "big":
                pcm.byteswap()
            with wave.open(str(wav), "wb") as w:
                w.setparams((1,2,SR,0,"NONE","not compressed"))
                w.writeframes(pcm.tobytes())
            out = dest / name
            sp.run(["ffmpeg","-v","error","-n","-i",str(wav),"-map_metadata","-1",
                    "-c:a","libmp3lame","-b:a","80k",str(out)],check=True)
            data = json.loads(sp.check_output(["ffprobe","-v","error","-show_entries",
                       "stream=codec_name,channels,sample_rate:format=duration","-of","json",str(out)]))
            s = data["streams"][0]
            raw = array("h")
            raw.frombytes(sp.check_output(["ffmpeg","-v","error","-i",str(out),"-f","s16le","-"]))
            if sys.byteorder == "big":
                raw.byteswap()
            peak = max(abs(x) for x in raw) / 32768
            seam = abs(raw[-1]-raw[0]) / 32768
            window = raw[-220:] + raw[:220]
            step = max(abs(b-a) / 32768 for a,b in zip(window, window[1:]))
            if not (s["codec_name"]=="mp3" and s["channels"]==1 and int(s["sample_rate"])==SR
                    and abs(len(raw)-len(pcm))<=2 and .13<=peak<.65 and seam<.003 and step<.021):
                raise ValueError(f"{name}: decoded check failed: samples {len(raw)}/{len(pcm)}, peak {peak}, seam {seam}, step {step}")
            report.append(dict(file=name, sha256=hashlib.sha256(out.read_bytes()).hexdigest(),
                               source="original procedural synthesis, no imported samples", bpm=bpm,
                               codec="mp3", channels=1, sample_rate_hz=SR, bars=8,
                               decoded_seconds=round(len(raw)/SR,6), peak_fs=round(peak,6),
                               seam_delta_fs=round(seam,7), near_seam_max_step_fs=round(step,7),
                               mp3_header_seconds=float(data["format"]["duration"])))
            print(report[-1],flush=True)
    (dest/"Manifest.json").write_text(json.dumps(report,indent=2)+"\n",encoding="utf-8")
    (dest/"HERKUNFT.md").write_text(
        "# Vier lokale Audiokandidaten\n\n"
        "Eigenstaendige prozedurale Synthese: Sinus/Obertoene und eigens definierte Harmonien, Motive, "
        "Rhythmen und Huelle. Keine externen Samples, Aufnahmen, Presets, Melodieimporte oder Modellgewichte. "
        "Die Dateinamen ordnen die Kandidaten nur den alten Audio-Slots zu. Keine Altaufnahme wurde "
        "verarbeitet oder lizenziert.\n\n"
        "Generator: scripts/prepare-original-audio.py (Python-Standardbibliothek und installiertes FFmpeg). "
        "Er ueberschreibt keinen bestehenden Zielordner. Acht 4/4-Takte pro Track. FFprobe und decodierte "
        "Stichprobe pruefen Codec, Dauer, Lautstaerkespitze und Sample-Spruenge an der Loopnaht. "
        "Hoerabnahme und tatsaechlich lueckenfreies Wiederholen je Browser und Audiogeraet sind offen.\n",
        encoding="utf-8")
    print("PASS 4/4")

if __name__ == "__main__":
    run()


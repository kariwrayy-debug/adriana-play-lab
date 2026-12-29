"""Generate warm, studio-quality Pip voice MP3 clips using Gemini TTS.

Reads GEMINI_API_KEY from environment or ../.env (never logs the key).
Requires ffmpeg in PATH for loudness normalization and compact MP3 encoding.
"""
import argparse
import base64
from concurrent.futures import ThreadPoolExecutor, as_completed
import json
import os
import re
import subprocess
import sys
import tempfile
import time
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent
AUDIO_DIR = ROOT / "audio"
ENV_FILE = ROOT.parent / ".env"
MANIFEST_OUT = ROOT / "src" / "00_voice_map.js"

MODEL = "gemini-2.5-flash-preview-tts"
DEFAULT_VOICE = "Aoede"  # Winner: warm, expressive, smiling storybook voice!
DIRECTION = (
    "Speak as Pip, a cheerful, warm, encouraging little chick narrator for a bright "
    "4-year-old girl. Use a natural, friendly, smiling human voice — gentle, playful, "
    "and clear (never robotic or overly squeaky):\n\n"
)


def load_api_key() -> str:
    key = os.environ.get("GEMINI_API_KEY", "").strip()
    if key:
        return key
    if ENV_FILE.exists():
        for line in ENV_FILE.read_text(encoding="utf-8").splitlines():
            line = line.strip()
            if line.startswith("GEMINI_API_KEY="):
                val = line.split("=", 1)[1].strip().strip('"').strip("'")
                if val:
                    return val
    raise RuntimeError("GEMINI_API_KEY not found in environment or ../.env")


def norm_key(text: str) -> str:
    """Normalize phrase text for reliable clip lookup."""
    s = text.lower().strip()
    s = re.sub(r"[^a-z0-9]+", " ", s)
    return re.sub(r"\s+", " ", s).strip()


def slugify(text: str, idx: int) -> str:
    s = re.sub(r"[^a-z0-9]+", "_", text.lower()).strip("_")[:36]
    return f"{idx:03d}_{s or 'clip'}"


def synthesize_gemini_wav(text: str, voice_name: str, api_key: str, out_wav: Path) -> None:
    url = f"https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent"
    payload = {
        "contents": [{"parts": [{"text": DIRECTION + text}]}],
        "generationConfig": {
            "responseModalities": ["AUDIO"],
            "speechConfig": {
                "voiceConfig": {
                    "prebuiltVoiceConfig": {
                        "voiceName": voice_name
                    }
                }
            },
        },
    }
    data = None
    last_err = None
    for attempt in range(4):
        req = urllib.request.Request(
            url,
            data=json.dumps(payload).encode("utf-8"),
            headers={
                "Content-Type": "application/json",
                "x-goog-api-key": api_key,
            },
            method="POST",
        )
        try:
            with urllib.request.urlopen(req, timeout=60) as resp:
                data = json.loads(resp.read().decode("utf-8"))
            break
        except urllib.error.HTTPError as e:
            body = e.read().decode("utf-8", errors="replace")[:300]
            last_err = RuntimeError(f"Gemini TTS HTTP {e.code}: {body}")
            if e.code in (429, 500, 503):
                time.sleep(2.5 * (attempt + 1))
                continue
            raise last_err
        except Exception as e:
            last_err = e
            time.sleep(2.0 * (attempt + 1))
    if data is None:
        raise last_err

    parts = data["candidates"][0]["content"]["parts"]
    inline = next(p["inlineData"] for p in parts if "inlineData" in p)
    pcm_bytes = base64.b64decode(inline["data"])
    mime = inline.get("mimeType", "audio/L16;rate=24000")
    rate_m = re.search(r"rate=(\d+)", mime)
    sample_rate = rate_m.group(1) if rate_m else "24000"

    if "wav" in mime.lower():
        out_wav.write_bytes(pcm_bytes)
    else:
        with tempfile.NamedTemporaryFile(suffix=".pcm", delete=False) as tmp:
            tmp.write(pcm_bytes)
            tmp_path = Path(tmp.name)
        try:
            subprocess.run(
                [
                    "ffmpeg", "-y", "-f", "s16le", "-ar", sample_rate, "-ac", "1",
                    "-i", str(tmp_path), str(out_wav),
                ],
                check=True,
                stdout=subprocess.DEVNULL,
                stderr=subprocess.DEVNULL,
            )
        finally:
            tmp_path.unlink(missing_ok=True)


def encode_mp3(in_wav: Path, out_mp3: Path) -> None:
    af = (
        "silenceremove=start_periods=1:start_threshold=-42dB:start_silence=0.04,"
        "areverse,silenceremove=start_periods=1:start_threshold=-42dB:start_silence=0.06,areverse,"
        "loudnorm=I=-16:TP=-1.5:LRA=11"
    )
    subprocess.run(
        [
            "ffmpeg", "-y", "-i", str(in_wav),
            "-af", af,
            "-ac", "1", "-ar", "24000", "-b:a", "40k",
            str(out_mp3),
        ],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )


def core_phrases():
    """High-impact phrases heard constantly across the entire app."""
    phrases = [
        # Home greetings
        "Hi Adriana! What do you want to play?",
        "Hello Adriana! Tap a picture to play!",
        "Welcome back, Adriana! Which game today?",
        # Cheers & praise
        "You worked that out!",
        "That took real thinking!",
        "You looked so carefully!",
        "Your brain is growing!",
        "What a clever plan!",
        "You did it all by yourself!",
        "High five!",
        "Ta-da! You solved it!",
        "Way to go, Adriana!",
        "You kept trying, and you got it!",
        "You did not give up! That is how scientists learn.",
        "Mistakes help us learn, and you learned it!",
        "Nice idea! Try another.",
        "Not that one. Try again!",
        "Almost! Look again.",
        "Oops! Try a different one.",
        "So close! Keep thinking.",
        "It is not that one.",
        # Level up & game praise
        "Level up! You are ready for something trickier!",
        "Woo hoo! A brand new level!",
        "Adriana moves up a level! Hooray!",
        "Scientists would be proud of you!",
        "What a discovery!",
        "That is a masterpiece!",
        "Your code works!",
        "Your bridge is strong!",
        "Let us try one more like that.",
        "All together!",
        "Here are the blocks to help you!",
        "Blast off!",
        "Mission complete!",
        "Here we go!",
        "Let us test it!",
        "First, build your ship!",
        "Your ship is ready!",
        "What a beautiful ship!",
        "Super building!",
        "You have not found this one yet!",
        "Play the games to fill up your book!",
        # Voice test line
        "Hi Adriana! That was super sharp thinking! What do you want to play today?",
        # Counting numbers 0..20
        *[str(i) for i in range(0, 21)],
    ]
    # Deduplicate while preserving order
    seen = set()
    out = []
    for p in phrases:
        k = norm_key(p)
        if k not in seen:
            seen.add(k)
            out.append(p)
    return out


def gen_one(idx: int, text: str, voice_name: str, api_key: str):
    fname = f"{slugify(text, idx)}.mp3"
    mp3 = AUDIO_DIR / fname
    if mp3.exists() and mp3.stat().st_size > 500:
        return idx, text, fname, mp3.stat().st_size, True
    with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as tmp:
        wav = Path(tmp.name)
    try:
        synthesize_gemini_wav(text, voice_name, api_key, wav)
        encode_mp3(wav, mp3)
    finally:
        wav.unlink(missing_ok=True)
    return idx, text, fname, mp3.stat().st_size, False


def build_pack(api_key: str, voice_name: str, workers: int = 3) -> None:
    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    phrases = core_phrases()
    mapping = {}
    total_bytes = 0
    results = []
    with ThreadPoolExecutor(max_workers=workers) as ex:
        futs = [ex.submit(gen_one, i, t, voice_name, api_key) for i, t in enumerate(phrases, 1)]
        for fut in as_completed(futs):
            idx, text, fname, sz, cached = fut.result()
            tag = "Cached" if cached else "Generated"
            print(f"[{idx:02d}/{len(phrases)}] {tag} {fname} ({sz:,} B) — {text!r}", flush=True)
            results.append((idx, text, fname, sz))
    results.sort(key=lambda r: r[0])
    for _, text, fname, sz in results:
        mapping[norm_key(text)] = f"./audio/{fname}"
        total_bytes += sz

    js = (
        "/* Auto-generated studio voice map (Gemini TTS). Do not hand-edit. */\n"
        f"const PIP_VOICE_NAME = {json.dumps(voice_name)};\n"
        f"const VOICE_MAP = {json.dumps(mapping, indent=1, sort_keys=True)};\n"
    )
    MANIFEST_OUT.write_text(js, encoding="utf-8")
    print(f"DONE: {MANIFEST_OUT.name} ({len(mapping)} clips, {total_bytes/1024:.1f} KB total)")


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--voice", default=DEFAULT_VOICE)
    ap.add_argument("--workers", type=int, default=3)
    args = ap.parse_args()
    api_key = load_api_key()
    build_pack(api_key, args.voice, args.workers)
    return 0


if __name__ == "__main__":
    sys.exit(main())

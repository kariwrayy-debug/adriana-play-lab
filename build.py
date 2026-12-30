"""Compile modular source files in src/ into index.html for GitHub Pages."""
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SRC = ROOT / "src"

JS_MODULES = [
    "00_voice_map.js",
    "01_core.js",
    "02_art.js",
    "02_shapes.js",
    "02_characters.js",
    "02_tiles.js",
    "02_scenes.js",
    "03_app_shell.js",
    "04_game_math.js",
    "05_game_science.js",
    "06_puzzle_shapes.js",
    "07_game_patterns.js",
    "08_game_rocket.js",
    "09_game_code.js",
    "10_game_bridge.js",
    "11_screens.js",
    "12_playroom.js",
    "13_game_paint.js",
    "14_hubs.js",
    "15_game_trace.js",
    "16_game_jigsaw.js",
]

HEAD = """<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Adriana's Play Lab</title>
<meta name="description" content="A full-screen touch STEM game for young children with seven leveled games: math blocks, science mix, shape pictures, pattern parade, rocket trip, coding, and bridge building.">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Play Lab">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="format-detection" content="telephone=no">
<meta name="theme-color" content="#8ed0c4">
<link rel="manifest" href="./manifest.json">
<link rel="apple-touch-icon" href="./icons/apple-touch-icon.png">
<link rel="icon" type="image/png" sizes="192x192" href="./icons/icon-192.png">
<style>
"""

MID = """</style>
</head>
<body>
<div id="app"></div>
<canvas id="fx"></canvas>
<script>
{
'use strict';
"""

FOOT = """home();
}
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}
</script>
</body>
</html>
"""


def build() -> None:
    css = (SRC / "styles.css").read_text(encoding="utf-8")
    js_parts = [(SRC / name).read_text(encoding="utf-8") for name in JS_MODULES]
    js_body = "".join(js_parts)
    if not js_body.endswith("\n"):
        js_body += "\n"
    out = HEAD + css + MID + js_body + FOOT
    target = ROOT / "index.html"
    target.write_text(out, encoding="utf-8")
    print(f"Built {target.name}: {len(out):,} chars, {out.count(chr(10)) + 1} lines ({len(JS_MODULES)} JS modules)")


if __name__ == "__main__":
    build()


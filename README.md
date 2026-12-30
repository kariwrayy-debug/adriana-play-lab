# Adriana's Play Lab

A full-screen touch STEM game for young children with seven leveled games:

1. **Math blocks** — Adding and taking away with visual columns of five, missing-number problems, and tens/ones.
2. **Science mix** — Cause and effect, states of matter, weather, plants, and rocks (predict first, then test!).
3. **Shape pictures** — Matching, rotating, and combining shapes into playful pictures and outlines.
4. **Pattern parade** — Repeating, growing, rotating, number, and 2D dress-up matrix patterns.
5. **Rocket trip** — Build the ship, fill the tank to an exact total, count down, and fly a rule-based mission to each planet.
6. **Code the path** — Plan steps in sequence, debug bumps, use repeat counters, and turn left/right.
7. **Bridge builder** — Explore real structural concepts with planks, support posts, and stiffening triangles.

Includes **Pip** (built-in Web Speech voice guidance), synthesized Web Audio sound effects, a **Discovery Book**, on-device `localStorage` progress, and a math-locked **For grown-ups** page.

Phones and tablets always play sideways: held upright, the page turns itself a quarter turn (`size()` in `01_core.js`). Game code must therefore read positions through `touchAt()`, `boxOf()`, `W` and `H`, never straight from the browser. Each menu card climbs its own ladder of levels (`LADDER` in `14_hubs.js`).

## Structure

- `src/` — Modular CSS and JS files (one per game/subsystem)
  - `02_art.js`, `02_shapes.js`, `02_characters.js`, `02_tiles.js`, `02_scenes.js` — All the artwork: drawing kit, puzzle pieces, characters, small pictures, and the scene behind each game
- `icons/` — App icons for Home Screen / PWA installation
- `manifest.json` & `sw.js` — Offline-capable Progressive Web App support
- `build.py` — Compiles `src/` into `index.html`
- `verify.py` — Checks balanced JS delimiters, template literals, and duplicate identifiers

## Building & Verifying

```bash
python3 build.py
python3 verify.py
```

## Hosting on GitHub Pages

1. Open repository **Settings → Pages**.
2. Set **Source** to **Deploy from a branch**.
3. Choose branch `main` and folder `/ (root)`, then click **Save**.
4. Open `https://kariwrayy-debug.github.io/adriana-play-lab/` on iPad/iPhone and tap **Share → Add to Home Screen** for full-screen offline play.


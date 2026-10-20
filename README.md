# Ben 10 · Omnitrix Alien Database

An animated fan site covering every era of the original Ben 10 continuity — **Ben 10**, **Alien Force**, **Ultimate Alien** and **Omniverse** — with 60 aliens, an interactive Omnitrix/Ultimatrix dial and show-style transformation sequences.

```bash
npm install
npm start      # dev server on http://localhost:3000
npm run build  # production build in /build
```

## Features
- **Era switcher** – each series re-themes the site and swaps the dial's device (Omnitrix, recalibrated Omnitrix, Ultimatrix, Omniverse Omnitrix) and roster.
- **Interactive dial** – press the core to pop it, twist with drag / scroll wheel / arrow keys, slam to transform. "Random slam" reproduces the classic wrong-alien malfunction.
- **Transformation FX** – green flash on transform, Ultimatrix *evolve* burst for Ultimate forms, red *timeout* beeps when reverting.
- **Alien database** – search, filter by series / Ultimate forms, sort by stats; 3D tilt hologram cards.
- **Dossiers** – species, homeworld, debut episode, abilities, weakness, stat bars and element-themed particles.
- Synthesised Omnitrix sound effects (toggle in the navbar), reduced-motion support, fully responsive.
- Easter egg: ↑ ↑ ↓ ↓ ← → ← → B A.

## Adding artwork
Aliens without an `image` show an Omnitrix-style glyph hologram. To add art, drop a square image with a black background into `src/assets/aliens/`, import it in `src/data/aliens.js` and set `image` on that alien.

## Project layout
```
src/
  data/        aliens.js (roster), series.js (eras + themes)
  components/  Hero, Series, OmnitrixDial, AlienDatabase, AlienDetailPanel,
               TransformOverlay, OmnitrixFace (SVG device), AlienPortrait, …
  lib/sound.js Web Audio bleeps
```

Fan project — Ben 10 is a trademark of Cartoon Network. Facts sourced from the [Ben 10 Wiki](https://ben10.fandom.com/).

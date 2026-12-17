# ViewMySeat

**Pick your cinema seat in a Turkish theater, see what the screen looks like from that seat before you book, and share the exact view with a friend.**

🌐 **Live demo:** https://Yusuf-omar.github.io/ViewMySeat/

![Hero screenshot — pick a seat, see the view](docs/hero.png)

## What it does

- Pick a **city**, a **Paribu Cineverse theater**, and a **hall type** (Standard, IMAX, Gold Class, ScreenX, Starium, 4DX).
- Click any seat on the 2D map and get:
  - a **3D preview** of the screen from that seat, locked to the real seat position,
  - **distance, side angle, neck tilt** and a **quality score**,
  - plain-language hints like *"Like a 131\" TV at home"* and *"Centered on the screen"*.
- Hit **★ Best seat** to jump straight to the top-scoring seat in the hall.
- Hit **Compare** to pick a second seat and get both views side by side — settle friend arguments fast.
- **Trailer on the screen**: tap *Dune: Part Two* or *Doomsday*; if the trailer file is present it plays, otherwise a title poster shows.
- **EN / TR** toggle.
- The entire state lives in the URL — share the link and the other person sees the same seat.

## Run locally

```bash
npm install
npm run dev
```

## Swap the "now showing" films

Edit `MOVIES` in [`src/data/theaters.ts`](src/data/theaters.ts). Change the title, and drop a matching MP4 into `public/trailers/`:

```ts
export const MOVIES = [
  { id: 'dune2',    title: 'Dune: Part Two', trailerUrl: '/trailers/dune2.mp4' },
  { id: 'doomsday', title: 'Doomsday',       trailerUrl: '/trailers/doomsday.mp4' },
];
```

Trailers must be MP4 (same-origin). YouTube streams can't be used — browsers block cross-origin video on a WebGL texture.

## Tech

- Vite + React + TypeScript
- Three.js (`@react-three/fiber`) for the 3D preview — lazy-loaded so the seat map paints instantly
- No backend, no accounts, no database — URL params carry all the state
- Deployed as a static site to GitHub Pages

## Hall layouts

Every chain publishes seat maps only behind a booking session (strict CORS, per-request cookies), so per-venue layouts can't be scraped from a static site. Layouts here are **hand-authored archetypes** per hall type — the quality score is accurate for the seat position; the icon count may differ slightly from any specific venue.

## License

MIT.

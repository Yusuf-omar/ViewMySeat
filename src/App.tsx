import { lazy, Suspense, useEffect, useMemo, useState } from 'react';
import { ARCHETYPES, HALL_ORDER, type HallId } from './data/archetypes';
import { buildSeats } from './engine/geometry';
import { scoreSeat } from './engine/score';
import { LangToggle } from './components/LangToggle';
import { MoviePicker } from './components/MoviePicker';
import { MOVIES, THEATERS } from './data/theaters';
import { Picker } from './components/Picker';
import { SeatMap } from './components/SeatMap';
import { ShareButton } from './components/ShareButton';
import { ScorePanel } from './components/Score';
import { useT } from './i18n/useT';
const HallScene = lazy(() => import('./components/HallScene').then((m) => ({ default: m.HallScene })));

type UrlState = {
  theater: string;
  hall: HallId;
  seat: string | null;
  seatB: string | null;
  city: string;        // '' = all
  movie: string;
};

function readUrl(): UrlState {
  const p = new URL(window.location.href).searchParams;
  const theaterParam = p.get('theater');
  const theater = THEATERS.find((t) => t.id === theaterParam) ?? THEATERS[0];
  const hallParam = p.get('hall') as HallId | null;
  const hall = hallParam && HALL_ORDER.includes(hallParam) && theater.halls.includes(hallParam)
    ? hallParam : theater.halls[0];
  return {
    theater: theater.id,
    hall,
    seat: p.get('seat'),
    seatB: p.get('seatB'),
    city: p.get('city') ?? '',
    movie: p.get('movie') ?? '',
  };
}

function writeUrl(s: UrlState) {
  const url = new URL(window.location.href);
  url.searchParams.set('theater', s.theater);
  url.searchParams.set('hall', s.hall);
  for (const [k, v] of [['seat', s.seat], ['seatB', s.seatB], ['city', s.city], ['movie', s.movie]] as const) {
    if (v) url.searchParams.set(k, v); else url.searchParams.delete(k);
  }
  window.history.replaceState({}, '', url);
}

function usePrefersReducedMotion() {
  const [v, setV] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setV(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  return v;
}

export function App() {
  const t = useT();
  const reducedMotion = usePrefersReducedMotion();
  const [state, setState] = useState<UrlState>(() => readUrl());
  const [compareArmed, setCompareArmed] = useState(false);

  const theater = THEATERS.find((x) => x.id === state.theater) ?? THEATERS[0];
  const effectiveHall: HallId = theater.halls.includes(state.hall) ? state.hall : theater.halls[0];
  const archetype = ARCHETYPES[effectiveHall];
  const seats = useMemo(() => buildSeats(archetype), [archetype]);
  const selected  = seats.find((s) => s.id === state.seat)  ?? null;
  const selectedB = seats.find((s) => s.id === state.seatB) ?? null;
  const score  = selected  ? scoreSeat(selected,  archetype) : null;
  const scoreB = selectedB ? scoreSeat(selectedB, archetype) : null;
  const movie = MOVIES.find((m) => m.id === state.movie);
  const movieTitle = movie?.title ?? '';
  const trailerUrl = movie?.trailerUrl;

  useEffect(() => { writeUrl({ ...state, hall: effectiveHall }); }, [state, effectiveHall]);

  const handlePick = (id: string) => {
    setState((s) => {
      if (compareArmed) return { ...s, seatB: id };
      return { ...s, seat: id };
    });
    if (compareArmed) setCompareArmed(false);
  };

  const pickBest = () => {
    let bestId = seats[0].id;
    let bestQ = -1;
    for (const s of seats) {
      const q = scoreSeat(s, archetype).quality;
      if (q > bestQ) { bestQ = q; bestId = s.id; }
    }
    handlePick(bestId);
  };

  return (
    <div className="app" style={{ ['--accent' as string]: archetype.accent }}>
      <div className="grain" aria-hidden />
      <header className="header">
        <div>
          <div className="brand">{t('app.title')}</div>
          <div className="sub">{t('app.subtitle')}</div>
        </div>
        <div className="header-right">
          <ShareButton />
          <LangToggle />
        </div>
      </header>

      <main className="main">
        <section className="col col-left">
          <Picker
            theaterId={theater.id}
            hallId={effectiveHall}
            city={state.city}
            compareArmed={compareArmed}
            onCity={(c) => setState((s) => ({ ...s, city: c }))}
            onTheater={(id) => setState((s) => ({ ...s, theater: id, seat: null, seatB: null }))}
            onHall={(id) => setState((s) => ({ ...s, hall: id, seat: null, seatB: null }))}
            onBest={pickBest}
            onCompareToggle={() => setCompareArmed((v) => !v)}
          />
          <SeatMap
            archetype={archetype}
            selectedId={selected?.id ?? null}
            selectedIdB={selectedB?.id ?? null}
            onPick={handlePick}
          />
        </section>

        <section className="col col-right">
          <div className="scene-slot">
            <div className="scene-slot-label">{t('compare.a')}</div>
            <Suspense fallback={<div className="scene scene-loading">Loading 3D preview…</div>}>
              <HallScene archetype={archetype} seat={selected} movieTitle={movieTitle} trailerUrl={trailerUrl} reducedMotion={reducedMotion} />
            </Suspense>
            <ScorePanel score={score} screenWidth={archetype.screen.width} reducedMotion={reducedMotion} />
          </div>

          {selectedB && (
            <div className="scene-slot scene-slot-b">
              <div className="scene-slot-label">
                {t('compare.b')}
                <button className="chip chip-sm" onClick={() => setState((s) => ({ ...s, seatB: null }))}>
                  {t('compare.clear')}
                </button>
              </div>
              <Suspense fallback={<div className="scene scene-loading">Loading 3D preview…</div>}>
                <HallScene archetype={archetype} seat={selectedB} movieTitle={movieTitle} trailerUrl={trailerUrl} reducedMotion={reducedMotion} />
              </Suspense>
              <ScorePanel score={scoreB} screenWidth={archetype.screen.width} reducedMotion={reducedMotion} />
            </div>
          )}

          <div className="movie-wrap">
            <div className="movie-label">{t('movie.label')}</div>
            <MoviePicker value={state.movie} onChange={(id) => setState((s) => ({ ...s, movie: id }))} />
          </div>
        </section>
      </main>

      <footer className="footer">{t('footer.hint')}</footer>
    </div>
  );
}

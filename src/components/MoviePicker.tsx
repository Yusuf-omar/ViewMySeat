import { MOVIES } from '../data/theaters';

type Props = { value: string; onChange: (id: string) => void };

export function MoviePicker({ value, onChange }: Props) {
  return (
    <div className="movies">
      {MOVIES.map((m) => {
        const active = m.id === value;
        return (
          <button
            key={m.id}
            className={'movie-btn ' + (active ? 'movie-btn-active' : '')}
            onClick={() => onChange(active ? '' : m.id)}
            aria-pressed={active}
          >
            <span className="movie-btn-dot" /> {m.title}
          </button>
        );
      })}
    </div>
  );
}

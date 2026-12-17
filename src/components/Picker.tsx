import { ARCHETYPES, HALL_ORDER, type HallId } from '../data/archetypes';
import { CHAIN, CITIES, THEATERS } from '../data/theaters';
import { useT } from '../i18n/useT';

type Props = {
  theaterId: string;
  hallId: HallId;
  city: string;                 // '' means all
  compareArmed: boolean;
  onCity: (city: string) => void;
  onTheater: (id: string) => void;
  onHall: (id: HallId) => void;
  onBest: () => void;
  onCompareToggle: () => void;
};

export function Picker({ theaterId, hallId, city, compareArmed, onCity, onTheater, onHall, onBest, onCompareToggle }: Props) {
  const t = useT();
  const theater = THEATERS.find((x) => x.id === theaterId) ?? THEATERS[0];
  const filtered = city ? THEATERS.filter((x) => x.city === city) : THEATERS;
  const availableHalls = theater.halls;
  const effectiveHall: HallId = availableHalls.includes(hallId) ? hallId : availableHalls[0];

  return (
    <div className="picker">
      <div className="picker-row">
        <span className="picker-label">{t('picker.chain')}</span>
        <span className="picker-chain">{CHAIN.name}</span>
      </div>
      <div className="picker-row">
        <label className="picker-label" htmlFor="city-select">{t('picker.city')}</label>
        <select id="city-select" value={city} onChange={(e) => onCity(e.target.value)}>
          <option value="">{t('picker.allCities')}</option>
          {CITIES.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>
      <div className="picker-row">
        <label className="picker-label" htmlFor="theater-select">{t('picker.theater')}</label>
        <select
          id="theater-select"
          value={filtered.some((x) => x.id === theater.id) ? theater.id : (filtered[0]?.id ?? theater.id)}
          onChange={(e) => onTheater(e.target.value)}
        >
          {filtered.map((th) => (
            <option key={th.id} value={th.id}>
              {th.city} — {th.name}
            </option>
          ))}
        </select>
      </div>
      <div className="picker-row">
        <span className="picker-label">{t('picker.hall')}</span>
        <div className="hall-chips">
          {HALL_ORDER.filter((h) => availableHalls.includes(h)).map((h) => (
            <button
              key={h}
              className={'chip ' + (h === effectiveHall ? 'chip-active' : '')}
              style={h === effectiveHall ? { borderColor: ARCHETYPES[h].accent, color: ARCHETYPES[h].accent } : undefined}
              onClick={() => onHall(h)}
            >
              {t(`hall.${h}` as const)}
            </button>
          ))}
        </div>
      </div>
      <div className="picker-row">
        <span className="picker-label" />
        <div className="hall-chips">
          <button className="chip" onClick={onBest}>★ {t('picker.best')}</button>
          <button
            className={'chip ' + (compareArmed ? 'chip-active' : '')}
            style={compareArmed ? { borderColor: '#5ec7ff', color: '#5ec7ff' } : undefined}
            onClick={onCompareToggle}
          >
            {compareArmed ? t('picker.compareOn') : t('picker.compare')}
          </button>
        </div>
      </div>
    </div>
  );
}

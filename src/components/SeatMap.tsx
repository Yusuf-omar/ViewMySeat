import { useMemo } from 'react';
import type { Archetype } from '../data/archetypes';
import { buildSeats, type Seat } from '../engine/geometry';
import { scoreSeat } from '../engine/score';
import { useT } from '../i18n/useT';

type Props = {
  archetype: Archetype;
  selectedId: string | null;      // seat A
  selectedIdB: string | null;     // seat B (compare mode)
  onPick: (id: string) => void;
};

const B_ACCENT = '#5ec7ff';

export function SeatMap({ archetype, selectedId, selectedIdB, onPick }: Props) {
  const t = useT();
  const seats = useMemo(() => buildSeats(archetype), [archetype]);

  const svgW = 560;
  const padTop = 70;
  const padBottom = 56;
  const padX = 48;
  const usableW = svgW - padX * 2;
  const scaleX = usableW / archetype.hall.width;
  const svgH = Math.round(archetype.hall.depth * scaleX + padTop + padBottom);
  const centerX = svgW / 2;

  const seatW = Math.max(10, archetype.seatPitch * scaleX * 0.78);
  const seatH = Math.max(9, seatW * 0.82);

  const toXY = (s: Seat) => ({
    cx: centerX + s.x * scaleX,
    cy: padTop + s.z * scaleX,
  });

  const screenHalf = (archetype.screen.width * scaleX) / 2;
  const screenY = padTop - 18;
  const arcBow = 16;
  const screenPath = `M ${centerX - screenHalf} ${screenY + arcBow} Q ${centerX} ${screenY - arcBow} ${centerX + screenHalf} ${screenY + arcBow}`;

  const sightLineFor = (id: string | null) => {
    const s = id ? seats.find((x) => x.id === id) : null;
    if (!s) return null;
    const { cx, cy } = toXY(s);
    return {
      cx, cy,
      leftX: centerX - screenHalf,
      rightX: centerX + screenHalf,
      screenY: screenY + arcBow,
    };
  };
  const slA = sightLineFor(selectedId);
  const slB = sightLineFor(selectedIdB);

  const rowLabels = archetype.rows.map((r) => ({
    label: r.label,
    cy: padTop + r.z * scaleX + seatH / 2,
  }));

  return (
    <div className="seatmap-wrap">
      <div className="seatmap-title">{t('seatmap.title')}</div>
      <svg
        className="seatmap"
        viewBox={`0 0 ${svgW} ${svgH}`}
        role="group"
        aria-label={t('seatmap.title')}
      >
        <defs>
          <linearGradient id="screen-grad" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor={archetype.accent} stopOpacity="0" />
            <stop offset="1" stopColor={archetype.accent} stopOpacity="0.9" />
          </linearGradient>
        </defs>

        <path d={screenPath} fill="none" stroke="url(#screen-grad)" strokeWidth={3} strokeLinecap="round" />
        <text x={centerX} y={screenY + arcBow + 22} textAnchor="middle" className="screen-label">
          {t('seatmap.screen')}
        </text>

        {[{ sl: slA, color: archetype.accent }, { sl: slB, color: B_ACCENT }].map((o, i) => o.sl && (
          <g key={`sl-${i}`} className="sightline" pointerEvents="none">
            <polygon
              points={`${o.sl.cx},${o.sl.cy} ${o.sl.leftX},${o.sl.screenY} ${o.sl.rightX},${o.sl.screenY}`}
              fill={o.color} fillOpacity={0.06}
            />
            <line x1={o.sl.cx} y1={o.sl.cy} x2={o.sl.leftX}  y2={o.sl.screenY} stroke={o.color} strokeOpacity={0.5} strokeWidth={1} />
            <line x1={o.sl.cx} y1={o.sl.cy} x2={o.sl.rightX} y2={o.sl.screenY} stroke={o.color} strokeOpacity={0.5} strokeWidth={1} />
          </g>
        ))}

        {rowLabels.map((r) => (
          <g key={`lbl-${r.label}`} className="row-label">
            <text x={padX / 2} y={r.cy + 3} textAnchor="middle">{r.label}</text>
            <text x={svgW - padX / 2} y={r.cy + 3} textAnchor="middle">{r.label}</text>
          </g>
        ))}

        {seats.map((s) => {
          const { cx, cy } = toXY(s);
          const isA = s.id === selectedId;
          const isB = s.id === selectedIdB;
          const sc = scoreSeat(s, archetype);
          const fill =
            sc.hint === 'sweet' ? '#6be6a2' :
            sc.hint === 'ok' ? '#9ad17c' :
            sc.hint === 'meh' ? '#d8b24a' : '#d87070';
          const outline = isA ? archetype.accent : isB ? B_ACCENT : null;
          return (
            <g
              key={s.id}
              className={'seat ' + (isA || isB ? 'seat-selected' : '')}
              onClick={() => onPick(s.id)}
              role="button"
              aria-label={`Seat ${s.id}`}
              tabIndex={0}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onPick(s.id); } }}
            >
              <rect
                x={cx - seatW * 0.28}
                y={cy - seatH / 2 - 2}
                width={seatW * 0.56}
                height={3}
                rx={1}
                fill={fill}
                opacity={0.6}
              />
              <rect
                x={cx - seatW / 2}
                y={cy - seatH / 2}
                width={seatW}
                height={seatH}
                rx={2.5}
                fill={fill}
                opacity={outline ? 1 : 0.9}
              />
              {outline && (
                <rect
                  x={cx - seatW / 2 - 2}
                  y={cy - seatH / 2 - 4}
                  width={seatW + 4}
                  height={seatH + 6}
                  rx={3.5}
                  fill="none"
                  stroke={outline}
                  strokeWidth={1.5}
                />
              )}
            </g>
          );
        })}

        <g transform={`translate(${padX} ${svgH - padBottom + 20})`} className="legend">
          <Swatch x={0}   label="Sweet"    color="#6be6a2" />
          <Swatch x={110} label="Good"     color="#9ad17c" />
          <Swatch x={210} label="OK"       color="#d8b24a" />
          <Swatch x={290} label="Bad"      color="#d87070" />
          <g transform={`translate(${usableW - 110} 0)`}>
            <rect width={14} height={12} rx={2.5} fill="none" stroke={archetype.accent} strokeWidth={1.5} />
            <text x={22} y={10}>Selected</text>
          </g>
        </g>
      </svg>
    </div>
  );
}

function Swatch({ x, label, color }: { x: number; label: string; color: string }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <rect width={14} height={12} rx={2.5} fill={color} />
      <text x={22} y={10}>{label}</text>
    </g>
  );
}

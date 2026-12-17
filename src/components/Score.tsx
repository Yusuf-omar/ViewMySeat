import { useEffect, useRef, useState } from 'react';
import { interpret, type Score as ScoreT } from '../engine/score';
import { useT } from '../i18n/useT';

type Props = { score: ScoreT | null; screenWidth: number; reducedMotion: boolean };

export function ScorePanel({ score, screenWidth, reducedMotion }: Props) {
  const t = useT();
  if (!score) return <div className="score score-empty">—</div>;
  const i = interpret(score, screenWidth);
  return (
    <div className="score">
      <div className="score-grid">
        <Metric label={t('score.distance')} value={score.distance} unit="m" reducedMotion={reducedMotion} />
        <Metric label={t('score.hAngle')} value={score.hAngle} unit="°" reducedMotion={reducedMotion} />
        <Metric label={t('score.vAngle')} value={score.vAngle} unit="°" reducedMotion={reducedMotion} />
        <div className={`score-quality quality-${score.hint}`}>
          <div className="score-quality-num"><Animated n={score.quality} reducedMotion={reducedMotion} /></div>
          <div className="score-quality-label">
            {t('score.quality')} · {t(`score.hint.${score.hint}` as const)}
          </div>
        </div>
      </div>
      <ul className="interp">
        <li>
          <span className="interp-icon">📺</span>
          <span>
            {t(`interp.${i.distanceKey}` as const)}
            <span className="interp-sub"> · {t('interp.tv').replace('{n}', String(i.tvInches))}</span>
          </span>
        </li>
        <li><span className="interp-icon">⬆</span><span>{t(`interp.${i.vKey}` as const)}</span></li>
        <li><span className="interp-icon">◉</span><span>{t(`interp.${i.hKey}` as const)}</span></li>
      </ul>
    </div>
  );
}

function Metric({ label, value, unit, reducedMotion }: { label: string; value: number; unit: string; reducedMotion: boolean }) {
  return (
    <div className="metric">
      <div className="metric-label">{label}</div>
      <div className="metric-value">
        <Animated n={value} reducedMotion={reducedMotion} decimals={1} />
        <span className="metric-unit">{unit}</span>
      </div>
    </div>
  );
}

function Animated({ n, reducedMotion, decimals = 0 }: { n: number; reducedMotion: boolean; decimals?: number }) {
  const [display, setDisplay] = useState(n);
  const fromRef = useRef(n);
  const startRef = useRef<number>(performance.now());

  useEffect(() => {
    if (reducedMotion) { setDisplay(n); return; }
    fromRef.current = display;
    startRef.current = performance.now();
    let raf = 0;
    const DURATION = 420;
    const step = (now: number) => {
      const t = Math.min(1, (now - startRef.current) / DURATION);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(fromRef.current + (n - fromRef.current) * eased);
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [n, reducedMotion]);

  return <>{display.toFixed(decimals)}</>;
}

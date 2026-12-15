import { useCallback, useEffect, useState } from 'react';
import { posters } from '../data/posters.js';
import './PosterShow.css';

function randomIndex(length) {
  return Math.floor(Math.random() * length);
}

// Seed the glow by row and position so the lights match before and after hydration.
function bulbGlow(count, index) {
  const value = Math.sin((count + 1) * (index + 1)) * 10000;
  return (value - Math.floor(value)).toFixed(4);
}

function MarqueeLights({ count }) {
  const [dimBulbs, setDimBulbs] = useState([]);

  useEffect(() => {
    // Pick one in each half. Only the first bulb in each group of four stays on phones.
    const half = count / 2;
    const pick = () => randomIndex(half / 4 - 1) * 4;
    const left = 4 + pick();
    const right = half + pick();
    setDimBulbs(Math.random() < .5 ? [left, right + 2] : [left + 2, right]);
  }, [count]);

  return (
    <span className="bulbs" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <i
          key={i}
          className={dimBulbs.includes(i) ? 'dim' : undefined}
          style={{ '--glow': bulbGlow(count, i) }}
        />
      ))}
    </span>
  );
}

function PosterShow() {
  const [showing, setShowing] = useState(posters.slice(0, 6));
  const [previous, setPrevious] = useState({});

  const swapPoster = useCallback((slot) => {
    const available = posters.filter(poster => !showing.includes(poster));
    const next = [...showing];
    next[slot] = available[randomIndex(available.length)];
    setPrevious(old => ({ ...old, [slot]: showing[slot] }));
    setShowing(next);
  }, [showing]);

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let timer;

    function schedule() {
      clearTimeout(timer);
      if (motion.matches) {
        setPrevious({});
      } else if (!document.hidden) {
        const seconds = 2 + Math.random() * 2;
        timer = setTimeout(() => swapPoster(randomIndex(showing.length)), seconds * 1000);
      }
    }

    schedule();
    motion.addEventListener('change', schedule);
    document.addEventListener('visibilitychange', schedule);
    return () => {
      clearTimeout(timer);
      motion.removeEventListener('change', schedule);
      document.removeEventListener('visibilitychange', schedule);
    };
  }, [showing.length, swapPoster]);

  return (
    <section className="poster-show">
      <div className="marquee">
        <h2>Noir classics</h2>
        <MarqueeLights count={40} />
      </div>
      <div className="posters">
        {showing.map((poster, slot) => (
          <button
            key={slot}
            className="poster"
            type="button"
            aria-label={`Swap ${poster.title} (${poster.year}) poster`}
            onClick={() => swapPoster(slot)}
          >
            <img
              src={`/posters/${poster.id}.webp`}
              alt={`${poster.title} (${poster.year}) theatrical poster`}
              width="330"
              height="495"
              loading="lazy"
            />
            {previous[slot] && (
              <img
                key={previous[slot].id}
                className="outgoing"
                src={`/posters/${previous[slot].id}.webp`}
                alt=""
                onAnimationEnd={() => setPrevious(old => ({ ...old, [slot]: null }))}
              />
            )}
          </button>
        ))}
      </div>
      <MarqueeLights count={48} />
    </section>
  );
}

export default PosterShow;

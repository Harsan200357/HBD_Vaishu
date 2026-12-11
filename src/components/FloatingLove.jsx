import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Globe, Heart, Sparkles } from 'lucide-react';
import { LOVE_LANGUAGES } from '../data/languages';
import FlowerDecorations from './FlowerDecorations';

const PHRASE_COLORS = [
  '#FFF9ED',
  '#F1E4C8',
  '#E8BFC1',
  '#F7D8B5',
  '#FAD2D6',
];

export default function FloatingLove() {
  const [showAllGrid, setShowAllGrid] = useState(false);

  const animatedItems = useMemo(() => {
    const laneTops = [5, 13, 21, 29, 68, 76, 84, 91];
    return LOVE_LANGUAGES.map((entry, idx) => {
      const mode = idx % 5 === 0 ? 'up' : idx % 2 === 0 ? 'right' : 'left';
      const laneIdx = idx % laneTops.length;
      const cycleGroup = Math.floor(idx / laneTops.length);
      const duration = 22 + (idx % 6) * 3.2;
      // Stagger each item in the same lane evenly across the loop duration
      const slotOffset = (cycleGroup / 8) * duration + (laneIdx % 3) * 1.9;
      const scale = 0.92 + (idx % 4) * 0.14;

      return {
        ...entry,
        mode,
        top: `${laneTops[laneIdx]}%`,
        left: mode === 'up' ? `${idx % 2 === 0 ? 6 + (idx % 3) * 9 : 72 + (idx % 3) * 7}%` : undefined,
        duration: `${duration}s`,
        delay: `${-slotOffset.toFixed(2)}s`,
        fontSize: `${(scale * 1.12).toFixed(2)}rem`,
        color: PHRASE_COLORS[idx % PHRASE_COLORS.length],
        rotStart: `${(idx % 2 === 0 ? 1 : -1) * (2 + (idx % 4))}deg`,
        rotEnd: `${(idx % 2 === 0 ? -1 : 1) * (2 + (idx % 3))}deg`,
        driftY: `${(idx % 2 === 0 ? -1 : 1) * (12 + (idx % 3) * 8)}px`,
        driftX: `${(idx % 2 === 0 ? 1 : -1) * 26}px`,
        maxOp: (0.72 + (idx % 3) * 0.1).toFixed(2),
        hideMobile: idx % 2 === 1,
      };
    });
  }, []);

  return (
    <section id="iloveyou" className="floating-love-section" aria-labelledby="love-world-heading">
      <FlowerDecorations variant="floating-love" withPetals petalCount={10} />

      <div className="section-inner" style={{ width: '100%' }}>
        <motion.div
          className="section-header"
          style={{ marginBottom: '1.75rem' }}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-kicker">
            <Globe size={15} />
            <span>Across Every Tongue &amp; Border</span>
          </span>
          <h2 id="love-world-heading" className="section-title">
            No Language Can Explain My Love For You
          </h2>
          <p className="section-subtitle">
            Every language has different words, but my heart says only one thing... I LOVE YOU.
          </p>
        </motion.div>

        <div className="floating-love-arena" aria-label="Animated multilingual expressions of love">
          <div className="floating-phrase-track" aria-hidden="true">
            {animatedItems.map((item) => {
              const animName =
                item.mode === 'up'
                  ? 'floatUpDrift'
                  : item.mode === 'right'
                    ? 'floatAcrossRight'
                    : 'floatAcrossLeft';
              return (
                <div
                  key={item.id}
                  className={`floating-phrase-item ${item.hideMobile ? 'hide-mobile' : ''}`}
                  style={{
                    top: item.mode === 'up' ? '85%' : item.top,
                    left: item.left ?? 0,
                    color: item.color,
                    fontSize: item.fontSize,
                    '--rot': item.rotStart,
                    '--rot-end': item.rotEnd,
                    '--drift-y': item.driftY,
                    '--drift-x': item.driftX,
                    '--max-op': item.maxOp,
                    animation: `${animName} ${item.duration} linear infinite`,
                    animationDelay: item.delay,
                  }}
                >
                  <span className="floating-phrase-text">{item.phrase}</span>
                  <span className="floating-phrase-lang">{item.language}</span>
                </div>
              );
            })}
          </div>

          <motion.div
            className="central-love-medallion"
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7 }}
          >
            <h3>I LOVE YOU VAISHU ❤️</h3>
            <p>
              <Sparkles size={14} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 5 }} />
              In {LOVE_LANGUAGES.length} languages, and a million unspoken ways
            </p>
          </motion.div>
        </div>

        <div className="languages-toolbar">
          <button
            type="button"
            className="languages-drawer-btn"
            onClick={() => setShowAllGrid((prev) => !prev)}
            aria-expanded={showAllGrid}
          >
            <Heart size={15} fill="currentColor" />
            <span>
              {showAllGrid
                ? 'Hide Language Collection'
                : `Read All ${LOVE_LANGUAGES.length} Languages`}
            </span>
          </button>
        </div>

        {showAllGrid && (
          <div className="languages-grid-panel" role="region" aria-label="All I Love You translations">
            {LOVE_LANGUAGES.map((entry) => (
              <div key={entry.id} className="language-chip">
                <strong>{entry.language}</strong>
                <span>{entry.phrase}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

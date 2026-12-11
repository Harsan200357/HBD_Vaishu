import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp, Cake, Heart, Sparkles } from 'lucide-react';
import FlowerDecorations from './FlowerDecorations';

export default function FinalSurprise() {
  const [burstCount, setBurstCount] = useState(0);

  const handleCelebrate = () => {
    setBurstCount((prev) => prev + 1);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section id="wish" className="finale-section" aria-labelledby="finale-heading">
      <FlowerDecorations variant="final-surprise" withPetals petalCount={14} />

      <AnimatePresence>
        {burstCount > 0 && (
          <div
            key={`burst-${burstCount}`}
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              pointerEvents: 'none',
              zIndex: 5,
              overflow: 'hidden',
            }}
          >
            {Array.from({ length: 16 }, (_, i) => {
              const angle = (i / 16) * Math.PI * 2;
              const dist = 110 + (i % 3) * 55;
              return (
                <motion.span
                  key={i}
                  initial={{ opacity: 0.95, x: '50%', y: '58%', scale: 0.5 }}
                  animate={{
                    opacity: 0,
                    x: `calc(50% + ${Math.round(Math.cos(angle) * dist)}px)`,
                    y: `calc(58% + ${Math.round(Math.sin(angle) * dist - 70)}px)`,
                    scale: 1.25,
                    rotate: (i % 2 === 0 ? 1 : -1) * 35,
                  }}
                  transition={{ duration: 1.45, ease: 'easeOut' }}
                  style={{
                    position: 'absolute',
                    left: 0,
                    top: 0,
                    color: i % 2 === 0 ? '#E8BFC1' : '#F1E4C8',
                    fontSize: i % 3 === 0 ? '1.6rem' : '1.2rem',
                  }}
                >
                  {i % 3 === 0 ? '🌷' : '❤️'}
                </motion.span>
              );
            })}
          </div>
        )}
      </AnimatePresence>

      <motion.div
        className="finale-card"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.75 }}
      >
        <div className="welcome-badge">
          <Cake size={15} />
          <span>December 29, 2026</span>
        </div>

        <h2 id="finale-heading" className="finale-heading">
          HAPPY BIRTHDAY MY VAISHU ❤️
        </h2>

        <p className="finale-subheading">
          Today, the world celebrates you. And I celebrate the happiness you bring into my life.
        </p>

        <div className="finale-message-box">
          <p>
            May your life always be filled with happiness, love, beautiful memories and endless reasons to smile.
          </p>
          <p>Thank you for being part of my world.</p>
          <p>
            <strong>I love you, Vaishu. Today, tomorrow and always.</strong>
          </p>
          <p className="finale-signature">
            Forever Yours,
            <br />
            Harshan ❤️
          </p>
        </div>

        <div className="finale-actions">
          <button type="button" className="finale-btn" onClick={handleCelebrate}>
            <Sparkles size={17} />
            <span>Send Birthday Love ❤️</span>
          </button>

          <button type="button" className="finale-btn finale-btn-ghost" onClick={scrollToTop}>
            <ArrowUp size={17} />
            <span>Back to Top</span>
          </button>
        </div>

        <AnimatePresence mode="wait">
          {burstCount > 0 && (
            <motion.div
              key={burstCount}
              initial={{ opacity: 0, scale: 0.85, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              style={{
                marginTop: '1.25rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.45rem 1rem',
                borderRadius: '999px',
                background: 'rgba(255, 249, 237, 0.16)',
                color: '#FFF9ED',
                fontFamily: 'var(--font-hand)',
                fontSize: '1.25rem',
              }}
              role="status"
            >
              <Heart size={16} fill="#E8BFC1" color="#E8BFC1" />
              <span>
                {burstCount === 1
                  ? 'A shower of birthday wishes & love sent straight to Vaishu! ❤️'
                  : `${burstCount}× extra hugs, smiles & birthday wishes for you, Vaishu! 🌷`}
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}

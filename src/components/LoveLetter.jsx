import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Feather, Heart, MailOpen } from 'lucide-react';
import { LOVE_LETTER } from '../data/memories';
import FlowerDecorations from './FlowerDecorations';

export default function LoveLetter() {
  const [isOpened, setIsOpened] = useState(true);

  return (
    <section id="letter" className="section-wrap paper-offwhite" aria-labelledby="letter-heading">
      <FlowerDecorations variant="love-letter" withPetals petalCount={6} />

      <div className="section-inner">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-kicker">
            <Feather size={15} />
            <span>Every Word Written Honestly</span>
          </span>
          <h2 id="letter-heading" className="section-title">
            A Letter From Harshan&apos;s Heart ❤️
          </h2>
          <p className="section-subtitle">
            Unfold this page slowly — every line here is something I wanted you to keep forever.
          </p>
          <div className="ribbon-rule" aria-hidden="true">
            <Heart size={14} fill="currentColor" />
          </div>
        </motion.div>

        <div className="letter-stage">
          <div className="letter-seal-bar">
            <button
              type="button"
              className="letter-toggle-btn"
              onClick={() => setIsOpened((prev) => !prev)}
              aria-expanded={isOpened}
            >
              <MailOpen size={18} />
              <span>{isOpened ? 'Fold & Replay Letter Animation' : 'Open My Letter For You ❤️'}</span>
            </button>
          </div>

          <AnimatePresence mode="wait">
            {isOpened ? (
              <motion.article
                key="opened-letter"
                className="letter-paper"
                initial={{ opacity: 0, y: 30, rotateX: -12 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.65, ease: 'easeOut' }}
              >
                <h3 className="letter-salutation">{LOVE_LETTER.salutation}</h3>

                <div className="letter-body">
                  {LOVE_LETTER.paragraphs.map((paragraph, idx) => {
                    const isHighlight =
                      paragraph.includes('Happy Birthday') ||
                      paragraph.includes('I LOVE YOU TODAY') ||
                      paragraph.includes('1.7 years down');
                    return (
                      <motion.p
                        key={idx}
                        className={isHighlight ? 'letter-highlight' : ''}
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{ duration: 0.45, delay: Math.min(idx * 0.04, 0.5) }}
                      >
                        {paragraph}
                      </motion.p>
                    );
                  })}
                </div>

                <div className="letter-signature">
                  <p className="letter-closing">{LOVE_LETTER.closing}</p>
                  <p className="letter-name">{LOVE_LETTER.signature}</p>
                </div>
              </motion.article>
            ) : (
              <motion.div
                key="folded-letter"
                className="letter-paper"
                style={{ textAlign: 'center', padding: '2.5rem 1.5rem' }}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
              >
                <Heart size={34} fill="#6F1825" color="#6F1825" style={{ margin: '0 auto 0.75rem' }} />
                <p style={{ margin: 0, fontFamily: 'var(--font-hand)', fontSize: '1.5rem', color: 'var(--burgundy)' }}>
                  Sealed with love for Vaishu — tap above to unfold again.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

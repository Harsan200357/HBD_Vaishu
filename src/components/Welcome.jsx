import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown, Heart, Sparkles } from 'lucide-react';
import FlowerDecorations from './FlowerDecorations';
import Countdown from './Countdown';

export default function Welcome({ onOpenSurprise }) {
  const [envelopeOpen, setEnvelopeOpen] = useState(false);

  const handleOpen = () => {
    setEnvelopeOpen(true);
    if (onOpenSurprise) {
      onOpenSurprise();
    }
  };

  const scrollToGallery = () => {
    const nextSection = document.getElementById('her');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="welcome-section" aria-labelledby="welcome-heading">
      <FlowerDecorations variant="welcome" withPetals petalCount={12} />

      <motion.div
        className="welcome-scrapbook-frame"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
      >
        <div className="welcome-badge">
          <Sparkles size={15} />
          <span>From Harshan, with all my heart</span>
        </div>

        <h1 id="welcome-heading" className="welcome-title">
          A Little World Made Just For You, Vaishu ❤️
        </h1>

        <p className="welcome-subtitle">
          Someone special created this little world just for you...
        </p>

        <div className="welcome-stage">
          <div className="envelope-gift-cluster">
            <motion.button
              type="button"
              className="vintage-envelope-btn"
              onClick={handleOpen}
              aria-expanded={envelopeOpen}
              aria-label="Interactive birthday envelope for Vaishu"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="envelope-body">
                <motion.div
                  className="envelope-letter-peek"
                  animate={envelopeOpen ? { y: -28 } : { y: 8 }}
                  transition={{ duration: 0.65, ease: 'easeOut' }}
                >
                  <Heart size={18} fill="#A83A43" color="#A83A43" style={{ marginBottom: 4 }} />
                  <span>For My Vaishu ❤️</span>
                </motion.div>

                <div className="envelope-pocket" />

                <motion.div
                  className="envelope-flap"
                  animate={envelopeOpen ? { rotateX: 165, opacity: 0.92 } : { rotateX: 0, opacity: 1 }}
                  transition={{ duration: 0.7, ease: 'easeInOut' }}
                />

                {!envelopeOpen && (
                  <motion.div
                    className="wax-seal"
                    animate={{ scale: [1, 1.07, 1] }}
                    transition={{ repeat: Infinity, duration: 2.6, ease: 'easeInOut' }}
                  >
                    <Heart size={19} fill="currentColor" />
                  </motion.div>
                )}
              </div>
            </motion.button>

            <motion.div
              className="gift-box-card"
              aria-hidden="true"
              animate={{ y: [0, -6, 0] }}
              transition={{ repeat: Infinity, duration: 3.4, ease: 'easeInOut' }}
            >
              <div className="gift-bow" />
              <motion.div
                className="gift-lid"
                animate={envelopeOpen ? { y: -8, rotate: -8 } : { y: 0, rotate: 0 }}
                transition={{ duration: 0.5 }}
              />
              <div className="gift-base">
                <div className="gift-ribbon-v" />
              </div>
            </motion.div>
          </div>

          <button type="button" className="open-surprise-btn" onClick={handleOpen}>
            <span>Open Your Surprise ❤️</span>
          </button>
        </div>

        <AnimatePresence>
          {envelopeOpen && (
            <motion.div
              className="welcome-reveal-card"
              initial={{ opacity: 0, y: 16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5 }}
            >
              <p>
                <strong>Happy Birthday, My Dear Vaishu!</strong> Every section below holds a piece of our 1.7-year
                journey — our smiles, our lessons, my heart in a letter, and the love I carry for you every day.
              </p>
              <button type="button" className="welcome-continue-btn" onClick={scrollToGallery}>
                <span>Step Inside Our Little World</span>
                <ArrowDown size={16} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <Countdown />
      </motion.div>
    </section>
  );
}

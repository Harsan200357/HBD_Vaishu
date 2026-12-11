import React from 'react';
import { motion } from 'framer-motion';
import { Camera, Heart, Maximize2 } from 'lucide-react';
import { TOGETHER_PHOTOS } from '../data/memories';
import { FLOWERS } from '../data/flowers';
import FlowerDecorations, { ScrapbookFlower } from './FlowerDecorations';

export default function OurMemories({ onOpenLightbox }) {
  return (
    <section id="memories" className="section-wrap paper-cream" aria-labelledby="memories-heading">
      <FlowerDecorations variant="memories" withPetals petalCount={7} />

      <div className="section-inner">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-kicker">
            <Camera size={15} />
            <span>Our Favorite Keepsakes</span>
          </span>
          <h2 id="memories-heading" className="section-title">
            Every Picture Holds A Piece Of My Heart ❤️
          </h2>
          <p className="section-subtitle">
            Frames filled with warmth, laughter, and the quiet comfort of simply being together.
          </p>
          <div className="ribbon-rule" aria-hidden="true">
            <Heart size={14} fill="currentColor" />
          </div>
        </motion.div>

        <div className="polaroid-grid">
          {TOGETHER_PHOTOS.map((photo, index) => (
            <motion.button
              key={photo.id}
              type="button"
              className="polaroid-card"
              onClick={() => onOpenLightbox(TOGETHER_PHOTOS, index)}
              initial={{ opacity: 0, y: 36, rotate: photo.rotation * 1.4 }}
              whileInView={{ opacity: 1, y: 0, rotate: photo.rotation }}
              whileHover={{ y: -8, rotate: 0, scale: 1.02 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: index * 0.12 }}
              aria-label={`Expand memory photo: ${photo.caption}`}
            >
              <span className="washi-tape" aria-hidden="true" />

              {index === 1 && (
                <ScrapbookFlower
                  flower={FLOWERS.sunflowerSticker}
                  style={{
                    top: '-20px',
                    left: '-16px',
                    width: '62px',
                    '--base-rot': '-14deg',
                    zIndex: 5,
                  }}
                />
              )}

              <div className="polaroid-photo-frame" style={{ aspectRatio: '4 / 3' }}>
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  style={{ objectFit: 'cover', objectPosition: 'center center' }}
                />
                <span className="polaroid-zoom-pill">
                  <Maximize2 size={12} />
                  View
                </span>
              </div>

              <p className="polaroid-caption">{photo.caption}</p>
              <p className="polaroid-note" style={{ paddingRight: '4.5rem' }}>
                {photo.note}
              </p>

              <span className="vintage-stamp" aria-hidden="true">
                {photo.stamp}
              </span>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}

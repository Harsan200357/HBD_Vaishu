import React from 'react';
import { motion } from 'framer-motion';
import { Maximize2, Heart } from 'lucide-react';
import { HER_PHOTOS } from '../data/memories';
import { FLOWERS } from '../data/flowers';
import FlowerDecorations, { ScrapbookFlower } from './FlowerDecorations';

export default function HerGallery({ onOpenLightbox }) {
  return (
    <section id="her" className="section-wrap paper-offwhite" aria-labelledby="her-heading">
      <FlowerDecorations variant="her-gallery" withPetals petalCount={7} />

      <div className="section-inner">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-kicker">
            <Heart size={15} fill="currentColor" />
            <span>The Girl Who Means Everything</span>
          </span>
          <h2 id="her-heading" className="section-title">
            My Beautiful Vaishu 🌷
          </h2>
          <p className="section-subtitle">
            Every glance, every quiet smile, and every moment of grace — preserved like pressed flowers in my favorite
            scrapbook.
          </p>
          <div className="ribbon-rule" aria-hidden="true">
            <Heart size={14} fill="currentColor" />
          </div>
        </motion.div>

        <div className="polaroid-grid">
          {HER_PHOTOS.map((photo, index) => (
            <motion.button
              key={photo.id}
              type="button"
              className="polaroid-card"
              onClick={() => onOpenLightbox(HER_PHOTOS, index)}
              initial={{ opacity: 0, y: 36, rotate: photo.rotation * 1.4 }}
              whileInView={{ opacity: 1, y: 0, rotate: photo.rotation }}
              whileHover={{ y: -8, rotate: 0, scale: 1.02 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: index * 0.12 }}
              aria-label={`Open full photo of Vaishu: ${photo.caption}`}
            >
              <span className="washi-tape" aria-hidden="true" />

              {index === 0 && (
                <ScrapbookFlower
                  flower={FLOWERS.pastelTulip}
                  style={{
                    top: '-18px',
                    right: '-18px',
                    width: '64px',
                    '--base-rot': '18deg',
                    zIndex: 5,
                  }}
                />
              )}
              {index === 2 && (
                <ScrapbookFlower
                  flower={FLOWERS.yellowDaisyClean}
                  style={{
                    bottom: '8px',
                    right: '-16px',
                    width: '56px',
                    '--base-rot': '-12deg',
                    zIndex: 5,
                  }}
                />
              )}

              <div
                className="polaroid-photo-frame"
                style={{ aspectRatio: photo.aspectRatio }}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  style={{
                    objectFit: 'contain',
                    objectPosition: photo.objectPosition,
                    backgroundColor: '#f7efe0',
                  }}
                />
                <span className="polaroid-zoom-pill">
                  <Maximize2 size={12} />
                  View
                </span>
              </div>

              <p className="polaroid-caption">{photo.caption}</p>
              <p className="polaroid-note">{photo.note}</p>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}

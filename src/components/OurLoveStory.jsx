import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Infinity as InfinityIcon, Sparkles } from 'lucide-react';
import { STORY_CHAPTERS } from '../data/memories';
import FlowerDecorations from './FlowerDecorations';

export default function OurLoveStory() {
  return (
    <section id="story" className="section-wrap paper-cream" aria-labelledby="story-heading">
      <FlowerDecorations variant="love-story" />

      <div className="section-inner">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-kicker">
            <Sparkles size={15} />
            <span>Through Every High &amp; Every Storm</span>
          </span>
          <h2 id="story-heading" className="section-title">
            Our Little Journey Together ❤️
          </h2>
          <p className="section-subtitle">
            Ours is not a fairytale without clouds — it is something far deeper: two hearts choosing to learn, forgive,
            and hold on.
          </p>
          <div className="story-duration-pill">
            <InfinityIcon size={17} />
            <span>1.7 Years of Growing Together</span>
          </div>
        </motion.div>

        <div className="timeline-wrapper">
          <div className="timeline-spine" aria-hidden="true" />

          {STORY_CHAPTERS.map((item, idx) => {
            const isRight = idx % 2 === 1;
            return (
              <motion.article
                key={item.id}
                className={`timeline-item ${isRight ? 'is-right' : ''}`}
                initial={{ opacity: 0, x: isRight ? 28 : -28 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: 0.05 }}
              >
                <div className="timeline-node" aria-hidden="true">
                  <Heart size={14} fill="#A83A43" color="#A83A43" />
                </div>

                <div className="timeline-card">
                  <div className="timeline-meta">
                    <span className="timeline-chapter">{item.chapter}</span>
                    <span className="timeline-mood">{item.mood}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

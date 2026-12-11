import React, { useEffect, useState } from 'react';
import { FLOWERS, PETAL_COLORS } from '../data/flowers';

const cleanedFlowerCache = new Map();

/**
 * Removes baked-in gray/white checkerboard (or black) border backgrounds from JPEG flower
 * assets once in memory so every uploaded flower renders seamlessly on vintage paper.
 */
function cleanFlowerBackground(src, bgMode) {
  const cacheKey = `${bgMode}:${src}`;
  if (cleanedFlowerCache.has(cacheKey)) {
    return Promise.resolve(cleanedFlowerCache.get(cacheKey));
  }

  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const w = img.naturalWidth;
        const h = img.naturalHeight;
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (!ctx) {
          resolve(src);
          return;
        }
        ctx.drawImage(img, 0, 0);
        const imageData = ctx.getImageData(0, 0, w, h);
        const data = imageData.data;
        const visited = new Uint8Array(w * h);

        const isBgPixel = (idx) => {
          const r = data[idx];
          const g = data[idx + 1];
          const b = data[idx + 2];
          if (bgMode === 'black') {
            return r < 28 && g < 28 && b < 28;
          }
          const maxC = Math.max(r, g, b);
          const minC = Math.min(r, g, b);
          const chroma = maxC - minC;
          if (bgMode === 'checker-light') {
            // Target neutral white and gray checkerboard squares while sparing warm ivory petals
            return chroma <= 7 && (minC >= 246 || (minC >= 188 && maxC <= 228));
          }
          return chroma <= 22 && minC >= 170;
        };

        // Flood fill from all 4 outer borders so interior petals stay intact
        const stack = new Int32Array(w * h);
        let sp = 0;

        const tryPush = (x, y) => {
          if (x < 0 || x >= w || y < 0 || y >= h) return;
          const p = y * w + x;
          if (visited[p]) return;
          if (isBgPixel(p * 4)) {
            visited[p] = 1;
            stack[sp++] = p;
          }
        };

        for (let x = 0; x < w; x++) {
          tryPush(x, 0);
          tryPush(x, h - 1);
        }
        for (let y = 0; y < h; y++) {
          tryPush(0, y);
          tryPush(w - 1, y);
        }

        while (sp > 0) {
          const p = stack[--sp];
          const x = p % w;
          const y = (p - x) / w;
          data[p * 4 + 3] = 0;

          if (x > 0) tryPush(x - 1, y);
          if (x < w - 1) tryPush(x + 1, y);
          if (y > 0) tryPush(x, y - 1);
          if (y < h - 1) tryPush(x, y + 1);
        }

        // Soft 1px edge feathering where opaque flower meets removed background
        for (let y = 1; y < h - 1; y++) {
          for (let x = 1; x < w - 1; x++) {
            const p = y * w + x;
            if (visited[p]) continue;
            const neighborCleared =
              visited[p - 1] || visited[p + 1] || visited[p - w] || visited[p + w];
            if (neighborCleared) {
              const idx = p * 4;
              const maxC = Math.max(data[idx], data[idx + 1], data[idx + 2]);
              const minC = Math.min(data[idx], data[idx + 1], data[idx + 2]);
              if (maxC - minC <= 26 && minC >= 165) {
                data[idx + 3] = Math.min(data[idx + 3], 95);
              }
            }
          }
        }

        ctx.putImageData(imageData, 0, 0);
        canvas.toBlob((blob) => {
          if (!blob) {
            resolve(src);
            return;
          }
          const url = URL.createObjectURL(blob);
          cleanedFlowerCache.set(cacheKey, url);
          resolve(url);
        }, 'image/png');
      } catch {
        resolve(src);
      }
    };
    img.onerror = () => resolve(src);
    img.src = src;
  });
}

export function ScrapbookFlower({
  flower,
  style,
  className = '',
  surface = 'light',
  eager = false,
}) {
  const needsCanvasClean =
    flower.bgMode === 'checker' ||
    flower.bgMode === 'checker-light' ||
    (flower.bgMode === 'white' && surface === 'dark') ||
    (flower.bgMode === 'black' && surface === 'light');

  const [resolvedSrc, setResolvedSrc] = useState(() => {
    const key = `${flower.bgMode}:${flower.src}`;
    return cleanedFlowerCache.get(key) || flower.src;
  });

  useEffect(() => {
    let active = true;
    if (!needsCanvasClean) {
      setResolvedSrc(flower.src);
      return undefined;
    }
    const mode = flower.bgMode === 'white' ? 'checker-light' : flower.bgMode;
    cleanFlowerBackground(flower.src, mode).then((url) => {
      if (active) setResolvedSrc(url);
    });
    return () => {
      active = false;
    };
  }, [flower.src, flower.bgMode, needsCanvasClean]);

  const blendStyle =
    !needsCanvasClean && flower.bgMode === 'white'
      ? { mixBlendMode: 'multiply' }
      : !needsCanvasClean && flower.bgMode === 'black'
        ? { mixBlendMode: 'screen' }
        : {};

  return (
    <img
      src={resolvedSrc}
      alt=""
      aria-hidden="true"
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className={`flower-ornament ${className}`}
      style={{ ...blendStyle, ...style }}
    />
  );
}

const PETAL_PRESETS = Array.from({ length: 14 }, (_, idx) => ({
  id: idx,
  left: `${(idx * 7.3 + 3) % 96}%`,
  size: 10 + (idx % 4) * 4,
  duration: `${9 + (idx % 5) * 2.2}s`,
  delay: `${-(idx * 1.3)}s`,
  drift: `${(idx % 2 === 0 ? 1 : -1) * (24 + (idx % 4) * 14)}px`,
  color: PETAL_COLORS[idx % PETAL_COLORS.length],
  hideMobile: idx % 2 === 1,
}));

export function FallingPetals({ count = 12 }) {
  const petals = PETAL_PRESETS.slice(0, count);
  return (
    <div className="petals-layer" aria-hidden="true">
      {petals.map((petal) => (
        <span
          key={petal.id}
          className={`falling-petal ${petal.hideMobile ? 'hide-mobile' : ''}`}
          style={{
            left: petal.left,
            width: `${petal.size}px`,
            height: `${petal.size * 1.25}px`,
            backgroundColor: petal.color,
            '--fall-dur': petal.duration,
            '--fall-delay': petal.delay,
            '--petal-drift': petal.drift,
          }}
        />
      ))}
    </div>
  );
}

const SECTION_PLACEMENTS = {
  welcome: {
    surface: 'dark',
    items: [
      {
        flower: FLOWERS.crimsonTulips,
        style: { top: '-3%', left: '-4%', width: 'clamp(130px, 20vw, 240px)', '--base-rot': '16deg', opacity: 0.9 },
        eager: true,
      },
      {
        flower: FLOWERS.sunflowerDark,
        style: { top: '6%', right: '-5%', width: 'clamp(145px, 22vw, 260px)', '--base-rot': '-14deg', opacity: 0.85 },
        eager: true,
      },
      {
        flower: FLOWERS.pastelTulip,
        style: { bottom: '2%', left: '2%', width: 'clamp(110px, 16vw, 190px)', '--base-rot': '-12deg', opacity: 0.88 },
        hideMobile: true,
      },
      {
        flower: FLOWERS.whiteTulipsClean,
        style: { bottom: '-2%', right: '-2%', width: 'clamp(130px, 19vw, 230px)', '--base-rot': '10deg', opacity: 0.92 },
        eager: true,
      },
    ],
  },
  'her-gallery': {
    surface: 'light',
    items: [
      {
        flower: FLOWERS.whiteTulipsClean,
        style: { top: '-1%', left: '-3%', width: 'clamp(120px, 18vw, 220px)', '--base-rot': '14deg', opacity: 0.92 },
      },
      {
        flower: FLOWERS.pastelTulip,
        style: { top: '12%', right: '-2%', width: 'clamp(110px, 15vw, 185px)', '--base-rot': '-18deg', opacity: 0.88 },
      },
      {
        flower: FLOWERS.sunflowerTrioClean,
        style: { bottom: '0%', left: '-3%', width: 'clamp(130px, 17vw, 210px)', '--base-rot': '8deg', opacity: 0.9 },
        hideMobile: true,
      },
      {
        flower: FLOWERS.whiteDaisiesClean,
        style: { bottom: '-2%', right: '1%', width: 'clamp(100px, 14vw, 170px)', '--base-rot': '-10deg', opacity: 0.88 },
      },
    ],
  },
  'love-story': {
    surface: 'light',
    items: [
      {
        flower: FLOWERS.crimsonTulips,
        style: { top: '2%', right: '-3%', width: 'clamp(125px, 18vw, 215px)', '--base-rot': '-16deg', opacity: 0.86 },
      },
      {
        flower: FLOWERS.sunflowerWatercolor,
        style: { top: '38%', left: '-4%', width: 'clamp(125px, 17vw, 210px)', '--base-rot': '14deg', opacity: 0.82 },
        hideMobile: true,
      },
      {
        flower: FLOWERS.whiteTulipsArt,
        style: { bottom: '2%', right: '-2%', width: 'clamp(120px, 17vw, 200px)', '--base-rot': '12deg', opacity: 0.85 },
      },
      {
        flower: FLOWERS.yellowDaisyClean,
        style: { bottom: '4%', left: '2%', width: 'clamp(90px, 12vw, 145px)', '--base-rot': '-12deg', opacity: 0.85 },
      },
    ],
  },
  'love-letter': {
    surface: 'light',
    items: [
      {
        flower: FLOWERS.whiteLilyBotanical,
        style: { top: '3%', left: '-3%', width: 'clamp(120px, 17vw, 210px)', '--base-rot': '-12deg', opacity: 0.88 },
      },
      {
        flower: FLOWERS.crimsonTulips,
        style: { top: '5%', right: '-3%', width: 'clamp(120px, 16vw, 200px)', '--base-rot': '16deg', opacity: 0.88 },
      },
      {
        flower: FLOWERS.sunflowerSticker,
        style: { bottom: '3%', left: '1%', width: 'clamp(100px, 14vw, 170px)', '--base-rot': '-8deg', opacity: 0.9 },
        hideMobile: true,
      },
      {
        flower: FLOWERS.pastelTulip,
        style: { bottom: '2%', right: '1%', width: 'clamp(110px, 14vw, 175px)', '--base-rot': '12deg', opacity: 0.86 },
      },
    ],
  },
  'floating-love': {
    surface: 'dark',
    items: [
      {
        flower: FLOWERS.sunflowerDark,
        style: { top: '3%', left: '-4%', width: 'clamp(130px, 18vw, 220px)', '--base-rot': '12deg', opacity: 0.72 },
      },
      {
        flower: FLOWERS.whiteTulipOpen,
        style: { bottom: '2%', right: '-3%', width: 'clamp(120px, 16vw, 195px)', '--base-rot': '-15deg', opacity: 0.72 },
      },
    ],
  },
  memories: {
    surface: 'light',
    items: [
      {
        flower: FLOWERS.sunflowerWedding,
        style: { top: '1%', left: '-3%', width: 'clamp(130px, 18vw, 220px)', '--base-rot': '10deg', opacity: 0.9 },
      },
      {
        flower: FLOWERS.whiteTulipsClassic,
        style: { top: '4%', right: '-2%', width: 'clamp(120px, 16vw, 195px)', '--base-rot': '-12deg', opacity: 0.88 },
      },
      {
        flower: FLOWERS.sunflowerMeadow,
        style: { bottom: '1%', right: '-3%', width: 'clamp(140px, 20vw, 240px)', '--base-rot': '-8deg', opacity: 0.86 },
        hideMobile: true,
      },
      {
        flower: FLOWERS.crimsonTulips,
        style: { bottom: '2%', left: '1%', width: 'clamp(115px, 15vw, 180px)', '--base-rot': '14deg', opacity: 0.88 },
      },
    ],
  },
  'final-surprise': {
    surface: 'dark',
    items: [
      {
        flower: FLOWERS.crimsonTulips,
        style: { top: '2%', left: '-3%', width: 'clamp(135px, 20vw, 245px)', '--base-rot': '18deg', opacity: 0.9 },
      },
      {
        flower: FLOWERS.sunflowerDark,
        style: { top: '4%', right: '-4%', width: 'clamp(140px, 21vw, 250px)', '--base-rot': '-12deg', opacity: 0.86 },
      },
      {
        flower: FLOWERS.sunflowerSingle,
        style: { bottom: '3%', left: '2%', width: 'clamp(110px, 15vw, 185px)', '--base-rot': '10deg', opacity: 0.85 },
        hideMobile: true,
      },
      {
        flower: FLOWERS.sunflowerBloom,
        style: { bottom: '2%', right: '2%', width: 'clamp(115px, 16vw, 195px)', '--base-rot': '-14deg', opacity: 0.88 },
      },
    ],
  },
};

/**
 * Reusable floral ornament layer tailored per section using the uploaded flower assets.
 */
export default function FlowerDecorations({ variant = 'welcome', withPetals = false, petalCount = 10 }) {
  const preset = SECTION_PLACEMENTS[variant] || SECTION_PLACEMENTS.welcome;

  return (
    <>
      <div className="flower-layer" aria-hidden="true">
        {preset.items.map((item, index) => (
          <ScrapbookFlower
            key={`${variant}-${item.flower.id}-${index}`}
            flower={item.flower}
            surface={preset.surface}
            eager={Boolean(item.eager)}
            className={item.hideMobile ? 'hide-mobile' : ''}
            style={{
              ...item.style,
              '--sway-dur': `${6.5 + (index % 3) * 1.4}s`,
              '--sway-delay': `${index * 0.6}s`,
            }}
          />
        ))}
      </div>
      {withPetals && <FallingPetals count={petalCount} />}
    </>
  );
}

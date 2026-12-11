import React, { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { ChevronLeft, ChevronRight, Heart, Menu, X } from 'lucide-react';
import Welcome from './components/Welcome';
import HerGallery from './components/HerGallery';
import OurLoveStory from './components/OurLoveStory';
import LoveLetter from './components/LoveLetter';
import FloatingLove from './components/FloatingLove';
import OurMemories from './components/OurMemories';
import FinalSurprise from './components/FinalSurprise';
import MusicPlayer from './components/MusicPlayer';
import './App.css';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'her', label: 'Her' },
  { id: 'story', label: 'Our Story' },
  { id: 'letter', label: 'My Letter' },
  { id: 'iloveyou', label: 'I Love You' },
  { id: 'memories', label: 'Memories' },
  { id: 'wish', label: 'Birthday Wish' },
];

export default function App() {
  const audioRef = useRef(null);
  const toastTimerRef = useRef(null);

  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.65);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [toastMessage, setToastMessage] = useState('');

  const [lightbox, setLightbox] = useState({ photos: [], index: -1 });

  const showToast = useCallback((msg) => {
    setToastMessage(msg);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage('');
    }, 4000);
  }, []);

  const startMusic = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!audio.paused) return;
    try {
      audio.volume = isMuted ? 0 : volume;
      await audio.play();
      setIsPlaying(true);
      showToast('Playing Rathinamo — made for your special day');
    } catch {
      showToast('Tap the play button anytime to listen to Rathinamo');
    }
  }, [isMuted, showToast, volume]);

  const togglePlay = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      await startMusic();
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  }, [startMusic]);

  const handleVolumeChange = useCallback((nextVolume) => {
    setVolume(nextVolume);
    setIsMuted(nextVolume === 0);
    if (audioRef.current) {
      audioRef.current.volume = nextVolume;
      audioRef.current.muted = nextVolume === 0;
    }
  }, []);

  const handleToggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      if (audioRef.current) {
        audioRef.current.muted = next;
      }
      return next;
    });
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return undefined;

    const onTimeUpdate = () => setCurrentTime(audio.currentTime || 0);
    const onLoadedMeta = () => setDuration(audio.duration || 0);
    const onEnded = () => setIsPlaying(false);
    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);

    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('loadedmetadata', onLoadedMeta);
    audio.addEventListener('ended', onEnded);
    audio.addEventListener('play', onPlay);
    audio.addEventListener('pause', onPause);

    return () => {
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('loadedmetadata', onLoadedMeta);
      audio.removeEventListener('ended', onEnded);
      audio.removeEventListener('play', onPlay);
      audio.removeEventListener('pause', onPause);
    };
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (!sections.length || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: 0.05 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const openLightbox = useCallback((photos, index) => {
    setLightbox({ photos, index });
  }, []);

  const closeLightbox = useCallback(() => {
    setLightbox({ photos: [], index: -1 });
  }, []);

  const stepLightbox = useCallback((delta) => {
    setLightbox((prev) => {
      if (!prev.photos.length) return prev;
      const nextIdx = (prev.index + delta + prev.photos.length) % prev.photos.length;
      return { ...prev, index: nextIdx };
    });
  }, []);

  useEffect(() => {
    if (lightbox.index < 0) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') stepLightbox(-1);
      if (e.key === 'ArrowRight') stepLightbox(1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [closeLightbox, lightbox.index, stepLightbox]);

  const activePhoto =
    lightbox.index >= 0 && lightbox.photos[lightbox.index] ? lightbox.photos[lightbox.index] : null;

  return (
    <MotionConfig reducedMotion="user">
      <div className="app-shell">
        <audio ref={audioRef} loop preload="metadata">
          <source src="/assets/music/Rathinamo.mpeg" type="audio/mpeg" />
        </audio>

        <nav className="site-nav" aria-label="Primary navigation">
          <div className="nav-bar-inner">
            <a href="#home" className="nav-brand" onClick={() => setMobileMenuOpen(false)}>
              <Heart size={16} fill="#A83A43" color="#A83A43" />
              <span>For Vaishu</span>
            </a>

            <ul className="nav-links-desktop">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`nav-link ${activeSection === item.id ? 'is-active' : ''}`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            <button
              type="button"
              className="nav-mobile-toggle"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
              <span>{mobileMenuOpen ? 'Close' : 'Menu'}</span>
            </button>
          </div>

          {mobileMenuOpen && (
            <div className="nav-mobile-drawer">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`nav-link ${activeSection === item.id ? 'is-active' : ''}`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
            </div>
          )}
        </nav>

        <main>
          <Welcome onOpenSurprise={startMusic} />
          <HerGallery onOpenLightbox={openLightbox} />
          <div className="lace-divider lace-divider-cream" aria-hidden="true" />
          <OurLoveStory />
          <LoveLetter />
          <FloatingLove />
          <OurMemories onOpenLightbox={openLightbox} />
          <FinalSurprise />
        </main>

        <footer className="site-footer">
          Made with endless love by Harshan, for Vaishnavi (Vaishu) ❤️ • 1.7 Years &amp; Forever
        </footer>

        <MusicPlayer
          isPlaying={isPlaying}
          onTogglePlay={togglePlay}
          volume={volume}
          onVolumeChange={handleVolumeChange}
          isMuted={isMuted}
          onToggleMute={handleToggleMute}
          toastMessage={toastMessage}
          currentTime={currentTime}
          duration={duration}
        />

        {activePhoto && (
          <div
            className="lightbox-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.caption}
            onClick={closeLightbox}
          >
            <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                className="lightbox-close"
                onClick={closeLightbox}
                aria-label="Close photo preview"
              >
                <X size={20} />
              </button>

              {lightbox.photos.length > 1 && (
                <>
                  <button
                    type="button"
                    className="lightbox-nav prev"
                    onClick={() => stepLightbox(-1)}
                    aria-label="Previous photo"
                  >
                    <ChevronLeft size={22} />
                  </button>
                  <button
                    type="button"
                    className="lightbox-nav next"
                    onClick={() => stepLightbox(1)}
                    aria-label="Next photo"
                  >
                    <ChevronRight size={22} />
                  </button>
                </>
              )}

              <img src={activePhoto.src} alt={activePhoto.alt} className="lightbox-img" />
              <p className="lightbox-caption">{activePhoto.caption}</p>
              <p className="lightbox-sub">{activePhoto.note}</p>
            </div>
          </div>
        )}
      </div>
    </MotionConfig>
  );
}

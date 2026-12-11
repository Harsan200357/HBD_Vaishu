import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Disc3, Music, Pause, Play, Volume2, VolumeX } from 'lucide-react';

export default function MusicPlayer({
  isPlaying,
  onTogglePlay,
  volume,
  onVolumeChange,
  isMuted,
  onToggleMute,
  toastMessage,
  currentTime,
  duration,
}) {
  const formatTime = (secs) => {
    if (!secs || Number.isNaN(secs)) return '0:00';
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${String(s).padStart(2, '0')}`;
  };

  return (
    <aside className="music-player-dock" aria-label="Background music player">
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            className="music-toast"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.3 }}
            role="status"
          >
            <Music size={13} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 6 }} />
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="music-pill">
        <button
          type="button"
          className="music-disc-btn"
          onClick={onTogglePlay}
          aria-label={isPlaying ? 'Pause background song' : 'Play background song'}
          title={isPlaying ? 'Pause Rathinamo' : 'Play Rathinamo'}
        >
          {isPlaying ? (
            <Pause size={17} />
          ) : (
            <Play size={17} style={{ marginLeft: 2 }} />
          )}
        </button>

        <div className="music-meta">
          <span className="music-title">
            <Disc3
              size={14}
              className={isPlaying ? 'music-disc-spin' : ''}
              style={{ display: 'inline', verticalAlign: '-2px', marginRight: 4 }}
            />
            Rathinamo
          </span>
          <span className="music-status">
            {isPlaying ? `Playing • ${formatTime(currentTime)}` : `Paused${duration ? ` • ${formatTime(duration)}` : ''}`}
          </span>
        </div>

        <div className="music-volume-wrap">
          <button
            type="button"
            className="music-icon-btn"
            onClick={onToggleMute}
            aria-label={isMuted || volume === 0 ? 'Unmute music' : 'Mute music'}
          >
            {isMuted || volume === 0 ? <VolumeX size={16} /> : <Volume2 size={16} />}
          </button>
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={isMuted ? 0 : volume}
            onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
            className="music-volume-slider"
            aria-label="Music volume"
          />
        </div>
      </div>
    </aside>
  );
}

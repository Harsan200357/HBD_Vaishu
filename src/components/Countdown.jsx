import React, { useEffect, useMemo, useState } from 'react';
import { CalendarHeart, Clock, Sparkles } from 'lucide-react';

const SRI_LANKA_BIRTHDAY_MS = new Date('2026-12-29T00:00:00+05:30').getTime();

function computeTimeRemaining(targetMs, nowMs) {
  const diff = targetMs - nowMs;
  if (diff <= 0) {
    return { arrived: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { arrived: false, days, hours, minutes, seconds };
}

function padTwo(value) {
  return String(value).padStart(2, '0');
}

export default function Countdown() {
  const [zoneMode, setZoneMode] = useState('srilanka');
  const [nowMs, setNowMs] = useState(() => Date.now());

  const localBirthdayMs = useMemo(() => new Date(2026, 11, 29, 0, 0, 0).getTime(), []);
  const localZoneName = useMemo(() => {
    try {
      return Intl.DateTimeFormat().resolvedOptions().timeZone || 'Local Time';
    } catch {
      return 'Local Time';
    }
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const targetMs = zoneMode === 'srilanka' ? SRI_LANKA_BIRTHDAY_MS : localBirthdayMs;
  const remaining = computeTimeRemaining(targetMs, nowMs);

  const sriLankaClock = useMemo(() => {
    try {
      return new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Colombo',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }).format(new Date(nowMs));
    } catch {
      return 'UTC+05:30';
    }
  }, [nowMs]);

  const localClock = useMemo(() => {
    try {
      return new Intl.DateTimeFormat('en-US', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }).format(new Date(nowMs));
    } catch {
      return '';
    }
  }, [nowMs]);

  return (
    <div className="countdown-panel" aria-live="polite">
      {remaining.arrived ? (
        <div className="countdown-celebrate">
          <h3>
            <Sparkles size={20} style={{ display: 'inline', verticalAlign: '-3px', marginRight: 6 }} />
            Happy Birthday, My Vaishu! ❤️
          </h3>
          <p>
            December 29, 2026 is finally here — today belongs completely to you and the joy you bring into my life.
          </p>
        </div>
      ) : (
        <>
          <p className="countdown-label">
            <CalendarHeart size={16} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 6 }} />
            Counting down to Vaishu&apos;s Birthday — December 29, 2026
          </p>
          <div className="countdown-grid" role="timer" aria-label="Birthday countdown">
            <div className="countdown-unit">
              <span className="countdown-value">{padTwo(remaining.days)}</span>
              <span className="countdown-name">Days</span>
            </div>
            <div className="countdown-unit">
              <span className="countdown-value">{padTwo(remaining.hours)}</span>
              <span className="countdown-name">Hours</span>
            </div>
            <div className="countdown-unit">
              <span className="countdown-value">{padTwo(remaining.minutes)}</span>
              <span className="countdown-name">Minutes</span>
            </div>
            <div className="countdown-unit">
              <span className="countdown-value">{padTwo(remaining.seconds)}</span>
              <span className="countdown-name">Seconds</span>
            </div>
          </div>
        </>
      )}

      <div className="countdown-tz-row">
        <div className="countdown-tz-switch" role="group" aria-label="Select countdown timezone">
          <button
            type="button"
            className={`countdown-tz-btn ${zoneMode === 'srilanka' ? 'active' : ''}`}
            onClick={() => setZoneMode('srilanka')}
          >
            Sri Lanka (IST)
          </button>
          <button
            type="button"
            className={`countdown-tz-btn ${zoneMode === 'local' ? 'active' : ''}`}
            onClick={() => setZoneMode('local')}
          >
            Your Local Time
          </button>
        </div>
        <span>
          <Clock size={13} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 5 }} />
          Sri Lanka: {sriLankaClock} • Local ({localZoneName}): {localClock}
        </span>
      </div>
    </div>
  );
}

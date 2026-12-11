import React, { useEffect, useRef } from 'react';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Heart,
  Shuffle,
  Repeat,
  Volume2,
  VolumeX,
  Radio,
  ThumbsDown,
} from 'lucide-react';
import { CoverArt } from './CoverArt';

function formatTime(seconds) {
  const s = Math.max(0, Math.floor(seconds));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${m}:${rem.toString().padStart(2, '0')}`;
}

export function PlayerBar({
  currentTrack,
  activeGenre,
  isPlaying,
  progress,
  volume,
  isMuted,
  shuffle,
  repeat,
  isLiked,
  onTogglePlay,
  onPrev,
  onNext,
  onSkipDislike,
  onToggleLike,
  onSeek,
  onVolumeChange,
  onToggleMute,
  onToggleShuffle,
  onToggleRepeat,
}) {
  const audioCtxRef = useRef(null);
  const gainRef = useRef(null);
  const timerRef = useRef(null);

  useEffect(() => {
    const stopSynth = () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      if (gainRef.current && audioCtxRef.current) {
        try {
          gainRef.current.gain.setTargetAtTime(0.0001, audioCtxRef.current.currentTime, 0.08);
        } catch {
          // ignore cleanup errors
        }
      }
    };

    if (!currentTrack || !isPlaying) {
      stopSynth();
      return undefined;
    }

    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return undefined;

    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioContextClass();
    }
    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    const masterGain = ctx.createGain();
    const effectiveVol = isMuted ? 0 : (volume / 100) * 0.06;
    masterGain.gain.setValueAtTime(Math.max(0.0001, effectiveVol), ctx.currentTime);
    masterGain.connect(ctx.destination);
    gainRef.current = masterGain;

    const notes = currentTrack.notes || [220, 261.63, 329.63, 392];
    let step = 0;

    const playNote = () => {
      if (!audioCtxRef.current || !gainRef.current) return;
      const now = ctx.currentTime;
      const freq = notes[step % notes.length];
      step += 1;

      const osc = ctx.createOscillator();
      const noteGain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);

      noteGain.gain.setValueAtTime(0.001, now);
      noteGain.gain.exponentialRampToValueAtTime(0.45, now + 0.06);
      noteGain.gain.exponentialRampToValueAtTime(0.001, now + 0.58);

      osc.connect(noteGain);
      noteGain.connect(gainRef.current);
      osc.start(now);
      osc.stop(now + 0.6);
    };

    playNote();
    timerRef.current = setInterval(playNote, 620);

    return () => {
      stopSynth();
    };
  }, [currentTrack, isPlaying]);

  useEffect(() => {
    if (gainRef.current && audioCtxRef.current) {
      const effectiveVol = isMuted ? 0 : (volume / 100) * 0.06;
      gainRef.current.gain.setTargetAtTime(
        Math.max(0.0001, effectiveVol),
        audioCtxRef.current.currentTime,
        0.04
      );
    }
  }, [volume, isMuted]);

  if (!currentTrack) return null;

  const duration = currentTrack.durationSec || 210;
  const elapsed = Math.min(duration, Math.floor((progress / 100) * duration));

  return (
    <footer className="player-bar" aria-label="Music player">
      <div className="player-left">
        <div className="player-cover-wrap">
          <CoverArt coverId={currentTrack.coverId} alt={currentTrack.title} />
        </div>
        <div className="player-meta">
          <div className="player-title-row">
            <span className="player-title">{currentTrack.title}</span>
            {activeGenre && (
              <span className="player-genre-badge">
                <Radio size={10} aria-hidden="true" />
                {activeGenre.name}
              </span>
            )}
          </div>
          <span className="player-artist">{currentTrack.artist}</span>
        </div>
        <button
          type="button"
          className={`player-action-icon ${isLiked ? 'is-liked' : ''}`}
          onClick={() => onToggleLike(currentTrack.id)}
          aria-label={isLiked ? 'Remove from Liked Songs' : 'Save to Liked Songs'}
          title={isLiked ? 'Liked' : 'Like song'}
        >
          <Heart size={16} fill={isLiked ? 'currentColor' : 'none'} />
        </button>
        {activeGenre && (
          <button
            type="button"
            className="player-action-icon"
            onClick={onSkipDislike}
            aria-label="Skip and tune genre mix"
            title="Skip & evolve genre mix"
          >
            <ThumbsDown size={15} />
          </button>
        )}
      </div>

      <div className="player-center">
        <div className="player-controls">
          <button
            type="button"
            className={`player-ctrl-btn ${shuffle ? 'is-active' : ''}`}
            onClick={onToggleShuffle}
            aria-label="Toggle shuffle"
            aria-pressed={shuffle}
          >
            <Shuffle size={15} />
          </button>
          <button
            type="button"
            className="player-ctrl-btn"
            onClick={onPrev}
            aria-label="Previous track"
          >
            <SkipBack size={17} fill="currentColor" />
          </button>
          <button
            type="button"
            className="player-play-btn"
            onClick={onTogglePlay}
            aria-label={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" />}
          </button>
          <button
            type="button"
            className="player-ctrl-btn"
            onClick={onNext}
            aria-label="Next track"
          >
            <SkipForward size={17} fill="currentColor" />
          </button>
          <button
            type="button"
            className={`player-ctrl-btn ${repeat ? 'is-active' : ''}`}
            onClick={onToggleRepeat}
            aria-label="Toggle repeat"
            aria-pressed={repeat}
          >
            <Repeat size={15} />
          </button>
        </div>

        <div className="player-timeline">
          <span className="player-time">{formatTime(elapsed)}</span>
          <input
            type="range"
            min={0}
            max={100}
            value={progress}
            onChange={(e) => onSeek(Number(e.target.value))}
            className="player-range"
            aria-label="Seek track position"
            style={{ '--range-pct': `${progress}%` }}
          />
          <span className="player-time">{formatTime(duration)}</span>
        </div>
      </div>

      <div className="player-right">
        <span className="discord-status-pill" title="Connected to Discord Bot">
          <span className="status-dot" />
          Discord Connected
        </span>
        <button
          type="button"
          className="player-ctrl-btn"
          onClick={onToggleMute}
          aria-label={isMuted ? 'Unmute' : 'Mute'}
        >
          {isMuted || volume === 0 ? <VolumeX size={16} /> : <Volume2 size={16} />}
        </button>
        <input
          type="range"
          min={0}
          max={100}
          value={isMuted ? 0 : volume}
          onChange={(e) => onVolumeChange(Number(e.target.value))}
          className="player-range volume-range"
          aria-label="Volume"
          style={{ '--range-pct': `${isMuted ? 0 : volume}%` }}
        />
      </div>
    </footer>
  );
}

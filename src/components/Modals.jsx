import React, { useEffect, useRef, useState } from 'react';
import { X, ArrowRight, Check, Sparkles, Download, Disc, Headphones } from 'lucide-react';

function useNativeDialog(isOpen, onClose) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (isOpen) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;

    const handleClose = () => onClose();
    dialog.addEventListener('close', handleClose);

    // Fallback for browsers without closedby="any"
    let cleanupFallback = () => {};
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      const onDown = (e) => {
        pressedOutside = isOutside(e);
      };
      const onUp = (e) => {
        if (pressedOutside && isOutside(e)) dialog.close();
      };
      dialog.addEventListener('pointerdown', onDown);
      dialog.addEventListener('pointerup', onUp);
      cleanupFallback = () => {
        dialog.removeEventListener('pointerdown', onDown);
        dialog.removeEventListener('pointerup', onUp);
      };
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
      cleanupFallback();
    };
  }, [onClose]);

  return ref;
}

export function ImportPlaylistModal({ isOpen, onClose, onImport }) {
  const dialogRef = useNativeDialog(isOpen, onClose);
  const [url, setUrl] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = url.trim();
    if (!trimmed) {
      setError('Paste a Spotify or YouTube playlist link to import.');
      return;
    }
    const isSpotify = trimmed.toLowerCase().includes('spotify');
    const isYouTube = trimmed.toLowerCase().includes('youtube') || trimmed.toLowerCase().includes('youtu.be');
    const source = isSpotify ? 'Spotify' : isYouTube ? 'YouTube' : 'External Link';
    onImport({
      name: name.trim() || `${source} Imported Mix`,
      source,
      url: trimmed,
    });
    setUrl('');
    setName('');
    setError('');
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      className="boogy-dialog"
      closedby="any"
      aria-labelledby="import-modal-title"
    >
      <div className="dialog-card">
        <div className="dialog-header">
          <h1 id="import-modal-title" className="dialog-title">
            Sync your playlists
          </h1>
          <button
            type="button"
            className="dialog-close-btn"
            onClick={onClose}
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        <p className="dialog-subtitle">
          Import your Spotify and YouTube playlists directly into your Boogy library by pasting a link.
        </p>

        <form onSubmit={handleSubmit} className="dialog-form">
          <label className="dialog-field">
            <span>Playlist URL</span>
            <input
              type="url"
              placeholder="https://open.spotify.com/playlist/..."
              value={url}
              onChange={(e) => {
                setUrl(e.target.value);
                setError('');
              }}
              autoFocus
            />
          </label>

          <label className="dialog-field">
            <span>Custom Name (optional)</span>
            <input
              type="text"
              placeholder="My Magenta Mix"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>

          <div className="preset-links">
            <span className="preset-label">Quick fill:</span>
            <button
              type="button"
              className="preset-chip"
              onClick={() => {
                setUrl('https://open.spotify.com/playlist/37i9dQZF1DXcBWIGoYBM5M');
                setName('Spotify Magenta Hits');
                setError('');
              }}
            >
              Spotify Sample
            </button>
            <button
              type="button"
              className="preset-chip"
              onClick={() => {
                setUrl('https://youtube.com/playlist?list=PLMC9KNkIncKtPzgY-5rmhvj7fax8fdxoj');
                setName('YouTube Night Drive');
                setError('');
              }}
            >
              YouTube Sample
            </button>
          </div>

          {error && <p className="dialog-error">{error}</p>}

          <div className="dialog-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-magenta">
              <span>Import Playlist</span>
              <ArrowRight size={15} />
            </button>
          </div>
        </form>
      </div>
    </dialog>
  );
}

export function PremiumModal({ isOpen, onClose, isPremium, onActivatePremium }) {
  const dialogRef = useNativeDialog(isOpen, onClose);

  const perks = [
    'Lossless 320kbps Discord voice streaming',
    'Unlimited Spotify & YouTube playlist auto-sync',
    'AI-evolved genre mixes based on likes & skips',
    'Custom audio EQ, bass boost & 24/7 voice channel mode',
  ];

  return (
    <dialog
      ref={dialogRef}
      className="boogy-dialog"
      closedby="any"
      aria-labelledby="premium-modal-title"
    >
      <div className="dialog-card dialog-card-premium">
        <div className="dialog-header">
          <div className="dialog-badge-title">
            <span className="magenta-pill-badge">
              <Sparkles size={13} /> BOOGY PREMIUM
            </span>
            <h1 id="premium-modal-title" className="dialog-title">
              Unlock Pure Black &amp; Magenta Hi-Fi
            </h1>
          </div>
          <button
            type="button"
            className="dialog-close-btn"
            onClick={onClose}
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        <p className="dialog-subtitle">
          Upgrade your server and personal listening room with studio-grade audio and instant sync.
        </p>

        <ul className="premium-perk-list">
          {perks.map((perk) => (
            <li key={perk}>
              <span className="perk-check">
                <Check size={13} strokeWidth={3} />
              </span>
              <span>{perk}</span>
            </li>
          ))}
        </ul>

        <div className="dialog-actions">
          <button type="button" className="btn-secondary" onClick={onClose}>
            Maybe Later
          </button>
          <button
            type="button"
            className="btn-magenta"
            onClick={() => {
              onActivatePremium();
              onClose();
            }}
          >
            {isPremium ? 'Premium Enabled ✓' : 'Activate Free Trial'}
          </button>
        </div>
      </div>
    </dialog>
  );
}

export function DownloadModal({ isOpen, onClose }) {
  const dialogRef = useNativeDialog(isOpen, onClose);
  const [downloadedPlatform, setDownloadedPlatform] = useState('');

  return (
    <dialog
      ref={dialogRef}
      className="boogy-dialog"
      closedby="any"
      aria-labelledby="download-modal-title"
    >
      <div className="dialog-card">
        <div className="dialog-header">
          <h1 id="download-modal-title" className="dialog-title">
            Get Boogy Desktop &amp; Discord Bot
          </h1>
          <button
            type="button"
            className="dialog-close-btn"
            onClick={onClose}
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>
        <p className="dialog-subtitle">
          Listen seamlessly across desktop or invite Boogy Music Bot straight into your Discord server.
        </p>

        <div className="download-grid">
          {[
            { id: 'macOS (Apple Silicon)', icon: Download },
            { id: 'Windows 11 / 10', icon: Download },
            { id: 'Add Boogy to Discord', icon: Headphones },
          ].map(({ id, icon: Icon }) => (
            <button
              key={id}
              type="button"
              className={`download-option-card ${downloadedPlatform === id ? 'is-selected' : ''}`}
              onClick={() => setDownloadedPlatform(id)}
            >
              <Icon size={18} className="magenta-icon" />
              <span>{id}</span>
              {downloadedPlatform === id && <span className="downloaded-tag">Ready</span>}
            </button>
          ))}
        </div>

        <div className="dialog-actions">
          <button type="button" className="btn-magenta" onClick={onClose}>
            Done
          </button>
        </div>
      </div>
    </dialog>
  );
}

export function ProfileModal({ isOpen, onClose, isPremium, likedCount, playlistsCount }) {
  const dialogRef = useNativeDialog(isOpen, onClose);

  return (
    <dialog
      ref={dialogRef}
      className="boogy-dialog"
      closedby="any"
      aria-labelledby="profile-modal-title"
    >
      <div className="dialog-card">
        <div className="dialog-header">
          <h1 id="profile-modal-title" className="dialog-title">
            Listener Profile
          </h1>
          <button
            type="button"
            className="dialog-close-btn"
            onClick={onClose}
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        <div className="profile-summary-box">
          <div className="profile-avatar-lg">
            <Disc size={24} className="magenta-icon" />
          </div>
          <div>
            <div className="profile-name">Anushka &bull; Boogy Bot</div>
            <div className="profile-meta">
              {isPremium ? 'Magenta Hi-Fi Premium' : 'Standard Listener'} &middot; {likedCount} Liked &middot;{' '}
              {playlistsCount} Playlists
            </div>
          </div>
        </div>

        <div className="dialog-actions">
          <button type="button" className="btn-magenta" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </dialog>
  );
}

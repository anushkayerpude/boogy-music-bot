import React, { useState } from 'react';
import {
  ArrowLeftRight,
  ArrowRight,
  Clock,
  Heart,
  Music,
  Play,
  Plus,
  Radio,
  Sparkles,
  X,
} from 'lucide-react';
import { CoverArt } from './CoverArt';
import { CarouselSection } from './CarouselSection';

function SpotifyYouTubeBadges() {
  return (
    <div className="sync-brand-badges" aria-hidden="true">
      <span className="sync-badge-spotify">
        <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor">
          <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm4.6 14.4a.62.62 0 0 1-.86.21c-2.36-1.44-5.34-1.77-8.84-.97a.62.62 0 1 1-.28-1.22c3.83-.87 7.12-.5 9.77 1.12.3.18.39.57.21.86zm1.22-2.72a.78.78 0 0 1-1.07.26c-2.7-1.66-6.82-2.14-10.02-1.17a.78.78 0 0 1-.45-1.5c3.65-1.11 8.19-.57 11.28 1.33.36.22.48.7.26 1.08zm.1-2.83C14.7 8.93 9.35 8.75 6.26 9.69a.94.94 0 0 1-.54-1.8c3.55-1.08 9.45-.87 13.18 1.34a.94.94 0 0 1-.98 1.62z" />
        </svg>
      </span>
      <span className="sync-badge-youtube">
        <svg viewBox="0 0 24 24" width="11" height="11" fill="currentColor">
          <polygon points="8,5 19,12 8,19" />
        </svg>
      </span>
    </div>
  );
}

export function HomeView({
  showBanner,
  onDismissBanner,
  onOpenImport,
  genres,
  activeGenreId,
  onSelectGenre,
  recentTracks,
  currentTrackId,
  isPlaying,
  onPlayTrack,
}) {
  return (
    <div className="home-view">
      {showBanner && (
        <section className="sync-banner" aria-label="Sync your playlists">
          <div className="sync-banner-left">
            <SpotifyYouTubeBadges />
            <ArrowLeftRight size={15} className="sync-swap-icon" aria-hidden="true" />
            <p className="sync-banner-text">
              <strong className="sync-banner-title">Sync your playlists</strong>
              <span className="sync-dot"> · </span>
              <span>
                Import your <strong className="sync-em">Spotify</strong> and{' '}
                <strong className="sync-em">YouTube</strong> playlists to your Boogy library by pasting a link!
              </span>
            </p>
          </div>
          <div className="sync-banner-right">
            <button type="button" className="import-now-btn" onClick={onOpenImport}>
              <span>Import Now</span>
              <ArrowRight size={14} strokeWidth={2.3} />
            </button>
            <button
              type="button"
              className="banner-dismiss-btn"
              onClick={onDismissBanner}
              aria-label="Dismiss sync banner"
            >
              <X size={16} />
            </button>
          </div>
        </section>
      )}

      <section className="genre-section-card" aria-labelledby="genre-heading">
        <div className="section-header">
          <h2 id="genre-heading" className="section-title">
            Choose a genre to get started
          </h2>
          <p className="section-subtitle">
            Your playlist will evolve based on what you like or skip.
          </p>
        </div>

        <CarouselSection label="Genres">
          {genres.map((genre, index) => {
            const isSelected = activeGenreId === genre.id;
            return (
              <button
                key={genre.id}
                type="button"
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${genres.length}: ${genre.name}`}
                className={`genre-card ${isSelected ? 'is-selected' : ''}`}
                style={{ '--genre-bg': genre.cardTint }}
                onClick={() => onSelectGenre(genre)}
              >
                <div className="genre-card-art">
                  <CoverArt coverId={genre.coverId} alt={genre.name} />
                  <span className="card-play-overlay" aria-hidden="true">
                    <Play size={16} fill="currentColor" />
                  </span>
                </div>
                <span className="genre-card-title">{genre.name}</span>
              </button>
            );
          })}
        </CarouselSection>
      </section>

      <section className="recents-section" aria-labelledby="recents-heading">
        <div className="section-header">
          <h2 id="recents-heading" className="section-title">
            Your recents
          </h2>
          <p className="section-subtitle section-subtitle-with-icon">
            <Music size={13} aria-hidden="true" />
            <span>Based on your listening history</span>
          </p>
        </div>

        <CarouselSection label="Your recents">
          {recentTracks.map((track, index) => {
            const isCurrent = currentTrackId === track.id;
            return (
              <button
                key={track.id}
                type="button"
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${recentTracks.length}: ${track.title} by ${track.artist}`}
                className={`recent-card ${isCurrent ? 'is-current' : ''}`}
                onClick={() => onPlayTrack(track)}
              >
                <div className="recent-card-art">
                  <CoverArt coverId={track.coverId} alt={track.title} />
                  <span className="recency-badge">
                    <Clock size={10} strokeWidth={2.2} aria-hidden="true" />
                    <span>{track.recencyLabel}</span>
                  </span>
                  <span
                    className={`card-play-overlay ${isCurrent && isPlaying ? 'is-visible' : ''}`}
                    aria-hidden="true"
                  >
                    <Play size={16} fill="currentColor" />
                  </span>
                </div>
                <span className="recent-card-title" title={track.title}>
                  {track.title}
                </span>
                <span className="recent-card-artist" title={track.artist}>
                  {track.artist}
                </span>
              </button>
            );
          })}
        </CarouselSection>
      </section>
    </div>
  );
}

export function TrackListView({
  title,
  subtitle,
  tracks,
  likedIds,
  currentTrackId,
  onPlayTrack,
  onToggleLike,
  showRecency = false,
  emptyMessage = 'No tracks yet.',
}) {
  return (
    <div className="page-view">
      <div className="page-view-header">
        <div>
          <h1 className="page-view-title">{title}</h1>
          <p className="page-view-subtitle">{subtitle}</p>
        </div>
        {tracks.length > 0 && (
          <button
            type="button"
            className="btn-magenta"
            onClick={() => onPlayTrack(tracks[0])}
          >
            <Play size={14} fill="currentColor" />
            <span>Play All</span>
          </button>
        )}
      </div>

      {tracks.length === 0 ? (
        <div className="empty-state-card">
          <Music size={28} className="magenta-icon" />
          <p>{emptyMessage}</p>
        </div>
      ) : (
        <div className="track-table" role="list">
          {tracks.map((track, idx) => {
            const isCurrent = currentTrackId === track.id;
            const isLiked = likedIds.has(track.id);
            return (
              <div
                key={track.id}
                role="listitem"
                className={`track-row ${isCurrent ? 'is-current' : ''}`}
              >
                <button
                  type="button"
                  className="track-row-main"
                  onClick={() => onPlayTrack(track)}
                >
                  <span className="track-row-num">{idx + 1}</span>
                  <div className="track-row-cover">
                    <CoverArt coverId={track.coverId} alt={track.title} />
                  </div>
                  <div className="track-row-info">
                    <span className="track-row-title">{track.title}</span>
                    <span className="track-row-artist">{track.artist}</span>
                  </div>
                  <span className="track-row-album">{track.album}</span>
                </button>
                <div className="track-row-actions">
                  {showRecency && (
                    <span className="track-row-recency">
                      <Clock size={12} /> {track.recencyLabel}
                    </span>
                  )}
                  <button
                    type="button"
                    className={`track-like-btn ${isLiked ? 'is-liked' : ''}`}
                    onClick={() => onToggleLike(track.id)}
                    aria-label={isLiked ? `Unlike ${track.title}` : `Like ${track.title}`}
                  >
                    <Heart size={15} fill={isLiked ? 'currentColor' : 'none'} />
                  </button>
                  <span className="track-row-duration">{track.durationLabel}</span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function LibraryView({
  likedCount,
  playlists,
  genres,
  onNavigate,
  onSelectGenre,
  onOpenImport,
}) {
  return (
    <div className="page-view">
      <div className="page-view-header">
        <div>
          <h1 className="page-view-title">Your Library</h1>
          <p className="page-view-subtitle">
            Synced playlists, liked tracks, and personalized genre stations.
          </p>
        </div>
        <button type="button" className="btn-magenta" onClick={onOpenImport}>
          <Plus size={15} />
          <span>Import Playlist</span>
        </button>
      </div>

      <div className="library-stats-grid">
        <button
          type="button"
          className="library-stat-card library-stat-featured"
          onClick={() => onNavigate('liked')}
        >
          <span className="stat-kicker">COLLECTION</span>
          <strong className="stat-value">Liked Songs</strong>
          <span className="stat-meta">{likedCount} saved tracks</span>
        </button>

        <button
          type="button"
          className="library-stat-card"
          onClick={() => onNavigate('playlists')}
        >
          <span className="stat-kicker">PLAYLISTS</span>
          <strong className="stat-value">{playlists.length} Playlists</strong>
          <span className="stat-meta">Boogy &amp; synced mixes</span>
        </button>

        <button
          type="button"
          className="library-stat-card"
          onClick={() => onSelectGenre(genres[0])}
        >
          <span className="stat-kicker">RADIO</span>
          <strong className="stat-value">Genre Evolution</strong>
          <span className="stat-meta">
            <Radio size={12} /> Adaptive Discord queue
          </span>
        </button>
      </div>
    </div>
  );
}

export function ArtistsView({ artists, tracks, onPlayTrack }) {
  return (
    <div className="page-view">
      <div className="page-view-header">
        <div>
          <h1 className="page-view-title">Artists</h1>
          <p className="page-view-subtitle">Artists featured in your recent sessions.</p>
        </div>
      </div>

      <div className="cards-grid">
        {artists.map((artist) => {
          const matchTrack =
            tracks.find((t) => t.artist.toLowerCase().includes(artist.name.toLowerCase())) ||
            tracks[0];
          return (
            <button
              key={artist.id}
              type="button"
              className="grid-card artist-grid-card"
              onClick={() => onPlayTrack(matchTrack)}
            >
              <div className="grid-card-art artist-circle-art">
                <CoverArt coverId={artist.coverId} alt={artist.name} />
                <span className="card-play-overlay" aria-hidden="true">
                  <Play size={16} fill="currentColor" />
                </span>
              </div>
              <span className="grid-card-title">{artist.name}</span>
              <span className="grid-card-sub">
                {artist.genre} &middot; {artist.monthlyListeners}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function AlbumsView({ albums, tracks, onPlayTrack }) {
  return (
    <div className="page-view">
      <div className="page-view-header">
        <div>
          <h1 className="page-view-title">Albums</h1>
          <p className="page-view-subtitle">Full records ready for Discord playback.</p>
        </div>
      </div>

      <div className="cards-grid">
        {albums.map((album) => {
          const firstTrack = tracks.find((t) => t.id === album.trackIds[0]) || tracks[0];
          return (
            <button
              key={album.id}
              type="button"
              className="grid-card"
              onClick={() => onPlayTrack(firstTrack)}
            >
              <div className="grid-card-art">
                <CoverArt coverId={album.coverId} alt={album.title} />
                <span className="card-play-overlay" aria-hidden="true">
                  <Play size={16} fill="currentColor" />
                </span>
              </div>
              <span className="grid-card-title">{album.title}</span>
              <span className="grid-card-sub">
                {album.artist} &middot; {album.year}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function PlaylistsView({
  playlists,
  tracks,
  onPlayTrack,
  onOpenImport,
  onCreatePlaylist,
}) {
  const [newName, setNewName] = useState('');
  const [showCreate, setShowCreate] = useState(false);

  const handleCreate = (e) => {
    e.preventDefault();
    if (!newName.trim()) return;
    onCreatePlaylist(newName.trim());
    setNewName('');
    setShowCreate(false);
  };

  return (
    <div className="page-view">
      <div className="page-view-header">
        <div>
          <h1 className="page-view-title">Playlists</h1>
          <p className="page-view-subtitle">
            Create mixes or sync directly from Spotify &amp; YouTube.
          </p>
        </div>
        <div className="header-btn-group">
          <button
            type="button"
            className="btn-secondary"
            onClick={() => setShowCreate((prev) => !prev)}
          >
            <Plus size={15} />
            <span>New Playlist</span>
          </button>
          <button type="button" className="btn-magenta" onClick={onOpenImport}>
            <Sparkles size={14} />
            <span>Sync Link</span>
          </button>
        </div>
      </div>

      {showCreate && (
        <form className="inline-create-form" onSubmit={handleCreate}>
          <input
            type="text"
            placeholder="Playlist title..."
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            autoFocus
          />
          <button type="submit" className="btn-magenta">
            Create
          </button>
        </form>
      )}

      <div className="cards-grid">
        {playlists.map((pl) => {
          const firstTrack = tracks.find((t) => pl.trackIds.includes(t.id)) || tracks[0];
          return (
            <button
              key={pl.id}
              type="button"
              className="grid-card"
              onClick={() => onPlayTrack(firstTrack)}
            >
              <div className="grid-card-art">
                <CoverArt coverId={pl.coverId} alt={pl.name} />
                <span className="playlist-source-badge">{pl.source}</span>
                <span className="card-play-overlay" aria-hidden="true">
                  <Play size={16} fill="currentColor" />
                </span>
              </div>
              <span className="grid-card-title">{pl.name}</span>
              <span className="grid-card-sub">
                {pl.trackIds.length} tracks &middot; {pl.description}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

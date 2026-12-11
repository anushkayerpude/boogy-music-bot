import React, { useState, useEffect, useMemo, useCallback } from 'react';
import {
  GENRES,
  TRACKS,
  INITIAL_PLAYLISTS,
  ARTISTS,
  ALBUMS,
} from './data/musicData';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { PlayerBar } from './components/PlayerBar';
import {
  HomeView,
  TrackListView,
  LibraryView,
  ArtistsView,
  AlbumsView,
  PlaylistsView,
} from './components/Views';
import {
  ImportPlaylistModal,
  PremiumModal,
  DownloadModal,
  ProfileModal,
} from './components/Modals';

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [historyStack, setHistoryStack] = useState(['home']);
  const [historyIndex, setHistoryIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');

  const [showBanner, setShowBanner] = useState(true);
  const [activeGenreId, setActiveGenreId] = useState(null);
  const [currentTrack, setCurrentTrack] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(72);
  const [isMuted, setIsMuted] = useState(false);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState(false);

  const [likedIds, setLikedIds] = useState(
    () => new Set(TRACKS.filter((t) => t.liked).map((t) => t.id))
  );
  const [playHistory, setPlayHistory] = useState(() => TRACKS.slice(0, 6));
  const [playlists, setPlaylists] = useState(INITIAL_PLAYLISTS);
  const [isPremium, setIsPremium] = useState(false);

  const [modalOpen, setModalOpen] = useState(null); // 'import' | 'premium' | 'download' | 'profile' | null
  const [toastMsg, setToastMsg] = useState('');

  const activeView = historyStack[historyIndex] || 'home';

  const showToast = useCallback((msg) => {
    setToastMsg(msg);
  }, []);

  useEffect(() => {
    if (!toastMsg) return undefined;
    const t = setTimeout(() => setToastMsg(''), 3200);
    return () => clearTimeout(t);
  }, [toastMsg]);

  const navigateTo = useCallback(
    (view) => {
      setSearchQuery('');
      setHistoryStack((prev) => {
        const sliced = prev.slice(0, historyIndex + 1);
        if (sliced[sliced.length - 1] === view) return sliced;
        const next = [...sliced, view];
        setHistoryIndex(next.length - 1);
        return next;
      });
    },
    [historyIndex]
  );

  const handleBack = () => {
    if (searchQuery) {
      setSearchQuery('');
      return;
    }
    if (historyIndex > 0) setHistoryIndex((i) => i - 1);
  };

  const handleForward = () => {
    if (historyIndex < historyStack.length - 1) setHistoryIndex((i) => i + 1);
  };

  const playTrack = useCallback((track, genre = null) => {
    setCurrentTrack(track);
    if (genre) setActiveGenreId(genre.id);
    setProgress(0);
    setIsPlaying(true);
    setPlayHistory((prev) => {
      const updated = [{ ...track, recencyLabel: 'Just now' }, ...prev.filter((t) => t.id !== track.id)];
      return updated.slice(0, 12);
    });
  }, []);

  const handleSelectGenre = useCallback(
    (genre) => {
      const matching = TRACKS.filter((t) => t.genreId === genre.id);
      const track = matching[0] || TRACKS[0];
      playTrack(track, genre);
      showToast(`Playing ${genre.name} radio — like or skip to evolve your mix`);
    },
    [playTrack, showToast]
  );

  const handleNext = useCallback(() => {
    if (!currentTrack) return;
    const pool = activeGenreId
      ? TRACKS.filter((t) => t.genreId === activeGenreId)
      : TRACKS;
    const activePool = pool.length > 1 ? pool : TRACKS;
    const idx = activePool.findIndex((t) => t.id === currentTrack.id);
    const nextIdx = shuffle
      ? Math.floor(Math.random() * activePool.length)
      : (idx + 1) % activePool.length;
    playTrack(activePool[nextIdx]);
  }, [currentTrack, activeGenreId, shuffle, playTrack]);

  const handlePrev = useCallback(() => {
    if (!currentTrack) return;
    if (progress > 10) {
      setProgress(0);
      return;
    }
    const idx = TRACKS.findIndex((t) => t.id === currentTrack.id);
    const prevIdx = (idx - 1 + TRACKS.length) % TRACKS.length;
    playTrack(TRACKS[prevIdx]);
  }, [currentTrack, progress, playTrack]);

  const handleSkipDislike = useCallback(() => {
    handleNext();
    showToast('Skipped — evolving your genre playlist recommendations');
  }, [handleNext, showToast]);

  const toggleLike = useCallback(
    (trackId) => {
      setLikedIds((prev) => {
        const next = new Set(prev);
        if (next.has(trackId)) {
          next.delete(trackId);
          showToast('Removed from Liked Songs');
        } else {
          next.add(trackId);
          showToast('Added to Liked Songs');
        }
        return next;
      });
    },
    [showToast]
  );

  useEffect(() => {
    if (!isPlaying || !currentTrack) return undefined;
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          if (repeat) return 0;
          handleNext();
          return 0;
        }
        return Math.min(100, prev + 0.5);
      });
    }, 500);
    return () => clearInterval(interval);
  }, [isPlaying, currentTrack, repeat, handleNext]);

  const handleImportPlaylist = ({ name, source }) => {
    const newPlaylist = {
      id: `pl-${Date.now()}`,
      name,
      source,
      description: `Imported from ${source}`,
      trackIds: TRACKS.slice(0, 4).map((t) => t.id),
      coverId: source === 'Spotify' ? 'dream-pop-ballad' : 'synthwave-night',
    };
    setPlaylists((prev) => [newPlaylist, ...prev]);
    navigateTo('playlists');
    showToast(`Imported "${name}" from ${source}`);
  };

  const handleCreatePlaylist = (name) => {
    const created = {
      id: `pl-${Date.now()}`,
      name,
      source: 'Boogy',
      description: 'Custom Boogy playlist',
      trackIds: TRACKS.slice(0, 3).map((t) => t.id),
      coverId: 'dark-rnb',
    };
    setPlaylists((prev) => [created, ...prev]);
    showToast(`Created playlist "${name}"`);
  };

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return TRACKS.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.artist.toLowerCase().includes(q) ||
        t.album.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const likedTracks = useMemo(
    () => TRACKS.filter((t) => likedIds.has(t.id)),
    [likedIds]
  );

  const activeGenre = useMemo(
    () => GENRES.find((g) => g.id === activeGenreId) || null,
    [activeGenreId]
  );

  const renderMainContent = () => {
    if (searchQuery.trim()) {
      return (
        <TrackListView
          title={`Search results for "${searchQuery.trim()}"`}
          subtitle={`${searchResults.length} matching tracks`}
          tracks={searchResults}
          likedIds={likedIds}
          currentTrackId={currentTrack?.id}
          onPlayTrack={(t) => playTrack(t)}
          onToggleLike={toggleLike}
          emptyMessage="No songs or artists matched your search."
        />
      );
    }

    switch (activeView) {
      case 'history':
        return (
          <TrackListView
            title="History"
            subtitle="Recently played tracks across your sessions"
            tracks={playHistory}
            likedIds={likedIds}
            currentTrackId={currentTrack?.id}
            onPlayTrack={(t) => playTrack(t)}
            onToggleLike={toggleLike}
            showRecency
          />
        );
      case 'library':
        return (
          <LibraryView
            likedCount={likedTracks.length}
            playlists={playlists}
            genres={GENRES}
            onNavigate={navigateTo}
            onSelectGenre={handleSelectGenre}
            onOpenImport={() => setModalOpen('import')}
          />
        );
      case 'liked':
        return (
          <TrackListView
            title="Liked Songs"
            subtitle={`${likedTracks.length} tracks saved in your Magenta collection`}
            tracks={likedTracks}
            likedIds={likedIds}
            currentTrackId={currentTrack?.id}
            onPlayTrack={(t) => playTrack(t)}
            onToggleLike={toggleLike}
            emptyMessage="Click the heart icon on any track to save it here."
          />
        );
      case 'artists':
        return (
          <ArtistsView
            artists={ARTISTS}
            tracks={TRACKS}
            onPlayTrack={(t) => playTrack(t)}
          />
        );
      case 'albums':
        return (
          <AlbumsView
            albums={ALBUMS}
            tracks={TRACKS}
            onPlayTrack={(t) => playTrack(t)}
          />
        );
      case 'playlists':
        return (
          <PlaylistsView
            playlists={playlists}
            tracks={TRACKS}
            onPlayTrack={(t) => playTrack(t)}
            onOpenImport={() => setModalOpen('import')}
            onCreatePlaylist={handleCreatePlaylist}
          />
        );
      case 'home':
      default:
        return (
          <HomeView
            showBanner={showBanner}
            onDismissBanner={() => setShowBanner(false)}
            onOpenImport={() => setModalOpen('import')}
            genres={GENRES}
            activeGenreId={activeGenreId}
            onSelectGenre={handleSelectGenre}
            recentTracks={TRACKS.slice(0, 8)}
            currentTrackId={currentTrack?.id}
            isPlaying={isPlaying}
            onPlayTrack={(t) => playTrack(t)}
          />
        );
    }
  };

  return (
    <div className={`app-shell ${currentTrack ? 'has-player' : ''}`}>
      <Header
        sidebarOpen={sidebarOpen}
        onToggleSidebar={() => setSidebarOpen((o) => !o)}
        canGoBack={historyIndex > 0 || Boolean(searchQuery)}
        canGoForward={historyIndex < historyStack.length - 1}
        onBack={handleBack}
        onForward={handleForward}
        onGoHome={() => navigateTo('home')}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenDownload={() => setModalOpen('download')}
        onOpenPremium={() => setModalOpen('premium')}
        onToggleProfile={() => setModalOpen('profile')}
        isPremium={isPremium}
      />

      <div className="app-body">
        <Sidebar
          activeView={activeView}
          onNavigate={navigateTo}
          isOpen={sidebarOpen}
        />

        <main className="main-canvas" id="main-content">
          {renderMainContent()}
        </main>
      </div>

      <PlayerBar
        currentTrack={currentTrack}
        activeGenre={activeGenre}
        isPlaying={isPlaying}
        progress={progress}
        volume={volume}
        isMuted={isMuted}
        shuffle={shuffle}
        repeat={repeat}
        isLiked={currentTrack ? likedIds.has(currentTrack.id) : false}
        onTogglePlay={() => setIsPlaying((p) => !p)}
        onPrev={handlePrev}
        onNext={handleNext}
        onSkipDislike={handleSkipDislike}
        onToggleLike={toggleLike}
        onSeek={setProgress}
        onVolumeChange={(v) => {
          setVolume(v);
          if (v > 0 && isMuted) setIsMuted(false);
        }}
        onToggleMute={() => setIsMuted((m) => !m)}
        onToggleShuffle={() => setShuffle((s) => !s)}
        onToggleRepeat={() => setRepeat((r) => !r)}
      />

      <ImportPlaylistModal
        isOpen={modalOpen === 'import'}
        onClose={() => setModalOpen(null)}
        onImport={handleImportPlaylist}
      />

      <PremiumModal
        isOpen={modalOpen === 'premium'}
        onClose={() => setModalOpen(null)}
        isPremium={isPremium}
        onActivatePremium={() => {
          setIsPremium(true);
          showToast('Boogy Magenta Premium activated!');
        }}
      />

      <DownloadModal
        isOpen={modalOpen === 'download'}
        onClose={() => setModalOpen(null)}
      />

      <ProfileModal
        isOpen={modalOpen === 'profile'}
        onClose={() => setModalOpen(null)}
        isPremium={isPremium}
        likedCount={likedTracks.length}
        playlistsCount={playlists.length}
      />

      {toastMsg && (
        <div className="toast-pill" role="status" aria-live="polite">
          <span className="toast-dot" aria-hidden="true" />
          <span>{toastMsg}</span>
        </div>
      )}
    </div>
  );
}

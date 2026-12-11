import React from 'react';
import {
  PanelLeft,
  ChevronLeft,
  ChevronRight,
  Search,
  Download,
  Star,
  X,
} from 'lucide-react';

export function Header({
  sidebarOpen,
  onToggleSidebar,
  canGoBack,
  canGoForward,
  onBack,
  onForward,
  onGoHome,
  searchQuery,
  onSearchChange,
  onOpenDownload,
  onOpenPremium,
  onToggleProfile,
  isPremium,
}) {
  return (
    <header className="top-header">
      <div className="header-left">
        <button
          type="button"
          className="brand-logo-btn"
          onClick={onGoHome}
          aria-label="Boogy Home"
          title="Boogy Music"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="waveform-logo"
          >
            <rect x="2" y="10" width="2.4" height="4" rx="1.2" fill="currentColor" />
            <rect x="6" y="7" width="2.4" height="10" rx="1.2" fill="currentColor" />
            <rect x="10" y="3" width="2.4" height="18" rx="1.2" fill="#ff2e93" />
            <rect x="14" y="6" width="2.4" height="12" rx="1.2" fill="currentColor" />
            <rect x="18" y="9" width="2.4" height="6" rx="1.2" fill="currentColor" />
          </svg>
        </button>

        <button
          type="button"
          className="header-icon-btn"
          onClick={onToggleSidebar}
          aria-label={sidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'}
          aria-expanded={sidebarOpen}
          title={sidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'}
        >
          <PanelLeft size={17} strokeWidth={1.9} />
        </button>

        <div className="header-history-nav">
          <button
            type="button"
            className="header-icon-btn"
            onClick={onBack}
            disabled={!canGoBack}
            aria-label="Go back"
            title="Back"
          >
            <ChevronLeft size={18} strokeWidth={2} />
          </button>
          <button
            type="button"
            className="header-icon-btn"
            onClick={onForward}
            disabled={!canGoForward}
            aria-label="Go forward"
            title="Forward"
          >
            <ChevronRight size={18} strokeWidth={2} />
          </button>
        </div>
      </div>

      <div className="header-center">
        <label className="search-pill">
          <Search size={15} className="search-pill-icon" aria-hidden="true" />
          <input
            type="search"
            className="search-pill-input"
            placeholder="Search songs or artists"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            aria-label="Search songs or artists"
          />
          {searchQuery && (
            <button
              type="button"
              className="search-clear-btn"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
            >
              <X size={14} />
            </button>
          )}
        </label>
      </div>

      <div className="header-right">
        <button
          type="button"
          className="download-btn"
          onClick={onOpenDownload}
        >
          <Download size={15} strokeWidth={2} aria-hidden="true" />
          <span>Download</span>
        </button>

        <button
          type="button"
          className="premium-btn"
          onClick={onOpenPremium}
        >
          <span className="premium-star-box" aria-hidden="true">
            <Star size={11} strokeWidth={2.3} />
          </span>
          <span>{isPremium ? 'Premium Active' : 'Upgrade to Premium'}</span>
        </button>

        <button
          type="button"
          className="avatar-btn"
          onClick={onToggleProfile}
          aria-label="User account menu"
          title="Account & Bot Status"
        >
          <svg viewBox="0 0 36 36" className="avatar-svg" aria-hidden="true">
            <defs>
              <linearGradient id="av-grad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#ff2e93" />
                <stop offset="100%" stopColor="#581c87" />
              </linearGradient>
            </defs>
            <rect width="36" height="36" rx="18" fill="#18181b" />
            <circle cx="13" cy="15" r="5" fill="#f4f4f5" />
            <path d="M5 31 C6 23 19 23 21 31" fill="#e4e4e7" />
            <circle cx="24" cy="14" r="4.5" fill="url(#av-grad)" />
            <path d="M17 31 C18 24 30 24 31 31" fill="#ff2e93" opacity="0.85" />
          </svg>
        </button>
      </div>
    </header>
  );
}

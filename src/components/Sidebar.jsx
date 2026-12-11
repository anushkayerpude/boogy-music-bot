import React from 'react';
import {
  Home,
  History,
  Library,
  Heart,
  Sparkles,
  Disc3,
  ListMusic,
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', Icon: Home },
  { id: 'history', label: 'History', Icon: History },
  { id: 'library', label: 'Library', Icon: Library },
  { id: 'liked', label: 'Liked Songs', Icon: Heart },
  { id: 'artists', label: 'Artists', Icon: Sparkles },
  { id: 'albums', label: 'Albums', Icon: Disc3 },
  { id: 'playlists', label: 'Playlists', Icon: ListMusic },
];

export function Sidebar({ activeView, onNavigate, isOpen }) {
  return (
    <aside
      className={`sidebar ${isOpen ? 'sidebar-open' : 'sidebar-collapsed'}`}
      aria-label="Main navigation"
    >
      <nav className="sidebar-nav">
        {NAV_ITEMS.map(({ id, label, Icon }) => {
          const isActive = activeView === id;
          return (
            <button
              key={id}
              type="button"
              className={`sidebar-link ${isActive ? 'is-active' : ''}`}
              onClick={() => onNavigate(id)}
              aria-current={isActive ? 'page' : undefined}
            >
              <Icon
                size={17}
                strokeWidth={isActive ? 2.2 : 1.9}
                className="sidebar-link-icon"
                aria-hidden="true"
              />
              <span className="sidebar-link-label">{label}</span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}

import React from 'react';
import { Home, Search, Folder, User } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'explore', label: 'Explore', icon: Search },
  { id: 'project', label: 'My Project', icon: Folder },
  { id: 'profile', label: 'Profile', icon: User },
];

export function BottomNav({ activeTab, onSelectTab }) {
  return (
    <nav
      aria-label="Primary Navigation"
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        background: '#FFFFFF',
        borderTop: '1px solid #EAE6DD',
        padding: '8px 8px 14px',
        flexShrink: 0,
        zIndex: 15,
      }}
    >
      {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
        const isActive = activeTab === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => onSelectTab(id)}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '4px',
              background: 'none',
              border: 'none',
              padding: '4px 0',
              cursor: 'pointer',
              color: isActive ? '#234230' : '#7C857F',
              transition: 'color 0.15s ease',
            }}
          >
            <Icon
              size={21}
              strokeWidth={isActive ? 2.2 : 1.75}
              fill={isActive && id === 'home' ? '#234230' : 'none'}
            />
            <span
              style={{
                fontSize: '11px',
                fontWeight: isActive ? 700 : 500,
                letterSpacing: '0.01em',
              }}
            >
              {label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}

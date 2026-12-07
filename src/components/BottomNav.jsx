import React from 'react';
import { Home, Search, Folder, User } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'explore', label: 'Explore', icon: Search },
  { id: 'project', label: 'My Project', icon: Folder },
  { id: 'profile', label: 'Profile', icon: User },
];

export function BottomNav({ activeTab, onSelectTab }) {
  const activeIndex = Math.max(
    0,
    NAV_ITEMS.findIndex((item) => item.id === activeTab)
  );

  return (
    <div
      style={{
        position: 'absolute',
        bottom: '16px',
        left: '20px',
        right: '20px',
        display: 'flex',
        justifyContent: 'center',
        zIndex: 25,
        pointerEvents: 'none',
      }}
    >
      <nav
        aria-label="Primary Navigation"
        style={{
          pointerEvents: 'auto',
          position: 'relative',
          width: '100%',
          maxWidth: '276px',
          height: '64px',
          background: 'rgba(255, 255, 255, 0.54)',
          backdropFilter: 'blur(22px) saturate(180%)',
          WebkitBackdropFilter: 'blur(22px) saturate(180%)',
          borderRadius: '999px',
          padding: '5px',
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          alignItems: 'center',
          boxShadow:
            '0 12px 32px rgba(25, 49, 35, 0.16), 0 2px 8px rgba(0, 0, 0, 0.06), inset 0 1px 1px rgba(255, 255, 255, 0.9)',
          border: '1px solid rgba(255, 255, 255, 0.72)',
        }}
      >
        {/* Sliding 3D Circular Indicator Puck */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: '5px',
            left: '5px',
            width: 'calc((100% - 10px) / 4)',
            height: '54px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transform: `translateX(${activeIndex * 100}%)`,
            transition: 'transform 0.3s cubic-bezier(0.34, 1.4, 0.64, 1)',
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              width: '54px',
              height: '54px',
              borderRadius: '50%',
              background:
                'linear-gradient(145deg, rgba(255, 255, 255, 0.82) 0%, rgba(226, 234, 228, 0.68) 100%)',
              border: '1px solid rgba(255, 255, 255, 0.85)',
              boxShadow:
                '0 5px 12px rgba(25, 49, 35, 0.14), 0 1px 3px rgba(0, 0, 0, 0.06), inset 0 2px 3px rgba(255, 255, 255, 0.95)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <div
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                background:
                  'linear-gradient(145deg, rgba(228, 237, 230, 0.65) 0%, rgba(255, 255, 255, 0.78) 100%)',
                boxShadow:
                  'inset 0 1px 2px rgba(0, 0, 0, 0.05), 0 1px 1px rgba(255, 255, 255, 0.85)',
              }}
            />
          </div>
        </div>

        {/* Nav Icon Buttons */}
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
          const isActive = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onSelectTab(id)}
              aria-label={label}
              title={label}
              style={{
                position: 'relative',
                zIndex: 2,
                height: '54px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'transparent',
                border: 'none',
                padding: 0,
                cursor: 'pointer',
                color: isActive ? '#234230' : '#4E5751',
                transition: 'color 0.2s ease, transform 0.15s ease',
                transform: isActive ? 'scale(1.04)' : 'scale(1)',
              }}
            >
              <Icon size={21} strokeWidth={isActive ? 2.1 : 1.75} />
            </button>
          );
        })}
      </nav>
    </div>
  );
}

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
        bottom: 0,
        left: 0,
        right: 0,
        padding: '28px 18px 14px',
        background:
          'linear-gradient(180deg, rgba(247, 245, 240, 0) 0%, rgba(247, 245, 240, 0.78) 52%, rgba(247, 245, 240, 0.98) 100%)',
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
          maxWidth: '316px',
          height: '56px',
          background: 'rgba(255, 255, 255, 0.56)',
          backdropFilter: 'blur(22px) saturate(180%)',
          WebkitBackdropFilter: 'blur(22px) saturate(180%)',
          borderRadius: '999px',
          padding: '4px',
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          alignItems: 'center',
          boxShadow:
            '0 10px 28px rgba(25, 49, 35, 0.14), 0 2px 8px rgba(0, 0, 0, 0.06), inset 0 1px 1px rgba(255, 255, 255, 0.9)',
          border: '1px solid rgba(255, 255, 255, 0.72)',
        }}
      >
        {/* Sliding Frosted Pill Indicator */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: '4px',
            left: '4px',
            width: 'calc((100% - 8px) / 4)',
            height: '48px',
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
              width: '100%',
              height: '100%',
              borderRadius: '999px',
              background:
                'linear-gradient(145deg, rgba(238, 245, 240, 0.84) 0%, rgba(206, 226, 212, 0.74) 100%)',
              border: '1px solid rgba(35, 66, 48, 0.1)',
              boxShadow:
                '0 4px 10px rgba(35, 66, 48, 0.12), inset 0 1px 2px rgba(255, 255, 255, 0.9)',
            }}
          />
        </div>

        {/* Nav Icon + Label Buttons */}
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
          const isActive = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onSelectTab(id)}
              aria-label={label}
              style={{
                position: 'relative',
                zIndex: 2,
                height: '48px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '2px',
                background: 'transparent',
                border: 'none',
                padding: 0,
                cursor: 'pointer',
                color: isActive ? '#193123' : '#4E5751',
                transition: 'color 0.2s ease',
              }}
            >
              <Icon size={18} strokeWidth={isActive ? 2.2 : 1.75} />
              <span
                style={{
                  fontSize: '10px',
                  fontWeight: isActive ? 700 : 500,
                  lineHeight: 1.1,
                  letterSpacing: '0.01em',
                  whiteSpace: 'nowrap',
                }}
              >
                {label}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}

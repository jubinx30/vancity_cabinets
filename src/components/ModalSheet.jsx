import React, { useEffect } from 'react';
import { X } from 'lucide-react';

export function ModalSheet({ open, onClose, title, subtitle, children }) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      onClick={onClose}
      style={{
        position: 'absolute',
        inset: 0,
        background: 'rgba(18, 28, 22, 0.48)',
        backdropFilter: 'blur(3px)',
        display: 'flex',
        alignItems: 'flex-end',
        zIndex: 50,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxHeight: '86%',
          background: '#F7F5F0',
          borderTopLeftRadius: '26px',
          borderTopRightRadius: '26px',
          padding: '18px 20px 26px',
          boxShadow: '0 -10px 35px rgba(0,0,0,0.18)',
          overflowY: 'auto',
          animation: 'fadeInUp 0.2s ease-out',
        }}
      >
        <div
          style={{
            width: '38px',
            height: '4px',
            borderRadius: '99px',
            background: '#D5D0C5',
            margin: '0 auto 14px',
          }}
        />
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: '12px',
            marginBottom: '14px',
          }}
        >
          <div>
            <h3
              style={{
                margin: 0,
                fontSize: '18px',
                fontWeight: 700,
                color: '#1B241F',
              }}
            >
              {title}
            </h3>
            {subtitle && (
              <p
                style={{
                  margin: '4px 0 0',
                  fontSize: '13px',
                  color: '#58635C',
                }}
              >
                {subtitle}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              border: 'none',
              background: '#EAE6DD',
              color: '#1B241F',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              flexShrink: 0,
            }}
          >
            <X size={17} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

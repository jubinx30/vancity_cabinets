import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export function Toast({ message }) {
  if (!message) return null;

  return (
    <div
      style={{
        position: 'absolute',
        bottom: '84px',
        left: '50%',
        transform: 'translateX(-50%)',
        background: '#193123',
        color: '#FFFFFF',
        padding: '10px 16px',
        borderRadius: '999px',
        fontSize: '13px',
        fontWeight: 600,
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        boxShadow: '0 8px 24px rgba(25, 49, 35, 0.28)',
        zIndex: 60,
        whiteSpace: 'nowrap',
        maxWidth: '90%',
      }}
    >
      <CheckCircle2 size={16} color="#9FD3B1" />
      <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{message}</span>
    </div>
  );
}

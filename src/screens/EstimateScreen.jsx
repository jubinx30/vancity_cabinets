import React, { useState } from 'react';
import { ChevronLeft, ChevronDown, FileCheck2, Check } from 'lucide-react';
import { ESTIMATE_CATEGORIES } from '../data/vancityData';

export function EstimateScreen({ onBack, onRequestQuote }) {
  const [openCategory, setOpenCategory] = useState(null);
  const [selections, setSelections] = useState({
    cabinets: ESTIMATE_CATEGORIES[0].options[1],
    countertops: ESTIMATE_CATEGORIES[1].options[0],
    hardware: ESTIMATE_CATEGORIES[2].options[0],
    installation: ESTIMATE_CATEGORIES[3].options[0],
  });

  const totalEstimate = Object.values(selections).reduce((sum, item) => sum + (item?.price || 0), 0);

  return (
    <div className="animate-screen" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Top Bar */}
      <div className="top-header-bar">
        <button type="button" className="icon-btn" onClick={onBack} aria-label="Go back">
          <ChevronLeft size={22} />
        </button>
        <h1 className="screen-title">Build your estimate</h1>
        <div style={{ width: '36px' }} />
      </div>

      <div
        style={{
          padding: '4px 18px 20px',
          flex: 1,
          overflowY: 'auto',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: '14px',
        }}
      >
        {/* 4 Category Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '11px' }}>
          {ESTIMATE_CATEGORIES.map((cat) => {
            const isOpen = openCategory === cat.id;
            const current = selections[cat.id];

            return (
              <div
                key={cat.id}
                style={{
                  background: '#FFFFFF',
                  borderRadius: '16px',
                  border: '1px solid #ECE8DF',
                  boxShadow: '0 3px 12px rgba(27, 36, 31, 0.04)',
                  overflow: 'hidden',
                }}
              >
                <button
                  type="button"
                  onClick={() => setOpenCategory(isOpen ? null : cat.id)}
                  style={{
                    width: '100%',
                    background: 'transparent',
                    border: 'none',
                    padding: '10px 14px 10px 10px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '14px',
                    cursor: 'pointer',
                    textAlign: 'left',
                  }}
                >
                  <CategoryThumb type={cat.thumbType} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '15px', fontWeight: 600, color: '#1B241F' }}>
                      {cat.title}
                    </div>
                    {current && (
                      <div style={{ fontSize: '12px', color: '#6A736D', marginTop: '2px' }}>
                        {current.label}
                      </div>
                    )}
                  </div>
                  <ChevronDown
                    size={19}
                    color="#58635C"
                    style={{
                      transform: isOpen ? 'rotate(180deg)' : 'rotate(0)',
                      transition: 'transform 0.18s ease',
                    }}
                  />
                </button>

                {isOpen && (
                  <div
                    style={{
                      borderTop: '1px solid #F0ECE3',
                      padding: '8px 12px 12px',
                      background: '#FCFBF8',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '6px',
                    }}
                  >
                    {cat.options.map((opt) => {
                      const selected = current?.label === opt.label;
                      return (
                        <button
                          key={opt.label}
                          type="button"
                          onClick={() => {
                            setSelections((prev) => ({ ...prev, [cat.id]: opt }));
                            setOpenCategory(null);
                          }}
                          style={{
                            width: '100%',
                            background: selected ? '#E4EDE6' : '#FFFFFF',
                            border: selected ? '1px solid #234230' : '1px solid #EAE6DD',
                            borderRadius: '11px',
                            padding: '9px 12px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '8px',
                            cursor: 'pointer',
                            textAlign: 'left',
                          }}
                        >
                          <span
                            style={{
                              fontSize: '13px',
                              fontWeight: selected ? 700 : 500,
                              color: '#1B241F',
                            }}
                          >
                            {opt.label}
                          </span>
                          <span
                            style={{
                              fontSize: '12.5px',
                              fontWeight: 700,
                              color: '#234230',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '4px',
                              flexShrink: 0,
                            }}
                          >
                            {opt.price > 0 ? `$${opt.price.toLocaleString()}` : 'Included'}
                            {selected && <Check size={14} />}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Estimate Pending Banner + CTA */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div
            style={{
              background: '#E4EDE6',
              borderRadius: '18px',
              padding: '16px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
              border: '1px solid #D3E0D6',
            }}
          >
            <FileCheck2 size={24} color="#234230" strokeWidth={1.8} />
            <div style={{ fontSize: '14.5px', fontWeight: 700, color: '#1B241F' }}>
              Estimate pending
            </div>
            <div style={{ fontSize: '12.5px', color: '#4E5B53' }}>
              Preliminary range: <strong>${(totalEstimate - 800).toLocaleString()} – ${(totalEstimate + 1200).toLocaleString()} CAD</strong>
            </div>
          </div>

          <button
            type="button"
            className="btn-primary"
            onClick={() => onRequestQuote(selections, totalEstimate)}
          >
            Request detailed quote
          </button>
        </div>
      </div>
    </div>
  );
}

function CategoryThumb({ type }) {
  const baseStyle = {
    width: '54px',
    height: '54px',
    borderRadius: '11px',
    overflow: 'hidden',
    flexShrink: 0,
    background: '#F4F2EC',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: '1px solid #EBE7DE',
  };

  if (type === 'cabinets') {
    return (
      <div style={baseStyle}>
        <img
          src="/images/kitchen-oak.jpg"
          alt="Kitchen cabinets"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>
    );
  }

  if (type === 'countertops') {
    return (
      <div
        style={{
          ...baseStyle,
          background:
            'linear-gradient(135deg, #faf9f6 0%, #e5e1d8 45%, #f5f4f0 70%, #dcd7cd 100%)',
        }}
      >
        <svg width="42" height="42" viewBox="0 0 42 42" fill="none">
          <path d="M4 30C12 22 22 24 38 10" stroke="#C5BEB2" strokeWidth="1.6" />
          <path d="M8 38C18 30 28 32 39 21" stroke="#D3CDC2" strokeWidth="1.2" />
        </svg>
      </div>
    );
  }

  if (type === 'hardware') {
    return (
      <div style={baseStyle}>
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
          <path
            d="M7 22V14C7 12.8954 7.89543 12 9 12H27C28.1046 12 29 12.8954 29 14V22"
            stroke="#1F2421"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <rect x="6" y="20" width="4" height="4" rx="1" fill="#1F2421" />
          <rect x="26" y="20" width="4" height="4" rx="1" fill="#1F2421" />
        </svg>
      </div>
    );
  }

  return (
    <div style={baseStyle}>
      <svg width="34" height="34" viewBox="0 0 34 34" fill="none">
        <path d="M9 12H23L25 16H9V12Z" fill="#E6A817" />
        <rect x="23" y="13" width="6" height="2" rx="1" fill="#3B423E" />
        <path d="M13 16H18L17 26H12L13 16Z" fill="#2A302C" />
        <rect x="11" y="25" width="7" height="3" rx="1.2" fill="#E6A817" />
      </svg>
    </div>
  );
}

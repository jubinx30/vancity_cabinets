import React, { useState } from 'react';
import { ChevronLeft, Check, Headset, ChevronRight } from 'lucide-react';
import { CARE_CHECKLIST } from '../data/vancityData';

export function CareScreen({ onBack, onRequestSupport }) {
  const [checkedIds, setCheckedIds] = useState(['wipe', 'cleaners', 'hinges']);

  const toggleItem = (id) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="animate-screen" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Top Bar */}
      <div className="top-header-bar">
        <button type="button" className="icon-btn" onClick={onBack} aria-label="Go back">
          <ChevronLeft size={22} />
        </button>
        <h1 className="screen-title">
          Keep your cabinets
          <br />
          beautiful
        </h1>
        <div style={{ width: '36px' }} />
      </div>

      <div style={{ flex: 1, overflowY: 'auto', paddingBottom: '20px' }}>
        {/* Hero Cabinet Detail Photo */}
        <div style={{ height: '198px', width: '100%', overflow: 'hidden' }}>
          <img
            src="/images/cabinet-care.jpg"
            alt="Natural oak cabinet drawer with matte black handle"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block',
            }}
          />
        </div>

        {/* Overlapping Care Checklist Card */}
        <div style={{ padding: '0 18px', marginTop: '-22px', position: 'relative', zIndex: 5 }}>
          <div
            style={{
              background: '#FFFFFF',
              borderRadius: '20px',
              padding: '18px 16px',
              boxShadow: '0 8px 22px rgba(27, 36, 31, 0.06)',
              border: '1px solid #ECE8DF',
              marginBottom: '14px',
            }}
          >
            <h2
              style={{
                margin: '0 0 14px',
                fontSize: '17px',
                fontWeight: 700,
                color: '#1B241F',
              }}
            >
              Care checklist
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {CARE_CHECKLIST.map((item) => {
                const isChecked = checkedIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    style={{
                      background: 'none',
                      border: 'none',
                      padding: 0,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      cursor: 'pointer',
                      textAlign: 'left',
                    }}
                  >
                    <div
                      style={{
                        width: '22px',
                        height: '22px',
                        borderRadius: '50%',
                        background: isChecked ? '#234230' : '#E8E4DA',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        transition: 'background 0.15s ease',
                      }}
                    >
                      <Check size={13} color={isChecked ? '#FFFFFF' : '#7F8982'} strokeWidth={2.7} />
                    </div>
                    <span
                      style={{
                        fontSize: '14px',
                        fontWeight: 500,
                        color: '#1B241F',
                      }}
                    >
                      {item.text}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Need an adjustment? Card */}
          <button
            type="button"
            onClick={onRequestSupport}
            style={{
              width: '100%',
              background: '#E4EDE6',
              border: '1px solid #D3E0D6',
              borderRadius: '18px',
              padding: '15px 16px',
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
              cursor: 'pointer',
              textAlign: 'left',
              marginBottom: '14px',
            }}
          >
            <div
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '12px',
                background: 'rgba(35, 66, 48, 0.08)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#234230',
                flexShrink: 0,
              }}
            >
              <Headset size={20} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '14.5px', fontWeight: 700, color: '#1B241F' }}>
                Need an adjustment?
              </div>
              <div style={{ fontSize: '12.5px', color: '#4E5B53', marginTop: '2px' }}>
                Our team is here to help.
              </div>
            </div>
            <ChevronRight size={18} color="#234230" />
          </button>

          <button type="button" className="btn-primary" onClick={onRequestSupport}>
            Request support
          </button>
        </div>
      </div>
    </div>
  );
}

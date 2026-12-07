import React, { useState } from 'react';
import { ChevronLeft, Maximize2, Box, ChevronDown, Check } from 'lucide-react';
import { CABINET_FINISHES, COUNTERTOP_OPTIONS } from '../data/vancityData';

export function VisualizerScreen({
  onBack,
  selectedFinish,
  onSelectFinish,
  selectedCountertop,
  onSelectCountertop,
  onSaveDesign,
}) {
  const [viewMode, setViewMode] = useState('after'); // 'before' | 'after'
  const [arActive, setArActive] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const displayedImage =
    viewMode === 'before' ? '/images/kitchen-oak.jpg' : selectedFinish.image;
  const displayedFilter =
    viewMode === 'before' ? 'brightness(0.95) saturate(0.85)' : selectedFinish.filterStyle;

  return (
    <div className="animate-screen" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Top Bar */}
      <div className="top-header-bar">
        <button type="button" className="icon-btn" onClick={onBack} aria-label="Go back">
          <ChevronLeft size={22} />
        </button>
        <h1 className="screen-title">See it in your space</h1>
        <button
          type="button"
          className="icon-btn"
          onClick={() => setArActive((prev) => !prev)}
          aria-label="Toggle AR viewfinder"
        >
          <Maximize2 size={19} />
        </button>
      </div>

      <div style={{ padding: '0 18px 18px', flex: 1, overflowY: 'auto' }}>
        {/* AR Preview Frame */}
        <div
          style={{
            position: 'relative',
            borderRadius: '20px',
            overflow: 'hidden',
            height: '250px',
            background: '#D9D4CA',
            boxShadow: '0 10px 24px rgba(27, 36, 31, 0.1)',
            marginBottom: '16px',
          }}
        >
          <img
            src={displayedImage}
            alt={`${selectedFinish.name} cabinet preview`}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block',
              filter: displayedFilter,
              transition: 'filter 0.3s ease',
            }}
          />

          {/* AR Corner Brackets */}
          <div style={{ position: 'absolute', inset: '14px', pointerEvents: 'none' }}>
            <span style={cornerStyle('top', 'left')} />
            <span style={cornerStyle('top', 'right')} />
            <span style={cornerStyle('bottom', 'left')} />
            <span style={cornerStyle('bottom', 'right')} />
          </div>

          {arActive && (
            <div
              style={{
                position: 'absolute',
                top: '14px',
                left: '50%',
                transform: 'translateX(-50%)',
                background: 'rgba(25, 49, 35, 0.85)',
                color: '#FFFFFF',
                fontSize: '11.5px',
                fontWeight: 600,
                padding: '5px 12px',
                borderRadius: '999px',
                backdropFilter: 'blur(4px)',
              }}
            >
              AR Surface Lock • {selectedFinish.name}
            </div>
          )}

          {/* AR Badge */}
          <button
            type="button"
            onClick={() => setArActive((prev) => !prev)}
            style={{
              position: 'absolute',
              right: '14px',
              bottom: '14px',
              background: arActive ? '#234230' : 'rgba(24, 30, 26, 0.72)',
              color: '#FFFFFF',
              border: '1px solid rgba(255,255,255,0.25)',
              borderRadius: '10px',
              padding: '6px 10px',
              display: 'flex',
              alignItems: 'center',
              gap: '5px',
              fontSize: '12px',
              fontWeight: 600,
              cursor: 'pointer',
              backdropFilter: 'blur(4px)',
            }}
          >
            <Box size={14} />
            AR
          </button>
        </div>

        {/* Cabinet Finish Swatches */}
        <div style={{ marginBottom: '16px' }}>
          <div
            style={{
              fontSize: '13.5px',
              fontWeight: 700,
              color: '#1B241F',
              marginBottom: '10px',
            }}
          >
            Cabinet Finish
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '8px',
            }}
          >
            {CABINET_FINISHES.map((finish) => {
              const isSelected = finish.id === selectedFinish.id;
              return (
                <button
                  key={finish.id}
                  type="button"
                  onClick={() => {
                    onSelectFinish(finish);
                    setViewMode('after');
                  }}
                  style={{
                    background: 'none',
                    border: 'none',
                    padding: 0,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '6px',
                    cursor: 'pointer',
                  }}
                >
                  <div
                    style={{
                      width: '54px',
                      height: '54px',
                      borderRadius: '50%',
                      padding: '3px',
                      border: isSelected ? '2px solid #234230' : '2px solid transparent',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      transition: 'border-color 0.18s ease',
                    }}
                  >
                    <div
                      style={{
                        width: '100%',
                        height: '100%',
                        borderRadius: '50%',
                        background: finish.swatch,
                        border: '1px solid rgba(0,0,0,0.08)',
                      }}
                    />
                  </div>
                  <span
                    style={{
                      fontSize: '11.5px',
                      fontWeight: isSelected ? 700 : 500,
                      color: isSelected ? '#1B241F' : '#58635C',
                      textAlign: 'center',
                      lineHeight: 1.2,
                    }}
                  >
                    {finish.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Countertop Selector */}
        <div style={{ marginBottom: '16px', position: 'relative' }}>
          <div
            style={{
              fontSize: '13.5px',
              fontWeight: 700,
              color: '#1B241F',
              marginBottom: '8px',
            }}
          >
            Countertop
          </div>
          <button
            type="button"
            onClick={() => setDropdownOpen((o) => !o)}
            style={{
              width: '100%',
              background: '#FFFFFF',
              border: '1px solid #E5E0D5',
              borderRadius: '14px',
              padding: '8px 14px 8px 8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              cursor: 'pointer',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div
                style={{
                  width: '42px',
                  height: '36px',
                  borderRadius: '9px',
                  background: selectedCountertop.swatchBg,
                  border: '1px solid rgba(0,0,0,0.08)',
                }}
              />
              <span style={{ fontSize: '14px', fontWeight: 600, color: '#1B241F' }}>
                {selectedCountertop.name}
              </span>
            </div>
            <ChevronDown
              size={18}
              color="#58635C"
              style={{
                transform: dropdownOpen ? 'rotate(180deg)' : 'rotate(0)',
                transition: 'transform 0.18s ease',
              }}
            />
          </button>

          {dropdownOpen && (
            <div
              style={{
                position: 'absolute',
                top: '100%',
                left: 0,
                right: 0,
                marginTop: '6px',
                background: '#FFFFFF',
                borderRadius: '14px',
                border: '1px solid #E5E0D5',
                boxShadow: '0 12px 26px rgba(0,0,0,0.12)',
                zIndex: 20,
                overflow: 'hidden',
              }}
            >
              {COUNTERTOP_OPTIONS.map((opt) => {
                const active = opt.id === selectedCountertop.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      onSelectCountertop(opt);
                      setDropdownOpen(false);
                    }}
                    style={{
                      width: '100%',
                      background: active ? '#F3F7F4' : '#FFFFFF',
                      border: 'none',
                      borderBottom: '1px solid #F1EEE6',
                      padding: '10px 14px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      cursor: 'pointer',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <div
                        style={{
                          width: '28px',
                          height: '28px',
                          borderRadius: '7px',
                          background: opt.swatchBg,
                          border: '1px solid rgba(0,0,0,0.08)',
                        }}
                      />
                      <span style={{ fontSize: '13.5px', fontWeight: 600, color: '#1B241F' }}>
                        {opt.name}
                      </span>
                    </div>
                    {active && <Check size={16} color="#234230" />}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Before / After Segmented Toggle */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            background: '#EDEAE2',
            borderRadius: '999px',
            padding: '4px',
            marginBottom: '14px',
          }}
        >
          {['before', 'after'].map((mode) => {
            const active = viewMode === mode;
            return (
              <button
                key={mode}
                type="button"
                onClick={() => setViewMode(mode)}
                style={{
                  border: 'none',
                  borderRadius: '999px',
                  padding: '9px 12px',
                  fontSize: '13.5px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  background: active ? '#234230' : 'transparent',
                  color: active ? '#FFFFFF' : '#58635C',
                  transition: 'all 0.18s ease',
                  textTransform: 'capitalize',
                }}
              >
                {mode}
              </button>
            );
          })}
        </div>

        <button type="button" className="btn-primary" onClick={onSaveDesign}>
          Save this design
        </button>
      </div>
    </div>
  );
}

function cornerStyle(vertical, horizontal) {
  return {
    position: 'absolute',
    [vertical]: 0,
    [horizontal]: 0,
    width: '22px',
    height: '22px',
    borderColor: 'rgba(255,255,255,0.9)',
    borderStyle: 'solid',
    borderTopWidth: vertical === 'top' ? '2.5px' : 0,
    borderBottomWidth: vertical === 'bottom' ? '2.5px' : 0,
    borderLeftWidth: horizontal === 'left' ? '2.5px' : 0,
    borderRightWidth: horizontal === 'right' ? '2.5px' : 0,
    borderTopLeftRadius: vertical === 'top' && horizontal === 'left' ? '10px' : 0,
    borderTopRightRadius: vertical === 'top' && horizontal === 'right' ? '10px' : 0,
    borderBottomLeftRadius: vertical === 'bottom' && horizontal === 'left' ? '10px' : 0,
    borderBottomRightRadius: vertical === 'bottom' && horizontal === 'right' ? '10px' : 0,
  };
}

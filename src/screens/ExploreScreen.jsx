import React, { useState } from 'react';
import { ChevronLeft, Search, Sparkles, ArrowRight } from 'lucide-react';
import { EXPLORE_CATALOG, BRAND_INFO } from '../data/vancityData';

export function ExploreScreen({ onBack, onOpenVisualizer, onOpenEstimate, onOpenConsultation }) {
  const [query, setQuery] = useState('');

  const filtered = EXPLORE_CATALOG.filter(
    (item) =>
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.subtitle.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="animate-screen" style={{ paddingBottom: '20px' }}>
      {/* Top Bar */}
      <div className="top-header-bar">
        <button type="button" className="icon-btn" onClick={onBack} aria-label="Go back">
          <ChevronLeft size={22} />
        </button>
        <h1 className="screen-title">Explore Collections</h1>
        <div style={{ width: '36px' }} />
      </div>

      <div style={{ padding: '0 18px' }}>
        <p style={{ margin: '0 0 12px', fontSize: '13px', color: '#58635C' }}>
          {BRAND_INFO.tagline}
        </p>

      {/* Search Bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          background: '#FFFFFF',
          border: '1px solid #E5E0D5',
          borderRadius: '14px',
          padding: '10px 14px',
          marginBottom: '16px',
        }}
      >
        <Search size={17} color="#7F8982" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search cabinets, vanities, quartz..."
          style={{
            border: 'none',
            outline: 'none',
            width: '100%',
            fontSize: '13.5px',
            fontFamily: 'inherit',
            color: '#1B241F',
            background: 'transparent',
          }}
        />
      </div>

      {/* Quick Action Banner */}
      <div
        onClick={onOpenVisualizer}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && onOpenVisualizer()}
        style={{
          background: '#234230',
          color: '#FFFFFF',
          borderRadius: '18px',
          padding: '14px 16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '16px',
          cursor: 'pointer',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div
            style={{
              width: '38px',
              height: '38px',
              borderRadius: '11px',
              background: 'rgba(255,255,255,0.14)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Sparkles size={19} color="#E4EDE6" />
          </div>
          <div>
            <div style={{ fontSize: '14px', fontWeight: 700 }}>Try the AR Space Visualizer</div>
            <div style={{ fontSize: '12px', color: '#CFE0D4' }}>
              Preview Oak, Soft White & Forest finishes
            </div>
          </div>
        </div>
        <ArrowRight size={18} />
      </div>

      {/* Catalog Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {filtered.map((item) => (
          <div
            key={item.id}
            style={{
              background: '#FFFFFF',
              borderRadius: '18px',
              overflow: 'hidden',
              border: '1px solid #ECE8DF',
              boxShadow: '0 4px 14px rgba(27, 36, 31, 0.04)',
            }}
          >
            <div style={{ position: 'relative', height: '132px' }}>
              <img
                src={item.image}
                alt={item.title}
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
              <span
                style={{
                  position: 'absolute',
                  top: '10px',
                  left: '10px',
                  background: 'rgba(255,255,255,0.92)',
                  color: '#234230',
                  fontSize: '11px',
                  fontWeight: 700,
                  padding: '4px 10px',
                  borderRadius: '999px',
                }}
              >
                {item.tag}
              </span>
            </div>
            <div style={{ padding: '12px 14px 14px' }}>
              <h2 style={{ margin: 0, fontSize: '15.5px', fontWeight: 700, color: '#1B241F' }}>
                {item.title}
              </h2>
              <p style={{ margin: '4px 0 12px', fontSize: '12.5px', color: '#58635C', lineHeight: 1.4 }}>
                {item.subtitle}
              </p>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  type="button"
                  onClick={onOpenEstimate}
                  style={{
                    flex: 1,
                    background: '#E4EDE6',
                    color: '#234230',
                    border: 'none',
                    borderRadius: '10px',
                    padding: '9px 10px',
                    fontSize: '12.5px',
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  Build Estimate
                </button>
                <button
                  type="button"
                  onClick={onOpenConsultation}
                  style={{
                    flex: 1,
                    background: '#234230',
                    color: '#FFFFFF',
                    border: 'none',
                    borderRadius: '10px',
                    padding: '9px 10px',
                    fontSize: '12.5px',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  Book Consult
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      </div>
    </div>
  );
}

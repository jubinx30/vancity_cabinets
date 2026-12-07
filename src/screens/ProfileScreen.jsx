import React from 'react';
import {
  ChevronLeft,
  ShieldCheck,
  Calculator,
  MapPin,
  Phone,
  Mail,
  Globe,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import { BRAND_INFO } from '../data/vancityData';
import { BrandLogo } from '../components/BrandLogo';

export function ProfileScreen({
  onBack,
  onOpenCare,
  onOpenEstimate,
  onOpenConsultation,
  savedDesigns,
}) {
  return (
    <div className="animate-screen" style={{ paddingBottom: '24px' }}>
      {/* Top Bar */}
      <div className="top-header-bar">
        <button type="button" className="icon-btn" onClick={onBack} aria-label="Go back">
          <ChevronLeft size={22} />
        </button>
        <h1 className="screen-title">Profile</h1>
        <div style={{ width: '36px' }} />
      </div>

      <div style={{ padding: '0 18px' }}>
      {/* User Header Card */}
      <div
        style={{
          background: '#234230',
          color: '#FFFFFF',
          borderRadius: '20px',
          padding: '18px',
          display: 'flex',
          alignItems: 'center',
          gap: '14px',
          marginBottom: '16px',
        }}
      >
        <div
          style={{
            width: '52px',
            height: '52px',
            borderRadius: '50%',
            background: '#E4EDE6',
            color: '#234230',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '19px',
            fontWeight: 700,
            flexShrink: 0,
          }}
        >
          AC
        </div>
        <div style={{ flex: 1 }}>
          <h1 style={{ margin: 0, fontSize: '18px', fontWeight: 700 }}>Alex Chen</h1>
          <div style={{ fontSize: '12.5px', color: '#CFE0D4', marginTop: '2px' }}>
            Kitchen Refresh • Surrey, BC
          </div>
        </div>
        <BrandLogo color="#FFFFFF" size={24} />
      </div>

      {/* Saved Designs */}
      <div
        style={{
          background: '#FFFFFF',
          borderRadius: '18px',
          padding: '14px 16px',
          border: '1px solid #ECE8DF',
          marginBottom: '14px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
          <Sparkles size={16} color="#234230" />
          <h2 style={{ margin: 0, fontSize: '14.5px', fontWeight: 700, color: '#1B241F' }}>
            Saved Visualizer Designs ({savedDesigns.length})
          </h2>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {savedDesigns.map((d, idx) => (
            <div
              key={idx}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                background: '#F7F5F0',
                padding: '8px 10px',
                borderRadius: '12px',
              }}
            >
              <div
                style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '50%',
                  background: d.finish.swatch,
                  border: '1px solid rgba(0,0,0,0.12)',
                  flexShrink: 0,
                }}
              />
              <div style={{ fontSize: '12.5px', color: '#1B241F', fontWeight: 600 }}>
                {d.finish.name} + {d.countertop.name}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Shortcuts */}
      <div
        style={{
          background: '#FFFFFF',
          borderRadius: '18px',
          border: '1px solid #ECE8DF',
          overflow: 'hidden',
          marginBottom: '14px',
        }}
      >
        <ProfileRow
          icon={ShieldCheck}
          title="Keep your cabinets beautiful"
          subtitle="Care checklist & hinge adjustment support"
          onClick={onOpenCare}
        />
        <div style={{ height: '1px', background: '#F0ECE3', margin: '0 16px' }} />
        <ProfileRow
          icon={Calculator}
          title="Build your estimate"
          subtitle="Configure cabinets, quartz & installation"
          onClick={onOpenEstimate}
        />
      </div>

      {/* Vancity Cabinets Showroom Info */}
      <div
        style={{
          background: '#E4EDE6',
          borderRadius: '18px',
          padding: '16px',
          border: '1px solid #D3E0D6',
        }}
      >
        <div style={{ fontSize: '14px', fontWeight: 700, color: '#1B241F', marginBottom: '10px' }}>
          {BRAND_INFO.legalName} — Showroom & Service
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '12.5px', color: '#2E3D34' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <MapPin size={15} color="#234230" />
            <span>{BRAND_INFO.address}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Phone size={15} color="#234230" />
            <span>{BRAND_INFO.phone}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Mail size={15} color="#234230" />
            <span>{BRAND_INFO.email}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Globe size={15} color="#234230" />
            <a
              href={BRAND_INFO.website}
              target="_blank"
              rel="noreferrer"
              style={{ color: '#234230', fontWeight: 600 }}
            >
              vancitycabinets.com
            </a>
          </div>
        </div>
        <button
          type="button"
          className="btn-primary"
          onClick={onOpenConsultation}
          style={{ marginTop: '14px', padding: '12px 16px', fontSize: '13.5px' }}
        >
          Book Showroom Visit
        </button>
      </div>
      </div>
    </div>
  );
}

function ProfileRow({ icon: Icon, title, subtitle, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        width: '100%',
        background: 'transparent',
        border: 'none',
        padding: '14px 16px',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        cursor: 'pointer',
        textAlign: 'left',
      }}
    >
      <div
        style={{
          width: '36px',
          height: '36px',
          borderRadius: '10px',
          background: '#F4F2EC',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#234230',
          flexShrink: 0,
        }}
      >
        <Icon size={18} />
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: '14px', fontWeight: 600, color: '#1B241F' }}>{title}</div>
        <div style={{ fontSize: '12px', color: '#6A736D', marginTop: '2px' }}>{subtitle}</div>
      </div>
      <ChevronRight size={17} color="#7F8982" />
    </button>
  );
}

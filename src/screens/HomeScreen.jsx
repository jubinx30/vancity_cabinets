import React from 'react';
import {
  Bell,
  ChevronRight,
  Box,
  CalendarCheck,
  Headset,
  Calculator,
  ShieldCheck,
  MapPin,
  Phone,
  Clock,
  Sparkles,
} from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { BRAND_INFO, CABINET_FINISHES, EXPLORE_CATALOG } from '../data/vancityData';

export function HomeScreen({
  onNavigate,
  onOpenConsultation,
  onOpenNotifications,
  unreadCount,
  projectProgress,
  projectStage,
  savedFinish,
}) {
  return (
    <div className="animate-screen" style={{ paddingBottom: '20px' }}>
      {/* Deep Forest Green Header */}
      <div
        style={{
          background: '#234230',
          padding: '10px 20px 58px',
          color: '#FFFFFF',
          position: 'relative',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '18px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <BrandLogo color="#FFFFFF" size={26} />
            <span
              className="serif"
              style={{
                fontSize: '20px',
                fontWeight: 600,
                letterSpacing: '0.01em',
                color: '#FFFFFF',
              }}
            >
              Vancity Cabinets
            </span>
          </div>

          <button
            type="button"
            onClick={onOpenNotifications}
            aria-label="Notifications"
            style={{
              background: 'rgba(255,255,255,0.1)',
              border: 'none',
              width: '36px',
              height: '36px',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FFFFFF',
              cursor: 'pointer',
              position: 'relative',
            }}
          >
            <Bell size={19} />
            {unreadCount > 0 && (
              <span
                style={{
                  position: 'absolute',
                  top: '7px',
                  right: '8px',
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  background: '#E25343',
                  border: '1.5px solid #234230',
                }}
              />
            )}
          </button>
        </div>

        <h1
          style={{
            margin: 0,
            fontSize: '23px',
            fontWeight: 600,
            color: '#FFFFFF',
            letterSpacing: '-0.01em',
          }}
        >
          Good morning, Alex
        </h1>
      </div>

      {/* Overlapping Content Body */}
      <div style={{ padding: '0 18px', marginTop: '-40px', position: 'relative', zIndex: 5 }}>
        {/* Hero Kitchen Card */}
        <div
          onClick={() => onNavigate('visualizer')}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && onNavigate('visualizer')}
          style={{
            borderRadius: '20px',
            overflow: 'hidden',
            position: 'relative',
            height: '200px',
            boxShadow: '0 12px 28px rgba(25, 49, 35, 0.14)',
            cursor: 'pointer',
            marginBottom: '14px',
          }}
        >
          <img
            src={savedFinish?.image || '/images/kitchen-oak.jpg'}
            alt="Your dream kitchen in progress"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block',
              filter: savedFinish?.filterStyle || 'none',
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(180deg, rgba(20,34,25,0.02) 35%, rgba(20,34,25,0.72) 100%)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-end',
              padding: '18px',
            }}
          >
            <p
              style={{
                margin: 0,
                color: '#FFFFFF',
                fontSize: '20px',
                fontWeight: 600,
                lineHeight: 1.22,
                textShadow: '0 2px 10px rgba(0,0,0,0.25)',
              }}
            >
              Your dream space,
              <br />
              in progress
            </p>
          </div>
        </div>

        {/* Project Progress Card */}
        <div
          onClick={() => onNavigate('timeline')}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && onNavigate('timeline')}
          style={{
            background: '#FFFFFF',
            borderRadius: '18px',
            padding: '14px',
            boxShadow: '0 4px 16px rgba(27, 36, 31, 0.05)',
            border: '1px solid #ECE8DF',
            cursor: 'pointer',
            marginBottom: '12px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <img
              src="/images/kitchen-oak.jpg"
              alt="Kitchen refresh"
              style={{
                width: '58px',
                height: '58px',
                borderRadius: '12px',
                objectFit: 'cover',
                flexShrink: 0,
              }}
            />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <h2
                  style={{
                    margin: 0,
                    fontSize: '16px',
                    fontWeight: 700,
                    color: '#1B241F',
                  }}
                >
                  Kitchen refresh
                </h2>
                <ChevronRight size={18} color="#7F8982" />
              </div>

              <div style={{ marginTop: '5px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span
                  style={{
                    display: 'inline-block',
                    background: '#E4EDE6',
                    color: '#234230',
                    fontSize: '11.5px',
                    fontWeight: 600,
                    padding: '3px 10px',
                    borderRadius: '999px',
                  }}
                >
                  {projectStage}
                </span>
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              marginTop: '12px',
            }}
          >
            <div
              style={{
                flex: 1,
                height: '7px',
                background: '#E8E4DA',
                borderRadius: '999px',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: `${projectProgress}%`,
                  height: '100%',
                  background: '#234230',
                  borderRadius: '999px',
                  transition: 'width 0.3s ease',
                }}
              />
            </div>
            <span
              style={{
                fontSize: '13px',
                fontWeight: 700,
                color: '#1B241F',
                minWidth: '34px',
                textAlign: 'right',
              }}
            >
              {projectProgress}%
            </span>
          </div>
        </div>

        {/* 3 Quick Action Tiles */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '10px',
            marginBottom: '16px',
          }}
        >
          <QuickActionTile
            icon={Box}
            label="Visualize my space"
            onClick={() => onNavigate('visualizer')}
          />
          <QuickActionTile
            icon={CalendarCheck}
            label="Track my project"
            onClick={() => onNavigate('timeline')}
          />
          <QuickActionTile
            icon={Headset}
            label="Book a consultation"
            onClick={onOpenConsultation}
          />
        </div>

        {/* Upcoming Site Visit Banner */}
        <button
          type="button"
          onClick={() => onNavigate('timeline')}
          style={{
            width: '100%',
            background: '#E4EDE6',
            border: '1px solid #D3E0D6',
            borderRadius: '16px',
            padding: '12px 14px',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            cursor: 'pointer',
            textAlign: 'left',
            marginBottom: '16px',
          }}
        >
          <div
            style={{
              width: '38px',
              height: '38px',
              borderRadius: '11px',
              background: '#234230',
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <Clock size={18} />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: '12px', fontWeight: 600, color: '#3F5246' }}>
              Next Appointment • Apr 30
            </div>
            <div style={{ fontSize: '14px', fontWeight: 700, color: '#1B241F', marginTop: '1px' }}>
              Laser Measurements (10:00 AM)
            </div>
          </div>
          <ChevronRight size={18} color="#234230" />
        </button>

        {/* Signature Cabinet Finishes Strip */}
        <div style={{ marginBottom: '16px' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '10px',
            }}
          >
            <h3 style={{ margin: 0, fontSize: '15px', fontWeight: 700, color: '#1B241F' }}>
              Signature Finishes
            </h3>
            <button
              type="button"
              onClick={() => onNavigate('visualizer')}
              style={{
                background: 'none',
                border: 'none',
                padding: 0,
                fontSize: '12.5px',
                fontWeight: 600,
                color: '#234230',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '3px',
              }}
            >
              <Sparkles size={13} />
              Try in AR
            </button>
          </div>

          <div
            style={{
              background: '#FFFFFF',
              borderRadius: '16px',
              padding: '12px',
              border: '1px solid #ECE8DF',
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '8px',
            }}
          >
            {CABINET_FINISHES.map((finish) => {
              const isSaved = savedFinish?.id === finish.id;
              return (
                <button
                  key={finish.id}
                  type="button"
                  onClick={() => onNavigate('visualizer')}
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
                      width: '44px',
                      height: '44px',
                      borderRadius: '50%',
                      background: finish.swatch,
                      border: isSaved ? '2.5px solid #234230' : '1px solid rgba(0,0,0,0.1)',
                      boxShadow: isSaved ? '0 0 0 2px #E4EDE6' : 'none',
                    }}
                  />
                  <span
                    style={{
                      fontSize: '11px',
                      fontWeight: isSaved ? 700 : 500,
                      color: isSaved ? '#234230' : '#58635C',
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

        {/* Estimate & Care Tools */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '10px',
            marginBottom: '16px',
          }}
        >
          <button
            type="button"
            onClick={() => onNavigate('estimate')}
            style={{
              background: '#FFFFFF',
              border: '1px solid #ECE8DF',
              borderRadius: '16px',
              padding: '13px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              gap: '8px',
              cursor: 'pointer',
              textAlign: 'left',
              boxShadow: '0 3px 10px rgba(27, 36, 31, 0.03)',
            }}
          >
            <div
              style={{
                width: '34px',
                height: '34px',
                borderRadius: '10px',
                background: '#E4EDE6',
                color: '#234230',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Calculator size={17} />
            </div>
            <div>
              <div style={{ fontSize: '13.5px', fontWeight: 700, color: '#1B241F' }}>
                Build Estimate
              </div>
              <div style={{ fontSize: '11.5px', color: '#6A736D', marginTop: '2px' }}>
                Cabinets &amp; quartz
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('care')}
            style={{
              background: '#FFFFFF',
              border: '1px solid #ECE8DF',
              borderRadius: '16px',
              padding: '13px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              gap: '8px',
              cursor: 'pointer',
              textAlign: 'left',
              boxShadow: '0 3px 10px rgba(27, 36, 31, 0.03)',
            }}
          >
            <div
              style={{
                width: '34px',
                height: '34px',
                borderRadius: '10px',
                background: '#F4F2EC',
                color: '#234230',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <ShieldCheck size={17} />
            </div>
            <div>
              <div style={{ fontSize: '13.5px', fontWeight: 700, color: '#1B241F' }}>
                Care &amp; Support
              </div>
              <div style={{ fontSize: '11.5px', color: '#6A736D', marginTop: '2px' }}>
                Hinge &amp; wood care
              </div>
            </div>
          </button>
        </div>

        {/* Featured Services Carousel */}
        <div style={{ marginBottom: '16px' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '10px',
            }}
          >
            <h3 style={{ margin: 0, fontSize: '15px', fontWeight: 700, color: '#1B241F' }}>
              Crafted for Your Home
            </h3>
            <button
              type="button"
              onClick={() => onNavigate('explore')}
              style={{
                background: 'none',
                border: 'none',
                padding: 0,
                fontSize: '12.5px',
                fontWeight: 600,
                color: '#234230',
                cursor: 'pointer',
              }}
            >
              See all
            </button>
          </div>

          <div
            style={{
              display: 'flex',
              gap: '10px',
              overflowX: 'auto',
              paddingBottom: '4px',
              scrollbarWidth: 'none',
            }}
          >
            {EXPLORE_CATALOG.slice(0, 3).map((item) => (
              <div
                key={item.id}
                onClick={() => onNavigate('explore')}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && onNavigate('explore')}
                style={{
                  minWidth: '192px',
                  background: '#FFFFFF',
                  borderRadius: '16px',
                  overflow: 'hidden',
                  border: '1px solid #ECE8DF',
                  cursor: 'pointer',
                  flexShrink: 0,
                }}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  style={{ width: '100%', height: '94px', objectFit: 'cover', display: 'block' }}
                />
                <div style={{ padding: '10px 12px' }}>
                  <div style={{ fontSize: '13px', fontWeight: 700, color: '#1B241F' }}>
                    {item.title}
                  </div>
                  <div
                    style={{
                      fontSize: '11.5px',
                      color: '#6A736D',
                      marginTop: '3px',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {item.subtitle}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Surrey Showroom Contact Card */}
        <div
          style={{
            background: '#FFFFFF',
            borderRadius: '16px',
            padding: '14px',
            border: '1px solid #ECE8DF',
          }}
        >
          <div style={{ fontSize: '13.5px', fontWeight: 700, color: '#1B241F', marginBottom: '8px' }}>
            Surrey Showroom &amp; Lower Mainland
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '12px', color: '#58635C' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
              <MapPin size={14} color="#234230" />
              <span>{BRAND_INFO.address}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
              <Phone size={14} color="#234230" />
              <span>{BRAND_INFO.phone}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function QuickActionTile({ icon: Icon, label, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        background: '#FFFFFF',
        border: '1px solid #ECE8DF',
        borderRadius: '16px',
        padding: '14px 8px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
        cursor: 'pointer',
        boxShadow: '0 3px 12px rgba(27, 36, 31, 0.04)',
        transition: 'transform 0.14s ease, border-color 0.15s ease',
      }}
    >
      <div
        style={{
          width: '36px',
          height: '36px',
          borderRadius: '11px',
          background: '#F4F2EC',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#234230',
        }}
      >
        <Icon size={19} strokeWidth={1.9} />
      </div>
      <span
        style={{
          fontSize: '11.5px',
          fontWeight: 600,
          color: '#1B241F',
          lineHeight: 1.25,
          textAlign: 'center',
        }}
      >
        {label}
      </span>
    </button>
  );
}

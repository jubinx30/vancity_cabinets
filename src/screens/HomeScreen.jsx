import React from 'react';
import { Bell, ChevronRight, Box, CalendarCheck, Headset } from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';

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
    <div className="animate-screen" style={{ paddingBottom: '10px' }}>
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
              Vancity Home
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
            height: '206px',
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
            marginBottom: '14px',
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

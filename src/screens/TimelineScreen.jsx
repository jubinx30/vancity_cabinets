import React, { useState } from 'react';
import { ChevronLeft, Check, Calendar, ChevronRight } from 'lucide-react';
import { TIMELINE_STEPS } from '../data/vancityData';

export function TimelineScreen({ onBack, onOpenEstimate, onApproveLayout, layoutApproved }) {
  const [expandedStepId, setExpandedStepId] = useState('measurements');

  const steps = TIMELINE_STEPS.map((step) => {
    if (layoutApproved && step.id === 'approval') {
      return { ...step, status: 'done', date: 'Approved' };
    }
    return step;
  });

  return (
    <div className="animate-screen" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Top Bar */}
      <div className="top-header-bar">
        <button type="button" className="icon-btn" onClick={onBack} aria-label="Go back">
          <ChevronLeft size={22} />
        </button>
        <h1 className="screen-title">Project timeline</h1>
        <div style={{ width: '36px' }} />
      </div>

      <div
        style={{
          padding: '6px 20px 20px',
          flex: 1,
          overflowY: 'auto',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: '18px',
        }}
      >
        {/* Vertical Stepper */}
        <div style={{ position: 'relative', paddingLeft: '6px' }}>
          {steps.map((step, index) => {
            const isLast = index === steps.length - 1;
            const isCurrent = step.status === 'current';
            const isDone = step.status === 'done';
            const isExpanded = expandedStepId === step.id;

            return (
              <div
                key={step.id}
                onClick={() => setExpandedStepId(isExpanded ? null : step.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && setExpandedStepId(isExpanded ? null : step.id)}
                style={{
                  position: 'relative',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '14px',
                  padding: isCurrent ? '12px 14px 12px 10px' : '10px 14px 10px 10px',
                  marginLeft: '-10px',
                  marginBottom: isLast ? 0 : '6px',
                  borderRadius: '16px',
                  background: isCurrent ? '#E4EDE6' : 'transparent',
                  cursor: 'pointer',
                  transition: 'background 0.18s ease',
                }}
              >
                {/* Connecting Vertical Line */}
                {!isLast && (
                  <div
                    style={{
                      position: 'absolute',
                      left: '21px',
                      top: isCurrent ? '36px' : '34px',
                      bottom: '-18px',
                      width: '2px',
                      background: isDone ? '#234230' : '#D5D1C7',
                      zIndex: 1,
                    }}
                  />
                )}

                {/* Step Dot */}
                <div
                  style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    flexShrink: 0,
                    marginTop: '2px',
                    zIndex: 2,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: isDone ? '#234230' : isCurrent ? '#E4EDE6' : '#F7F5F0',
                    border: isDone
                      ? '2px solid #234230'
                      : isCurrent
                      ? '2px solid #234230'
                      : '2px solid #C5C1B7',
                  }}
                >
                  {isDone && <Check size={14} color="#FFFFFF" strokeWidth={2.6} />}
                  {isCurrent && (
                    <div
                      style={{
                        width: '9px',
                        height: '9px',
                        borderRadius: '50%',
                        background: '#234230',
                      }}
                    />
                  )}
                </div>

                {/* Step Content */}
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      fontSize: '15px',
                      fontWeight: isCurrent || isDone ? 700 : 500,
                      color: isDone || isCurrent ? '#1B241F' : '#4C554F',
                      lineHeight: 1.3,
                    }}
                  >
                    {step.title}
                  </div>
                  {(isDone || isCurrent || isExpanded) && (
                    <div
                      style={{
                        fontSize: '12.5px',
                        color: '#58635C',
                        marginTop: '3px',
                        fontWeight: 500,
                      }}
                    >
                      {step.date}
                    </div>
                  )}
                  {isExpanded && (
                    <p
                      style={{
                        margin: '6px 0 0',
                        fontSize: '12.5px',
                        lineHeight: 1.45,
                        color: '#4F5952',
                      }}
                    >
                      {step.note}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Action Area */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <button
            type="button"
            onClick={onApproveLayout}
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
              <Calendar size={20} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '12.5px', color: '#4E5B53', fontWeight: 500 }}>
                Next action
              </div>
              <div style={{ fontSize: '14.5px', fontWeight: 700, color: '#1B241F', marginTop: '2px' }}>
                {layoutApproved ? 'Cabinet layout approved' : 'Approve your cabinet layout'}
              </div>
            </div>
            <ChevronRight size={18} color="#234230" />
          </button>

          <button type="button" className="btn-primary" onClick={onOpenEstimate}>
            View details
          </button>
        </div>
      </div>
    </div>
  );
}

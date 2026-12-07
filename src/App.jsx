import React, { useState } from 'react';
import { Wifi, BatteryFull, Signal, CheckCircle2 } from 'lucide-react';
import { CABINET_FINISHES, COUNTERTOP_OPTIONS, BRAND_INFO } from './data/vancityData';
import { BottomNav } from './components/BottomNav';
import { ModalSheet } from './components/ModalSheet';
import { Toast } from './components/Toast';
import { HomeScreen } from './screens/HomeScreen';
import { VisualizerScreen } from './screens/VisualizerScreen';
import { TimelineScreen } from './screens/TimelineScreen';
import { EstimateScreen } from './screens/EstimateScreen';
import { CareScreen } from './screens/CareScreen';
import { ExploreScreen } from './screens/ExploreScreen';
import { ProfileScreen } from './screens/ProfileScreen';

export default function App() {
  const [screen, setScreen] = useState('home');
  const [selectedFinish, setSelectedFinish] = useState(CABINET_FINISHES[2]); // Forest default in visualizer
  const [selectedCountertop, setSelectedCountertop] = useState(COUNTERTOP_OPTIONS[0]);
  const [savedDesigns, setSavedDesigns] = useState([
    { finish: CABINET_FINISHES[0], countertop: COUNTERTOP_OPTIONS[0] },
  ]);
  const [layoutApproved, setLayoutApproved] = useState(false);
  const [unreadCount, setUnreadCount] = useState(2);
  const [modal, setModal] = useState(null); // 'consult' | 'support' | 'notifications' | 'approve' | 'quote'
  const [quoteSummary, setQuoteSummary] = useState(null);
  const [toast, setToast] = useState('');

  // Form states
  const [consultCity, setConsultCity] = useState('Surrey');
  const [consultService, setConsultService] = useState('Custom Kitchen Cabinets');
  const [supportNote, setSupportNote] = useState('Soft-close hinge alignment');

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => {
      setToast((curr) => (curr === msg ? '' : curr));
    }, 2800);
  };

  const activeTab =
    screen === 'home'
      ? 'home'
      : screen === 'explore'
      ? 'explore'
      : screen === 'timeline' || screen === 'estimate'
      ? 'project'
      : screen === 'profile' || screen === 'care'
      ? 'profile'
      : 'home';

  const handleSelectTab = (tab) => {
    if (tab === 'home') setScreen('home');
    if (tab === 'explore') setScreen('explore');
    if (tab === 'project') setScreen('timeline');
    if (tab === 'profile') setScreen('profile');
  };

  const handleSaveDesign = () => {
    setSavedDesigns((prev) => {
      const exists = prev.some(
        (d) => d.finish.id === selectedFinish.id && d.countertop.id === selectedCountertop.id
      );
      if (exists) return prev;
      return [{ finish: selectedFinish, countertop: selectedCountertop }, ...prev];
    });
    showToast(`Saved ${selectedFinish.name} + ${selectedCountertop.name}`);
  };

  const handleRequestQuote = (selections, totalEstimate) => {
    setQuoteSummary({ selections, totalEstimate });
    setModal('quote');
  };

  const isHomeHeader = screen === 'home';

  return (
    <div className="app-viewport">
      <div className="phone-frame">
        {/* iOS-style Status Bar */}
        <div className={`status-bar ${isHomeHeader ? 'light' : 'dark'}`}>
          <span>9:41</span>
          <div className="dynamic-island" />
          <div className="status-icons">
            <Signal size={13} />
            <Wifi size={13} />
            <BatteryFull size={15} />
          </div>
        </div>

        {/* Active Screen */}
        <div className="screen-scroll">
          {screen === 'home' && (
            <HomeScreen
              onNavigate={setScreen}
              onOpenConsultation={() => setModal('consult')}
              onOpenNotifications={() => {
                setUnreadCount(0);
                setModal('notifications');
              }}
              unreadCount={unreadCount}
              projectProgress={layoutApproved ? 55 : 35}
              projectStage={layoutApproved ? 'Materials next' : 'Design stage'}
              savedFinish={savedDesigns[0]?.finish}
            />
          )}

          {screen === 'visualizer' && (
            <VisualizerScreen
              onBack={() => setScreen('home')}
              selectedFinish={selectedFinish}
              onSelectFinish={setSelectedFinish}
              selectedCountertop={selectedCountertop}
              onSelectCountertop={setSelectedCountertop}
              onSaveDesign={handleSaveDesign}
            />
          )}

          {screen === 'timeline' && (
            <TimelineScreen
              onBack={() => setScreen('home')}
              onOpenEstimate={() => setScreen('estimate')}
              onApproveLayout={() => setModal('approve')}
              layoutApproved={layoutApproved}
            />
          )}

          {screen === 'estimate' && (
            <EstimateScreen
              onBack={() => setScreen('timeline')}
              onRequestQuote={handleRequestQuote}
            />
          )}

          {screen === 'care' && (
            <CareScreen
              onBack={() => setScreen('profile')}
              onRequestSupport={() => setModal('support')}
            />
          )}

          {screen === 'explore' && (
            <ExploreScreen
              onBack={() => setScreen('home')}
              onOpenVisualizer={() => setScreen('visualizer')}
              onOpenEstimate={() => setScreen('estimate')}
              onOpenConsultation={() => setModal('consult')}
            />
          )}

          {screen === 'profile' && (
            <ProfileScreen
              onBack={() => setScreen('home')}
              onOpenCare={() => setScreen('care')}
              onOpenEstimate={() => setScreen('estimate')}
              onOpenConsultation={() => setModal('consult')}
              savedDesigns={savedDesigns}
            />
          )}
        </div>

        {/* Bottom Navigation Bar */}
        <BottomNav activeTab={activeTab} onSelectTab={handleSelectTab} />

        {/* Toast Feedback */}
        <Toast message={toast} />

        {/* Consultation Modal */}
        <ModalSheet
          open={modal === 'consult'}
          onClose={() => setModal(null)}
          title="Book a consultation"
          subtitle="Free in-home or Surrey showroom design session"
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <label style={labelStyle}>
              Service
              <select
                value={consultService}
                onChange={(e) => setConsultService(e.target.value)}
                style={inputStyle}
              >
                <option>Custom Kitchen Cabinets</option>
                <option>Bathroom Cabinets & Vanities</option>
                <option>Cabinet Refacing & Painting</option>
                <option>Countertops & Mouldings</option>
              </select>
            </label>

            <label style={labelStyle}>
              Service Area
              <select
                value={consultCity}
                onChange={(e) => setConsultCity(e.target.value)}
                style={inputStyle}
              >
                {BRAND_INFO.serviceAreas.map((city) => (
                  <option key={city}>{city}</option>
                ))}
              </select>
            </label>

            <div
              style={{
                background: '#E4EDE6',
                borderRadius: '12px',
                padding: '10px 12px',
                fontSize: '12.5px',
                color: '#234230',
              }}
            >
              Showroom: {BRAND_INFO.address} • {BRAND_INFO.phone}
            </div>

            <button
              type="button"
              className="btn-primary"
              onClick={() => {
                setModal(null);
                showToast(`Consultation requested for ${consultCity}`);
              }}
            >
              Confirm Consultation Request
            </button>
          </div>
        </ModalSheet>

        {/* Support Modal */}
        <ModalSheet
          open={modal === 'support'}
          onClose={() => setModal(null)}
          title="Request support"
          subtitle="Vancity Cabinets warranty & adjustment team"
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <label style={labelStyle}>
              How can we help?
              <select
                value={supportNote}
                onChange={(e) => setSupportNote(e.target.value)}
                style={inputStyle}
              >
                <option>Soft-close hinge alignment</option>
                <option>Drawer track adjustment</option>
                <option>Touch-up finish kit request</option>
                <option>Warranty inspection</option>
              </select>
            </label>

            <button
              type="button"
              className="btn-primary"
              onClick={() => {
                setModal(null);
                showToast('Support ticket sent to our Surrey team');
              }}
            >
              Submit Support Request
            </button>
          </div>
        </ModalSheet>

        {/* Layout Approval Modal */}
        <ModalSheet
          open={modal === 'approve'}
          onClose={() => setModal(null)}
          title="Approve cabinet layout"
          subtitle="Confirm your 3D elevations before material order"
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div
              style={{
                background: '#FFFFFF',
                borderRadius: '14px',
                padding: '12px 14px',
                border: '1px solid #E5E0D5',
                fontSize: '13.5px',
                color: '#1B241F',
                lineHeight: 1.5,
              }}
            >
              <div>
                <strong>Finish:</strong> {selectedFinish.name}
              </div>
              <div>
                <strong>Countertop:</strong> {selectedCountertop.name}
              </div>
              <div>
                <strong>Hardware:</strong> Matte Black Pulls + Soft-Close
              </div>
            </div>
            <button
              type="button"
              className="btn-primary"
              onClick={() => {
                setLayoutApproved(true);
                setModal(null);
                showToast('Cabinet layout approved! Progress updated to 55%');
              }}
            >
              <CheckCircle2 size={17} />
              Approve Layout
            </button>
          </div>
        </ModalSheet>

        {/* Quote Request Confirmation Modal */}
        <ModalSheet
          open={modal === 'quote'}
          onClose={() => setModal(null)}
          title="Detailed quote requested"
          subtitle="Your Vancity Cabinets estimator will follow up within 24 hours"
        >
          {quoteSummary && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div
                style={{
                  background: '#FFFFFF',
                  borderRadius: '14px',
                  padding: '14px',
                  border: '1px solid #E5E0D5',
                  fontSize: '13px',
                  color: '#1B241F',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px',
                }}
              >
                {Object.values(quoteSummary.selections).map((item, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', gap: '8px' }}>
                    <span>{item.label}</span>
                    <strong>{item.price > 0 ? `$${item.price.toLocaleString()}` : 'Included'}</strong>
                  </div>
                ))}
                <div
                  style={{
                    borderTop: '1px solid #ECE8DF',
                    paddingTop: '8px',
                    marginTop: '4px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: '14px',
                  }}
                >
                  <span>Preliminary Total</span>
                  <strong style={{ color: '#234230' }}>
                    ${quoteSummary.totalEstimate.toLocaleString()} CAD
                  </strong>
                </div>
              </div>
              <button
                type="button"
                className="btn-primary"
                onClick={() => {
                  setModal(null);
                  showToast('Detailed quote sent to info@vancitycabinets.com');
                }}
              >
                Done
              </button>
            </div>
          )}
        </ModalSheet>

        {/* Notifications Modal */}
        <ModalSheet
          open={modal === 'notifications'}
          onClose={() => setModal(null)}
          title="Notifications"
          subtitle="Kitchen refresh updates"
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={notifCardStyle}>
              <strong>Measurements scheduled for Apr 30</strong>
              <p style={{ margin: '4px 0 0', fontSize: '12.5px', color: '#58635C' }}>
                Our Surrey technician will arrive between 10:00 AM and 11:30 AM.
              </p>
            </div>
            <div style={notifCardStyle}>
              <strong>New Forest finish render ready</strong>
              <p style={{ margin: '4px 0 0', fontSize: '12.5px', color: '#58635C' }}>
                Preview your Calacatta Quartz island in the Space Visualizer.
              </p>
            </div>
          </div>
        </ModalSheet>
      </div>
    </div>
  );
}

const labelStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '6px',
  fontSize: '13px',
  fontWeight: 600,
  color: '#1B241F',
};

const inputStyle = {
  padding: '11px 12px',
  borderRadius: '12px',
  border: '1px solid #D9D4C8',
  background: '#FFFFFF',
  fontSize: '14px',
  fontFamily: 'inherit',
  color: '#1B241F',
};

const notifCardStyle = {
  background: '#FFFFFF',
  borderRadius: '14px',
  padding: '12px 14px',
  border: '1px solid #E5E0D5',
  fontSize: '13.5px',
  color: '#1B241F',
};

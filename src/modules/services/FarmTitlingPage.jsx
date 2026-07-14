import { useState } from 'react';
import { farmTitlings } from '../../data/extendedMockData';
import { getCitizenById, formatCurrency } from '../../data/mockData';
import { Tractor, MapPin, Check, Clock, Eye, X, Wheat, Droplets, Fence } from 'lucide-react';

const statusColors = { 'Titled': 'green', 'Processing': 'blue', 'Pending Survey': 'amber' };

export default function FarmTitlingPage() {
  const [selectedFarm, setSelectedFarm] = useState(null);

  return (
    <div className="animate-in">
      <div className="page-header">
        <div className="page-header-row">
          <div>
            <h1>Farm Titling</h1>
            <p>Agricultural land registration and title issuance for farms across Kaduna State</p>
          </div>
          <button className="btn btn-primary"><Tractor size={16} /> New Farm Application</button>
        </div>
      </div>

      {/* KPIs */}
      <div className="kpi-grid" style={{ marginBottom: 'var(--space-6)' }}>
        {[
          { label: 'Total Farm Applications', value: farmTitlings.length, icon: Wheat, color: 'green' },
          { label: 'Titled', value: farmTitlings.filter(f => f.status === 'Titled').length, icon: Check, color: 'green' },
          { label: 'Processing', value: farmTitlings.filter(f => f.status === 'Processing').length, icon: Clock, color: 'blue' },
          { label: 'Total Area', value: `${(farmTitlings.reduce((a, f) => a + f.area, 0) / 10000).toFixed(0)} ha`, icon: MapPin, color: 'primary' },
        ].map((kpi, i) => (
          <div key={i} className={`kpi-card animate-in animate-in-delay-${i + 1}`}>
            <div className={`kpi-icon ${kpi.color}`}><kpi.icon size={20} /></div>
            <div className="kpi-content">
              <div className="kpi-label">{kpi.label}</div>
              <div className="kpi-value">{kpi.value}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Farm Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))', gap: 'var(--space-5)' }}>
        {farmTitlings.map(farm => {
          const citizen = getCitizenById(farm.applicantId);
          return (
            <div key={farm.id} className="card" style={{ cursor: 'pointer', transition: 'all 0.2s' }} onClick={() => setSelectedFarm(farm)}>
              {/* Farm Map Visualization */}
              <div style={{
                height: 160, background: 'linear-gradient(135deg, #D1FAE5 0%, #A7F3D0 30%, #BBF7D0 60%, #ECFDF5 100%)',
                position: 'relative', borderRadius: 'var(--radius-lg) var(--radius-lg) 0 0', overflow: 'hidden',
              }}>
                <svg width="100%" height="100%" viewBox="0 0 400 160" preserveAspectRatio="none">
                  {/* Farm boundary */}
                  <polygon
                    points="40,20 360,25 355,135 45,140"
                    fill="rgba(10,110,92,0.12)" stroke="#0A6E5C" strokeWidth="2" strokeDasharray="6 3"
                  />
                  {/* Crop rows */}
                  {Array.from({ length: 8 }).map((_, i) => (
                    <line key={i} x1={60} y1={35 + i * 13} x2={340} y2={38 + i * 13}
                      stroke="rgba(34,197,94,0.3)" strokeWidth="2" />
                  ))}
                  {/* Corner markers */}
                  {[[40,20],[360,25],[355,135],[45,140]].map(([x,y],i) => (
                    <circle key={i} cx={x} cy={y} r="4" fill="#0A6E5C" />
                  ))}
                  <text x="200" y="85" textAnchor="middle" fontSize="12" fill="#0A6E5C" fontWeight="600">{farm.farmName}</text>
                  <text x="200" y="100" textAnchor="middle" fontSize="10" fill="#64748B">{farm.areaUnit}</text>
                </svg>

                <div style={{ position: 'absolute', top: 8, right: 8 }}>
                  <span className={`badge ${statusColors[farm.status]}`}><span className="badge-dot"></span>{farm.status}</span>
                </div>
              </div>

              <div className="card-body">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-3)' }}>
                  <div>
                    <h3 style={{ fontSize: 'var(--font-size-md)', marginBottom: 2 }}>{farm.farmName}</h3>
                    <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)' }}>{farm.id} · {farm.lga}</div>
                  </div>
                </div>

                <div className="info-grid" style={{ gridTemplateColumns: '1fr 1fr', gap: 'var(--space-2)' }}>
                  <div className="info-item"><label>Applicant</label><span style={{ fontSize: 'var(--font-size-sm)' }}>{citizen?.name}</span></div>
                  <div className="info-item"><label>Area</label><span style={{ fontSize: 'var(--font-size-sm)' }}>{farm.areaUnit}</span></div>
                  <div className="info-item"><label>Crops</label><span style={{ fontSize: 'var(--font-size-sm)' }}>{farm.cropType}</span></div>
                  <div className="info-item"><label>Livestock</label><span style={{ fontSize: 'var(--font-size-sm)' }}>{farm.livestock}</span></div>
                </div>

                {farm.titleNo && (
                  <div style={{ marginTop: 'var(--space-3)', padding: 'var(--space-2) var(--space-3)', background: 'var(--color-green-bg)', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', gap: 6, fontSize: 'var(--font-size-xs)', color: 'var(--color-green)' }}>
                    <Check size={12} /> Title: <span className="mono" style={{ fontWeight: 'var(--font-weight-semibold)' }}>{farm.titleNo}</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Farm Detail Modal */}
      {selectedFarm && (
        <div className="modal-overlay" onClick={() => setSelectedFarm(null)}>
          <div className="modal" style={{ maxWidth: 640 }} onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{selectedFarm.farmName}</h2>
              <button className="modal-close" onClick={() => setSelectedFarm(null)}><X size={18} /></button>
            </div>
            <div className="modal-body">
              <div className="info-grid" style={{ marginBottom: 'var(--space-5)' }}>
                <div className="info-item"><label>Farm ID</label><span>{selectedFarm.id}</span></div>
                <div className="info-item"><label>Status</label><span className={`badge ${statusColors[selectedFarm.status]}`}><span className="badge-dot"></span>{selectedFarm.status}</span></div>
                <div className="info-item"><label>Applicant</label><span>{getCitizenById(selectedFarm.applicantId)?.name}</span></div>
                <div className="info-item"><label>LGA</label><span>{selectedFarm.lga}</span></div>
                <div className="info-item"><label>Address</label><span>{selectedFarm.address}</span></div>
                <div className="info-item"><label>Area</label><span>{selectedFarm.areaUnit}</span></div>
                <div className="info-item"><label>Crops</label><span>{selectedFarm.cropType}</span></div>
                <div className="info-item"><label>Livestock</label><span>{selectedFarm.livestock}</span></div>
                <div className="info-item"><label>Date Applied</label><span>{selectedFarm.dateApplied}</span></div>
                <div className="info-item"><label>Date Issued</label><span>{selectedFarm.dateIssued || 'Pending'}</span></div>
                {selectedFarm.titleNo && <div className="info-item"><label>Title No.</label><span className="mono">{selectedFarm.titleNo}</span></div>}
              </div>

              <h4 style={{ fontSize: 'var(--font-size-sm)', marginBottom: 'var(--space-2)', fontWeight: 'var(--font-weight-semibold)' }}>Infrastructure</h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)', marginBottom: 'var(--space-4)' }}>
                {selectedFarm.infrastructure.map((item, i) => (
                  <span key={i} className="badge gray">{item}</span>
                ))}
              </div>

              <h4 style={{ fontSize: 'var(--font-size-sm)', marginBottom: 'var(--space-2)', fontWeight: 'var(--font-weight-semibold)' }}>GPS Boundary Points</h4>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 'var(--space-2)' }}>
                {selectedFarm.gpsCoordinates.map((coord, i) => (
                  <div key={i} style={{ background: 'var(--color-bg)', padding: 'var(--space-2) var(--space-3)', borderRadius: 'var(--radius-sm)', fontFamily: 'monospace', fontSize: 'var(--font-size-xs)' }}>
                    <span style={{ color: 'var(--color-text-muted)' }}>P{i + 1}:</span> {coord.lat.toFixed(4)}°N, {coord.lng.toFixed(4)}°E
                  </div>
                ))}
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setSelectedFarm(null)}>Close</button>
              {selectedFarm.status !== 'Titled' && <button className="btn btn-primary"><Check size={14} /> Process Title</button>}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

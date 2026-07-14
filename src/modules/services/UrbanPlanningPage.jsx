import { useState } from 'react';
import { urbanPlanningApplications, zoningDistricts } from '../../data/extendedMockData';
import { getCitizenById } from '../../data/mockData';
import { Building, Search, Check, Clock, X, FileText, Ruler, Shield, AlertTriangle, Eye, MapPin } from 'lucide-react';

const statusColors = { 'Approved': 'green', 'Under Review': 'blue', 'Pending Committee': 'amber', 'Rejected': 'red' };
const typeColors = { 'Building Permit': 'blue', 'Development Permit': 'primary', 'Zoning Variance': 'amber', 'Demolition Permit': 'red' };

export default function UrbanPlanningPage() {
  const [tab, setTab] = useState('applications');
  const [selectedApp, setSelectedApp] = useState(null);
  const [filterType, setFilterType] = useState('All');

  const types = ['All', ...new Set(urbanPlanningApplications.map(a => a.type))];
  const filtered = urbanPlanningApplications.filter(a => filterType === 'All' || a.type === filterType);

  return (
    <div className="animate-in">
      <div className="page-header">
        <div className="page-header-row">
          <div>
            <h1>Urban Planning</h1>
            <p>Building permits, development control, and zoning management</p>
          </div>
          <button className="btn btn-primary"><Building size={16} /> New Permit Application</button>
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs" style={{ marginBottom: 'var(--space-5)' }}>
        <button className={`tab ${tab === 'applications' ? 'active' : ''}`} onClick={() => setTab('applications')}>
          <FileText size={14} style={{ marginRight: 4, verticalAlign: -2 }} /> Permit Applications
        </button>
        <button className={`tab ${tab === 'zoning' ? 'active' : ''}`} onClick={() => setTab('zoning')}>
          <MapPin size={14} style={{ marginRight: 4, verticalAlign: -2 }} /> Zoning Map
        </button>
      </div>

      {tab === 'applications' && (
        <div style={{ display: 'grid', gridTemplateColumns: selectedApp ? '1fr 400px' : '1fr', gap: 'var(--space-5)' }}>
          {/* Applications Table */}
          <div className="data-table-wrapper">
            <div className="data-table-toolbar">
              <div className="data-table-toolbar-left">
                <div className="search-input-wrapper"><Search /><input className="form-input" placeholder="Search permits..." /></div>
              </div>
              <div className="data-table-toolbar-right">
                <select className="form-select" value={filterType} onChange={e => setFilterType(e.target.value)} style={{ width: 180 }}>
                  {types.map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
            </div>

            <table className="data-table">
              <thead>
                <tr><th>ID</th><th>Type</th><th>Building</th><th>Address</th><th>Floors</th><th>Status</th><th></th></tr>
              </thead>
              <tbody>
                {filtered.map(app => (
                  <tr key={app.id} className={`clickable ${selectedApp?.id === app.id ? 'active-row' : ''}`} onClick={() => setSelectedApp(app)}>
                    <td><span style={{ fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-primary)' }}>{app.id}</span></td>
                    <td><span className={`badge ${typeColors[app.type] || 'gray'}`}>{app.type}</span></td>
                    <td style={{ maxWidth: 180 }}><span className="truncate" style={{ display: 'block' }}>{app.buildingType}</span></td>
                    <td>{app.address}</td>
                    <td style={{ textAlign: 'center' }}>{app.floors}</td>
                    <td><span className={`badge ${statusColors[app.status]}`}><span className="badge-dot"></span>{app.status}</span></td>
                    <td><Eye size={14} style={{ color: 'var(--color-text-muted)' }} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Detail Panel */}
          {selectedApp && (
            <div className="card animate-in" style={{ alignSelf: 'start', position: 'sticky', top: 80 }}>
              <div className="card-header">
                <h3>{selectedApp.id}</h3>
                <button className="modal-close" onClick={() => setSelectedApp(null)}><X size={16} /></button>
              </div>
              <div className="card-body">
                <span className={`badge ${statusColors[selectedApp.status]}`} style={{ marginBottom: 'var(--space-4)', display: 'inline-flex' }}>
                  <span className="badge-dot"></span>{selectedApp.status}
                </span>

                {/* Building Visualization */}
                <div style={{
                  height: 140, background: 'linear-gradient(180deg, #DBEAFE 0%, #F1F5F9 100%)',
                  borderRadius: 'var(--radius-md)', marginBottom: 'var(--space-4)',
                  display: 'flex', alignItems: 'flex-end', justifyContent: 'center', padding: 'var(--space-2)',
                  position: 'relative',
                }}>
                  <svg width="200" height="120" viewBox="0 0 200 120">
                    {/* Ground */}
                    <rect x="0" y="115" width="200" height="5" fill="#94A3B8" rx="1" />
                    {/* Building */}
                    {Array.from({ length: Math.min(selectedApp.floors, 12) }).map((_, i) => {
                      const floorH = Math.min(90 / selectedApp.floors, 15);
                      const y = 115 - (i + 1) * floorH;
                      const w = selectedApp.floors > 6 ? 60 : 80;
                      return (
                        <g key={i}>
                          <rect x={100 - w / 2} y={y} width={w} height={floorH - 1} rx="1"
                            fill="rgba(10,110,92,0.15)" stroke="#0A6E5C" strokeWidth="1" />
                          {/* Windows */}
                          {Array.from({ length: Math.floor(w / 15) }).map((_, j) => (
                            <rect key={j} x={100 - w / 2 + 5 + j * 15} y={y + 2} width={8} height={floorH - 5}
                              fill="rgba(59,130,246,0.2)" rx="1" />
                          ))}
                        </g>
                      );
                    })}
                    <text x="100" y="12" textAnchor="middle" fontSize="9" fill="#64748B">{selectedApp.floors} floors</text>
                  </svg>
                </div>

                <div className="info-grid" style={{ gridTemplateColumns: '1fr', marginBottom: 'var(--space-4)' }}>
                  <div className="info-item"><label>Type</label><span className={`badge ${typeColors[selectedApp.type] || 'gray'}`}>{selectedApp.type}</span></div>
                  <div className="info-item"><label>Applicant</label><span>{getCitizenById(selectedApp.applicantId)?.name}</span></div>
                  <div className="info-item"><label>Building Type</label><span>{selectedApp.buildingType}</span></div>
                  <div className="info-item"><label>Address</label><span>{selectedApp.address}</span></div>
                  <div className="info-item"><label>Parcel</label><span className="mono">{selectedApp.parcelId}</span></div>
                  <div className="info-item"><label>Total Area</label><span>{selectedApp.totalArea}</span></div>
                  <div className="info-item"><label>Setbacks</label><span>{selectedApp.setback}</span></div>
                  <div className="info-item"><label>Architect</label><span>{selectedApp.architect}</span></div>
                  <div className="info-item"><label>ARCON Reg. No.</label><span className="mono">{selectedApp.architectRegNo}</span></div>
                  <div className="info-item"><label>Date Submitted</label><span>{selectedApp.dateSubmitted}</span></div>
                  {selectedApp.dateApproved && <div className="info-item"><label>Date Approved</label><span>{selectedApp.dateApproved}</span></div>}
                </div>

                {/* Documents */}
                <h4 style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', marginBottom: 'var(--space-2)' }}>Submitted Documents</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-1)', marginBottom: 'var(--space-4)' }}>
                  {selectedApp.documents.map((doc, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 'var(--font-size-sm)', padding: 'var(--space-2)', background: 'var(--color-bg)', borderRadius: 'var(--radius-sm)' }}>
                      <Check size={12} style={{ color: 'var(--color-green)' }} /> {doc}
                    </div>
                  ))}
                </div>

                {/* Conditions */}
                {selectedApp.conditions.length > 0 && (
                  <>
                    <h4 style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', marginBottom: 'var(--space-2)' }}>Approval Conditions</h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-1)' }}>
                      {selectedApp.conditions.map((cond, i) => (
                        <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 6, fontSize: 'var(--font-size-xs)', padding: 'var(--space-2)', background: 'var(--color-amber-bg)', borderRadius: 'var(--radius-sm)', color: 'var(--color-amber)' }}>
                          <AlertTriangle size={12} style={{ marginTop: 1, flexShrink: 0 }} /> {cond}
                        </div>
                      ))}
                    </div>
                  </>
                )}

                {selectedApp.status === 'Under Review' && (
                  <div style={{ display: 'flex', gap: 'var(--space-2)', marginTop: 'var(--space-5)' }}>
                    <button className="btn btn-secondary" style={{ flex: 1 }}>Reject</button>
                    <button className="btn btn-primary" style={{ flex: 1 }}><Check size={14} /> Approve</button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {tab === 'zoning' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 'var(--space-5)' }}>
          {/* Zoning Map */}
          <div className="card">
            <div className="card-header"><h3>Kaduna State Zoning Map</h3></div>
            <div className="card-body" style={{ padding: 0 }}>
              <div style={{
                height: 500, position: 'relative',
                background: 'linear-gradient(135deg, #F8FAFC 0%, #E2E8F0 100%)',
                borderRadius: '0 0 var(--radius-lg) var(--radius-lg)',
              }}>
                <svg width="100%" height="100%" viewBox="0 0 700 500">
                  {/* Zoning areas */}
                  <rect x="50" y="40" width="200" height="120" rx="6" fill="#22C55E" opacity="0.2" stroke="#22C55E" strokeWidth="1.5" />
                  <text x="150" y="105" textAnchor="middle" fontSize="11" fill="#22C55E" fontWeight="600">R1 — Low Density</text>

                  <rect x="270" y="40" width="180" height="120" rx="6" fill="#3B82F6" opacity="0.2" stroke="#3B82F6" strokeWidth="1.5" />
                  <text x="360" y="105" textAnchor="middle" fontSize="11" fill="#3B82F6" fontWeight="600">R2 — Medium Density</text>

                  <rect x="470" y="40" width="180" height="120" rx="6" fill="#8B5CF6" opacity="0.2" stroke="#8B5CF6" strokeWidth="1.5" />
                  <text x="560" y="105" textAnchor="middle" fontSize="11" fill="#8B5CF6" fontWeight="600">R3 — High Density</text>

                  <rect x="50" y="180" width="250" height="130" rx="6" fill="#F59E0B" opacity="0.2" stroke="#F59E0B" strokeWidth="1.5" />
                  <text x="175" y="250" textAnchor="middle" fontSize="11" fill="#F59E0B" fontWeight="600">C1 — Commercial</text>

                  <rect x="320" y="180" width="180" height="130" rx="6" fill="#EF4444" opacity="0.2" stroke="#EF4444" strokeWidth="1.5" />
                  <text x="410" y="250" textAnchor="middle" fontSize="11" fill="#EF4444" fontWeight="600">I1 — Industrial</text>

                  <rect x="520" y="180" width="130" height="130" rx="6" fill="#6366F1" opacity="0.2" stroke="#6366F1" strokeWidth="1.5" />
                  <text x="585" y="250" textAnchor="middle" fontSize="11" fill="#6366F1" fontWeight="600">G1 — Govt</text>

                  <rect x="50" y="330" width="300" height="130" rx="6" fill="#10B981" opacity="0.15" stroke="#10B981" strokeWidth="1.5" />
                  <text x="200" y="400" textAnchor="middle" fontSize="11" fill="#10B981" fontWeight="600">A1 — Agricultural</text>

                  <rect x="370" y="330" width="280" height="130" rx="6" fill="#14B8A6" opacity="0.15" stroke="#14B8A6" strokeWidth="1.5" />
                  <text x="510" y="400" textAnchor="middle" fontSize="11" fill="#14B8A6" fontWeight="600">OS — Open Space</text>

                  {/* Roads */}
                  <line x1="50" y1="170" x2="650" y2="170" stroke="#94A3B8" strokeWidth="3" strokeDasharray="6 3" />
                  <line x1="50" y1="320" x2="650" y2="320" stroke="#94A3B8" strokeWidth="3" strokeDasharray="6 3" />
                  <text x="350" y="168" textAnchor="middle" fontSize="8" fill="#94A3B8">INDEPENDENCE WAY</text>
                  <text x="350" y="318" textAnchor="middle" fontSize="8" fill="#94A3B8">KACHIA ROAD</text>
                </svg>
              </div>
            </div>
          </div>

          {/* Zoning Legend */}
          <div className="card" style={{ alignSelf: 'start', position: 'sticky', top: 80 }}>
            <div className="card-header"><h3>Zoning Districts</h3></div>
            <div className="card-body" style={{ padding: 0 }}>
              {zoningDistricts.map(zone => (
                <div key={zone.zone} style={{
                  display: 'flex', alignItems: 'center', gap: 'var(--space-3)',
                  padding: 'var(--space-3) var(--space-4)',
                  borderBottom: '1px solid var(--color-border-light)',
                }}>
                  <div style={{ width: 32, height: 24, borderRadius: 'var(--radius-sm)', background: `${zone.color}20`, border: `2px solid ${zone.color}`, flexShrink: 0 }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                      <span style={{ fontWeight: 'var(--font-weight-semibold)', fontSize: 'var(--font-size-sm)' }}>{zone.zone}</span>
                      <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)' }}>{zone.name}</span>
                    </div>
                    <div style={{ display: 'flex', gap: 'var(--space-3)', fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)', marginTop: 2 }}>
                      <span>Max {zone.maxFloors}F</span>
                      <span>{zone.maxCoverage} cover</span>
                      <span>Min {zone.minPlotSize}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { parcels, getCitizenById, getDocumentsByParcel, getStatusColor } from '../../data/mockData';
import { ArrowLeft, MapPin, Ruler, User, Calendar, Scissors, Merge, X } from 'lucide-react';

export default function ParcelDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const parcel = parcels.find(p => p.id === decodeURIComponent(id));
  const [showModal, setShowModal] = useState(null);

  if (!parcel) return <div className="empty-state"><h3>Parcel not found</h3></div>;

  const owner = getCitizenById(parcel.ownerId);
  const docs = getDocumentsByParcel(parcel.id);

  return (
    <div className="animate-in">
      <div className="page-header">
        <div className="page-header-row">
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)' }}>
            <button className="btn btn-ghost btn-icon" onClick={() => navigate('/cadastre')}><ArrowLeft size={18} /></button>
            <div>
              <h1>{parcel.id}</h1>
              <p>{parcel.address}</p>
            </div>
          </div>
          <div className="page-header-actions">
            <button className="btn btn-secondary" onClick={() => setShowModal('subdivide')}><Scissors size={16} /> Subdivide</button>
            <button className="btn btn-secondary" onClick={() => setShowModal('amalgamate')}><Merge size={16} /> Amalgamate</button>
          </div>
        </div>
      </div>

      <div className="detail-grid">
        <div>
          {/* Map Thumbnail */}
          <div className="card" style={{ marginBottom: 'var(--space-5)' }}>
            <div className="card-body" style={{ padding: 0 }}>
              <div style={{
                height: 280, background: 'linear-gradient(135deg, #E8F5F1 0%, #DBEAFE 100%)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative',
                borderRadius: 'var(--radius-lg)',
              }}>
                {/* SVG Parcel visualization */}
                <svg width="280" height="200" viewBox="0 0 280 200" fill="none">
                  <rect x="40" y="30" width="200" height="140" rx="4" fill="rgba(10,110,92,0.1)" stroke="#0A6E5C" strokeWidth="2" strokeDasharray="8 4" />
                  <rect x="60" y="50" width="160" height="100" rx="2" fill="rgba(10,110,92,0.15)" stroke="#0A6E5C" strokeWidth="2" />
                  <circle cx="60" cy="50" r="5" fill="#0A6E5C" />
                  <circle cx="220" cy="50" r="5" fill="#0A6E5C" />
                  <circle cx="220" cy="150" r="5" fill="#0A6E5C" />
                  <circle cx="60" cy="150" r="5" fill="#0A6E5C" />
                  <text x="140" y="105" textAnchor="middle" fontSize="12" fill="#0A6E5C" fontWeight="600">{parcel.id}</text>
                  <text x="140" y="120" textAnchor="middle" fontSize="10" fill="#64748B">{parcel.area} sqm</text>
                </svg>
                <div style={{ position: 'absolute', bottom: 12, right: 12, background: 'white', padding: '4px 8px', borderRadius: 'var(--radius-sm)', fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)', boxShadow: 'var(--shadow-sm)' }}>
                  {parcel.coordinates.lat.toFixed(4)}°N, {parcel.coordinates.lng.toFixed(4)}°E
                </div>
              </div>
            </div>
          </div>

          {/* Parcel Info */}
          <div className="card" style={{ marginBottom: 'var(--space-5)' }}>
            <div className="card-header">
              <h3>Parcel Information</h3>
              <span className={`badge ${getStatusColor(parcel.status)}`}><span className="badge-dot"></span>{parcel.status}</span>
            </div>
            <div className="card-body">
              <div className="info-grid">
                <div className="info-item"><label>Parcel ID</label><span>{parcel.id}</span></div>
                <div className="info-item"><label>LGA</label><span>{parcel.lga}</span></div>
                <div className="info-item"><label>District</label><span>{parcel.district}</span></div>
                <div className="info-item"><label>Area</label><span>{parcel.area.toLocaleString()} sqm</span></div>
                <div className="info-item"><label>Land Use</label><span>{parcel.landUse}</span></div>
                <div className="info-item"><label>Survey Plan No.</label><span>{parcel.surveyPlanNo || '—'}</span></div>
                <div className="info-item"><label>Date Registered</label><span>{parcel.dateRegistered || 'Pending'}</span></div>
                <div className="info-item"><label>Coordinates</label><span>{parcel.coordinates.lat.toFixed(4)}°N, {parcel.coordinates.lng.toFixed(4)}°E</span></div>
              </div>
            </div>
          </div>

          {/* Linked Documents */}
          {docs.length > 0 && (
            <div className="card">
              <div className="card-header"><h3>Linked Documents</h3></div>
              <div className="card-body" style={{ padding: 0 }}>
                {docs.map(doc => (
                  <div key={doc.id} style={{
                    display: 'flex', alignItems: 'center', gap: 'var(--space-3)',
                    padding: 'var(--space-3) var(--space-5)', borderBottom: '1px solid var(--color-border-light)',
                  }}>
                    <div className={`doc-card-icon ${doc.type.toLowerCase()}`} style={{ width: 32, height: 32, fontSize: 10 }}>{doc.type}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)' }}>{doc.title}</div>
                      <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)' }}>{doc.size} · {doc.uploadDate}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Column */}
        <div>
          {/* Owner */}
          {owner && (
            <div className="card" style={{ marginBottom: 'var(--space-5)' }}>
              <div className="card-header"><h3>Owner</h3></div>
              <div className="card-body">
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginBottom: 'var(--space-4)' }}>
                  <div style={{ width: 40, height: 40, borderRadius: 'var(--radius-full)', background: 'var(--color-primary)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600, fontSize: 'var(--font-size-sm)' }}>
                    {owner.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <div style={{ fontWeight: 'var(--font-weight-semibold)', fontSize: 'var(--font-size-sm)' }}>{owner.name}</div>
                    <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)' }}>{owner.phone}</div>
                  </div>
                </div>
                <div className="info-grid" style={{ gridTemplateColumns: '1fr' }}>
                  <div className="info-item"><label>NIN</label><span>{owner.nin}</span></div>
                  <div className="info-item"><label>Email</label><span>{owner.email}</span></div>
                  <div className="info-item"><label>Address</label><span>{owner.address}</span></div>
                </div>
              </div>
            </div>
          )}

          {/* Boundary History */}
          <div className="card">
            <div className="card-header"><h3>Boundary History</h3></div>
            <div className="card-body">
              <div className="timeline">
                {parcel.history.map((entry, i) => (
                  <div key={i} className="timeline-item">
                    <div className="timeline-dot" />
                    <div className="timeline-date">{entry.date}</div>
                    <div className="timeline-title">{entry.action}</div>
                    <div className="timeline-desc">By {entry.by} — {entry.details}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{showModal === 'subdivide' ? 'Subdivide Parcel' : 'Amalgamate Parcels'}</h2>
              <button className="modal-close" onClick={() => setShowModal(null)}><X size={18} /></button>
            </div>
            <div className="modal-body">
              {showModal === 'subdivide' ? (
                <>
                  <div className="form-group">
                    <label className="form-label">Source Parcel</label>
                    <input className="form-input" value={parcel.id} readOnly />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Number of Subdivisions</label>
                    <select className="form-select">
                      <option>2 plots</option>
                      <option>3 plots</option>
                      <option>4 plots</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Reason for Subdivision</label>
                    <textarea className="form-textarea" placeholder="Enter reason..." />
                  </div>
                </>
              ) : (
                <>
                  <div className="form-group">
                    <label className="form-label">Primary Parcel</label>
                    <input className="form-input" value={parcel.id} readOnly />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Adjacent Parcel to Merge</label>
                    <select className="form-select">
                      {parcels.filter(p => p.id !== parcel.id && p.lga === parcel.lga).map(p => (
                        <option key={p.id}>{p.id} — {p.address}</option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Justification</label>
                    <textarea className="form-textarea" placeholder="Enter justification..." />
                  </div>
                </>
              )}
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowModal(null)}>Cancel</button>
              <button className="btn btn-primary" onClick={() => setShowModal(null)}>
                {showModal === 'subdivide' ? 'Submit Subdivision' : 'Submit Amalgamation'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

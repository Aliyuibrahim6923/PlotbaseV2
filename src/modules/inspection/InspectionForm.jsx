import { useState } from 'react';
import { inspections, getParcelById } from '../../data/mockData';
import { Camera, MapPin, Wifi, WifiOff, Upload, Check, Navigation } from 'lucide-react';

export default function InspectionForm() {
  const [synced, setSynced] = useState(false);
  const inspection = inspections[0]; // Demo with first inspection
  const parcel = getParcelById(inspection.parcelId);

  return (
    <div className="animate-in">
      <div className="page-header">
        <div className="page-header-row">
          <div>
            <h1>Field Inspection</h1>
            <p>Mobile inspection interface — offline-capable</p>
          </div>
        </div>
      </div>

      <div className="mobile-frame animate-in animate-in-delay-1">
        <div className="mobile-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Navigation size={18} />
            <span style={{ fontWeight: 'var(--font-weight-semibold)' }}>PlotBase Inspector</span>
          </div>
          <div
            className={`sync-badge ${synced ? 'synced' : 'offline'}`}
            style={{ cursor: 'pointer' }}
            onClick={() => setSynced(!synced)}
          >
            {synced ? <><Wifi size={12} /> Synced</> : <><WifiOff size={12} /> Offline — will sync</>}
          </div>
        </div>

        <div className="mobile-body">
          {/* Inspection Info */}
          <div style={{ marginBottom: 'var(--space-4)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-2)' }}>
              <span className="badge blue"><span className="badge-dot"></span>Site Verification</span>
              <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)' }}>{inspection.id}</span>
            </div>
          </div>

          {/* GPS Display */}
          <div style={{
            background: 'var(--color-bg)', padding: 'var(--space-3)', borderRadius: 'var(--radius-md)',
            marginBottom: 'var(--space-4)', display: 'flex', alignItems: 'center', gap: 'var(--space-3)',
            border: '1px solid var(--color-border)',
          }}>
            <MapPin size={18} style={{ color: 'var(--color-primary)' }} />
            <div>
              <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)' }}>GPS Coordinates</div>
              <div style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', fontFamily: 'monospace' }}>
                Lat: {inspection.gps?.lat || '10.5264'}° N, Lng: {inspection.gps?.lng || '7.4383'}° E
              </div>
            </div>
            <span className="badge green" style={{ marginLeft: 'auto' }}>GPS ✓</span>
          </div>

          {/* Parcel Info */}
          <div className="form-group">
            <label className="form-label">Parcel</label>
            <input className="form-input" value={`${inspection.parcelId} — ${parcel?.address || ''}`} readOnly />
          </div>

          <div className="form-group">
            <label className="form-label">Inspection Type</label>
            <select className="form-select">
              <option>Site Verification</option>
              <option>Boundary Verification</option>
              <option>Dispute Investigation</option>
              <option>Lease Verification</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Findings</label>
            <textarea
              className="form-textarea"
              defaultValue="Plot is vacant and properly beaconed. No encroachment observed. Boundaries match survey plan."
              rows={3}
            />
          </div>

          {/* Photo Upload */}
          <div className="form-group">
            <label className="form-label">Photos ({inspection.photos} captured)</label>
            <div className="photo-upload-grid">
              {[1, 2, 3].map(i => (
                <div key={i} className="photo-upload-thumb" style={{
                  background: `linear-gradient(135deg, hsl(${i * 40 + 100}, 30%, 85%) 0%, hsl(${i * 40 + 120}, 25%, 80%) 100%)`,
                }}>
                  <Camera size={16} style={{ color: 'var(--color-text-muted)', opacity: 0.5 }} />
                </div>
              ))}
              <div className="photo-upload-thumb add">
                <Camera size={20} />
              </div>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Officer Recommendation</label>
            <select className="form-select">
              <option>Approved for Registration</option>
              <option>Requires Follow-Up</option>
              <option>Rejected — Encroachment Found</option>
              <option>Dispute — Requires Mediation</option>
            </select>
          </div>

          {/* Actions */}
          <div style={{ display: 'flex', gap: 'var(--space-3)', marginTop: 'var(--space-4)' }}>
            <button className="btn btn-secondary" style={{ flex: 1 }}>Save Draft</button>
            <button
              className="btn btn-primary"
              style={{ flex: 1 }}
              onClick={() => setSynced(true)}
            >
              {synced ? <><Check size={16} /> Submitted</> : <><Upload size={16} /> Submit</>}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

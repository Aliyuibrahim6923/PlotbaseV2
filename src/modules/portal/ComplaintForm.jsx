import { useState } from 'react';
import { complaints } from '../../data/mockData';
import { Send, Upload, MessageSquare } from 'lucide-react';

export default function ComplaintForm() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div style={{ maxWidth: 600, margin: '0 auto', padding: 'var(--space-8)' }}>
        <div className="card">
          <div className="card-body">
            <div className="success-screen">
              <div className="success-icon" style={{ background: 'var(--color-primary-lighter)', color: 'var(--color-primary)' }}><MessageSquare size={32} /></div>
              <h2>Complaint Submitted</h2>
              <p>Your complaint has been received and assigned reference number <strong>CMP-004</strong>. We will respond within 5 working days.</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 700, margin: '0 auto', padding: 'var(--space-8)' }}>
      <h1 style={{ fontSize: 'var(--font-size-2xl)', marginBottom: 'var(--space-2)' }}>Submit a Complaint</h1>
      <p style={{ color: 'var(--color-text-secondary)', marginBottom: 'var(--space-6)' }}>Report an issue or provide feedback about our services</p>

      <div className="card" style={{ marginBottom: 'var(--space-6)' }}>
        <div className="card-body">
          <div className="form-group"><label className="form-label">Subject</label><input className="form-input" placeholder="Brief description of your issue" /></div>
          <div className="form-group">
            <label className="form-label">Category</label>
            <select className="form-select">
              <option>Processing Time</option><option>Data Error</option><option>Billing</option><option>Staff Conduct</option><option>Technical Issue</option><option>Other</option>
            </select>
          </div>
          <div className="form-group"><label className="form-label">Application ID (optional)</label><input className="form-input" placeholder="e.g. APP-2026-001" /></div>
          <div className="form-group"><label className="form-label">Description</label><textarea className="form-textarea" rows={5} placeholder="Provide details about your complaint..." /></div>
          <div className="form-group">
            <label className="form-label">Attachment (optional)</label>
            <div style={{ border: '1px dashed var(--color-border)', borderRadius: 'var(--radius-md)', padding: 'var(--space-6)', textAlign: 'center' }}>
              <Upload size={24} style={{ color: 'var(--color-text-muted)', marginBottom: 8 }} />
              <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-muted)' }}>Click to upload or drag and drop</p>
            </div>
          </div>
          <button className="btn btn-primary" onClick={() => setSubmitted(true)}><Send size={16} /> Submit Complaint</button>
        </div>
      </div>

      {/* Previous Complaints */}
      <div className="card">
        <div className="card-header"><h3>Previous Complaints</h3></div>
        <div className="card-body" style={{ padding: 0 }}>
          {complaints.map(c => (
            <div key={c.id} style={{ padding: 'var(--space-4) var(--space-5)', borderBottom: '1px solid var(--color-border-light)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                <span style={{ fontWeight: 'var(--font-weight-semibold)', fontSize: 'var(--font-size-sm)' }}>{c.subject}</span>
                <span className={`badge ${c.status === 'Resolved' ? 'green' : c.status === 'Under Review' ? 'blue' : 'amber'}`}><span className="badge-dot"></span>{c.status}</span>
              </div>
              <p style={{ fontSize: 'var(--font-size-xs)' }}>{c.description}</p>
              <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)' }}>{c.dateSubmitted} · {c.category}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

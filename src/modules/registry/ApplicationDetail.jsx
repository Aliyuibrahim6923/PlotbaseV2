import { useParams, useNavigate } from 'react-router-dom';
import { applications, getCitizenById, getParcelById, workflowStages, getDocumentsByApplication, getInvoicesByApplication, formatCurrency } from '../../data/mockData';
import { ArrowLeft, Check, FileText, Award } from 'lucide-react';

export default function ApplicationDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const app = applications.find(a => a.id === id);

  if (!app) return <div className="empty-state"><h3>Application not found</h3></div>;

  const citizen = getCitizenById(app.applicantId);
  const parcel = getParcelById(app.parcelId);
  const docs = getDocumentsByApplication(app.id);
  const invoicesList = getInvoicesByApplication(app.id);

  return (
    <div className="animate-in">
      <div className="page-header">
        <div className="page-header-row">
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)' }}>
            <button className="btn btn-ghost btn-icon" onClick={() => navigate('/registry')}><ArrowLeft size={18} /></button>
            <div>
              <h1>{app.id}</h1>
              <p>{app.type} — {citizen?.name}</p>
            </div>
          </div>
          <div className="page-header-actions">
            {app.currentStage >= 9 && (
              <button className="btn btn-primary" onClick={() => navigate(`/registry/${app.id}/certificate`)}>
                <Award size={16} /> View Certificate
              </button>
            )}
            {app.currentStage < 9 && (
              <>
                <button className="btn btn-secondary">Return for Correction</button>
                <button className="btn btn-primary"><Check size={16} /> Approve & Forward</button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Workflow Stepper */}
      <div className="card" style={{ marginBottom: 'var(--space-6)' }}>
        <div className="card-body">
          <div className="stepper">
            {workflowStages.map((stage, i) => (
              <div key={i} className="stepper-step">
                {i < workflowStages.length - 1 && (
                  <div className={`stepper-connector ${i < app.currentStage ? 'completed' : ''}`} />
                )}
                <div className={`stepper-dot ${i < app.currentStage ? 'completed' : i === app.currentStage ? 'active' : ''}`}>
                  {i < app.currentStage ? <Check size={14} /> : i + 1}
                </div>
                <div className={`stepper-label ${i === app.currentStage ? 'active' : i < app.currentStage ? 'completed' : ''}`}>
                  {stage}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="detail-grid">
        <div>
          {/* Applicant Info */}
          <div className="card" style={{ marginBottom: 'var(--space-5)' }}>
            <div className="card-header"><h3>Applicant Information</h3></div>
            <div className="card-body">
              <div className="info-grid">
                <div className="info-item"><label>Name</label><span>{citizen?.name}</span></div>
                <div className="info-item"><label>NIN</label><span>{citizen?.nin}</span></div>
                <div className="info-item"><label>Phone</label><span>{citizen?.phone}</span></div>
                <div className="info-item"><label>Email</label><span>{citizen?.email}</span></div>
                <div className="info-item"><label>Occupation</label><span>{citizen?.occupation}</span></div>
                <div className="info-item"><label>Address</label><span>{citizen?.address}</span></div>
              </div>
            </div>
          </div>

          {/* Parcel Info */}
          {parcel && (
            <div className="card" style={{ marginBottom: 'var(--space-5)' }}>
              <div className="card-header"><h3>Parcel Details</h3></div>
              <div className="card-body">
                <div className="info-grid">
                  <div className="info-item"><label>Parcel ID</label><span style={{ color: 'var(--color-primary)', cursor: 'pointer' }} onClick={() => navigate(`/cadastre/${encodeURIComponent(parcel.id)}`)}>{parcel.id}</span></div>
                  <div className="info-item"><label>Address</label><span>{parcel.address}</span></div>
                  <div className="info-item"><label>LGA</label><span>{parcel.lga}</span></div>
                  <div className="info-item"><label>Area</label><span>{parcel.area.toLocaleString()} sqm</span></div>
                  <div className="info-item"><label>Land Use</label><span>{parcel.landUse}</span></div>
                  <div className="info-item"><label>Survey Plan</label><span>{parcel.surveyPlanNo || '—'}</span></div>
                </div>
              </div>
            </div>
          )}

          {/* Linked Documents */}
          {docs.length > 0 && (
            <div className="card" style={{ marginBottom: 'var(--space-5)' }}>
              <div className="card-header"><h3>Documents ({docs.length})</h3></div>
              <div className="card-body" style={{ padding: 0 }}>
                {docs.map(doc => (
                  <div key={doc.id} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', padding: 'var(--space-3) var(--space-5)', borderBottom: '1px solid var(--color-border-light)' }}>
                    <div className={`doc-card-icon ${doc.type.toLowerCase()}`} style={{ width: 28, height: 28, fontSize: 9 }}>{doc.type}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)' }}>{doc.title}</div>
                    </div>
                    <span className="text-xs text-muted">{doc.size}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Invoices */}
          {invoicesList.length > 0 && (
            <div className="card">
              <div className="card-header"><h3>Invoices</h3></div>
              <div className="card-body" style={{ padding: 0 }}>
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Invoice</th>
                      <th>Type</th>
                      <th style={{ textAlign: 'right' }}>Amount</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {invoicesList.map(inv => (
                      <tr key={inv.id} className="clickable" onClick={() => navigate(`/invoices/${inv.id}`)}>
                        <td><span style={{ fontWeight: 'var(--font-weight-medium)' }}>{inv.id}</span></td>
                        <td>{inv.type}</td>
                        <td style={{ textAlign: 'right' }}>{formatCurrency(inv.amount)}</td>
                        <td><span className={`badge ${inv.status === 'Paid' ? 'green' : inv.status === 'Overdue' ? 'red' : 'amber'}`}><span className="badge-dot"></span>{inv.status}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        {/* Right Column — Stage History */}
        <div>
          <div className="card">
            <div className="card-header">
              <h3>Processing Timeline</h3>
            </div>
            <div className="card-body">
              <div className="timeline">
                {[...app.stageHistory].reverse().map((entry, i) => (
                  <div key={i} className="timeline-item">
                    <div className="timeline-dot" style={{ background: i === 0 ? 'var(--color-primary)' : 'var(--color-border)' }} />
                    <div className="timeline-date">{entry.date}</div>
                    <div className="timeline-title">{workflowStages[entry.stage]}</div>
                    <div className="timeline-desc">
                      {entry.officer} — {entry.notes}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Application Meta */}
          <div className="card" style={{ marginTop: 'var(--space-5)' }}>
            <div className="card-header"><h3>Application Details</h3></div>
            <div className="card-body">
              <div className="info-grid" style={{ gridTemplateColumns: '1fr' }}>
                <div className="info-item"><label>Application Type</label><span>{app.type}</span></div>
                <div className="info-item"><label>Date Submitted</label><span>{app.dateSubmitted}</span></div>
                <div className="info-item"><label>Assigned Officer</label><span>{app.assignedOfficer || 'Unassigned'}</span></div>
                <div className="info-item"><label>Priority</label><span className={`badge ${app.priority === 'High' ? 'red' : app.priority === 'Low' ? 'gray' : 'amber'}`}>{app.priority}</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

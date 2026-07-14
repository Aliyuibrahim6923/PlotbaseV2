import { useState } from 'react';
import { regularizations } from '../../data/extendedMockData';
import { getCitizenById, formatCurrency } from '../../data/mockData';
import { Search, FileCheck, Check, Clock, X as XIcon, AlertTriangle, ArrowRight, Eye } from 'lucide-react';

const statusColors = { 'Under Review': 'blue', 'Approved': 'green', 'Pending Inspection': 'amber', 'Rejected': 'red' };

export default function RegularizationPage() {
  const [selected, setSelected] = useState(null);
  const [filterStatus, setFilterStatus] = useState('All');

  const filtered = regularizations.filter(r => filterStatus === 'All' || r.status === filterStatus);

  const kpis = [
    { label: 'Total Applications', value: regularizations.length, icon: FileCheck, color: 'blue' },
    { label: 'Under Review', value: regularizations.filter(r => r.status === 'Under Review').length, icon: Clock, color: 'amber' },
    { label: 'Approved', value: regularizations.filter(r => r.status === 'Approved').length, icon: Check, color: 'green' },
    { label: 'Rejected', value: regularizations.filter(r => r.status === 'Rejected').length, icon: XIcon, color: 'red' },
  ];

  return (
    <div className="animate-in">
      <div className="page-header">
        <div className="page-header-row">
          <div>
            <h1>Land Regularization</h1>
            <p>Formalize informal settlements, inherited land, and unauthorized developments</p>
          </div>
        </div>
      </div>

      {/* KPIs */}
      <div className="kpi-grid" style={{ marginBottom: 'var(--space-6)' }}>
        {kpis.map((kpi, i) => (
          <div key={i} className={`kpi-card animate-in animate-in-delay-${i + 1}`}>
            <div className={`kpi-icon ${kpi.color}`}><kpi.icon size={20} /></div>
            <div className="kpi-content">
              <div className="kpi-label">{kpi.label}</div>
              <div className="kpi-value">{kpi.value}</div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: selected ? '1fr 420px' : '1fr', gap: 'var(--space-5)' }}>
        {/* Table */}
        <div className="data-table-wrapper">
          <div className="data-table-toolbar">
            <div className="data-table-toolbar-left">
              <div className="search-input-wrapper"><Search /><input className="form-input" placeholder="Search regularization applications..." /></div>
            </div>
            <div className="data-table-toolbar-right">
              <select className="form-select" value={filterStatus} onChange={e => setFilterStatus(e.target.value)} style={{ width: 160 }}>
                <option>All</option><option>Under Review</option><option>Approved</option><option>Pending Inspection</option><option>Rejected</option>
              </select>
            </div>
          </div>

          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th><th>Applicant</th><th>Type</th><th>Address</th><th>Area</th><th>Status</th><th></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(reg => {
                const citizen = getCitizenById(reg.applicantId);
                return (
                  <tr key={reg.id} className={`clickable ${selected?.id === reg.id ? 'active-row' : ''}`} onClick={() => setSelected(reg)}>
                    <td><span style={{ fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-primary)' }}>{reg.id}</span></td>
                    <td>{citizen?.name || '—'}</td>
                    <td><span className="badge gray">{reg.type}</span></td>
                    <td style={{ maxWidth: 200 }}><span className="truncate" style={{ display: 'block' }}>{reg.address}</span></td>
                    <td>{reg.area.toLocaleString()} sqm</td>
                    <td><span className={`badge ${statusColors[reg.status]}`}><span className="badge-dot"></span>{reg.status}</span></td>
                    <td><Eye size={14} style={{ color: 'var(--color-text-muted)' }} /></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Detail Slide Panel */}
        {selected && (
          <div className="card animate-in" style={{ alignSelf: 'start', position: 'sticky', top: 80 }}>
            <div className="card-header">
              <h3>{selected.id}</h3>
              <button className="modal-close" onClick={() => setSelected(null)}><XIcon size={16} /></button>
            </div>
            <div className="card-body">
              <span className={`badge ${statusColors[selected.status]}`} style={{ marginBottom: 'var(--space-4)', display: 'inline-flex' }}>
                <span className="badge-dot"></span>{selected.status}
              </span>

              <div className="info-grid" style={{ gridTemplateColumns: '1fr', marginBottom: 'var(--space-5)' }}>
                <div className="info-item"><label>Applicant</label><span>{getCitizenById(selected.applicantId)?.name}</span></div>
                <div className="info-item"><label>Type</label><span>{selected.type}</span></div>
                <div className="info-item"><label>Address</label><span>{selected.address}</span></div>
                <div className="info-item"><label>Area</label><span>{selected.area.toLocaleString()} sqm</span></div>
                <div className="info-item"><label>Occupied Since</label><span>{selected.occupationDate}</span></div>
                <div className="info-item"><label>Assigned Officer</label><span>{selected.assignedOfficer}</span></div>
              </div>

              {/* Regularization Workflow */}
              <h4 style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', marginBottom: 'var(--space-3)' }}>Processing Stages</h4>
              <div className="timeline" style={{ marginBottom: 'var(--space-5)' }}>
                {selected.stages.map((stage, i) => (
                  <div key={i} className="timeline-item">
                    <div className="timeline-dot" style={{
                      background: i < selected.currentStage ? 'var(--color-green)' : i === selected.currentStage ? 'var(--color-primary)' : 'var(--color-border)',
                      boxShadow: i === selected.currentStage ? '0 0 0 3px var(--color-primary-lighter)' : 'none',
                    }} />
                    <div className={`timeline-title ${i === selected.currentStage ? '' : ''}`} style={{
                      fontWeight: i === selected.currentStage ? 'var(--font-weight-semibold)' : 'var(--font-weight-normal)',
                      color: i <= selected.currentStage ? 'var(--color-text)' : 'var(--color-text-muted)',
                    }}>
                      {stage}
                    </div>
                  </div>
                ))}
              </div>

              {/* Evidence */}
              <h4 style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', marginBottom: 'var(--space-2)' }}>Supporting Evidence</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-1)', marginBottom: 'var(--space-4)' }}>
                {selected.evidence.map((ev, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 'var(--font-size-sm)', padding: 'var(--space-2)', background: 'var(--color-bg)', borderRadius: 'var(--radius-sm)' }}>
                    <Check size={12} style={{ color: 'var(--color-green)' }} /> {ev}
                  </div>
                ))}
              </div>

              {/* Notes */}
              <h4 style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', marginBottom: 'var(--space-2)' }}>Officer Notes</h4>
              <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', background: 'var(--color-bg)', padding: 'var(--space-3)', borderRadius: 'var(--radius-md)', lineHeight: 1.6 }}>{selected.notes}</p>

              {selected.status !== 'Approved' && selected.status !== 'Rejected' && (
                <div style={{ display: 'flex', gap: 'var(--space-2)', marginTop: 'var(--space-5)' }}>
                  <button className="btn btn-secondary" style={{ flex: 1 }}>Return</button>
                  <button className="btn btn-primary" style={{ flex: 1 }}><Check size={14} /> Advance</button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

import { useState } from 'react';
import { sectionalTitles } from '../../data/extendedMockData';
import { Building2, ChevronDown, ChevronRight, Check, X, Eye, FileText, Layers } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const statusColors = { 'Titled': 'green', 'Processing': 'blue', 'Available': 'gray' };
const COLORS = { 'Titled': '#0A6E5C', 'Processing': '#2563EB', 'Available': '#94A3B8' };

export default function SectionalTitlesPage() {
  const [selectedEstate, setSelectedEstate] = useState(sectionalTitles[0]);
  const [selectedSection, setSelectedSection] = useState(null);

  const unitTypeData = Object.entries(selectedEstate.unitTypes).map(([type, count]) => ({ type, count }));

  const sectionedPercent = Math.round((selectedEstate.sectioned / selectedEstate.totalUnits) * 100);

  return (
    <div className="animate-in">
      <div className="page-header">
        <div className="page-header-row">
          <div>
            <h1>Sectional Titles</h1>
            <p>Section a single C of O estate into individual owner titles</p>
          </div>
        </div>
      </div>

      {/* Estate Cards */}
      <div style={{ display: 'flex', gap: 'var(--space-4)', marginBottom: 'var(--space-6)' }}>
        {sectionalTitles.map(estate => (
          <div
            key={estate.id}
            className="card"
            style={{
              flex: 1, cursor: 'pointer',
              borderColor: selectedEstate.id === estate.id ? 'var(--color-primary)' : 'var(--color-border)',
              borderWidth: selectedEstate.id === estate.id ? 2 : 1,
            }}
            onClick={() => { setSelectedEstate(estate); setSelectedSection(null); }}
          >
            <div className="card-body" style={{ padding: 'var(--space-4)' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-3)' }}>
                <div style={{ width: 44, height: 44, borderRadius: 'var(--radius-lg)', background: selectedEstate.id === estate.id ? 'var(--color-primary)' : 'var(--color-bg)', color: selectedEstate.id === estate.id ? '#fff' : 'var(--color-text-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Building2 size={22} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 'var(--font-weight-semibold)' }}>{estate.estateName}</div>
                  <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)', marginBottom: 'var(--space-2)' }}>{estate.lga} · {estate.totalUnits} units</div>
                  <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)', marginBottom: 'var(--space-3)' }}>
                    Parent C of O: <span className="mono">{estate.parentCofO}</span>
                  </div>
                  {/* Progress bar */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{ flex: 1, height: 6, background: 'var(--color-bg)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
                      <div style={{ width: `${(estate.sectioned / estate.totalUnits) * 100}%`, height: '100%', background: 'var(--color-primary)', borderRadius: 'var(--radius-full)', transition: 'width 0.6s ease' }} />
                    </div>
                    <span style={{ fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-semibold)' }}>
                      {estate.sectioned}/{estate.totalUnits}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 'var(--space-5)' }}>
        {/* Sections Table */}
        <div>
          <div className="card">
            <div className="card-header">
              <h3><Layers size={16} style={{ marginRight: 6, verticalAlign: -2 }} />Sectional Units — {selectedEstate.estateName}</h3>
              <span className="badge green">{sectionedPercent}% Sectioned</span>
            </div>
            <div className="card-body" style={{ padding: 0 }}>
              <table className="data-table">
                <thead>
                  <tr><th>Unit</th><th>Type</th><th>Area</th><th>Owner</th><th>Section Title</th><th>Status</th></tr>
                </thead>
                <tbody>
                  {selectedEstate.sections.map((section, i) => (
                    <tr key={i} className="clickable" onClick={() => setSelectedSection(section)}>
                      <td><span style={{ fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-primary)' }}>{section.unit}</span></td>
                      <td><span className="badge gray">{section.type}</span></td>
                      <td>{section.area}</td>
                      <td>{section.owner || <span style={{ color: 'var(--color-text-muted)', fontStyle: 'italic' }}>Unallocated</span>}</td>
                      <td><span className="mono text-xs">{section.sectionTitle || '—'}</span></td>
                      <td><span className={`badge ${statusColors[section.status]}`}><span className="badge-dot"></span>{section.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Panel */}
        <div>
          {/* Estate Info */}
          <div className="card" style={{ marginBottom: 'var(--space-5)' }}>
            <div className="card-header"><h3>Estate Details</h3></div>
            <div className="card-body">
              <div className="info-grid" style={{ gridTemplateColumns: '1fr' }}>
                <div className="info-item"><label>Estate Name</label><span>{selectedEstate.estateName}</span></div>
                <div className="info-item"><label>Parent C of O</label><span className="mono">{selectedEstate.parentCofO}</span></div>
                <div className="info-item"><label>Parent Owner</label><span>{selectedEstate.parentOwner}</span></div>
                <div className="info-item"><label>Address</label><span>{selectedEstate.address}</span></div>
                <div className="info-item"><label>Status</label><span className="badge green"><span className="badge-dot"></span>{selectedEstate.status}</span></div>
              </div>
            </div>
          </div>

          {/* Unit Mix Chart */}
          <div className="card">
            <div className="card-header"><h3>Unit Mix</h3></div>
            <div className="card-body">
              <ResponsiveContainer width="100%" height={180}>
                <BarChart data={unitTypeData} layout="vertical" margin={{ left: 10 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E2E8F0" />
                  <XAxis type="number" allowDecimals={false} />
                  <YAxis type="category" dataKey="type" width={100} tick={{ fontSize: 11 }} />
                  <Tooltip contentStyle={{ borderRadius: 8, border: '1px solid #E2E8F0' }} />
                  <Bar dataKey="count" fill="#0A6E5C" radius={[0, 4, 4, 0]} barSize={14} />
                </BarChart>
              </ResponsiveContainer>

              <div style={{ marginTop: 'var(--space-4)', display: 'flex', gap: 'var(--space-3)', justifyContent: 'center' }}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 'var(--font-size-xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-primary)' }}>{selectedEstate.sectioned}</div>
                  <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)' }}>Sectioned</div>
                </div>
                <div style={{ width: 1, background: 'var(--color-border)' }} />
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 'var(--font-size-xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-amber)' }}>{selectedEstate.pending}</div>
                  <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)' }}>Pending</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Section Detail Modal */}
      {selectedSection && (
        <div className="modal-overlay" onClick={() => setSelectedSection(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{selectedSection.unit}</h2>
              <button className="modal-close" onClick={() => setSelectedSection(null)}><X size={18} /></button>
            </div>
            <div className="modal-body">
              <div className="info-grid">
                <div className="info-item"><label>Unit</label><span>{selectedSection.unit}</span></div>
                <div className="info-item"><label>Type</label><span>{selectedSection.type}</span></div>
                <div className="info-item"><label>Area</label><span>{selectedSection.area}</span></div>
                <div className="info-item"><label>Owner</label><span>{selectedSection.owner || 'Unallocated'}</span></div>
                <div className="info-item"><label>Section Title</label><span className="mono">{selectedSection.sectionTitle || 'Not yet issued'}</span></div>
                <div className="info-item"><label>Status</label><span className={`badge ${statusColors[selectedSection.status]}`}><span className="badge-dot"></span>{selectedSection.status}</span></div>
                <div className="info-item"><label>Parent C of O</label><span className="mono">{selectedEstate.parentCofO}</span></div>
                <div className="info-item"><label>Estate</label><span>{selectedEstate.estateName}</span></div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setSelectedSection(null)}>Close</button>
              {selectedSection.status === 'Processing' && <button className="btn btn-primary"><FileText size={14} /> Issue Section Title</button>}
              {selectedSection.status === 'Available' && <button className="btn btn-primary"><Check size={14} /> Assign Owner</button>}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

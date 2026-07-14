import { useState } from 'react';
import { allocations } from '../../data/extendedMockData';
import { formatCurrency } from '../../data/mockData';
import { Landmark, Search, Plus, Check, Clock, X, Eye, FileText, Users, Building } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const statusColors = { 'Allocated': 'green', 'Title Processing': 'blue', 'Pending Payment': 'amber', 'Gazetted': 'green' };

export default function AllocationsPage() {
  const [selectedScheme, setSelectedScheme] = useState(allocations[0]);
  const [showBeneficiary, setShowBeneficiary] = useState(null);

  const chartData = allocations.map(a => ({
    name: a.type.split(' ').slice(0, 2).join(' '),
    total: a.totalPlots,
    allocated: a.allocated,
    available: a.available,
  }));

  return (
    <div className="animate-in">
      <div className="page-header">
        <div className="page-header-row">
          <div>
            <h1>Government Allocations</h1>
            <p>Direct government land allocation schemes — housing, industrial, and institutional</p>
          </div>
          <button className="btn btn-primary"><Plus size={16} /> New Allocation Scheme</button>
        </div>
      </div>

      {/* Summary Chart + KPIs */}
      <div className="grid-2" style={{ marginBottom: 'var(--space-6)' }}>
        <div className="card">
          <div className="card-header"><h3>Allocation Overview</h3></div>
          <div className="card-body">
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis allowDecimals={false} />
                <Tooltip contentStyle={{ borderRadius: 8, border: '1px solid #E2E8F0' }} />
                <Bar dataKey="allocated" fill="#0A6E5C" stackId="a" radius={[0, 0, 0, 0]} name="Allocated" />
                <Bar dataKey="available" fill="#94A3B8" stackId="a" radius={[4, 4, 0, 0]} name="Available" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
          {allocations.map(scheme => (
            <div
              key={scheme.id}
              className="card"
              style={{
                cursor: 'pointer',
                borderColor: selectedScheme.id === scheme.id ? 'var(--color-primary)' : 'var(--color-border)',
                borderWidth: selectedScheme.id === scheme.id ? 2 : 1,
                background: selectedScheme.id === scheme.id ? 'var(--color-primary-lighter)' : 'var(--color-surface)',
              }}
              onClick={() => setSelectedScheme(scheme)}
            >
              <div className="card-body" style={{ padding: 'var(--space-3) var(--space-4)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                  <div style={{ width: 36, height: 36, borderRadius: 'var(--radius-md)', background: selectedScheme.id === scheme.id ? 'var(--color-primary)' : 'var(--color-bg)', color: selectedScheme.id === scheme.id ? '#fff' : 'var(--color-text-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {scheme.type.includes('Housing') ? <Building size={18} /> : scheme.type.includes('Industrial') ? <Landmark size={18} /> : <Landmark size={18} />}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 'var(--font-weight-semibold)', fontSize: 'var(--font-size-sm)' }}>{scheme.type}</div>
                    <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)' }}>
                      {scheme.allocated}/{scheme.totalPlots} allocated · {scheme.lga}
                    </div>
                  </div>
                  <span className={`badge ${scheme.status === 'Completed' ? 'green' : 'blue'}`} style={{ flexShrink: 0 }}>
                    <span className="badge-dot"></span>{scheme.status}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Selected Scheme Detail */}
      <div className="card">
        <div className="card-header">
          <div>
            <h3>{selectedScheme.type}</h3>
            <span className="text-xs text-secondary">{selectedScheme.description}</span>
          </div>
          <span className="badge gray">{selectedScheme.id}</span>
        </div>
        <div className="card-body">
          <div className="info-grid" style={{ marginBottom: 'var(--space-5)' }}>
            <div className="info-item"><label>Location</label><span>{selectedScheme.location}</span></div>
            <div className="info-item"><label>LGA</label><span>{selectedScheme.lga}</span></div>
            <div className="info-item"><label>Plot Size</label><span>{selectedScheme.plotSize}</span></div>
            <div className="info-item"><label>Land Use</label><span>{selectedScheme.landUse}</span></div>
            <div className="info-item"><label>Approved By</label><span>{selectedScheme.approvedBy}</span></div>
            <div className="info-item"><label>Approval Date</label><span>{selectedScheme.approvalDate}</span></div>
          </div>

          {/* Progress */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginBottom: 'var(--space-5)' }}>
            <div style={{ flex: 1, height: 8, background: 'var(--color-bg)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
              <div style={{ width: `${(selectedScheme.allocated / selectedScheme.totalPlots) * 100}%`, height: '100%', background: 'var(--color-primary)', borderRadius: 'var(--radius-full)', transition: 'width 0.6s ease' }} />
            </div>
            <span style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', whiteSpace: 'nowrap' }}>
              {selectedScheme.allocated}/{selectedScheme.totalPlots} ({Math.round((selectedScheme.allocated / selectedScheme.totalPlots) * 100)}%)
            </span>
          </div>

          {/* Beneficiaries */}
          <h4 style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', marginBottom: 'var(--space-3)' }}>
            <Users size={14} style={{ marginRight: 6, verticalAlign: -2 }} />Beneficiaries
          </h4>
          <table className="data-table">
            <thead>
              <tr><th>Name</th><th>Ministry / Org</th><th>Plot No.</th><th>Date</th><th>Status</th></tr>
            </thead>
            <tbody>
              {selectedScheme.beneficiaries.map((b, i) => (
                <tr key={i}>
                  <td style={{ fontWeight: 'var(--font-weight-medium)' }}>{b.name}</td>
                  <td>{b.ministry}</td>
                  <td><span className="mono text-sm">{b.plotNo}</span></td>
                  <td>{b.date}</td>
                  <td><span className={`badge ${statusColors[b.status] || 'gray'}`}><span className="badge-dot"></span>{b.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { formatCurrency, executiveKPIs, revenueSummary } from '../../data/mockData';
import { FileBarChart, Download, Calendar, FileText, DollarSign, Map, Shield } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const reportTypes = [
  { id: 'revenue', label: 'Revenue Summary', icon: DollarSign, desc: 'Total collections, outstanding, and breakdowns by type' },
  { id: 'registry', label: 'Registry Activity', icon: FileText, desc: 'Applications processed, approval times, and bottlenecks' },
  { id: 'survey', label: 'Survey Report', icon: Map, desc: 'Parcel registrations, inspections, and boundary changes' },
  { id: 'compliance', label: 'Compliance Audit', icon: Shield, desc: 'SLA compliance, audit trail summary, and violations' },
];

export default function ReportBuilder() {
  const [selectedType, setSelectedType] = useState('revenue');
  const [dateRange, setDateRange] = useState('last-6-months');
  const [format, setFormat] = useState('PDF');
  const [generated, setGenerated] = useState(false);

  return (
    <div className="animate-in">
      <div className="page-header">
        <h1>Report Builder</h1>
        <p>Generate and export custom reports</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-5)' }}>
        {/* Config */}
        <div>
          <div className="card" style={{ marginBottom: 'var(--space-5)' }}>
            <div className="card-header"><h3>Report Configuration</h3></div>
            <div className="card-body">
              <div className="form-group">
                <label className="form-label">Report Type</label>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                  {reportTypes.map(rt => (
                    <label key={rt.id} style={{
                      display: 'flex', alignItems: 'center', gap: 'var(--space-3)', padding: 'var(--space-3)',
                      border: `2px solid ${selectedType === rt.id ? 'var(--color-primary)' : 'var(--color-border)'}`,
                      borderRadius: 'var(--radius-md)', cursor: 'pointer',
                      background: selectedType === rt.id ? 'var(--color-primary-lighter)' : 'transparent',
                    }}>
                      <input type="radio" name="reportType" checked={selectedType === rt.id} onChange={() => { setSelectedType(rt.id); setGenerated(false); }} />
                      <rt.icon size={18} style={{ color: selectedType === rt.id ? 'var(--color-primary)' : 'var(--color-text-muted)' }} />
                      <div>
                        <div style={{ fontWeight: 'var(--font-weight-semibold)', fontSize: 'var(--font-size-sm)' }}>{rt.label}</div>
                        <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)' }}>{rt.desc}</div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Date Range</label>
                <select className="form-select" value={dateRange} onChange={e => setDateRange(e.target.value)}>
                  <option value="last-30-days">Last 30 Days</option>
                  <option value="last-3-months">Last 3 Months</option>
                  <option value="last-6-months">Last 6 Months</option>
                  <option value="ytd">Year to Date</option>
                  <option value="custom">Custom Range</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Export Format</label>
                <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
                  {['PDF', 'Excel', 'CSV'].map(f => (
                    <button key={f} className={`btn ${format === f ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setFormat(f)}>
                      {f}
                    </button>
                  ))}
                </div>
              </div>

              <button className="btn btn-primary" style={{ width: '100%' }} onClick={() => setGenerated(true)}>
                <FileBarChart size={16} /> Generate Report
              </button>
            </div>
          </div>
        </div>

        {/* Preview */}
        <div>
          <div className="card" style={{ minHeight: 500 }}>
            <div className="card-header">
              <h3>Report Preview</h3>
              {generated && <button className="btn btn-secondary btn-sm"><Download size={14} /> Download {format}</button>}
            </div>
            <div className="card-body">
              {!generated ? (
                <div className="empty-state">
                  <FileBarChart size={48} style={{ opacity: 0.3 }} />
                  <h3>Configure and Generate</h3>
                  <p style={{ fontSize: 'var(--font-size-sm)' }}>Select report type, date range, and format, then click Generate</p>
                </div>
              ) : (
                <div className="animate-in">
                  <div style={{ textAlign: 'center', marginBottom: 'var(--space-5)', paddingBottom: 'var(--space-4)', borderBottom: '1px solid var(--color-border-light)' }}>
                    <h2 style={{ fontSize: 'var(--font-size-lg)' }}>{reportTypes.find(r => r.id === selectedType)?.label}</h2>
                    <p style={{ fontSize: 'var(--font-size-xs)' }}>Kaduna State · Generated July 14, 2026</p>
                  </div>

                  {selectedType === 'revenue' && (
                    <>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-3)', marginBottom: 'var(--space-5)' }}>
                        {[
                          { label: 'Collected', value: formatCurrency(revenueSummary.totalCollected) },
                          { label: 'Outstanding', value: formatCurrency(revenueSummary.outstanding) },
                          { label: 'Overdue', value: formatCurrency(revenueSummary.overdue) },
                        ].map((item, i) => (
                          <div key={i} style={{ textAlign: 'center', padding: 'var(--space-3)', background: 'var(--color-bg)', borderRadius: 'var(--radius-md)' }}>
                            <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)' }}>{item.label}</div>
                            <div style={{ fontSize: 'var(--font-size-md)', fontWeight: 'var(--font-weight-bold)' }}>{item.value}</div>
                          </div>
                        ))}
                      </div>
                      <ResponsiveContainer width="100%" height={200}>
                        <BarChart data={revenueSummary.monthlyTrend}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                          <XAxis dataKey="month" />
                          <YAxis tickFormatter={v => `₦${(v/1000).toFixed(0)}k`} />
                          <Tooltip formatter={v => formatCurrency(v)} />
                          <Bar dataKey="collected" fill="#0A6E5C" radius={[4,4,0,0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </>
                  )}

                  {selectedType === 'registry' && (
                    <>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-3)', marginBottom: 'var(--space-5)' }}>
                        {[
                          { label: 'Total Applications', value: '58' },
                          { label: 'Completed', value: '34' },
                          { label: 'Avg. Days', value: '42' },
                        ].map((item, i) => (
                          <div key={i} style={{ textAlign: 'center', padding: 'var(--space-3)', background: 'var(--color-bg)', borderRadius: 'var(--radius-md)' }}>
                            <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)' }}>{item.label}</div>
                            <div style={{ fontSize: 'var(--font-size-md)', fontWeight: 'var(--font-weight-bold)' }}>{item.value}</div>
                          </div>
                        ))}
                      </div>
                      <ResponsiveContainer width="100%" height={200}>
                        <BarChart data={executiveKPIs.monthlyApplications}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                          <XAxis dataKey="month" />
                          <YAxis allowDecimals={false} />
                          <Tooltip />
                          <Bar dataKey="count" fill="#2563EB" radius={[4,4,0,0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </>
                  )}

                  {(selectedType === 'survey' || selectedType === 'compliance') && (
                    <table className="data-table">
                      <thead><tr><th>Metric</th><th style={{ textAlign: 'right' }}>Value</th></tr></thead>
                      <tbody>
                        {(selectedType === 'survey' ? [
                          ['Parcels Registered', '12'], ['Inspections Completed', '5'], ['Boundary Changes', '3'], ['Pending Surveys', '2'], ['Avg. Survey Time', '8 days'],
                        ] : [
                          ['SLA Compliance', '87%'], ['Audit Entries', '20'], ['Policy Violations', '0'], ['Overdue Actions', '3'], ['System Uptime', '99.8%'],
                        ]).map(([metric, value], i) => (
                          <tr key={i}><td>{metric}</td><td style={{ textAlign: 'right', fontWeight: 'var(--font-weight-semibold)' }}>{value}</td></tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

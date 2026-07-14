import { executiveKPIs, formatCurrency } from '../../data/mockData';
import { DollarSign, FileText, Clock, Map, TrendingUp, TrendingDown } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, Legend } from 'recharts';

export default function ExecutiveDashboard() {
  const kpis = [
    { label: 'Revenue This Month', value: formatCurrency(executiveKPIs.revenueThisMonth), trend: executiveKPIs.revenueTrend, icon: DollarSign, color: 'green' },
    { label: 'Applications This Month', value: executiveKPIs.applicationsThisMonth, trend: executiveKPIs.applicationsTrend, icon: FileText, color: 'blue' },
    { label: 'Avg. Approval Time', value: `${executiveKPIs.avgApprovalDays} days`, trend: executiveKPIs.approvalTrend, icon: Clock, color: 'amber' },
    { label: 'Active Parcels', value: executiveKPIs.activeParcels, trend: executiveKPIs.parcelsTrend, icon: Map, color: 'primary' },
  ];

  return (
    <div className="animate-in">
      <div className="page-header">
        <h1>Executive Dashboard</h1>
        <p>Overview of land administration performance — Kaduna State</p>
      </div>

      {/* KPI Cards */}
      <div className="kpi-grid">
        {kpis.map((kpi, i) => (
          <div key={i} className={`kpi-card animate-in animate-in-delay-${i + 1}`}>
            <div className={`kpi-icon ${kpi.color}`}>
              <kpi.icon size={22} />
            </div>
            <div className="kpi-content">
              <div className="kpi-label">{kpi.label}</div>
              <div className="kpi-value">{kpi.value}</div>
              <div className={`kpi-trend ${kpi.trend > 0 ? 'up' : 'down'}`}>
                {kpi.trend > 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                {Math.abs(kpi.trend)}% vs last month
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid-2" style={{ marginBottom: 'var(--space-6)' }}>
        {/* Applications by Stage */}
        <div className="card">
          <div className="card-header">
            <h3>Applications by Stage</h3>
            <span className="text-xs text-muted">Shows bottlenecks in workflow</span>
          </div>
          <div className="card-body">
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={executiveKPIs.applicationsByStage} layout="vertical" margin={{ left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E2E8F0" />
                <XAxis type="number" allowDecimals={false} />
                <YAxis type="category" dataKey="stage" width={110} tick={{ fontSize: 11 }} />
                <Tooltip
                  contentStyle={{ borderRadius: 8, border: '1px solid #E2E8F0', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}
                />
                <Bar dataKey="count" fill="#0A6E5C" radius={[0, 4, 4, 0]} barSize={18} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Monthly Applications Trend */}
        <div className="card">
          <div className="card-header">
            <h3>Monthly Application Volume</h3>
            <span className="text-xs text-muted">Last 6 months</span>
          </div>
          <div className="card-body">
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={executiveKPIs.monthlyApplications}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="month" />
                <YAxis allowDecimals={false} />
                <Tooltip
                  contentStyle={{ borderRadius: 8, border: '1px solid #E2E8F0', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}
                />
                <Line type="monotone" dataKey="count" stroke="#0A6E5C" strokeWidth={2.5} dot={{ r: 4, fill: '#0A6E5C' }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Department Scorecard */}
      <div className="card animate-in animate-in-delay-3">
        <div className="card-header">
          <h3>Department Scorecard</h3>
          <span className="text-xs text-muted">Year-to-date performance</span>
        </div>
        <div className="card-body" style={{ padding: 0 }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Department</th>
                <th style={{ textAlign: 'right' }}>Applications Processed</th>
                <th style={{ textAlign: 'right' }}>Avg. Days</th>
                <th style={{ textAlign: 'right' }}>SLA Compliance</th>
                <th>Performance</th>
              </tr>
            </thead>
            <tbody>
              {executiveKPIs.departmentScorecard.map((dept, i) => (
                <tr key={i}>
                  <td style={{ fontWeight: 'var(--font-weight-medium)' }}>{dept.department}</td>
                  <td style={{ textAlign: 'right' }}>{dept.processed}</td>
                  <td style={{ textAlign: 'right' }}>{dept.avgDays}</td>
                  <td style={{ textAlign: 'right' }}>
                    <span className={`badge ${dept.slaCompliance >= 90 ? 'green' : dept.slaCompliance >= 80 ? 'amber' : 'red'}`}>
                      {dept.slaCompliance}%
                    </span>
                  </td>
                  <td>
                    <div style={{ width: '100%', maxWidth: 120, height: 6, background: 'var(--color-bg)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
                      <div style={{
                        width: `${dept.slaCompliance}%`, height: '100%', borderRadius: 'var(--radius-full)',
                        background: dept.slaCompliance >= 90 ? 'var(--color-green)' : dept.slaCompliance >= 80 ? 'var(--color-amber)' : 'var(--color-red)',
                        transition: 'width 1s ease',
                      }} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

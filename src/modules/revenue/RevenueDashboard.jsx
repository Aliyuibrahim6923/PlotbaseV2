import { revenueSummary, invoices, getCitizenById, formatCurrency } from '../../data/mockData';
import { DollarSign, TrendingUp, AlertTriangle, Clock } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

const COLORS = ['#0A6E5C', '#2563EB', '#D97706', '#7C3AED', '#DC2626'];

export default function RevenueDashboard() {
  const recentPayments = invoices.filter(i => i.status === 'Paid').slice(0, 5);

  return (
    <div className="animate-in">
      <div className="page-header">
        <h1>Revenue Dashboard</h1>
        <p>Revenue collection and billing overview — Kaduna State</p>
      </div>

      {/* KPI Cards */}
      <div className="kpi-grid">
        <div className="kpi-card animate-in animate-in-delay-1">
          <div className="kpi-icon green"><DollarSign size={22} /></div>
          <div className="kpi-content">
            <div className="kpi-label">Total Collected</div>
            <div className="kpi-value">{formatCurrency(revenueSummary.totalCollected)}</div>
            <div className="kpi-trend up"><TrendingUp size={12} /> 18.5% YTD</div>
          </div>
        </div>
        <div className="kpi-card animate-in animate-in-delay-2">
          <div className="kpi-icon amber"><Clock size={22} /></div>
          <div className="kpi-content">
            <div className="kpi-label">Outstanding</div>
            <div className="kpi-value">{formatCurrency(revenueSummary.outstanding)}</div>
          </div>
        </div>
        <div className="kpi-card animate-in animate-in-delay-3">
          <div className="kpi-icon red"><AlertTriangle size={22} /></div>
          <div className="kpi-content">
            <div className="kpi-label">Overdue</div>
            <div className="kpi-value">{formatCurrency(revenueSummary.overdue)}</div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid-2" style={{ marginBottom: 'var(--space-6)' }}>
        <div className="card">
          <div className="card-header"><h3>Monthly Revenue Trend</h3></div>
          <div className="card-body">
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={revenueSummary.monthlyTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="month" />
                <YAxis tickFormatter={(v) => `₦${(v / 1000).toFixed(0)}k`} />
                <Tooltip formatter={(v) => formatCurrency(v)} contentStyle={{ borderRadius: 8, border: '1px solid #E2E8F0' }} />
                <Bar dataKey="collected" fill="#0A6E5C" radius={[4, 4, 0, 0]} barSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <div className="card-header"><h3>Revenue by Type</h3></div>
          <div className="card-body">
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie data={revenueSummary.byType} dataKey="amount" nameKey="type" cx="50%" cy="50%" outerRadius={90} innerRadius={50}>
                  {revenueSummary.byType.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip formatter={(v) => formatCurrency(v)} contentStyle={{ borderRadius: 8, border: '1px solid #E2E8F0' }} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent Payments */}
      <div className="card">
        <div className="card-header"><h3>Recent Payments</h3></div>
        <div className="card-body" style={{ padding: 0 }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Invoice</th>
                <th>Citizen</th>
                <th>Type</th>
                <th style={{ textAlign: 'right' }}>Amount</th>
                <th>Method</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {recentPayments.map(inv => {
                const citizen = getCitizenById(inv.citizenId);
                return (
                  <tr key={inv.id}>
                    <td style={{ fontWeight: 'var(--font-weight-medium)' }}>{inv.id}</td>
                    <td>{citizen?.name}</td>
                    <td>{inv.type}</td>
                    <td style={{ textAlign: 'right', fontWeight: 'var(--font-weight-semibold)' }}>{formatCurrency(inv.amount)}</td>
                    <td><span className="badge gray">{inv.paymentMethod}</span></td>
                    <td>{inv.datePaid}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

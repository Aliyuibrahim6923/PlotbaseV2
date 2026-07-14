import { useState } from 'react';
import { shopTitlings } from '../../data/extendedMockData';
import { formatCurrency } from '../../data/mockData';
import { Store, Search, Eye, X, Check, Clock, AlertTriangle } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

const COLORS = ['#0A6E5C', '#D97706', '#DC2626'];
const statusColors = { 'Titled': 'green', 'Pending': 'amber', 'Disputed': 'red' };

export default function ShopTitlingPage() {
  const [selectedComplex, setSelectedComplex] = useState(shopTitlings[0]);
  const [selectedShop, setSelectedShop] = useState(null);
  const [filterStatus, setFilterStatus] = useState('All');

  const filteredShops = selectedComplex.shops.filter(s => filterStatus === 'All' || s.status === filterStatus);

  const pieData = [
    { name: 'Titled', value: selectedComplex.titled },
    { name: 'Pending', value: selectedComplex.pending },
    { name: 'Disputed', value: selectedComplex.disputed },
  ];

  return (
    <div className="animate-in">
      <div className="page-header">
        <div className="page-header-row">
          <div>
            <h1>Shop Titling</h1>
            <p>Individual title issuance for commercial shop units within market complexes</p>
          </div>
        </div>
      </div>

      {/* Complex Selector */}
      <div style={{ display: 'flex', gap: 'var(--space-3)', marginBottom: 'var(--space-6)' }}>
        {shopTitlings.map(complex => (
          <div
            key={complex.id}
            className="card"
            style={{
              flex: 1, cursor: 'pointer', transition: 'all 0.2s',
              borderColor: selectedComplex.id === complex.id ? 'var(--color-primary)' : 'var(--color-border)',
              borderWidth: selectedComplex.id === complex.id ? 2 : 1,
              background: selectedComplex.id === complex.id ? 'var(--color-primary-lighter)' : 'var(--color-surface)',
            }}
            onClick={() => { setSelectedComplex(complex); setSelectedShop(null); }}
          >
            <div className="card-body" style={{ padding: 'var(--space-4)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginBottom: 'var(--space-3)' }}>
                <div style={{ width: 40, height: 40, borderRadius: 'var(--radius-lg)', background: selectedComplex.id === complex.id ? 'var(--color-primary)' : 'var(--color-bg)', color: selectedComplex.id === complex.id ? '#fff' : 'var(--color-text-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Store size={20} />
                </div>
                <div>
                  <div style={{ fontWeight: 'var(--font-weight-semibold)', fontSize: 'var(--font-size-sm)' }}>{complex.complexName}</div>
                  <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)' }}>{complex.lga} · {complex.totalShops} shops</div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 'var(--space-3)', fontSize: 'var(--font-size-xs)' }}>
                <span className="badge green">{complex.titled} Titled</span>
                <span className="badge amber">{complex.pending} Pending</span>
                {complex.disputed > 0 && <span className="badge red">{complex.disputed} Dispute</span>}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 'var(--space-5)' }}>
        {/* Shops Table */}
        <div>
          <div className="data-table-wrapper">
            <div className="data-table-toolbar">
              <div className="data-table-toolbar-left">
                <h3 style={{ fontSize: 'var(--font-size-md)', fontWeight: 'var(--font-weight-semibold)' }}>
                  {selectedComplex.complexName} — Shop Units
                </h3>
              </div>
              <div className="data-table-toolbar-right">
                <select className="form-select" value={filterStatus} onChange={e => setFilterStatus(e.target.value)} style={{ width: 130 }}>
                  <option>All</option><option>Titled</option><option>Pending</option><option>Disputed</option>
                </select>
              </div>
            </div>

            <table className="data-table">
              <thead>
                <tr><th>Unit</th><th>Owner</th><th>Type</th><th>Size</th><th>Title No.</th><th>Status</th></tr>
              </thead>
              <tbody>
                {filteredShops.map((shop, i) => (
                  <tr key={i} className="clickable" onClick={() => setSelectedShop(shop)}>
                    <td><span style={{ fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-primary)' }}>{shop.unit}</span></td>
                    <td>{shop.owner}</td>
                    <td>{shop.type}</td>
                    <td>{shop.size}</td>
                    <td><span className="mono text-xs">{shop.titleNo || '—'}</span></td>
                    <td><span className={`badge ${statusColors[shop.status]}`}><span className="badge-dot"></span>{shop.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Stats & Chart */}
        <div>
          <div className="card" style={{ marginBottom: 'var(--space-5)' }}>
            <div className="card-header"><h3>Titling Progress</h3></div>
            <div className="card-body">
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={75} innerRadius={40}>
                    {pieData.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
                  </Pie>
                  <Tooltip contentStyle={{ borderRadius: 8, border: '1px solid #E2E8F0' }} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
              <div style={{ textAlign: 'center', marginTop: 'var(--space-3)' }}>
                <div style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-primary)' }}>
                  {Math.round((selectedComplex.titled / selectedComplex.totalShops) * 100)}%
                </div>
                <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)' }}>Completion Rate</div>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-header"><h3>Complex Details</h3></div>
            <div className="card-body">
              <div className="info-grid" style={{ gridTemplateColumns: '1fr' }}>
                <div className="info-item"><label>Complex ID</label><span>{selectedComplex.id}</span></div>
                <div className="info-item"><label>Address</label><span>{selectedComplex.address}</span></div>
                <div className="info-item"><label>Parent Parcel</label><span className="mono">{selectedComplex.parentParcelId}</span></div>
                <div className="info-item"><label>Managed By</label><span>{selectedComplex.managedBy}</span></div>
                <div className="info-item"><label>Total Shops</label><span>{selectedComplex.totalShops}</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Shop Detail Modal */}
      {selectedShop && (
        <div className="modal-overlay" onClick={() => setSelectedShop(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Shop Unit: {selectedShop.unit}</h2>
              <button className="modal-close" onClick={() => setSelectedShop(null)}><X size={18} /></button>
            </div>
            <div className="modal-body">
              <div className="info-grid">
                <div className="info-item"><label>Owner</label><span>{selectedShop.owner}</span></div>
                <div className="info-item"><label>Unit Size</label><span>{selectedShop.size}</span></div>
                <div className="info-item"><label>Business Type</label><span>{selectedShop.type}</span></div>
                <div className="info-item"><label>Status</label><span className={`badge ${statusColors[selectedShop.status]}`}><span className="badge-dot"></span>{selectedShop.status}</span></div>
                <div className="info-item"><label>Title Number</label><span>{selectedShop.titleNo || 'Not yet issued'}</span></div>
                <div className="info-item"><label>Complex</label><span>{selectedComplex.complexName}</span></div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setSelectedShop(null)}>Close</button>
              {selectedShop.status === 'Pending' && <button className="btn btn-primary"><Check size={14} /> Process Title</button>}
              {selectedShop.status === 'Disputed' && <button className="btn btn-danger"><AlertTriangle size={14} /> View Dispute</button>}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

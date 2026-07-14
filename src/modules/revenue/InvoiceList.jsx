import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { invoices, getCitizenById, formatCurrency } from '../../data/mockData';
import { Search } from 'lucide-react';

export default function InvoiceList() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');

  const filtered = invoices.filter(inv => {
    const citizen = getCitizenById(inv.citizenId);
    const matchSearch = inv.id.toLowerCase().includes(search.toLowerCase()) ||
      (citizen?.name || '').toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === 'All' || inv.status === filterStatus;
    return matchSearch && matchStatus;
  });

  return (
    <div className="animate-in">
      <div className="page-header">
        <h1>Invoices</h1>
        <p>All invoices and payment records</p>
      </div>

      <div className="data-table-wrapper">
        <div className="data-table-toolbar">
          <div className="data-table-toolbar-left">
            <div className="search-input-wrapper">
              <Search />
              <input className="form-input" placeholder="Search invoices..." value={search} onChange={e => setSearch(e.target.value)} />
            </div>
          </div>
          <div className="data-table-toolbar-right">
            <select className="form-select" value={filterStatus} onChange={e => setFilterStatus(e.target.value)} style={{ width: 140 }}>
              <option>All</option>
              <option>Paid</option>
              <option>Pending</option>
              <option>Overdue</option>
            </select>
          </div>
        </div>

        <table className="data-table">
          <thead>
            <tr>
              <th>Invoice ID</th>
              <th>Citizen</th>
              <th>Type</th>
              <th>Application</th>
              <th style={{ textAlign: 'right' }}>Amount</th>
              <th>Date Issued</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(inv => {
              const citizen = getCitizenById(inv.citizenId);
              return (
                <tr key={inv.id} className="clickable" onClick={() => navigate(`/invoices/${inv.id}`)}>
                  <td><span style={{ fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-primary)' }}>{inv.id}</span></td>
                  <td>{citizen?.name}</td>
                  <td>{inv.type}</td>
                  <td><span className="mono text-sm">{inv.applicationId || '—'}</span></td>
                  <td style={{ textAlign: 'right', fontWeight: 'var(--font-weight-semibold)' }}>{formatCurrency(inv.amount)}</td>
                  <td>{inv.dateIssued}</td>
                  <td>
                    <span className={`badge ${inv.status === 'Paid' ? 'green' : inv.status === 'Overdue' ? 'red' : 'amber'}`}>
                      <span className="badge-dot"></span>{inv.status}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        <div className="data-table-footer">
          <span>Showing {filtered.length} of {invoices.length} invoices</span>
          <div className="pagination"><button className="active">1</button></div>
        </div>
      </div>
    </div>
  );
}

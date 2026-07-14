import { useState } from 'react';
import { feeSchedule, formatCurrency } from '../../data/mockData';
import { Edit, X } from 'lucide-react';

export default function FeeSchedule() {
  const [fees, setFees] = useState(feeSchedule);
  const [editFee, setEditFee] = useState(null);

  return (
    <div className="animate-in">
      <div className="page-header">
        <h1>Fee Schedule</h1>
        <p>Manage application fees, ground rent, and service charges</p>
      </div>

      <div className="data-table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              <th>Fee Type</th>
              <th>Category</th>
              <th style={{ textAlign: 'right' }}>Amount</th>
              <th>Description</th>
              <th>Effective Date</th>
              <th style={{ textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {fees.map(fee => (
              <tr key={fee.id}>
                <td style={{ fontWeight: 'var(--font-weight-medium)' }}>{fee.type}</td>
                <td><span className="badge gray">{fee.category}</span></td>
                <td style={{ textAlign: 'right', fontWeight: 'var(--font-weight-semibold)' }}>{formatCurrency(fee.amount)}</td>
                <td><span className="text-sm text-secondary">{fee.description}</span></td>
                <td>{fee.effectiveDate}</td>
                <td style={{ textAlign: 'right' }}>
                  <button className="btn btn-ghost btn-sm" onClick={() => setEditFee(fee)}><Edit size={14} /> Edit</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {editFee && (
        <div className="modal-overlay" onClick={() => setEditFee(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Edit Fee</h2>
              <button className="modal-close" onClick={() => setEditFee(null)}><X size={18} /></button>
            </div>
            <div className="modal-body">
              <div className="form-group"><label className="form-label">Fee Type</label><input className="form-input" defaultValue={editFee.type} readOnly /></div>
              <div className="form-group"><label className="form-label">Amount (₦)</label><input className="form-input" type="number" defaultValue={editFee.amount} /></div>
              <div className="form-group"><label className="form-label">Description</label><input className="form-input" defaultValue={editFee.description} /></div>
              <div className="form-group"><label className="form-label">Effective Date</label><input className="form-input" type="date" defaultValue={editFee.effectiveDate} /></div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setEditFee(null)}>Cancel</button>
              <button className="btn btn-primary" onClick={() => setEditFee(null)}>Save Changes</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

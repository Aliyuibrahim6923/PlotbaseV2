import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { invoices, getCitizenById, formatCurrency } from '../../data/mockData';
import { ArrowLeft, CreditCard, X, Check } from 'lucide-react';

export default function InvoiceDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const inv = invoices.find(i => i.id === id);
  const [showPayModal, setShowPayModal] = useState(false);
  const [paymentDone, setPaymentDone] = useState(false);

  if (!inv) return <div className="empty-state"><h3>Invoice not found</h3></div>;

  const citizen = getCitizenById(inv.citizenId);
  const isPaid = inv.status === 'Paid' || paymentDone;

  return (
    <div className="animate-in">
      <div className="page-header">
        <div className="page-header-row">
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)' }}>
            <button className="btn btn-ghost btn-icon" onClick={() => navigate('/invoices')}><ArrowLeft size={18} /></button>
            <div>
              <h1>{inv.id}</h1>
              <p>{inv.type}</p>
            </div>
          </div>
          <div className="page-header-actions">
            {!isPaid && (
              <button className="btn btn-primary" onClick={() => setShowPayModal(true)}>
                <CreditCard size={16} /> Pay Now
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="detail-grid">
        <div>
          {/* Invoice */}
          <div className="card">
            <div className="card-header">
              <h3>Invoice Details</h3>
              <span className={`badge ${isPaid ? 'green' : inv.status === 'Overdue' ? 'red' : 'amber'}`}>
                <span className="badge-dot"></span>{isPaid ? 'Paid' : inv.status}
              </span>
            </div>
            <div className="card-body">
              <div style={{ borderBottom: '1px solid var(--color-border-light)', paddingBottom: 'var(--space-4)', marginBottom: 'var(--space-4)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-2)' }}>
                  <span style={{ fontWeight: 'var(--font-weight-bold)', fontSize: 'var(--font-size-lg)' }}>PlotBase</span>
                  <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-muted)' }}>Invoice #{inv.id}</span>
                </div>
                <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)' }}>
                  Ministry of Lands, Kaduna State<br />
                  Independence Way, Kaduna
                </p>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-5)' }}>
                <div>
                  <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 4 }}>Bill To</div>
                  <div style={{ fontWeight: 'var(--font-weight-semibold)', fontSize: 'var(--font-size-sm)' }}>{citizen?.name}</div>
                  <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)' }}>{citizen?.address}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 4 }}>Date Issued</div>
                  <div style={{ fontSize: 'var(--font-size-sm)' }}>{inv.dateIssued}</div>
                </div>
              </div>

              {/* Line Items */}
              <table className="data-table" style={{ marginBottom: 'var(--space-4)' }}>
                <thead>
                  <tr>
                    <th>Description</th>
                    <th style={{ textAlign: 'right' }}>Amount</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>{inv.type}</td>
                    <td style={{ textAlign: 'right' }}>{formatCurrency(inv.amount)}</td>
                  </tr>
                </tbody>
              </table>

              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <div style={{ width: 200 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--font-size-sm)', marginBottom: 4 }}>
                    <span>Subtotal</span><span>{formatCurrency(inv.amount)}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--font-size-sm)', marginBottom: 8 }}>
                    <span>VAT (0%)</span><span>₦0</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'var(--font-weight-bold)', fontSize: 'var(--font-size-md)', borderTop: '2px solid var(--color-text)', paddingTop: 8 }}>
                    <span>Total</span><span>{formatCurrency(inv.amount)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right — Payment Info */}
        <div>
          {isPaid && (
            <div className="card" style={{ marginBottom: 'var(--space-5)' }}>
              <div className="card-header"><h3>Payment Confirmation</h3></div>
              <div className="card-body">
                <div className="info-grid" style={{ gridTemplateColumns: '1fr' }}>
                  <div className="info-item"><label>Payment Reference</label><span>{inv.paymentRef || 'PAY-DEMO-001'}</span></div>
                  <div className="info-item"><label>Payment Method</label><span>{inv.paymentMethod || 'Paystack'}</span></div>
                  <div className="info-item"><label>Date Paid</label><span>{inv.datePaid || new Date().toISOString().split('T')[0]}</span></div>
                  <div className="info-item"><label>Amount</label><span style={{ color: 'var(--color-green)', fontWeight: 'var(--font-weight-bold)' }}>{formatCurrency(inv.amount)}</span></div>
                </div>
              </div>
            </div>
          )}

          <div className="card">
            <div className="card-header"><h3>Invoice Meta</h3></div>
            <div className="card-body">
              <div className="info-grid" style={{ gridTemplateColumns: '1fr' }}>
                <div className="info-item"><label>Application</label><span>{inv.applicationId || 'N/A'}</span></div>
                <div className="info-item"><label>Citizen ID</label><span>{inv.citizenId}</span></div>
                <div className="info-item"><label>Category</label><span>{inv.type}</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Paystack-style Payment Modal */}
      {showPayModal && (
        <div className="modal-overlay" onClick={() => setShowPayModal(false)}>
          <div className="payment-modal" onClick={e => e.stopPropagation()}>
            <div className="payment-modal-header" style={{ background: '#00C3F7' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <span style={{ fontWeight: 'var(--font-weight-bold)', fontSize: 'var(--font-size-lg)' }}>Paystack</span>
                <button onClick={() => setShowPayModal(false)} style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer' }}><X size={20} /></button>
              </div>
              <div style={{ fontSize: 'var(--font-size-sm)', opacity: 0.9 }}>{citizen?.email}</div>
              <div style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 'var(--font-weight-bold)', marginTop: 4 }}>
                {formatCurrency(inv.amount)}
              </div>
            </div>
            <div className="payment-modal-body">
              <div className="form-group">
                <label className="form-label">Card Number</label>
                <input className="form-input" placeholder="0000 0000 0000 0000" defaultValue="5399 8383 8383 8381" />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Expiry</label>
                  <input className="form-input" placeholder="MM/YY" defaultValue="12/28" />
                </div>
                <div className="form-group">
                  <label className="form-label">CVV</label>
                  <input className="form-input" placeholder="123" defaultValue="123" />
                </div>
              </div>
              <button
                className="btn btn-primary btn-lg"
                style={{ width: '100%', background: '#00C3F7', borderColor: '#00C3F7' }}
                onClick={() => { setPaymentDone(true); setShowPayModal(false); }}
              >
                Pay {formatCurrency(inv.amount)}
              </button>
              <p style={{ textAlign: 'center', marginTop: 'var(--space-3)', fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)' }}>
                🔒 Secured by Paystack
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

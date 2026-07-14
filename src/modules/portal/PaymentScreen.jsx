import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { formatCurrency } from '../../data/mockData';
import { CreditCard, Check, X, Building } from 'lucide-react';

export default function PaymentScreen() {
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState('paystack');
  const [showPayModal, setShowPayModal] = useState(false);
  const [paid, setPaid] = useState(false);

  if (paid) {
    return (
      <div style={{ maxWidth: 600, margin: '0 auto', padding: 'var(--space-10)' }}>
        <div className="card">
          <div className="card-body">
            <div className="success-screen">
              <div className="success-icon"><Check size={36} /></div>
              <h2>Payment Successful!</h2>
              <p style={{ marginBottom: 'var(--space-4)' }}>Your application has been submitted and payment confirmed.</p>
              <div className="info-grid" style={{ textAlign: 'left', marginBottom: 'var(--space-6)', gridTemplateColumns: '1fr' }}>
                <div className="info-item"><label>Application ID</label><span>APP-2026-013</span></div>
                <div className="info-item"><label>Payment Reference</label><span>PAY-PK-98765</span></div>
                <div className="info-item"><label>Amount Paid</label><span style={{ color: 'var(--color-green)', fontWeight: 'var(--font-weight-bold)' }}>{formatCurrency(225000)}</span></div>
              </div>
              <button className="btn btn-primary btn-lg" onClick={() => navigate('/portal/track')}>Track Your Application</button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 600, margin: '0 auto', padding: 'var(--space-8)' }}>
      <h1 style={{ fontSize: 'var(--font-size-2xl)', marginBottom: 'var(--space-6)' }}>Payment</h1>

      <div className="card" style={{ marginBottom: 'var(--space-5)' }}>
        <div className="card-header"><h3>Invoice Summary</h3></div>
        <div className="card-body">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, fontSize: 'var(--font-size-sm)' }}>
            <span>C of O Application Fee</span><span>{formatCurrency(150000)}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, fontSize: 'var(--font-size-sm)' }}>
            <span>Survey Fee</span><span>{formatCurrency(75000)}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'var(--font-weight-bold)', borderTop: '2px solid var(--color-text)', paddingTop: 8, marginTop: 8 }}>
            <span>Total</span><span>{formatCurrency(225000)}</span>
          </div>
        </div>
      </div>

      <div className="card" style={{ marginBottom: 'var(--space-5)' }}>
        <div className="card-header"><h3>Payment Method</h3></div>
        <div className="card-body">
          {[
            { id: 'paystack', label: 'Paystack', desc: 'Pay with card via Paystack', color: '#00C3F7' },
            { id: 'flutterwave', label: 'Flutterwave', desc: 'Pay with card via Flutterwave', color: '#F5A623' },
            { id: 'bank', label: 'Bank Transfer', desc: 'Direct bank transfer', color: '#64748B' },
          ].map(method => (
            <label key={method.id} style={{
              display: 'flex', alignItems: 'center', gap: 'var(--space-3)', padding: 'var(--space-3)',
              border: `2px solid ${paymentMethod === method.id ? 'var(--color-primary)' : 'var(--color-border)'}`,
              borderRadius: 'var(--radius-md)', marginBottom: 'var(--space-2)', cursor: 'pointer',
              background: paymentMethod === method.id ? 'var(--color-primary-lighter)' : 'transparent',
            }}>
              <input type="radio" name="payment" checked={paymentMethod === method.id} onChange={() => setPaymentMethod(method.id)} />
              <div style={{ width: 36, height: 36, borderRadius: 'var(--radius-md)', background: method.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {method.id === 'bank' ? <Building size={18} color="#fff" /> : <CreditCard size={18} color="#fff" />}
              </div>
              <div>
                <div style={{ fontWeight: 'var(--font-weight-semibold)', fontSize: 'var(--font-size-sm)' }}>{method.label}</div>
                <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)' }}>{method.desc}</div>
              </div>
            </label>
          ))}
        </div>
      </div>

      <button className="btn btn-primary btn-lg" style={{ width: '100%' }} onClick={() => setShowPayModal(true)}>
        Pay {formatCurrency(225000)}
      </button>

      {showPayModal && (
        <div className="modal-overlay" onClick={() => setShowPayModal(false)}>
          <div className="payment-modal" onClick={e => e.stopPropagation()}>
            <div className="payment-modal-header">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <span style={{ fontWeight: 'var(--font-weight-bold)', fontSize: 'var(--font-size-lg)' }}>
                  {paymentMethod === 'paystack' ? 'Paystack' : paymentMethod === 'flutterwave' ? 'Flutterwave' : 'Bank Transfer'}
                </span>
                <button onClick={() => setShowPayModal(false)} style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer' }}><X size={20} /></button>
              </div>
              <div style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 'var(--font-weight-bold)', marginTop: 4 }}>{formatCurrency(225000)}</div>
            </div>
            <div className="payment-modal-body">
              <div className="form-group"><label className="form-label">Card Number</label><input className="form-input" defaultValue="5399 8383 8383 8381" /></div>
              <div className="form-row">
                <div className="form-group"><label className="form-label">Expiry</label><input className="form-input" defaultValue="12/28" /></div>
                <div className="form-group"><label className="form-label">CVV</label><input className="form-input" defaultValue="123" /></div>
              </div>
              <button className="btn btn-primary btn-lg" style={{ width: '100%', background: '#00C3F7', borderColor: '#00C3F7' }} onClick={() => { setPaid(true); setShowPayModal(false); }}>
                Pay {formatCurrency(225000)}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

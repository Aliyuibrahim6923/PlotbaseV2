import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, ArrowRight, ArrowLeft, Check } from 'lucide-react';

const steps = ['Personal Info', 'Parcel Details', 'Documents', 'Review & Submit'];

export default function ApplicationForm() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [form, setForm] = useState({
    fullName: '', nin: '', phone: '', email: '', address: '',
    parcelAddress: '', lga: 'Kaduna North', landUse: 'Residential', area: '',
  });

  const updateForm = (field, value) => setForm(prev => ({ ...prev, [field]: value }));

  return (
    <div style={{ maxWidth: 800, margin: '0 auto', padding: 'var(--space-8)' }}>
      <h1 style={{ fontSize: 'var(--font-size-2xl)', marginBottom: 'var(--space-2)' }}>Apply for Certificate of Occupancy</h1>
      <p style={{ marginBottom: 'var(--space-6)', color: 'var(--color-text-secondary)' }}>Complete all steps to submit your application</p>

      {/* Wizard Progress */}
      <div className="wizard-progress">
        {steps.map((step, i) => (
          <div key={i} style={{ display: 'contents' }}>
            {i > 0 && <div className={`wizard-connector ${i <= currentStep ? 'completed' : ''}`} />}
            <div className={`wizard-step-indicator ${i === currentStep ? 'active' : i < currentStep ? 'completed' : ''}`}>
              <div className="wizard-step-number">{i < currentStep ? <Check size={14} /> : i + 1}</div>
              <span>{step}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="card-body">
          {currentStep === 0 && (
            <>
              <h3 style={{ marginBottom: 'var(--space-4)' }}>Personal Information</h3>
              <div className="form-row">
                <div className="form-group"><label className="form-label">Full Name</label><input className="form-input" value={form.fullName} onChange={e => updateForm('fullName', e.target.value)} placeholder="e.g. Amaka Obi" /></div>
                <div className="form-group"><label className="form-label">NIN</label><input className="form-input" value={form.nin} onChange={e => updateForm('nin', e.target.value)} placeholder="National ID Number" /></div>
              </div>
              <div className="form-row">
                <div className="form-group"><label className="form-label">Phone Number</label><input className="form-input" value={form.phone} onChange={e => updateForm('phone', e.target.value)} placeholder="+234..." /></div>
                <div className="form-group"><label className="form-label">Email Address</label><input className="form-input" value={form.email} onChange={e => updateForm('email', e.target.value)} placeholder="you@example.com" /></div>
              </div>
              <div className="form-group"><label className="form-label">Residential Address</label><input className="form-input" value={form.address} onChange={e => updateForm('address', e.target.value)} placeholder="Your current address" /></div>
            </>
          )}

          {currentStep === 1 && (
            <>
              <h3 style={{ marginBottom: 'var(--space-4)' }}>Parcel Details</h3>
              <div className="form-group"><label className="form-label">Parcel / Plot Address</label><input className="form-input" value={form.parcelAddress} onChange={e => updateForm('parcelAddress', e.target.value)} placeholder="e.g. Plot 12, Unguwan Rimi GRA" /></div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Local Government Area</label>
                  <select className="form-select" value={form.lga} onChange={e => updateForm('lga', e.target.value)}>
                    <option>Kaduna North</option><option>Kaduna South</option><option>Chikun</option><option>Igabi</option><option>Zaria</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Land Use Type</label>
                  <select className="form-select" value={form.landUse} onChange={e => updateForm('landUse', e.target.value)}>
                    <option>Residential</option><option>Commercial</option><option>Industrial</option><option>Agricultural</option><option>Mixed Use</option>
                  </select>
                </div>
              </div>
              <div className="form-group"><label className="form-label">Approximate Area (sqm)</label><input className="form-input" type="number" value={form.area} onChange={e => updateForm('area', e.target.value)} placeholder="e.g. 1200" /></div>
            </>
          )}

          {currentStep === 2 && (
            <>
              <h3 style={{ marginBottom: 'var(--space-4)' }}>Upload Documents</h3>
              {['Survey Plan (PDF)', 'Tax Clearance Certificate', 'Passport Photograph', 'Proof of Ownership / Purchase Receipt'].map((doc, i) => (
                <div key={i} style={{ border: '1px dashed var(--color-border)', borderRadius: 'var(--radius-md)', padding: 'var(--space-4)', marginBottom: 'var(--space-3)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: 'var(--font-size-sm)' }}>{doc}</span>
                  <button className="btn btn-secondary btn-sm"><Upload size={14} /> Choose File</button>
                </div>
              ))}
            </>
          )}

          {currentStep === 3 && (
            <>
              <h3 style={{ marginBottom: 'var(--space-4)' }}>Review Your Application</h3>
              <div className="info-grid" style={{ marginBottom: 'var(--space-5)' }}>
                <div className="info-item"><label>Full Name</label><span>{form.fullName || 'Amaka Obi'}</span></div>
                <div className="info-item"><label>NIN</label><span>{form.nin || '12345678901'}</span></div>
                <div className="info-item"><label>Phone</label><span>{form.phone || '+234 803 456 7890'}</span></div>
                <div className="info-item"><label>Email</label><span>{form.email || 'amaka.obi@gmail.com'}</span></div>
                <div className="info-item"><label>Parcel Address</label><span>{form.parcelAddress || 'Plot 12, Unguwan Rimi GRA'}</span></div>
                <div className="info-item"><label>LGA</label><span>{form.lga}</span></div>
                <div className="info-item"><label>Land Use</label><span>{form.landUse}</span></div>
                <div className="info-item"><label>Area</label><span>{form.area || '1,200'} sqm</span></div>
              </div>
              <div style={{ background: 'var(--color-amber-bg)', padding: 'var(--space-3) var(--space-4)', borderRadius: 'var(--radius-md)', fontSize: 'var(--font-size-sm)', color: 'var(--color-amber)', marginBottom: 'var(--space-4)' }}>
                ⚠️ Application Fee: ₦150,000 + Survey Fee: ₦75,000 = <strong>₦225,000</strong> payable after submission.
              </div>
            </>
          )}
        </div>
        <div className="card-footer">
          {currentStep > 0 && (
            <button className="btn btn-secondary" onClick={() => setCurrentStep(s => s - 1)}><ArrowLeft size={16} /> Back</button>
          )}
          <div style={{ flex: 1 }} />
          {currentStep < 3 ? (
            <button className="btn btn-primary" onClick={() => setCurrentStep(s => s + 1)}>
              Next <ArrowRight size={16} />
            </button>
          ) : (
            <button className="btn btn-primary" onClick={() => navigate('/portal/payment')}>
              Submit & Proceed to Payment <ArrowRight size={16} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

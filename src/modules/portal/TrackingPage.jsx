import { useState } from 'react';
import { applications, getCitizenById, workflowStages } from '../../data/mockData';
import { Search, Check, Clock } from 'lucide-react';

export default function TrackingPage() {
  const [searchId, setSearchId] = useState('');
  const [result, setResult] = useState(null);

  const handleSearch = (e) => {
    e.preventDefault();
    const app = applications.find(a => a.id.toLowerCase() === searchId.toLowerCase());
    setResult(app || 'not_found');
  };

  // Pre-populate with a demo application for presentation
  const showDemo = () => {
    setSearchId('APP-2026-001');
    setResult(applications.find(a => a.id === 'APP-2026-001'));
  };

  return (
    <div style={{ maxWidth: 800, margin: '0 auto', padding: 'var(--space-8)' }}>
      <h1 style={{ fontSize: 'var(--font-size-2xl)', marginBottom: 'var(--space-2)' }}>Track Your Application</h1>
      <p style={{ color: 'var(--color-text-secondary)', marginBottom: 'var(--space-6)' }}>Enter your application ID to check the current status</p>

      <form onSubmit={handleSearch} style={{ display: 'flex', gap: 'var(--space-3)', marginBottom: 'var(--space-6)' }}>
        <div className="search-input-wrapper" style={{ flex: 1, maxWidth: 'none' }}>
          <Search />
          <input className="form-input" placeholder="e.g. APP-2026-001" value={searchId} onChange={e => setSearchId(e.target.value)} style={{ paddingLeft: 36 }} />
        </div>
        <button type="submit" className="btn btn-primary">Track</button>
      </form>

      {!result && (
        <div className="card">
          <div className="card-body" style={{ textAlign: 'center', padding: 'var(--space-10)' }}>
            <Search size={40} style={{ color: 'var(--color-text-muted)', opacity: 0.3, marginBottom: 'var(--space-4)' }} />
            <p style={{ fontSize: 'var(--font-size-sm)', marginBottom: 'var(--space-4)' }}>Enter your application ID above to see its current status</p>
            <button className="btn btn-secondary btn-sm" onClick={showDemo}>Try Demo: APP-2026-001</button>
          </div>
        </div>
      )}

      {result === 'not_found' && (
        <div className="card">
          <div className="card-body" style={{ textAlign: 'center', padding: 'var(--space-8)' }}>
            <h3 style={{ color: 'var(--color-red)' }}>Application Not Found</h3>
            <p>Please check your application ID and try again.</p>
          </div>
        </div>
      )}

      {result && result !== 'not_found' && (
        <div className="card animate-in">
          <div className="card-header">
            <div>
              <h3>{result.id}</h3>
              <span className="text-sm text-secondary">{result.type}</span>
            </div>
            <span className={`badge ${result.currentStage >= 9 ? 'green' : 'blue'}`}>
              <span className="badge-dot"></span>
              {result.currentStage >= 9 ? 'Completed' : 'In Progress'}
            </span>
          </div>
          <div className="card-body">
            <div className="info-grid" style={{ marginBottom: 'var(--space-6)' }}>
              <div className="info-item"><label>Applicant</label><span>{getCitizenById(result.applicantId)?.name}</span></div>
              <div className="info-item"><label>Parcel</label><span>{result.parcelId}</span></div>
              <div className="info-item"><label>Date Submitted</label><span>{result.dateSubmitted}</span></div>
              <div className="info-item"><label>Est. Completion</label><span>{result.currentStage >= 9 ? 'Completed' : '~30 days'}</span></div>
            </div>

            {/* Stepper */}
            <div className="stepper" style={{ margin: 'var(--space-6) 0' }}>
              {workflowStages.map((stage, i) => (
                <div key={i} className="stepper-step">
                  {i < workflowStages.length - 1 && (
                    <div className={`stepper-connector ${i < result.currentStage ? 'completed' : ''}`} />
                  )}
                  <div className={`stepper-dot ${i < result.currentStage ? 'completed' : i === result.currentStage ? 'active' : ''}`}>
                    {i < result.currentStage ? <Check size={14} /> : i + 1}
                  </div>
                  <div className={`stepper-label ${i === result.currentStage ? 'active' : i < result.currentStage ? 'completed' : ''}`}>
                    {stage}
                  </div>
                </div>
              ))}
            </div>

            {result.currentStage < 9 && (
              <div style={{ background: 'var(--color-blue-bg)', padding: 'var(--space-3) var(--space-4)', borderRadius: 'var(--radius-md)', fontSize: 'var(--font-size-sm)', color: 'var(--color-blue)', display: 'flex', alignItems: 'center', gap: 8 }}>
                <Clock size={16} /> Your application is currently at <strong style={{ margin: '0 4px' }}>{workflowStages[result.currentStage]}</strong> stage. You will be notified when it advances.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

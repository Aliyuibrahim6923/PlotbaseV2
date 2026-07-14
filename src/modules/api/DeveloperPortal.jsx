import { useState } from 'react';
import { apiEndpoints } from '../../data/mockData';
import { Key, Copy, Eye, EyeOff, Activity, Book } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const usageData = [
  { day: 'Jul 1', calls: 1200 }, { day: 'Jul 3', calls: 1850 }, { day: 'Jul 5', calls: 1400 },
  { day: 'Jul 7', calls: 2100 }, { day: 'Jul 9', calls: 1750 }, { day: 'Jul 11', calls: 2400 },
  { day: 'Jul 13', calls: 1900 },
];

export default function DeveloperPortal() {
  const [showKey, setShowKey] = useState(false);
  const [copied, setCopied] = useState(false);
  const apiKey = 'pk_live_KD2026x9f8g7h6j5k4l3m2n1o0p';

  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="animate-in">
      <div className="page-header">
        <h1>API Gateway</h1>
        <p>Developer portal — API keys, usage, and documentation</p>
      </div>

      <div className="grid-2" style={{ marginBottom: 'var(--space-6)' }}>
        {/* API Key */}
        <div className="card">
          <div className="card-header">
            <h3><Key size={16} style={{ marginRight: 6, verticalAlign: -2 }} />API Credentials</h3>
          </div>
          <div className="card-body">
            <div className="form-group">
              <label className="form-label">API Key</label>
              <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
                <input
                  className="form-input mono"
                  value={showKey ? apiKey : '••••••••••••••••••••••••••••'}
                  readOnly
                  style={{ flex: 1 }}
                />
                <button className="btn btn-ghost btn-icon" onClick={() => setShowKey(!showKey)}>
                  {showKey ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
                <button className="btn btn-secondary btn-icon" onClick={handleCopy}>
                  {copied ? '✓' : <Copy size={16} />}
                </button>
              </div>
            </div>

            <div className="info-grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
              <div className="info-item"><label>Environment</label><span className="badge green">Production</span></div>
              <div className="info-item"><label>Created</label><span>Jan 15, 2026</span></div>
              <div className="info-item"><label>Rate Limit</label><span>100 req/min</span></div>
              <div className="info-item"><label>Status</label><span className="badge green"><span className="badge-dot"></span>Active</span></div>
            </div>
          </div>
        </div>

        {/* Usage Chart */}
        <div className="card">
          <div className="card-header">
            <h3><Activity size={16} style={{ marginRight: 6, verticalAlign: -2 }} />API Usage</h3>
            <span className="text-xs text-muted">Last 14 days</span>
          </div>
          <div className="card-body">
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={usageData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip contentStyle={{ borderRadius: 8, border: '1px solid #E2E8F0' }} />
                <Line type="monotone" dataKey="calls" stroke="#0A6E5C" strokeWidth={2} dot={{ r: 3, fill: '#0A6E5C' }} />
              </LineChart>
            </ResponsiveContainer>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 'var(--space-3)', fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)' }}>
              <span>Total: 12,600 calls</span>
              <span>Avg: 1,800/day</span>
              <span>Errors: 0.3%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Endpoint Docs */}
      <div className="card">
        <div className="card-header">
          <h3><Book size={16} style={{ marginRight: 6, verticalAlign: -2 }} />API Endpoints</h3>
          <span className="badge gray">v1</span>
        </div>
        <div className="card-body" style={{ padding: 0 }}>
          {apiEndpoints.map((ep, i) => (
            <div key={i} className="endpoint-item">
              <div className="endpoint-method">
                <span className={`badge ${ep.method === 'GET' ? 'method-get' : 'method-post'}`}>{ep.method}</span>
              </div>
              <div className="endpoint-path">{ep.path}</div>
              <div className="endpoint-desc">{ep.description}</div>
              <span className="badge gray" style={{ marginLeft: 8, flexShrink: 0 }}>{ep.auth}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

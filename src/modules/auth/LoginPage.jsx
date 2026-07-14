import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../../App';
import { Lock, Mail, ChevronDown } from 'lucide-react';

export default function LoginPage() {
  const { handleLogin } = useContext(AppContext);
  const navigate = useNavigate();
  const [email, setEmail] = useState('aisha.m@plotbase.kd.gov.ng');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('Super Admin');

  const onSubmit = (e) => {
    e.preventDefault();
    navigate('/mfa', { state: { role } });
  };

  return (
    <div className="login-page">
      <div className="login-card animate-in">
        <div className="login-logo">
          <div className="login-logo-icon">P</div>
          <h1>PlotBase</h1>
          <p>Digital Land Administration Platform</p>
        </div>

        <form onSubmit={onSubmit}>
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <div style={{ position: 'relative' }}>
              <Mail size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }} />
              <input
                type="email"
                className="form-input"
                style={{ paddingLeft: 36 }}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <div style={{ position: 'relative' }}>
              <Lock size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }} />
              <input
                type="password"
                className="form-input"
                style={{ paddingLeft: 36 }}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Sign in as (Demo Role)</label>
            <select className="form-select" value={role} onChange={(e) => setRole(e.target.value)}>
              <option>Super Admin</option>
              <option>Registrar</option>
              <option>Revenue Officer</option>
              <option>Survey Officer</option>
              <option>GIS Officer</option>
            </select>
          </div>

          <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', marginTop: 'var(--space-4)' }}>
            Sign In
          </button>
        </form>

        <div className="login-divider">or</div>

        <button
          className="btn btn-secondary btn-lg"
          style={{ width: '100%' }}
          onClick={() => navigate('/portal')}
        >
          <Globe size={18} />
          Access Citizen Portal
        </button>

        <p style={{ textAlign: 'center', marginTop: 'var(--space-6)', fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)' }}>
          Kaduna State Ministry of Lands, Urban Planning & Survey
        </p>
      </div>
    </div>
  );
}

function Globe(props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={props.size || 24} height={props.size || 24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"></circle>
      <line x1="2" y1="12" x2="22" y2="12"></line>
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
    </svg>
  );
}

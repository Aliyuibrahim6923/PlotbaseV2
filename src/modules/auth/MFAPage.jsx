import { useState, useContext, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { AppContext } from '../../App';
import { Shield, Smartphone } from 'lucide-react';

export default function MFAPage() {
  const { handleLogin } = useContext(AppContext);
  const navigate = useNavigate();
  const location = useLocation();
  const role = location.state?.role || 'Super Admin';
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const inputRefs = useRef([]);

  const handleChange = (index, value) => {
    if (value.length > 1) return;
    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const onSubmit = (e) => {
    e.preventDefault();
    handleLogin(role);
    navigate('/');
  };

  return (
    <div className="login-page">
      <div className="login-card animate-in" style={{ textAlign: 'center' }}>
        <div style={{ width: 56, height: 56, borderRadius: 'var(--radius-xl)', background: 'var(--color-primary-lighter)', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto var(--space-5)' }}>
          <Shield size={28} />
        </div>

        <h2 style={{ fontSize: 'var(--font-size-xl)', marginBottom: 'var(--space-2)' }}>Two-Factor Authentication</h2>
        <p style={{ fontSize: 'var(--font-size-sm)', marginBottom: 'var(--space-6)' }}>
          We sent a verification code to your registered device. Enter the 6-digit code to continue.
        </p>

        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', justifyContent: 'center', marginBottom: 'var(--space-4)', padding: 'var(--space-3)', background: 'var(--color-bg)', borderRadius: 'var(--radius-md)' }}>
          <Smartphone size={16} style={{ color: 'var(--color-text-muted)' }} />
          <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>Code sent to •••••7890</span>
        </div>

        <form onSubmit={onSubmit}>
          <div style={{ display: 'flex', gap: 'var(--space-2)', justifyContent: 'center', marginBottom: 'var(--space-6)' }}>
            {code.map((digit, i) => (
              <input
                key={i}
                ref={el => inputRefs.current[i] = el}
                type="text"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(i, e.target.value)}
                onKeyDown={(e) => handleKeyDown(i, e)}
                className="form-input"
                style={{
                  width: 48, height: 56, textAlign: 'center',
                  fontSize: 'var(--font-size-xl)', fontWeight: 'var(--font-weight-bold)',
                  padding: 0,
                }}
              />
            ))}
          </div>

          <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }}>
            Verify & Sign In
          </button>
        </form>

        <p style={{ marginTop: 'var(--space-5)', fontSize: 'var(--font-size-sm)' }}>
          <a href="#" onClick={(e) => e.preventDefault()} style={{ color: 'var(--color-primary)' }}>Resend Code</a>
          <span style={{ margin: '0 var(--space-2)', color: 'var(--color-text-muted)' }}>·</span>
          <a href="#" onClick={(e) => { e.preventDefault(); navigate('/login'); }} style={{ color: 'var(--color-text-secondary)' }}>Back to Login</a>
        </p>
      </div>
    </div>
  );
}

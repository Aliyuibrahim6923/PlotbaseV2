import { Outlet, NavLink } from 'react-router-dom';
import { Globe } from 'lucide-react';

export default function PublicLayout() {
  return (
    <div className="public-layout">
      <header className="public-header">
        <div className="public-header-logo">
          <div className="sidebar-logo-icon" style={{ width: 32, height: 32, fontSize: '14px' }}>P</div>
          <h1>PlotBase</h1>
        </div>
        <nav className="public-header-nav">
          <NavLink to="/portal">Home</NavLink>
          <NavLink to="/portal/apply">Apply</NavLink>
          <NavLink to="/portal/track">Track Application</NavLink>
          <NavLink to="/portal/appointment">Book Appointment</NavLink>
          <NavLink to="/portal/complaint">Complaints</NavLink>
          <NavLink to="/login" className="btn btn-primary btn-sm" style={{ textDecoration: 'none' }}>Staff Login</NavLink>
        </nav>
      </header>

      <main className="public-content">
        <Outlet />
      </main>

      <footer className="public-footer">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginBottom: '8px' }}>
          <Globe size={16} />
          <span>Kaduna State Government</span>
        </div>
        <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '12px' }}>
          © 2026 PlotBase Digital Land Administration Platform. Ministry of Lands, Urban Planning & Survey, Kaduna State.
        </p>
      </footer>
    </div>
  );
}

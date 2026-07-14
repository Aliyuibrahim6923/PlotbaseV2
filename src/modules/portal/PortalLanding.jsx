import { useNavigate } from 'react-router-dom';
import { FileText, Search, Calendar, MessageSquare, ArrowRight, Shield, Users, MapPin } from 'lucide-react';

export default function PortalLanding() {
  const navigate = useNavigate();

  const services = [
    { icon: FileText, title: 'Apply for C of O', description: 'Submit a new application for Certificate of Occupancy online', path: '/portal/apply' },
    { icon: Search, title: 'Track Application', description: 'Check the real-time status of your submitted application', path: '/portal/track' },
    { icon: Calendar, title: 'Book Appointment', description: 'Schedule a visit to the Land Registry or Survey office', path: '/portal/appointment' },
    { icon: MessageSquare, title: 'Submit Complaint', description: 'Report an issue or file a formal complaint', path: '/portal/complaint' },
  ];

  const stats = [
    { value: '12,450+', label: 'Parcels Registered' },
    { value: '3,200+', label: 'Certificates Issued' },
    { value: '98%', label: 'Digital Coverage' },
    { value: '42 days', label: 'Avg. Processing Time' },
  ];

  return (
    <div>
      {/* Hero */}
      <div className="portal-hero">
        <div style={{ marginBottom: 'var(--space-4)' }}>
          <span className="badge green" style={{ background: 'rgba(255,255,255,0.2)', color: '#fff' }}>
            <span className="badge-dot" style={{ background: '#6EE7B7' }}></span>
            Kaduna State e-Land Portal
          </span>
        </div>
        <h1>Secure, Transparent Land Services at Your Fingertips</h1>
        <p>Apply for land titles, track applications, and access government land services — all online.</p>
        <div style={{ marginTop: 'var(--space-6)', display: 'flex', gap: 'var(--space-3)', justifyContent: 'center' }}>
          <button className="btn btn-lg" style={{ background: '#fff', color: 'var(--color-primary)', borderColor: '#fff', fontWeight: 'var(--font-weight-semibold)' }} onClick={() => navigate('/portal/apply')}>
            Start Application <ArrowRight size={18} />
          </button>
          <button className="btn btn-lg" style={{ background: 'transparent', color: '#fff', borderColor: 'rgba(255,255,255,0.4)' }} onClick={() => navigate('/portal/track')}>
            Track Status
          </button>
        </div>
      </div>

      {/* Service Cards */}
      <div className="portal-services">
        {services.map((service, i) => (
          <div key={i} className="portal-service-card" onClick={() => navigate(service.path)}>
            <div className="service-icon"><service.icon size={24} /></div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
        ))}
      </div>

      {/* Stats */}
      <div style={{ padding: 'var(--space-10) var(--space-8)', maxWidth: 900, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-6)', textAlign: 'center' }}>
          {stats.map((stat, i) => (
            <div key={i}>
              <div style={{ fontSize: 'var(--font-size-3xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-primary)' }}>{stat.value}</div>
              <div style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', marginTop: 4 }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Trust Section */}
      <div style={{ background: 'var(--color-bg)', padding: 'var(--space-10) var(--space-8)', textAlign: 'center' }}>
        <h2 style={{ fontSize: 'var(--font-size-xl)', marginBottom: 'var(--space-6)' }}>Trusted by Government & Citizens</h2>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 'var(--space-10)', flexWrap: 'wrap' }}>
          {[
            { icon: Shield, text: 'Digitally Signed & QR-Verified Certificates' },
            { icon: Users, text: 'Serving 12,000+ Citizens Across Kaduna State' },
            { icon: MapPin, text: 'GIS-Integrated Parcel Mapping' },
          ].map((item, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
              <item.icon size={20} style={{ color: 'var(--color-primary)' }} />
              <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

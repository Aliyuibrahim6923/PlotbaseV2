import { useState } from 'react';
import { devices } from '../../data/mockData';
import { Monitor, Smartphone, Globe, X } from 'lucide-react';

export default function DevicesPage() {
  const [deviceList, setDeviceList] = useState(devices);

  const revokeDevice = (id) => {
    setDeviceList(prev => prev.filter(d => d.id !== id));
  };

  const getIcon = (device) => {
    if (device.includes('iPhone') || device.includes('Android')) return <Smartphone size={20} />;
    return <Monitor size={20} />;
  };

  return (
    <div className="animate-in">
      <div className="page-header">
        <div className="page-header-row">
          <div>
            <h1>Devices & Sessions</h1>
            <p>Manage your active sessions and trusted devices</p>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h3>Active Sessions</h3>
          <span className="badge green"><span className="badge-dot"></span>{deviceList.length} Active</span>
        </div>
        <div className="card-body" style={{ padding: 0 }}>
          {deviceList.map((device) => (
            <div key={device.id} style={{
              display: 'flex', alignItems: 'center', gap: 'var(--space-4)',
              padding: 'var(--space-4) var(--space-5)',
              borderBottom: '1px solid var(--color-border-light)',
            }}>
              <div style={{
                width: 44, height: 44, borderRadius: 'var(--radius-lg)',
                background: device.current ? 'var(--color-primary-lighter)' : 'var(--color-bg)',
                color: device.current ? 'var(--color-primary)' : 'var(--color-text-secondary)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                {getIcon(device.device)}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                  <span style={{ fontWeight: 'var(--font-weight-semibold)', fontSize: 'var(--font-size-sm)' }}>
                    {device.device}
                  </span>
                  {device.current && <span className="badge green">Current Session</span>}
                </div>
                <div style={{ display: 'flex', gap: 'var(--space-4)', marginTop: 'var(--space-1)' }}>
                  <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)', display: 'flex', alignItems: 'center', gap: 4 }}>
                    <Globe size={12} /> {device.ip}
                  </span>
                  <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)' }}>
                    {device.location}
                  </span>
                  <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)' }}>
                    Last active: {device.lastActive}
                  </span>
                </div>
              </div>
              {!device.current && (
                <button className="btn btn-danger btn-sm" onClick={() => revokeDevice(device.id)}>
                  <X size={14} /> Revoke
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

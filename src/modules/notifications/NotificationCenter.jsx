import { useState } from 'react';
import { notifications } from '../../data/mockData';
import { Bell, Mail, MessageSquare, Smartphone, Settings, FileText, DollarSign, AlertTriangle, Shield as ShieldIcon, Layers } from 'lucide-react';

const typeIcons = {
  'Application': { icon: FileText, bg: 'var(--color-blue-bg)', color: 'var(--color-blue)' },
  'Revenue': { icon: DollarSign, bg: 'var(--color-green-bg)', color: 'var(--color-green)' },
  'System': { icon: ShieldIcon, bg: 'var(--color-bg)', color: 'var(--color-text-secondary)' },
  'Inspection': { icon: AlertTriangle, bg: 'var(--color-amber-bg)', color: 'var(--color-amber)' },
  'GIS': { icon: Layers, bg: 'var(--color-primary-lighter)', color: 'var(--color-primary)' },
};

const eventTypes = [
  'Application Submitted', 'Application Stage Change', 'Application Approved',
  'Payment Received', 'Payment Overdue', 'Invoice Generated',
  'Inspection Scheduled', 'Inspection Completed',
  'Document Uploaded', 'Certificate Issued',
  'SLA Breach Warning', 'System Alert',
];

export default function NotificationCenter() {
  const [tab, setTab] = useState('inbox');
  const [notifs, setNotifs] = useState(notifications);
  const [settings, setSettings] = useState(
    eventTypes.reduce((acc, type) => ({
      ...acc,
      [type]: { sms: true, email: true, whatsapp: type.includes('Application'), push: true },
    }), {})
  );

  const toggleSetting = (event, channel) => {
    setSettings(prev => ({
      ...prev,
      [event]: { ...prev[event], [channel]: !prev[event][channel] },
    }));
  };

  const markAllRead = () => {
    setNotifs(prev => prev.map(n => ({ ...n, read: true })));
  };

  return (
    <div className="animate-in">
      <div className="page-header">
        <div className="page-header-row">
          <div>
            <h1>Notification Center</h1>
            <p>Manage notifications and communication preferences</p>
          </div>
          {tab === 'inbox' && (
            <button className="btn btn-secondary" onClick={markAllRead}>Mark All Read</button>
          )}
        </div>
      </div>

      <div className="tabs">
        <button className={`tab ${tab === 'inbox' ? 'active' : ''}`} onClick={() => setTab('inbox')}>
          <Bell size={14} style={{ marginRight: 4, verticalAlign: -2 }} /> Inbox ({notifs.filter(n => !n.read).length})
        </button>
        <button className={`tab ${tab === 'settings' ? 'active' : ''}`} onClick={() => setTab('settings')}>
          <Settings size={14} style={{ marginRight: 4, verticalAlign: -2 }} /> Settings
        </button>
      </div>

      {tab === 'inbox' && (
        <div className="card">
          <div className="card-body" style={{ padding: 0 }}>
            {notifs.map(notif => {
              const typeConfig = typeIcons[notif.type] || typeIcons['System'];
              const Icon = typeConfig.icon;
              return (
                <div key={notif.id} className={`notification-item ${!notif.read ? 'unread' : ''}`} onClick={() => setNotifs(prev => prev.map(n => n.id === notif.id ? { ...n, read: true } : n))}>
                  <div className="notification-icon" style={{ background: typeConfig.bg, color: typeConfig.color }}>
                    <Icon size={16} />
                  </div>
                  <div className="notification-content">
                    <h4>{notif.title}</h4>
                    <p>{notif.message}</p>
                    <div className="timestamp">
                      {notif.timestamp}
                      <span style={{ marginLeft: 8 }} className="badge gray">{notif.channel}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {tab === 'settings' && (
        <div className="card">
          <div className="card-header">
            <h3>Notification Preferences</h3>
          </div>
          <div className="card-body" style={{ padding: 0 }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Event Type</th>
                  <th style={{ textAlign: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
                      <Smartphone size={12} /> SMS
                    </div>
                  </th>
                  <th style={{ textAlign: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
                      <Mail size={12} /> Email
                    </div>
                  </th>
                  <th style={{ textAlign: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
                      <MessageSquare size={12} /> WhatsApp
                    </div>
                  </th>
                  <th style={{ textAlign: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
                      <Bell size={12} /> Push
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                {eventTypes.map(event => (
                  <tr key={event}>
                    <td style={{ fontWeight: 'var(--font-weight-medium)' }}>{event}</td>
                    {['sms', 'email', 'whatsapp', 'push'].map(channel => (
                      <td key={channel} style={{ textAlign: 'center' }}>
                        <div className="toggle" style={{ justifyContent: 'center' }} onClick={() => toggleSetting(event, channel)}>
                          <div className={`toggle-track ${settings[event]?.[channel] ? 'active' : ''}`}>
                            <div className="toggle-thumb" />
                          </div>
                        </div>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

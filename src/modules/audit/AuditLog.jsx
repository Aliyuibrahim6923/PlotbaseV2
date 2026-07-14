import { useState } from 'react';
import { auditLogs } from '../../data/mockData';
import { Search, Filter, Download, Shield } from 'lucide-react';

export default function AuditLog() {
  const [search, setSearch] = useState('');
  const [filterUser, setFilterUser] = useState('All');
  const [filterModule, setFilterModule] = useState('All');

  const users = ['All', ...new Set(auditLogs.map(l => l.user))];
  const modules = ['All', ...new Set(auditLogs.map(l => l.module))];

  const filtered = auditLogs.filter(l => {
    const matchSearch = l.action.toLowerCase().includes(search.toLowerCase()) || l.entity.toLowerCase().includes(search.toLowerCase());
    const matchUser = filterUser === 'All' || l.user === filterUser;
    const matchModule = filterModule === 'All' || l.module === filterModule;
    return matchSearch && matchUser && matchModule;
  });

  return (
    <div className="animate-in">
      <div className="page-header">
        <div className="page-header-row">
          <div>
            <h1>Audit Log</h1>
            <p>Complete audit trail of all system actions</p>
          </div>
          <button className="btn btn-secondary"><Download size={16} /> Export Log</button>
        </div>
      </div>

      <div className="data-table-wrapper">
        <div className="data-table-toolbar">
          <div className="data-table-toolbar-left">
            <div className="search-input-wrapper">
              <Search />
              <input className="form-input" placeholder="Search actions..." value={search} onChange={e => setSearch(e.target.value)} />
            </div>
          </div>
          <div className="data-table-toolbar-right">
            <select className="form-select" value={filterUser} onChange={e => setFilterUser(e.target.value)} style={{ width: 160 }}>
              {users.map(u => <option key={u}>{u}</option>)}
            </select>
            <select className="form-select" value={filterModule} onChange={e => setFilterModule(e.target.value)} style={{ width: 140 }}>
              {modules.map(m => <option key={m}>{m}</option>)}
            </select>
          </div>
        </div>

        <table className="data-table">
          <thead>
            <tr>
              <th>Timestamp</th>
              <th>User</th>
              <th>Action</th>
              <th>Module</th>
              <th>Entity</th>
              <th>Before</th>
              <th>After</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(log => (
              <tr key={log.id}>
                <td><span className="mono text-xs">{log.timestamp}</span></td>
                <td style={{ fontWeight: 'var(--font-weight-medium)' }}>{log.user}</td>
                <td>
                  <span className="badge blue">{log.action}</span>
                </td>
                <td><span className="badge gray">{log.module}</span></td>
                <td><span className="mono text-sm">{log.entity}</span></td>
                <td style={{ maxWidth: 160 }}>
                  <span className="text-xs text-secondary truncate" style={{ display: 'block' }}>{log.before || '—'}</span>
                </td>
                <td style={{ maxWidth: 160 }}>
                  <span className="text-xs text-secondary truncate" style={{ display: 'block' }}>{log.after || '—'}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="data-table-footer">
          <span>Showing {filtered.length} of {auditLogs.length} entries</span>
          <div className="pagination"><button className="active">1</button></div>
        </div>
      </div>
    </div>
  );
}

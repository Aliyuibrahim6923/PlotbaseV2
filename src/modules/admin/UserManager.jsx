import { useState } from 'react';
import { staffUsers, departments } from '../../data/mockData';
import { Plus, Edit, Search, X, UserPlus } from 'lucide-react';

export default function UserManager() {
  const [users, setUsers] = useState(staffUsers);
  const [showModal, setShowModal] = useState(false);
  const [search, setSearch] = useState('');

  const filtered = users.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.role.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="animate-in">
      <div className="page-header">
        <div className="page-header-row">
          <div>
            <h1>Users & Roles</h1>
            <p>Manage staff accounts, roles, and permissions</p>
          </div>
          <button className="btn btn-primary" onClick={() => setShowModal(true)}>
            <UserPlus size={16} /> Add User
          </button>
        </div>
      </div>

      <div className="data-table-wrapper">
        <div className="data-table-toolbar">
          <div className="data-table-toolbar-left">
            <div className="search-input-wrapper">
              <Search />
              <input className="form-input" placeholder="Search users..." value={search} onChange={e => setSearch(e.target.value)} />
            </div>
          </div>
        </div>

        <table className="data-table">
          <thead>
            <tr>
              <th>User</th>
              <th>Role</th>
              <th>Department</th>
              <th>Email</th>
              <th>Last Login</th>
              <th>Status</th>
              <th style={{ textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(user => (
              <tr key={user.id}>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                    <div style={{ width: 32, height: 32, borderRadius: 'var(--radius-full)', background: 'var(--color-primary)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600, fontSize: 'var(--font-size-xs)' }}>
                      {user.avatar}
                    </div>
                    <span style={{ fontWeight: 'var(--font-weight-medium)' }}>{user.name}</span>
                  </div>
                </td>
                <td><span className="badge blue">{user.role}</span></td>
                <td>{user.department}</td>
                <td><span className="text-sm">{user.email}</span></td>
                <td><span className="text-xs text-muted">{user.lastLogin}</span></td>
                <td>
                  <span className={`badge ${user.status === 'active' ? 'green' : 'gray'}`}>
                    <span className="badge-dot"></span>{user.status}
                  </span>
                </td>
                <td style={{ textAlign: 'right' }}>
                  <button className="btn btn-ghost btn-sm"><Edit size={14} /> Edit</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add User Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Add New User</h2>
              <button className="modal-close" onClick={() => setShowModal(false)}><X size={18} /></button>
            </div>
            <div className="modal-body">
              <div className="form-row">
                <div className="form-group"><label className="form-label">Full Name</label><input className="form-input" placeholder="Enter name" /></div>
                <div className="form-group"><label className="form-label">Email</label><input className="form-input" placeholder="name@plotbase.kd.gov.ng" /></div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Role</label>
                  <select className="form-select">
                    <option>Super Admin</option><option>Registrar</option><option>Revenue Officer</option><option>Survey Officer</option><option>GIS Officer</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Department</label>
                  <select className="form-select">
                    {departments.map(d => <option key={d.id}>{d.name}</option>)}
                  </select>
                </div>
              </div>
              <div className="form-group"><label className="form-label">Phone</label><input className="form-input" placeholder="+234..." /></div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={() => setShowModal(false)}>Create User</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

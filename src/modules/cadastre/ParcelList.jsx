import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { parcels, getCitizenById, getStatusColor } from '../../data/mockData';
import { Search, Filter, Plus, MapPin } from 'lucide-react';

export default function ParcelList() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [filterLGA, setFilterLGA] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');

  const lgas = ['All', ...new Set(parcels.map(p => p.lga))];
  const statuses = ['All', ...new Set(parcels.map(p => p.status))];

  const filtered = parcels.filter(p => {
    const matchSearch = p.id.toLowerCase().includes(search.toLowerCase()) ||
      p.address.toLowerCase().includes(search.toLowerCase()) ||
      (getCitizenById(p.ownerId)?.name || '').toLowerCase().includes(search.toLowerCase());
    const matchLGA = filterLGA === 'All' || p.lga === filterLGA;
    const matchStatus = filterStatus === 'All' || p.status === filterStatus;
    return matchSearch && matchLGA && matchStatus;
  });

  return (
    <div className="animate-in">
      <div className="page-header">
        <div className="page-header-row">
          <div>
            <h1>Digital Cadastre</h1>
            <p>Manage land parcels across Kaduna State</p>
          </div>
          <div className="page-header-actions">
            <button className="btn btn-primary"><Plus size={16} /> Register Parcel</button>
          </div>
        </div>
      </div>

      <div className="data-table-wrapper">
        <div className="data-table-toolbar">
          <div className="data-table-toolbar-left">
            <div className="search-input-wrapper">
              <Search />
              <input className="form-input" placeholder="Search by ID, address, or owner..." value={search} onChange={e => setSearch(e.target.value)} />
            </div>
          </div>
          <div className="data-table-toolbar-right">
            <select className="form-select" value={filterLGA} onChange={e => setFilterLGA(e.target.value)} style={{ width: 160 }}>
              {lgas.map(l => <option key={l}>{l}</option>)}
            </select>
            <select className="form-select" value={filterStatus} onChange={e => setFilterStatus(e.target.value)} style={{ width: 140 }}>
              {statuses.map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
        </div>

        <table className="data-table">
          <thead>
            <tr>
              <th>Parcel ID</th>
              <th>Address</th>
              <th>LGA</th>
              <th>Area (sqm)</th>
              <th>Land Use</th>
              <th>Owner</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(parcel => {
              const owner = getCitizenById(parcel.ownerId);
              return (
                <tr key={parcel.id} className="clickable" onClick={() => navigate(`/cadastre/${encodeURIComponent(parcel.id)}`)}>
                  <td>
                    <span style={{ fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-primary)' }}>{parcel.id}</span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <MapPin size={14} style={{ color: 'var(--color-text-muted)', flexShrink: 0 }} />
                      {parcel.address}
                    </div>
                  </td>
                  <td>{parcel.lga}</td>
                  <td>{parcel.area.toLocaleString()}</td>
                  <td><span className="badge gray">{parcel.landUse}</span></td>
                  <td>{owner?.name || '—'}</td>
                  <td><span className={`badge ${getStatusColor(parcel.status)}`}><span className="badge-dot"></span>{parcel.status}</span></td>
                </tr>
              );
            })}
          </tbody>
        </table>

        <div className="data-table-footer">
          <span>Showing {filtered.length} of {parcels.length} parcels</span>
          <div className="pagination">
            <button className="active">1</button>
          </div>
        </div>
      </div>
    </div>
  );
}

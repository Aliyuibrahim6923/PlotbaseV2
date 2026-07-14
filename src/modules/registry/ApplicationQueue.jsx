import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { applications, getCitizenById, workflowStages, getStatusColor } from '../../data/mockData';
import { Search, Filter } from 'lucide-react';

const stageBadgeColor = (stageIndex) => {
  if (stageIndex >= 9) return 'green';
  if (stageIndex >= 7) return 'blue';
  if (stageIndex === 0) return 'amber';
  return 'blue';
};

export default function ApplicationQueue() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [filterStage, setFilterStage] = useState('All');
  const [filterType, setFilterType] = useState('All');

  const types = ['All', ...new Set(applications.map(a => a.type))];

  const filtered = applications.filter(a => {
    const citizen = getCitizenById(a.applicantId);
    const matchSearch = a.id.toLowerCase().includes(search.toLowerCase()) ||
      (citizen?.name || '').toLowerCase().includes(search.toLowerCase());
    const matchStage = filterStage === 'All' || workflowStages[a.currentStage] === filterStage;
    const matchType = filterType === 'All' || a.type === filterType;
    return matchSearch && matchStage && matchType;
  });

  return (
    <div className="animate-in">
      <div className="page-header">
        <div className="page-header-row">
          <div>
            <h1>Land Registry</h1>
            <p>Application processing queue — track from submission to archival</p>
          </div>
        </div>
      </div>

      <div className="data-table-wrapper">
        <div className="data-table-toolbar">
          <div className="data-table-toolbar-left">
            <div className="search-input-wrapper">
              <Search />
              <input className="form-input" placeholder="Search by ID or applicant..." value={search} onChange={e => setSearch(e.target.value)} />
            </div>
          </div>
          <div className="data-table-toolbar-right">
            <select className="form-select" value={filterType} onChange={e => setFilterType(e.target.value)} style={{ width: 180 }}>
              {types.map(t => <option key={t}>{t}</option>)}
            </select>
            <select className="form-select" value={filterStage} onChange={e => setFilterStage(e.target.value)} style={{ width: 180 }}>
              <option>All</option>
              {workflowStages.map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
        </div>

        <table className="data-table">
          <thead>
            <tr>
              <th>Application ID</th>
              <th>Applicant</th>
              <th>Type</th>
              <th>Parcel</th>
              <th>Current Stage</th>
              <th>Date Submitted</th>
              <th>Priority</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(app => {
              const citizen = getCitizenById(app.applicantId);
              return (
                <tr key={app.id} className="clickable" onClick={() => navigate(`/registry/${app.id}`)}>
                  <td><span style={{ fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-primary)' }}>{app.id}</span></td>
                  <td>{citizen?.name || '—'}</td>
                  <td>{app.type}</td>
                  <td><span className="mono text-sm">{app.parcelId}</span></td>
                  <td>
                    <span className={`badge ${stageBadgeColor(app.currentStage)}`}>
                      <span className="badge-dot"></span>
                      {workflowStages[app.currentStage]}
                    </span>
                  </td>
                  <td>{app.dateSubmitted}</td>
                  <td>
                    <span className={`badge ${app.priority === 'High' ? 'red' : app.priority === 'Low' ? 'gray' : 'amber'}`}>
                      {app.priority}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        <div className="data-table-footer">
          <span>Showing {filtered.length} of {applications.length} applications</span>
          <div className="pagination">
            <button className="active">1</button>
          </div>
        </div>
      </div>
    </div>
  );
}

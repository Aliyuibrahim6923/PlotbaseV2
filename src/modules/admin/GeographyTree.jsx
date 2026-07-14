import { useState } from 'react';
import { geography } from '../../data/mockData';
import { ChevronRight, MapPin, Building, Map } from 'lucide-react';

export default function GeographyTree() {
  const [expanded, setExpanded] = useState({ state: true, 'Kaduna North': true });
  const [selected, setSelected] = useState(null);

  const toggle = (key) => setExpanded(prev => ({ ...prev, [key]: !prev[key] }));

  return (
    <div className="animate-in">
      <div className="page-header">
        <h1>Geography</h1>
        <p>Administrative boundaries — State → LGA → District → Community</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-5)' }}>
        {/* Tree */}
        <div className="card">
          <div className="card-header"><h3><Map size={16} style={{ marginRight: 6, verticalAlign: -2 }} />Administrative Hierarchy</h3></div>
          <div className="card-body">
            {/* State Level */}
            <div className="tree-view">
              <div className="tree-node-header" onClick={() => toggle('state')} style={{ fontWeight: 'var(--font-weight-bold)', fontSize: 'var(--font-size-md)' }}>
                <div className={`tree-node-toggle ${expanded.state ? 'expanded' : ''}`}><ChevronRight size={14} /></div>
                <Building size={16} style={{ color: 'var(--color-primary)' }} />
                <span>{geography.state} State</span>
              </div>

              {expanded.state && geography.lgas.map(lga => (
                <div key={lga.name} className="tree-node">
                  <div className="tree-node-header" onClick={() => toggle(lga.name)}>
                    <div className={`tree-node-toggle ${expanded[lga.name] ? 'expanded' : ''}`}><ChevronRight size={14} /></div>
                    <MapPin size={14} style={{ color: 'var(--color-blue)' }} />
                    <span>{lga.name} LGA</span>
                    <span className="badge gray" style={{ marginLeft: 'auto' }}>{lga.districts.length}</span>
                  </div>

                  {expanded[lga.name] && lga.districts.map(district => (
                    <div key={district.name} className="tree-node">
                      <div
                        className={`tree-node-header ${selected === district.name ? 'selected' : ''}`}
                        onClick={() => { setSelected(district.name); toggle(`d-${district.name}`); }}
                      >
                        <div className={`tree-node-toggle ${expanded[`d-${district.name}`] ? 'expanded' : ''}`}><ChevronRight size={14} /></div>
                        <span>{district.name}</span>
                        <span className="badge gray" style={{ marginLeft: 'auto' }}>{district.communities.length}</span>
                      </div>

                      {expanded[`d-${district.name}`] && district.communities.map(community => (
                        <div key={community} className="tree-node">
                          <div className="tree-node-header" onClick={() => setSelected(community)} style={{ color: selected === community ? 'var(--color-primary)' : undefined }}>
                            <div style={{ width: 14 }} />
                            <span style={{ fontSize: 'var(--font-size-xs)' }}>• {community}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Details Panel */}
        <div className="card" style={{ alignSelf: 'start', position: 'sticky', top: 80 }}>
          <div className="card-header"><h3>Location Details</h3></div>
          <div className="card-body">
            {selected ? (
              <div className="info-grid" style={{ gridTemplateColumns: '1fr' }}>
                <div className="info-item"><label>Name</label><span>{selected}</span></div>
                <div className="info-item"><label>State</label><span>Kaduna</span></div>
                <div className="info-item"><label>Status</label><span className="badge green"><span className="badge-dot"></span>Active</span></div>
                <div className="info-item"><label>Parcels</label><span>{Math.floor(Math.random() * 50) + 10}</span></div>
                <div className="info-item"><label>Code</label><span className="mono">{`KD/${selected.substring(0, 3).toUpperCase()}`}</span></div>
              </div>
            ) : (
              <div className="empty-state" style={{ padding: 'var(--space-8) 0' }}>
                <MapPin size={32} style={{ opacity: 0.3 }} />
                <p style={{ fontSize: 'var(--font-size-sm)', marginTop: 8 }}>Select a location to view details</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

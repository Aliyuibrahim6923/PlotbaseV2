import { useState } from 'react';
import { parcels } from '../../data/mockData';
import { Layers, ZoomIn, ZoomOut, Maximize, Ruler, Download } from 'lucide-react';

const layerColors = {
  revenue: ['#DC2626', '#F97316', '#EAB308', '#22C55E'],
  landuse: ['#2563EB', '#059669', '#D97706', '#7C3AED', '#EC4899'],
  flood: ['#93C5FD', '#3B82F6', '#1D4ED8', '#1E3A5F'],
};

export default function GISAnalytics() {
  const [layers, setLayers] = useState({ parcels: true, revenue: false, landuse: false, flood: false });

  const toggleLayer = (layer) => setLayers(prev => ({ ...prev, [layer]: !prev[layer] }));

  return (
    <div className="animate-in">
      <div className="page-header">
        <div className="page-header-row">
          <div>
            <h1>GIS Analytics</h1>
            <p>Spatial analysis and map overlays — Kaduna State</p>
          </div>
          <div className="page-header-actions">
            <button className="btn btn-secondary"><Download size={16} /> Export Map</button>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 280px', gap: 'var(--space-5)' }}>
        {/* Map Area */}
        <div className="card" style={{ overflow: 'hidden' }}>
          <div style={{
            height: 560, position: 'relative',
            background: 'linear-gradient(135deg, #E8F5F1 0%, #D1E7DD 30%, #E2E8F0 60%, #DBEAFE 100%)',
          }}>
            {/* SVG Map */}
            <svg width="100%" height="100%" viewBox="0 0 800 560">
              {/* Grid lines */}
              {Array.from({ length: 20 }).map((_, i) => (
                <g key={i}>
                  <line x1={i * 40} y1="0" x2={i * 40} y2="560" stroke="rgba(0,0,0,0.04)" strokeWidth="1" />
                  <line x1="0" y1={i * 28} x2="800" y2={i * 28} stroke="rgba(0,0,0,0.04)" strokeWidth="1" />
                </g>
              ))}

              {/* District boundaries */}
              <path d="M100,80 L350,60 L400,200 L300,350 L120,300 Z" fill="rgba(10,110,92,0.05)" stroke="rgba(10,110,92,0.2)" strokeWidth="1" strokeDasharray="4" />
              <path d="M350,60 L600,50 L650,250 L400,200 Z" fill="rgba(37,99,235,0.05)" stroke="rgba(37,99,235,0.2)" strokeWidth="1" strokeDasharray="4" />
              <path d="M300,350 L400,200 L650,250 L700,450 L450,480 Z" fill="rgba(217,119,6,0.05)" stroke="rgba(217,119,6,0.2)" strokeWidth="1" strokeDasharray="4" />

              {/* District labels */}
              <text x="220" y="180" fontSize="13" fill="rgba(0,0,0,0.3)" fontWeight="600">KADUNA NORTH</text>
              <text x="460" y="140" fontSize="13" fill="rgba(0,0,0,0.3)" fontWeight="600">IGABI</text>
              <text x="480" y="380" fontSize="13" fill="rgba(0,0,0,0.3)" fontWeight="600">CHIKUN</text>
              <text x="180" y="380" fontSize="11" fill="rgba(0,0,0,0.2)" fontWeight="500">KADUNA SOUTH</text>

              {/* Parcel markers */}
              {layers.parcels && parcels.map((p, i) => {
                const x = 150 + (i % 5) * 120 + (i * 17) % 60;
                const y = 100 + Math.floor(i / 4) * 100 + (i * 31) % 80;
                return (
                  <g key={p.id}>
                    <rect x={x} y={y} width={30 + (p.area / 200)} height={20 + (p.area / 300)} rx="2"
                      fill={p.status === 'Dispute' ? 'rgba(220,38,38,0.3)' : p.status === 'Pending Survey' ? 'rgba(217,119,6,0.3)' : 'rgba(10,110,92,0.2)'}
                      stroke={p.status === 'Dispute' ? '#DC2626' : p.status === 'Pending Survey' ? '#D97706' : '#0A6E5C'}
                      strokeWidth="1.5"
                    />
                    <text x={x + 5} y={y + 12} fontSize="7" fill="#1E293B">{p.id.split('/').pop()}</text>
                  </g>
                );
              })}

              {/* Revenue heatmap overlay */}
              {layers.revenue && (
                <g opacity="0.4">
                  <circle cx="250" cy="200" r="80" fill="url(#heatRed)" />
                  <circle cx="500" cy="300" r="60" fill="url(#heatOrange)" />
                  <circle cx="180" cy="350" r="50" fill="url(#heatYellow)" />
                  <circle cx="550" cy="150" r="70" fill="url(#heatGreen)" />
                  <defs>
                    <radialGradient id="heatRed"><stop offset="0%" stopColor="#DC2626" stopOpacity="0.6"/><stop offset="100%" stopColor="#DC2626" stopOpacity="0"/></radialGradient>
                    <radialGradient id="heatOrange"><stop offset="0%" stopColor="#F97316" stopOpacity="0.5"/><stop offset="100%" stopColor="#F97316" stopOpacity="0"/></radialGradient>
                    <radialGradient id="heatYellow"><stop offset="0%" stopColor="#EAB308" stopOpacity="0.5"/><stop offset="100%" stopColor="#EAB308" stopOpacity="0"/></radialGradient>
                    <radialGradient id="heatGreen"><stop offset="0%" stopColor="#22C55E" stopOpacity="0.4"/><stop offset="100%" stopColor="#22C55E" stopOpacity="0"/></radialGradient>
                  </defs>
                </g>
              )}

              {/* Land use overlay */}
              {layers.landuse && (
                <g opacity="0.25">
                  <rect x="130" y="100" width="150" height="100" rx="4" fill="#2563EB" />
                  <rect x="370" y="80" width="180" height="120" rx="4" fill="#059669" />
                  <rect x="320" y="280" width="200" height="140" rx="4" fill="#D97706" />
                  <rect x="140" y="300" width="120" height="80" rx="4" fill="#7C3AED" />
                </g>
              )}

              {/* Flood risk overlay */}
              {layers.flood && (
                <g opacity="0.3">
                  <path d="M100,400 Q200,350 350,420 Q500,380 650,440 L650,500 L100,500 Z" fill="#3B82F6" />
                  <path d="M150,420 Q300,380 450,430 Q550,400 600,450 L600,480 L150,480 Z" fill="#1D4ED8" />
                </g>
              )}
            </svg>

            {/* Map Controls */}
            <div style={{ position: 'absolute', top: 12, right: 12, display: 'flex', flexDirection: 'column', gap: 4 }}>
              {[ZoomIn, ZoomOut, Maximize, Ruler].map((Icon, i) => (
                <button key={i} className="btn btn-secondary btn-icon" style={{ background: '#fff', boxShadow: 'var(--shadow-md)' }}>
                  <Icon size={16} />
                </button>
              ))}
            </div>

            {/* Scale bar */}
            <div style={{ position: 'absolute', bottom: 12, left: 12, background: 'white', padding: '4px 10px', borderRadius: 'var(--radius-sm)', fontSize: 'var(--font-size-xs)', boxShadow: 'var(--shadow-sm)', display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 60, height: 3, background: '#1E293B', position: 'relative' }}>
                <div style={{ position: 'absolute', left: 0, top: -3, width: 1, height: 9, background: '#1E293B' }} />
                <div style={{ position: 'absolute', right: 0, top: -3, width: 1, height: 9, background: '#1E293B' }} />
              </div>
              <span>1 km</span>
            </div>
          </div>
        </div>

        {/* Layer Controls */}
        <div>
          <div className="card" style={{ marginBottom: 'var(--space-5)' }}>
            <div className="card-header"><h3><Layers size={16} style={{ marginRight: 6, verticalAlign: -2 }} />Map Layers</h3></div>
            <div className="card-body">
              {[
                { key: 'parcels', label: 'Parcel Boundaries', color: '#0A6E5C' },
                { key: 'revenue', label: 'Revenue Heat Map', color: '#DC2626' },
                { key: 'landuse', label: 'Land Use Zones', color: '#2563EB' },
                { key: 'flood', label: 'Flood Risk Areas', color: '#3B82F6' },
              ].map(layer => (
                <div key={layer.key} className="toggle" style={{ marginBottom: 'var(--space-3)', width: '100%', justifyContent: 'space-between' }} onClick={() => toggleLayer(layer.key)}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{ width: 12, height: 12, borderRadius: 2, background: layer.color, opacity: layers[layer.key] ? 1 : 0.3 }} />
                    <span style={{ fontSize: 'var(--font-size-sm)' }}>{layer.label}</span>
                  </div>
                  <div className={`toggle-track ${layers[layer.key] ? 'active' : ''}`}>
                    <div className="toggle-thumb" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Legend */}
          <div className="card">
            <div className="card-header"><h3>Legend</h3></div>
            <div className="card-body">
              {layers.parcels && (
                <div style={{ marginBottom: 'var(--space-3)' }}>
                  <div style={{ fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-semibold)', marginBottom: 4 }}>Parcel Status</div>
                  {[{ color: '#0A6E5C', label: 'Registered' }, { color: '#D97706', label: 'Pending' }, { color: '#DC2626', label: 'Dispute' }].map((item, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 'var(--font-size-xs)', marginBottom: 2 }}>
                      <div style={{ width: 16, height: 10, background: `${item.color}33`, border: `1.5px solid ${item.color}`, borderRadius: 2 }} />
                      {item.label}
                    </div>
                  ))}
                </div>
              )}
              {layers.revenue && (
                <div style={{ marginBottom: 'var(--space-3)' }}>
                  <div style={{ fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-semibold)', marginBottom: 4 }}>Revenue Density</div>
                  <div style={{ display: 'flex', height: 10, borderRadius: 4, overflow: 'hidden', marginBottom: 4 }}>
                    {['#22C55E', '#EAB308', '#F97316', '#DC2626'].map((c, i) => <div key={i} style={{ flex: 1, background: c }} />)}
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)' }}>
                    <span>Low</span><span>High</span>
                  </div>
                </div>
              )}
              {layers.flood && (
                <div>
                  <div style={{ fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-semibold)', marginBottom: 4 }}>Flood Risk</div>
                  {[{ color: '#93C5FD', label: 'Low Risk' }, { color: '#3B82F6', label: 'Medium Risk' }, { color: '#1D4ED8', label: 'High Risk' }].map((item, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 'var(--font-size-xs)', marginBottom: 2 }}>
                      <div style={{ width: 16, height: 10, background: item.color, borderRadius: 2 }} />
                      {item.label}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

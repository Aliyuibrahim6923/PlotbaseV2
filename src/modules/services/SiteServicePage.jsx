import { useState } from 'react';
import { siteServiceSchemes } from '../../data/extendedMockData';
import { formatCurrency } from '../../data/mockData';
import { HardHat, Check, Zap, Droplets, MapPin, Route } from 'lucide-react';

export default function SiteServicePage() {
  const [selectedScheme, setSelectedScheme] = useState(siteServiceSchemes[0]);

  const infra = selectedScheme.infrastructure;

  return (
    <div className="animate-in">
      <div className="page-header">
        <div className="page-header-row">
          <div>
            <h1>Site Service Schemes</h1>
            <p>Government-serviced plot layouts with roads, drainage, electricity, and water</p>
          </div>
        </div>
      </div>

      {/* Scheme Selector */}
      <div style={{ display: 'flex', gap: 'var(--space-4)', marginBottom: 'var(--space-6)' }}>
        {siteServiceSchemes.map(scheme => (
          <div
            key={scheme.id}
            className="card"
            style={{
              flex: 1, cursor: 'pointer',
              borderColor: selectedScheme.id === scheme.id ? 'var(--color-primary)' : 'var(--color-border)',
              borderWidth: selectedScheme.id === scheme.id ? 2 : 1,
            }}
            onClick={() => setSelectedScheme(scheme)}
          >
            <div className="card-body" style={{ padding: 'var(--space-4)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginBottom: 'var(--space-3)' }}>
                <div style={{ width: 44, height: 44, borderRadius: 'var(--radius-lg)', background: selectedScheme.id === scheme.id ? 'var(--color-primary)' : 'var(--color-bg)', color: selectedScheme.id === scheme.id ? '#fff' : 'var(--color-text-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <HardHat size={22} />
                </div>
                <div>
                  <div style={{ fontWeight: 'var(--font-weight-semibold)' }}>{scheme.schemeName}</div>
                  <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)' }}>{scheme.lga} · {scheme.totalPlots} plots</div>
                </div>
              </div>
              <span className={`badge ${scheme.status === 'Completed' ? 'green' : 'blue'}`}>
                <span className="badge-dot"></span>{scheme.status}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 'var(--space-5)' }}>
        {/* Main Area */}
        <div>
          {/* Layout Visualization */}
          <div className="card" style={{ marginBottom: 'var(--space-5)' }}>
            <div className="card-header">
              <h3>Layout Plan — {selectedScheme.schemeName}</h3>
            </div>
            <div className="card-body" style={{ padding: 0 }}>
              <div style={{
                height: 360, position: 'relative',
                background: 'linear-gradient(135deg, #F8FAFC 0%, #E2E8F0 100%)',
                borderRadius: '0 0 var(--radius-lg) var(--radius-lg)',
              }}>
                <svg width="100%" height="100%" viewBox="0 0 700 360">
                  {/* Roads */}
                  <rect x="50" y="60" width="600" height="8" rx="2" fill="#94A3B8" />
                  <rect x="50" y="300" width="600" height="8" rx="2" fill="#94A3B8" />
                  <rect x="50" y="60" width="8" height="248" rx="2" fill="#94A3B8" />
                  <rect x="642" y="60" width="8" height="248" rx="2" fill="#94A3B8" />
                  <rect x="340" y="60" width="8" height="248" rx="2" fill="#94A3B8" opacity="0.6" />
                  <rect x="50" y="175" width="600" height="6" rx="2" fill="#94A3B8" opacity="0.4" />

                  {/* Plot blocks — row 1 */}
                  {Array.from({ length: 5 }).map((_, i) => (
                    <g key={`r1-${i}`}>
                      <rect x={70 + i * 54} y={78} width={48} height={36} rx="3"
                        fill={i < 4 ? 'rgba(10,110,92,0.2)' : 'rgba(148,163,184,0.2)'}
                        stroke={i < 4 ? '#0A6E5C' : '#94A3B8'} strokeWidth="1.5" />
                    </g>
                  ))}
                  {Array.from({ length: 5 }).map((_, i) => (
                    <g key={`r1b-${i}`}>
                      <rect x={358 + i * 56} y={78} width={48} height={36} rx="3"
                        fill={i < 3 ? 'rgba(10,110,92,0.2)' : 'rgba(148,163,184,0.2)'}
                        stroke={i < 3 ? '#0A6E5C' : '#94A3B8'} strokeWidth="1.5" />
                    </g>
                  ))}

                  {/* Plot blocks — row 2 */}
                  {Array.from({ length: 5 }).map((_, i) => (
                    <g key={`r2-${i}`}>
                      <rect x={70 + i * 54} y={126} width={48} height={36} rx="3"
                        fill="rgba(10,110,92,0.2)" stroke="#0A6E5C" strokeWidth="1.5" />
                    </g>
                  ))}
                  {Array.from({ length: 5 }).map((_, i) => (
                    <g key={`r2b-${i}`}>
                      <rect x={358 + i * 56} y={126} width={48} height={36} rx="3"
                        fill={i < 4 ? 'rgba(10,110,92,0.2)' : 'rgba(217,119,6,0.2)'}
                        stroke={i < 4 ? '#0A6E5C' : '#D97706'} strokeWidth="1.5" />
                    </g>
                  ))}

                  {/* Plot blocks — row 3 */}
                  {Array.from({ length: 5 }).map((_, i) => (
                    <g key={`r3-${i}`}>
                      <rect x={70 + i * 54} y={192} width={48} height={36} rx="3"
                        fill={i < 2 ? 'rgba(10,110,92,0.2)' : 'rgba(148,163,184,0.15)'}
                        stroke={i < 2 ? '#0A6E5C' : '#CBD5E1'} strokeWidth="1.5" />
                    </g>
                  ))}
                  {Array.from({ length: 5 }).map((_, i) => (
                    <g key={`r3b-${i}`}>
                      <rect x={358 + i * 56} y={192} width={48} height={36} rx="3"
                        fill="rgba(148,163,184,0.15)" stroke="#CBD5E1" strokeWidth="1.5" />
                    </g>
                  ))}

                  {/* Plot blocks — row 4 */}
                  {Array.from({ length: 5 }).map((_, i) => (
                    <g key={`r4-${i}`}>
                      <rect x={70 + i * 54} y={248} width={48} height={36} rx="3"
                        fill="rgba(148,163,184,0.15)" stroke="#CBD5E1" strokeWidth="1.5" />
                    </g>
                  ))}
                  {Array.from({ length: 5 }).map((_, i) => (
                    <g key={`r4b-${i}`}>
                      <rect x={358 + i * 56} y={248} width={48} height={36} rx="3"
                        fill="rgba(148,163,184,0.15)" stroke="#CBD5E1" strokeWidth="1.5" />
                    </g>
                  ))}

                  {/* Labels */}
                  <text x="350" y="40" textAnchor="middle" fontSize="12" fontWeight="600" fill="#1E293B">{selectedScheme.schemeName}</text>
                  <text x="350" y="345" textAnchor="middle" fontSize="9" fill="#94A3B8">Roads shown in gray · Green = serviced · Amber = in progress</text>
                </svg>
              </div>
            </div>
          </div>

          {/* Plot Pricing */}
          <div className="card">
            <div className="card-header"><h3>Plot Pricing</h3></div>
            <div className="card-body" style={{ padding: 0 }}>
              <table className="data-table">
                <thead><tr><th>Plot Size</th><th style={{ textAlign: 'right' }}>Cost per Plot</th><th>Availability</th></tr></thead>
                <tbody>
                  {Object.entries(selectedScheme.costPerPlot).map(([size, cost]) => (
                    <tr key={size}>
                      <td style={{ fontWeight: 'var(--font-weight-medium)' }}>{size}</td>
                      <td style={{ textAlign: 'right', fontWeight: 'var(--font-weight-semibold)' }}>{formatCurrency(cost)}</td>
                      <td><span className="badge green"><span className="badge-dot"></span>Available</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Panel */}
        <div>
          {/* Scheme Info */}
          <div className="card" style={{ marginBottom: 'var(--space-5)' }}>
            <div className="card-header"><h3>Scheme Details</h3></div>
            <div className="card-body">
              <div className="info-grid" style={{ gridTemplateColumns: '1fr' }}>
                <div className="info-item"><label>Scheme ID</label><span>{selectedScheme.id}</span></div>
                <div className="info-item"><label>Location</label><span>{selectedScheme.location}</span></div>
                <div className="info-item"><label>LGA</label><span>{selectedScheme.lga}</span></div>
                <div className="info-item"><label>Developer</label><span>{selectedScheme.developer}</span></div>
                <div className="info-item"><label>Plot Sizes</label><span>{selectedScheme.plotSizes.join(', ')}</span></div>
                <div className="info-item"><label>Timeline</label><span>{selectedScheme.startDate} → {selectedScheme.expectedCompletion}</span></div>
              </div>
            </div>
          </div>

          {/* Infrastructure Progress */}
          <div className="card" style={{ marginBottom: 'var(--space-5)' }}>
            <div className="card-header"><h3>Infrastructure Progress</h3></div>
            <div className="card-body">
              {[
                { key: 'roads', label: 'Roads', icon: Route, color: '#64748B' },
                { key: 'drainage', label: 'Drainage', icon: Droplets, color: '#3B82F6' },
                { key: 'electricity', label: 'Electricity', icon: Zap, color: '#F59E0B' },
                { key: 'water', label: 'Water Supply', icon: Droplets, color: '#06B6D4' },
              ].map(item => {
                const data = infra[item.key];
                const pct = Math.round((data.completed / data.planned) * 100);
                return (
                  <div key={item.key} style={{ marginBottom: 'var(--space-4)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 'var(--font-size-sm)' }}>
                        <item.icon size={14} style={{ color: item.color }} />
                        {item.label}
                      </div>
                      <span style={{ fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-semibold)' }}>
                        {data.completed}/{data.planned} {data.unit}
                      </span>
                    </div>
                    <div style={{ height: 6, background: 'var(--color-bg)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
                      <div style={{
                        width: `${pct}%`, height: '100%', background: pct === 100 ? 'var(--color-green)' : item.color,
                        borderRadius: 'var(--radius-full)', transition: 'width 0.6s ease',
                      }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Allocation Progress */}
          <div className="card">
            <div className="card-header"><h3>Allocation Status</h3></div>
            <div className="card-body">
              <div style={{ textAlign: 'center', marginBottom: 'var(--space-4)' }}>
                <div style={{ fontSize: 'var(--font-size-3xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-primary)' }}>
                  {Math.round((selectedScheme.allocatedPlots / selectedScheme.totalPlots) * 100)}%
                </div>
                <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)' }}>Plots Allocated</div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-around', fontSize: 'var(--font-size-sm)' }}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontWeight: 'var(--font-weight-bold)', color: 'var(--color-primary)' }}>{selectedScheme.servicedPlots}</div>
                  <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)' }}>Serviced</div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontWeight: 'var(--font-weight-bold)', color: 'var(--color-green)' }}>{selectedScheme.allocatedPlots}</div>
                  <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)' }}>Allocated</div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontWeight: 'var(--font-weight-bold)', color: 'var(--color-amber)' }}>{selectedScheme.totalPlots - selectedScheme.allocatedPlots}</div>
                  <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)' }}>Remaining</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { documents } from '../../data/mockData';
import { Search, Grid, List, X, FileText, Eye, QrCode, Clock } from 'lucide-react';

export default function DocumentLibrary() {
  const [search, setSearch] = useState('');
  const [viewMode, setViewMode] = useState('grid');
  const [filterType, setFilterType] = useState('All');
  const [selectedDoc, setSelectedDoc] = useState(null);

  const types = ['All', ...new Set(documents.map(d => d.type))];

  const filtered = documents.filter(d => {
    const matchSearch = d.title.toLowerCase().includes(search.toLowerCase());
    const matchType = filterType === 'All' || d.type === filterType;
    return matchSearch && matchType;
  });

  return (
    <div className="animate-in">
      <div className="page-header">
        <div className="page-header-row">
          <div>
            <h1>Document Library</h1>
            <p>Electronic document management with OCR and version control</p>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="data-table-toolbar">
          <div className="data-table-toolbar-left">
            <div className="search-input-wrapper">
              <Search />
              <input className="form-input" placeholder="Search documents..." value={search} onChange={e => setSearch(e.target.value)} />
            </div>
            <select className="form-select" value={filterType} onChange={e => setFilterType(e.target.value)} style={{ width: 120 }}>
              {types.map(t => <option key={t}>{t}</option>)}
            </select>
          </div>
          <div className="data-table-toolbar-right">
            <button className={`btn btn-icon ${viewMode === 'grid' ? 'btn-primary' : 'btn-ghost'}`} onClick={() => setViewMode('grid')}><Grid size={16} /></button>
            <button className={`btn btn-icon ${viewMode === 'list' ? 'btn-primary' : 'btn-ghost'}`} onClick={() => setViewMode('list')}><List size={16} /></button>
          </div>
        </div>
        <div className="card-body">
          {viewMode === 'grid' ? (
            <div className="doc-grid">
              {filtered.map(doc => (
                <div key={doc.id} className="doc-card" onClick={() => setSelectedDoc(doc)}>
                  <div className={`doc-card-icon ${doc.type.toLowerCase()}`}>{doc.type}</div>
                  <h4>{doc.title}</h4>
                  <p>{doc.size} · {doc.uploadDate}</p>
                  <p style={{ marginTop: 4 }}>by {doc.uploadedBy}</p>
                </div>
              ))}
            </div>
          ) : (
            <table className="data-table">
              <thead>
                <tr>
                  <th>Document</th>
                  <th>Type</th>
                  <th>Linked Parcel</th>
                  <th>Size</th>
                  <th>Uploaded By</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(doc => (
                  <tr key={doc.id} className="clickable" onClick={() => setSelectedDoc(doc)}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div className={`doc-card-icon ${doc.type.toLowerCase()}`} style={{ width: 28, height: 28, fontSize: 9 }}>{doc.type}</div>
                        <span style={{ fontWeight: 'var(--font-weight-medium)' }}>{doc.title}</span>
                      </div>
                    </td>
                    <td>{doc.type}</td>
                    <td><span className="mono text-sm">{doc.linkedParcel}</span></td>
                    <td>{doc.size}</td>
                    <td>{doc.uploadedBy}</td>
                    <td>{doc.uploadDate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Slide Panel */}
      {selectedDoc && (
        <>
          <div className="slide-panel-overlay" onClick={() => setSelectedDoc(null)} />
          <div className="slide-panel">
            <div className="slide-panel-header">
              <h3 style={{ fontSize: 'var(--font-size-md)' }}>{selectedDoc.title}</h3>
              <button className="modal-close" onClick={() => setSelectedDoc(null)}><X size={18} /></button>
            </div>
            <div className="slide-panel-body">
              {/* Preview area */}
              <div style={{
                height: 200, background: 'var(--color-bg)', borderRadius: 'var(--radius-md)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 'var(--space-5)',
                border: '1px solid var(--color-border)',
              }}>
                <div style={{ textAlign: 'center', color: 'var(--color-text-muted)' }}>
                  <FileText size={40} style={{ opacity: 0.4, marginBottom: 8 }} />
                  <p style={{ fontSize: 'var(--font-size-sm)' }}>Document Preview</p>
                  <p style={{ fontSize: 'var(--font-size-xs)' }}>{selectedDoc.type} · {selectedDoc.size}</p>
                </div>
              </div>

              {/* Metadata */}
              <div className="info-grid" style={{ gridTemplateColumns: '1fr 1fr', marginBottom: 'var(--space-5)' }}>
                <div className="info-item"><label>Document ID</label><span>{selectedDoc.id}</span></div>
                <div className="info-item"><label>Type</label><span>{selectedDoc.type}</span></div>
                <div className="info-item"><label>Linked Parcel</label><span>{selectedDoc.linkedParcel}</span></div>
                <div className="info-item"><label>Application</label><span>{selectedDoc.linkedApplication}</span></div>
                <div className="info-item"><label>Uploaded By</label><span>{selectedDoc.uploadedBy}</span></div>
                <div className="info-item"><label>Upload Date</label><span>{selectedDoc.uploadDate}</span></div>
              </div>

              {/* OCR Text */}
              {selectedDoc.ocrText && (
                <div style={{ marginBottom: 'var(--space-5)' }}>
                  <h4 style={{ fontSize: 'var(--font-size-sm)', marginBottom: 'var(--space-2)', display: 'flex', alignItems: 'center', gap: 6 }}>
                    <Eye size={14} /> OCR-Extracted Text
                  </h4>
                  <div style={{
                    background: 'var(--color-bg)', padding: 'var(--space-4)', borderRadius: 'var(--radius-md)',
                    fontFamily: 'monospace', fontSize: 'var(--font-size-xs)', lineHeight: 1.6,
                    whiteSpace: 'pre-wrap', color: 'var(--color-text-secondary)', border: '1px solid var(--color-border)',
                  }}>
                    {selectedDoc.ocrText}
                  </div>
                </div>
              )}

              {/* Version History */}
              <div style={{ marginBottom: 'var(--space-5)' }}>
                <h4 style={{ fontSize: 'var(--font-size-sm)', marginBottom: 'var(--space-3)', display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Clock size={14} /> Version History
                </h4>
                {selectedDoc.versions.map((v, i) => (
                  <div key={i} style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    padding: 'var(--space-2) var(--space-3)', borderBottom: '1px solid var(--color-border-light)',
                  }}>
                    <div>
                      <span style={{ fontWeight: 'var(--font-weight-semibold)', fontSize: 'var(--font-size-sm)' }}>v{v.version}</span>
                      <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)', marginLeft: 8 }}>{v.notes}</span>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)' }}>{v.date}</div>
                      <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)' }}>{v.uploadedBy}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Verify Button */}
              <button className="btn btn-secondary" style={{ width: '100%' }}>
                <QrCode size={16} /> Verify Document via QR
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

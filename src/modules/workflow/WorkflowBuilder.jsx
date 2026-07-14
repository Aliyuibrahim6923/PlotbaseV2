import { useState } from 'react';
import { workflowStages } from '../../data/mockData';
import { Save, Play, Plus, Settings } from 'lucide-react';

const stageConfig = [
  { role: 'System', sla: 'Immediate', color: '#64748B' },
  { role: 'Document Officer', sla: '3 days', color: '#2563EB' },
  { role: 'Survey Officer', sla: '10 days', color: '#0A6E5C' },
  { role: 'Revenue Officer', sla: '5 days', color: '#D97706' },
  { role: 'Legal Unit', sla: '7 days', color: '#7C3AED' },
  { role: 'Registrar', sla: '5 days', color: '#0A6E5C' },
  { role: "Governor's Office", sla: '14 days', color: '#DC2626' },
  { role: 'System', sla: 'Immediate', color: '#64748B' },
  { role: 'System', sla: 'Immediate', color: '#64748B' },
  { role: 'System', sla: 'Immediate', color: '#64748B' },
];

export default function WorkflowBuilder() {
  const [selectedStage, setSelectedStage] = useState(null);

  return (
    <div className="animate-in">
      <div className="page-header">
        <div className="page-header-row">
          <div>
            <h1>Workflow Engine</h1>
            <p>Configure and visualize approval workflows</p>
          </div>
          <div className="page-header-actions">
            <button className="btn btn-secondary"><Plus size={16} /> Add Stage</button>
            <button className="btn btn-secondary"><Save size={16} /> Save Draft</button>
            <button className="btn btn-primary"><Play size={16} /> Publish</button>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 'var(--space-5)' }}>
        {/* Canvas */}
        <div className="workflow-canvas">
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0 }}>
            {workflowStages.map((stage, i) => (
              <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div
                  className={`workflow-node ${selectedStage === i ? 'active' : ''}`}
                  onClick={() => setSelectedStage(i)}
                  style={{ borderLeftColor: stageConfig[i].color, borderLeftWidth: 4 }}
                >
                  <h4>{stage}</h4>
                  <p style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                    <span style={{ color: stageConfig[i].color }}>●</span>
                    {stageConfig[i].role}
                  </p>
                  <p>SLA: {stageConfig[i].sla}</p>
                </div>
                {i < workflowStages.length - 1 && (
                  <svg width="2" height="32" style={{ margin: '0' }}>
                    <line x1="1" y1="0" x2="1" y2="32" stroke="var(--color-border)" strokeWidth="2" />
                    <polygon points="-4,24 1,32 6,24" fill="var(--color-border)" />
                  </svg>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Side Panel */}
        <div className="card" style={{ alignSelf: 'start', position: 'sticky', top: 80 }}>
          <div className="card-header">
            <h3><Settings size={16} style={{ marginRight: 6, verticalAlign: -2 }} />Stage Properties</h3>
          </div>
          <div className="card-body">
            {selectedStage !== null ? (
              <>
                <div className="form-group">
                  <label className="form-label">Stage Name</label>
                  <input className="form-input" value={workflowStages[selectedStage]} readOnly />
                </div>
                <div className="form-group">
                  <label className="form-label">Assigned Role</label>
                  <input className="form-input" value={stageConfig[selectedStage].role} readOnly />
                </div>
                <div className="form-group">
                  <label className="form-label">SLA Duration</label>
                  <input className="form-input" value={stageConfig[selectedStage].sla} readOnly />
                </div>
                <div className="form-group">
                  <label className="form-label">Auto-Escalation</label>
                  <select className="form-select">
                    <option>After SLA breach — notify supervisor</option>
                    <option>After 2× SLA — escalate to admin</option>
                    <option>No escalation</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Notifications</label>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                    {['Email to applicant', 'SMS to applicant', 'In-app to next officer'].map((n, i) => (
                      <label key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 'var(--font-size-sm)', cursor: 'pointer' }}>
                        <input type="checkbox" defaultChecked={i < 2} /> {n}
                      </label>
                    ))}
                  </div>
                </div>
              </>
            ) : (
              <div className="empty-state" style={{ padding: 'var(--space-8) var(--space-4)' }}>
                <Settings size={32} style={{ opacity: 0.3, margin: '0 auto 8px' }} />
                <p style={{ fontSize: 'var(--font-size-sm)' }}>Select a workflow stage to view and edit its properties</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

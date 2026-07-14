import { useParams, useNavigate } from 'react-router-dom';
import { applications, getCitizenById, getParcelById } from '../../data/mockData';
import { ArrowLeft, Download, Printer } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';

export default function CertificateView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const app = applications.find(a => a.id === id);

  if (!app) return <div className="empty-state"><h3>Application not found</h3></div>;

  const citizen = getCitizenById(app.applicantId);
  const parcel = getParcelById(app.parcelId);
  const certNo = `KD/COO/2026/${String(parseInt(app.id.split('-')[2])).padStart(4, '0')}`;

  return (
    <div className="animate-in">
      <div className="page-header">
        <div className="page-header-row">
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)' }}>
            <button className="btn btn-ghost btn-icon" onClick={() => navigate(`/registry/${id}`)}><ArrowLeft size={18} /></button>
            <div>
              <h1>Certificate of Occupancy</h1>
              <p>{certNo}</p>
            </div>
          </div>
          <div className="page-header-actions">
            <button className="btn btn-secondary"><Printer size={16} /> Print</button>
            <button className="btn btn-primary"><Download size={16} /> Download PDF</button>
          </div>
        </div>
      </div>

      <div className="certificate animate-in animate-in-delay-1">
        <div className="certificate-header">
          {/* Coat of Arms placeholder */}
          <div style={{
            width: 80, height: 80, borderRadius: 'var(--radius-full)',
            background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%)',
            margin: '0 auto var(--space-4)', display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff', fontWeight: 'var(--font-weight-bold)', fontSize: '28px',
          }}>
            KD
          </div>
          <h1>Kaduna State of Nigeria</h1>
          <h2>Certificate of Occupancy</h2>
          <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', marginTop: 'var(--space-2)' }}>
            Issued under the Land Use Act, Cap L5, Laws of the Federation of Nigeria, 2004
          </p>
          <div style={{ marginTop: 'var(--space-3)', fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--color-primary)' }}>
            Certificate No: {certNo}
          </div>
        </div>

        <div className="certificate-body">
          <p style={{ fontSize: 'var(--font-size-md)', color: 'var(--color-text)' }}>
            This is to certify that a statutory right of occupancy over the land described hereunder has been granted to:
          </p>

          <div className="grantee">{citizen?.name}</div>

          <div style={{ maxWidth: 500, margin: '0 auto', textAlign: 'left', marginTop: 'var(--space-6)' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <tbody>
                {[
                  ['Parcel ID', parcel?.id],
                  ['Location', parcel?.address],
                  ['Local Government Area', parcel?.lga],
                  ['Area', `${parcel?.area.toLocaleString()} square meters`],
                  ['Land Use', parcel?.landUse],
                  ['Survey Plan No.', parcel?.surveyPlanNo],
                  ['Term', '99 years from the date of this certificate'],
                  ['Commencement Date', app.dateSubmitted],
                ].map(([label, value], i) => (
                  <tr key={i}>
                    <td style={{ padding: '8px 12px', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', fontWeight: 'var(--font-weight-medium)', borderBottom: '1px solid var(--color-border-light)', width: '40%' }}>{label}</td>
                    <td style={{ padding: '8px 12px', fontSize: 'var(--font-size-sm)', color: 'var(--color-text)', fontWeight: 'var(--font-weight-semibold)', borderBottom: '1px solid var(--color-border-light)' }}>{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', marginTop: 'var(--space-6)', maxWidth: 500, margin: 'var(--space-6) auto 0', lineHeight: 1.7 }}>
            Subject to the provisions of the Land Use Act and the payment of such ground rent and other obligations as may be prescribed. This certificate is protected by digital signature and can be verified using the QR code below.
          </p>
        </div>

        <div className="certificate-footer">
          <div className="certificate-signature">
            <div className="certificate-signature-line" />
            <p style={{ fontWeight: 'var(--font-weight-semibold)' }}>His Excellency</p>
            <p>Executive Governor, Kaduna State</p>
            <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)', marginTop: 4 }}>
              Digitally signed on {app.stageHistory.find(s => s.stage === 8)?.date || '2026-03-02'}
            </p>
          </div>

          <div style={{ textAlign: 'center' }}>
            <QRCodeSVG
              value={`https://verify.plotbase.kd.gov.ng/cert/${certNo}`}
              size={100}
              level="M"
              bgColor="#FFFFF8"
              fgColor="#1A2B4A"
            />
            <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)', marginTop: 'var(--space-2)' }}>
              Scan to verify
            </p>
          </div>

          <div className="certificate-signature">
            <div className="certificate-signature-line" />
            <p style={{ fontWeight: 'var(--font-weight-semibold)' }}>Uche Okwuosa</p>
            <p>Chief Registrar of Lands</p>
            <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)', marginTop: 4 }}>
              Kaduna State
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

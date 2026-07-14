// ============================================================
// PlotBase — Shared Mock Data (Kaduna State, Nigeria)
// All entities cross-reference each other for demo consistency.
// ============================================================

// ── Geography ────────────────────────────────────────────────
export const geography = {
  state: 'Kaduna',
  lgas: [
    {
      name: 'Kaduna North',
      districts: [
        { name: 'Unguwan Rimi', communities: ['Unguwan Rimi GRA', 'Badarawa', 'Malali'] },
        { name: 'Kabala West', communities: ['Kabala Costain', 'Kabala Doki', 'Television'] },
        { name: 'Hayin Banki', communities: ['Hayin Banki', 'Unguwan Shanu'] },
      ],
    },
    {
      name: 'Kaduna South',
      districts: [
        { name: 'Barnawa', communities: ['Barnawa GRA', 'Narayi', 'Kakuri'] },
        { name: 'Tudun Wada', communities: ['Tudun Wada', 'Gonin Gora', 'Sabon Tasha'] },
      ],
    },
    {
      name: 'Chikun',
      districts: [
        { name: 'Rido', communities: ['Rido', 'Maraban Rido', 'Kujama'] },
        { name: 'Gonin Gora', communities: ['Gonin Gora', 'Toll Gate'] },
      ],
    },
    {
      name: 'Igabi',
      districts: [
        { name: 'Rigasa', communities: ['Rigasa', 'Kudenda', 'Rigachikun'] },
        { name: 'Turunku', communities: ['Turunku', 'Afaka'] },
      ],
    },
    {
      name: 'Zaria',
      districts: [
        { name: 'Sabon Gari', communities: ['Sabon Gari', 'Samaru'] },
        { name: 'Tudun Wada Zaria', communities: ['Tudun Wada', 'Kofar Gayan'] },
      ],
    },
  ],
};

// ── Departments ──────────────────────────────────────────────
export const departments = [
  { id: 'DEPT-001', name: 'Land Registry', head: 'Uche Okwuosa', staffCount: 24, email: 'registry@plotbase.kd.gov.ng' },
  { id: 'DEPT-002', name: 'Survey & Geoinformatics', head: 'Tunde Bakare', staffCount: 18, email: 'survey@plotbase.kd.gov.ng' },
  { id: 'DEPT-003', name: 'Revenue & Billing', head: 'Fatima Aliyu', staffCount: 12, email: 'revenue@plotbase.kd.gov.ng' },
  { id: 'DEPT-004', name: 'GIS & Mapping', head: 'Emeka Nwankwo', staffCount: 8, email: 'gis@plotbase.kd.gov.ng' },
  { id: 'DEPT-005', name: 'Administration', head: 'Aisha Mohammed', staffCount: 15, email: 'admin@plotbase.kd.gov.ng' },
];

// ── Staff Users ──────────────────────────────────────────────
export const staffUsers = [
  { id: 'USR-001', name: 'Aisha Mohammed', role: 'Super Admin', department: 'Administration', email: 'aisha.m@plotbase.kd.gov.ng', lastLogin: '2026-07-14 09:15', status: 'active', avatar: 'AM' },
  { id: 'USR-002', name: 'Uche Okwuosa', role: 'Registrar', department: 'Land Registry', email: 'uche.o@plotbase.kd.gov.ng', lastLogin: '2026-07-14 08:42', status: 'active', avatar: 'UO' },
  { id: 'USR-003', name: 'Fatima Aliyu', role: 'Revenue Officer', department: 'Revenue & Billing', email: 'fatima.a@plotbase.kd.gov.ng', lastLogin: '2026-07-14 10:05', status: 'active', avatar: 'FA' },
  { id: 'USR-004', name: 'Tunde Bakare', role: 'Survey Officer', department: 'Survey & Geoinformatics', email: 'tunde.b@plotbase.kd.gov.ng', lastLogin: '2026-07-13 16:30', status: 'active', avatar: 'TB' },
  { id: 'USR-005', name: 'Emeka Nwankwo', role: 'GIS Officer', department: 'GIS & Mapping', email: 'emeka.n@plotbase.kd.gov.ng', lastLogin: '2026-07-14 07:58', status: 'active', avatar: 'EN' },
  { id: 'USR-006', name: 'Hadiza Bello', role: 'Registrar', department: 'Land Registry', email: 'hadiza.b@plotbase.kd.gov.ng', lastLogin: '2026-07-12 14:20', status: 'active', avatar: 'HB' },
  { id: 'USR-007', name: 'Chidi Eze', role: 'Survey Officer', department: 'Survey & Geoinformatics', email: 'chidi.e@plotbase.kd.gov.ng', lastLogin: '2026-07-14 11:00', status: 'active', avatar: 'CE' },
  { id: 'USR-008', name: 'Yakubu Danladi', role: 'Revenue Officer', department: 'Revenue & Billing', email: 'yakubu.d@plotbase.kd.gov.ng', lastLogin: '2026-07-13 09:45', status: 'inactive', avatar: 'YD' },
];

// ── Citizens ─────────────────────────────────────────────────
export const citizens = [
  { id: 'CIT-001', name: 'Amaka Obi', nin: '12345678901', phone: '+234 803 456 7890', email: 'amaka.obi@gmail.com', address: '12 Kachia Road, Barnawa, Kaduna', gender: 'Female', occupation: 'Businesswoman' },
  { id: 'CIT-002', name: 'Ibrahim Musa', nin: '23456789012', phone: '+234 806 123 4567', email: 'ibrahim.musa@yahoo.com', address: '5 Sultan Road, Unguwan Rimi, Kaduna', gender: 'Male', occupation: 'Civil Servant' },
  { id: 'CIT-003', name: 'Grace Adeyemi', nin: '34567890123', phone: '+234 701 234 5678', email: 'grace.adeyemi@outlook.com', address: '28 Independence Way, Kaduna', gender: 'Female', occupation: 'Lawyer' },
  { id: 'CIT-004', name: 'Sani Abdullahi', nin: '45678901234', phone: '+234 802 345 6789', email: 'sani.a@gmail.com', address: '3 Ahmadu Bello Way, Zaria', gender: 'Male', occupation: 'Architect' },
  { id: 'CIT-005', name: 'Ngozi Ike', nin: '56789012345', phone: '+234 905 678 9012', email: 'ngozi.ike@hotmail.com', address: '15 Yakubu Gowon Way, Kaduna', gender: 'Female', occupation: 'Developer' },
  { id: 'CIT-006', name: 'Musa Garba', nin: '67890123456', phone: '+234 810 789 0123', email: 'musa.g@gmail.com', address: '7 Rigasa Road, Igabi', gender: 'Male', occupation: 'Farmer' },
  { id: 'CIT-007', name: 'Chioma Uzoma', nin: '78901234567', phone: '+234 703 890 1234', email: 'chioma.u@yahoo.com', address: '22 Sabon Tasha, Chikun', gender: 'Female', occupation: 'Teacher' },
  { id: 'CIT-008', name: 'Aliyu Bature', nin: '89012345678', phone: '+234 816 901 2345', email: 'aliyu.b@outlook.com', address: '9 Kabala West, Kaduna North', gender: 'Male', occupation: 'Merchant' },
];

// ── Parcels ──────────────────────────────────────────────────
export const parcels = [
  { id: 'KD/KN/001', lga: 'Kaduna North', district: 'Unguwan Rimi', address: 'Plot 12, Unguwan Rimi GRA', area: 1200, landUse: 'Residential', status: 'Registered', ownerId: 'CIT-001', coordinates: { lat: 10.5264, lng: 7.4383 }, surveyPlanNo: 'KD/SP/2024/0012', dateRegistered: '2024-03-15', history: [
    { date: '2024-03-15', action: 'Initial Registration', by: 'Uche Okwuosa', details: 'Parcel registered from survey plan KD/SP/2024/0012' },
    { date: '2024-06-20', action: 'Boundary Adjustment', by: 'Tunde Bakare', details: 'Eastern boundary corrected per field survey — shifted 0.5m east' },
    { date: '2025-01-10', action: 'Land Use Reclassified', by: 'Emeka Nwankwo', details: 'Changed from Mixed-Use to Residential per zoning update' },
  ]},
  { id: 'KD/KN/002', lga: 'Kaduna North', district: 'Kabala West', address: 'Plot 5, Kabala Costain', area: 850, landUse: 'Commercial', status: 'Registered', ownerId: 'CIT-002', coordinates: { lat: 10.5150, lng: 7.4310 }, surveyPlanNo: 'KD/SP/2024/0025', dateRegistered: '2024-05-22', history: [
    { date: '2024-05-22', action: 'Initial Registration', by: 'Uche Okwuosa', details: 'Registered from survey plan KD/SP/2024/0025' },
  ]},
  { id: 'KD/KS/003', lga: 'Kaduna South', district: 'Barnawa', address: 'Plot 28, Barnawa GRA', area: 2400, landUse: 'Residential', status: 'Registered', ownerId: 'CIT-003', coordinates: { lat: 10.4850, lng: 7.4420 }, surveyPlanNo: 'KD/SP/2023/0089', dateRegistered: '2023-11-08', history: [
    { date: '2023-11-08', action: 'Initial Registration', by: 'Hadiza Bello', details: 'Registered from survey plan KD/SP/2023/0089' },
    { date: '2024-02-14', action: 'Subdivision', by: 'Tunde Bakare', details: 'Parcel subdivided into KD/KS/003A and KD/KS/003B' },
  ]},
  { id: 'KD/KS/004', lga: 'Kaduna South', district: 'Tudun Wada', address: 'Plot 8, Gonin Gora Layout', area: 600, landUse: 'Residential', status: 'Pending Survey', ownerId: 'CIT-004', coordinates: { lat: 10.4720, lng: 7.4180 }, surveyPlanNo: 'KD/SP/2025/0003', dateRegistered: null, history: [
    { date: '2025-06-01', action: 'Application Received', by: 'System', details: 'New registration application submitted' },
  ]},
  { id: 'KD/CH/005', lga: 'Chikun', district: 'Rido', address: 'Plot 3, Rido New Layout', area: 5000, landUse: 'Agricultural', status: 'Registered', ownerId: 'CIT-006', coordinates: { lat: 10.4350, lng: 7.3980 }, surveyPlanNo: 'KD/SP/2024/0041', dateRegistered: '2024-08-12', history: [
    { date: '2024-08-12', action: 'Initial Registration', by: 'Uche Okwuosa', details: 'Large agricultural plot registered' },
  ]},
  { id: 'KD/CH/006', lga: 'Chikun', district: 'Gonin Gora', address: 'Plot 15, Toll Gate Area', area: 1800, landUse: 'Mixed Use', status: 'Dispute', ownerId: 'CIT-005', coordinates: { lat: 10.4580, lng: 7.4100 }, surveyPlanNo: 'KD/SP/2024/0055', dateRegistered: '2024-09-30', history: [
    { date: '2024-09-30', action: 'Initial Registration', by: 'Hadiza Bello', details: 'Registered with mixed-use zoning' },
    { date: '2025-03-15', action: 'Dispute Flagged', by: 'Uche Okwuosa', details: 'Overlapping claim filed by adjacent owner — under investigation' },
  ]},
  { id: 'KD/IG/007', lga: 'Igabi', district: 'Rigasa', address: 'Plot 7, Rigasa Extension', area: 950, landUse: 'Residential', status: 'Registered', ownerId: 'CIT-008', coordinates: { lat: 10.5520, lng: 7.3850 }, surveyPlanNo: 'KD/SP/2025/0010', dateRegistered: '2025-02-18', history: [
    { date: '2025-02-18', action: 'Initial Registration', by: 'Uche Okwuosa', details: 'Registered after field verification' },
  ]},
  { id: 'KD/IG/008', lga: 'Igabi', district: 'Turunku', address: 'Plot 22, Afaka Road', area: 3200, landUse: 'Industrial', status: 'Registered', ownerId: 'CIT-002', coordinates: { lat: 10.5880, lng: 7.3520 }, surveyPlanNo: 'KD/SP/2024/0072', dateRegistered: '2024-10-05', history: [
    { date: '2024-10-05', action: 'Initial Registration', by: 'Hadiza Bello', details: 'Industrial zone parcel registered' },
  ]},
  { id: 'KD/ZR/009', lga: 'Zaria', district: 'Sabon Gari', address: 'Plot 14, Samaru Layout', area: 700, landUse: 'Residential', status: 'Registered', ownerId: 'CIT-007', coordinates: { lat: 11.0801, lng: 7.7069 }, surveyPlanNo: 'KD/SP/2025/0022', dateRegistered: '2025-04-01', history: [
    { date: '2025-04-01', action: 'Initial Registration', by: 'Uche Okwuosa', details: 'Residential parcel near ABU campus' },
  ]},
  { id: 'KD/ZR/010', lga: 'Zaria', district: 'Tudun Wada Zaria', address: 'Plot 6, Kofar Gayan', area: 450, landUse: 'Commercial', status: 'Pending Survey', ownerId: 'CIT-004', coordinates: { lat: 11.0650, lng: 7.7150 }, surveyPlanNo: null, dateRegistered: null, history: [
    { date: '2025-06-15', action: 'Application Received', by: 'System', details: 'Commercial plot application submitted' },
  ]},
  { id: 'KD/KN/011', lga: 'Kaduna North', district: 'Hayin Banki', address: 'Plot 1, Hayin Banki Layout', area: 1100, landUse: 'Residential', status: 'Registered', ownerId: 'CIT-001', coordinates: { lat: 10.5380, lng: 7.4250 }, surveyPlanNo: 'KD/SP/2023/0105', dateRegistered: '2023-08-20', history: [
    { date: '2023-08-20', action: 'Initial Registration', by: 'Hadiza Bello', details: 'Residential plot registered' },
  ]},
  { id: 'KD/KS/012', lga: 'Kaduna South', district: 'Barnawa', address: 'Plot 44, Narayi', area: 1600, landUse: 'Residential', status: 'Registered', ownerId: 'CIT-003', coordinates: { lat: 10.4780, lng: 7.4350 }, surveyPlanNo: 'KD/SP/2024/0088', dateRegistered: '2024-07-14', history: [
    { date: '2024-07-14', action: 'Initial Registration', by: 'Uche Okwuosa', details: 'Residential parcel in Narayi' },
  ]},
];

// ── Workflow Stages ──────────────────────────────────────────
export const workflowStages = [
  'Application',
  'Verification',
  'Survey Review',
  'Revenue Clearance',
  'Legal Review',
  'Registrar Approval',
  'Governor Approval',
  'Certificate Generation',
  'Digital Signature',
  'Archive',
];

// ── Applications ─────────────────────────────────────────────
export const applications = [
  { id: 'APP-2026-001', type: 'Certificate of Occupancy', applicantId: 'CIT-001', parcelId: 'KD/KN/001', currentStage: 7, dateSubmitted: '2026-04-10', assignedOfficer: 'Uche Okwuosa', priority: 'Normal', stageHistory: [
    { stage: 0, date: '2026-04-10', officer: 'System', notes: 'Application submitted online' },
    { stage: 1, date: '2026-04-12', officer: 'Hadiza Bello', notes: 'Documents verified — all complete' },
    { stage: 2, date: '2026-04-18', officer: 'Tunde Bakare', notes: 'Survey plan confirmed, boundaries match' },
    { stage: 3, date: '2026-04-25', officer: 'Fatima Aliyu', notes: 'Revenue clearance granted — fees paid in full' },
    { stage: 4, date: '2026-05-02', officer: 'Grace Adeyemi (Legal)', notes: 'No encumbrances found' },
    { stage: 5, date: '2026-05-08', officer: 'Uche Okwuosa', notes: 'Approved by Registrar' },
    { stage: 6, date: '2026-05-15', officer: "Governor's Office", notes: 'Awaiting Governor consent' },
  ]},
  { id: 'APP-2026-002', type: 'Certificate of Occupancy', applicantId: 'CIT-002', parcelId: 'KD/KN/002', currentStage: 4, dateSubmitted: '2026-05-03', assignedOfficer: 'Hadiza Bello', priority: 'Normal', stageHistory: [
    { stage: 0, date: '2026-05-03', officer: 'System', notes: 'Application submitted at office' },
    { stage: 1, date: '2026-05-06', officer: 'Hadiza Bello', notes: 'Verified — NIN confirmed' },
    { stage: 2, date: '2026-05-12', officer: 'Chidi Eze', notes: 'Survey review passed' },
    { stage: 3, date: '2026-05-20', officer: 'Fatima Aliyu', notes: 'Revenue cleared' },
  ]},
  { id: 'APP-2026-003', type: 'Transfer of Ownership', applicantId: 'CIT-003', parcelId: 'KD/KS/003', currentStage: 2, dateSubmitted: '2026-05-28', assignedOfficer: 'Uche Okwuosa', priority: 'High', stageHistory: [
    { stage: 0, date: '2026-05-28', officer: 'System', notes: 'Transfer application from Grace Adeyemi' },
    { stage: 1, date: '2026-06-01', officer: 'Hadiza Bello', notes: 'Original C of O verified' },
  ]},
  { id: 'APP-2026-004', type: 'Certificate of Occupancy', applicantId: 'CIT-004', parcelId: 'KD/KS/004', currentStage: 1, dateSubmitted: '2026-06-10', assignedOfficer: 'Hadiza Bello', priority: 'Normal', stageHistory: [
    { stage: 0, date: '2026-06-10', officer: 'System', notes: 'New C of O application' },
  ]},
  { id: 'APP-2026-005', type: 'Governor Consent', applicantId: 'CIT-005', parcelId: 'KD/CH/006', currentStage: 5, dateSubmitted: '2026-03-15', assignedOfficer: 'Uche Okwuosa', priority: 'Normal', stageHistory: [
    { stage: 0, date: '2026-03-15', officer: 'System', notes: 'Governor consent application' },
    { stage: 1, date: '2026-03-18', officer: 'Hadiza Bello', notes: 'Verified' },
    { stage: 2, date: '2026-03-25', officer: 'Tunde Bakare', notes: 'Survey reviewed' },
    { stage: 3, date: '2026-04-02', officer: 'Fatima Aliyu', notes: 'Revenue cleared' },
    { stage: 4, date: '2026-04-10', officer: 'Legal Unit', notes: 'Legal review completed' },
  ]},
  { id: 'APP-2026-006', type: 'Certificate of Occupancy', applicantId: 'CIT-006', parcelId: 'KD/CH/005', currentStage: 9, dateSubmitted: '2026-01-20', assignedOfficer: 'Uche Okwuosa', priority: 'Normal', stageHistory: [
    { stage: 0, date: '2026-01-20', officer: 'System', notes: 'Application submitted' },
    { stage: 1, date: '2026-01-23', officer: 'Hadiza Bello', notes: 'Verified' },
    { stage: 2, date: '2026-01-30', officer: 'Tunde Bakare', notes: 'Survey confirmed' },
    { stage: 3, date: '2026-02-05', officer: 'Fatima Aliyu', notes: 'Revenue cleared' },
    { stage: 4, date: '2026-02-12', officer: 'Legal Unit', notes: 'No issues' },
    { stage: 5, date: '2026-02-18', officer: 'Uche Okwuosa', notes: 'Registrar approved' },
    { stage: 6, date: '2026-02-25', officer: "Governor's Office", notes: 'Governor consent granted' },
    { stage: 7, date: '2026-03-01', officer: 'System', notes: 'Certificate generated' },
    { stage: 8, date: '2026-03-02', officer: 'System', notes: 'Digital signature applied' },
    { stage: 9, date: '2026-03-03', officer: 'System', notes: 'Archived successfully' },
  ]},
  { id: 'APP-2026-007', type: 'Lease Registration', applicantId: 'CIT-007', parcelId: 'KD/ZR/009', currentStage: 3, dateSubmitted: '2026-06-01', assignedOfficer: 'Hadiza Bello', priority: 'Low', stageHistory: [
    { stage: 0, date: '2026-06-01', officer: 'System', notes: 'Lease registration application' },
    { stage: 1, date: '2026-06-04', officer: 'Hadiza Bello', notes: 'Verified' },
    { stage: 2, date: '2026-06-10', officer: 'Chidi Eze', notes: 'Survey reviewed' },
  ]},
  { id: 'APP-2026-008', type: 'Certificate of Occupancy', applicantId: 'CIT-008', parcelId: 'KD/IG/007', currentStage: 6, dateSubmitted: '2026-02-28', assignedOfficer: 'Uche Okwuosa', priority: 'Normal', stageHistory: [
    { stage: 0, date: '2026-02-28', officer: 'System', notes: 'Application submitted' },
    { stage: 1, date: '2026-03-03', officer: 'Hadiza Bello', notes: 'Verified' },
    { stage: 2, date: '2026-03-10', officer: 'Tunde Bakare', notes: 'Survey reviewed' },
    { stage: 3, date: '2026-03-18', officer: 'Yakubu Danladi', notes: 'Revenue cleared' },
    { stage: 4, date: '2026-03-25', officer: 'Legal Unit', notes: 'Legal review passed' },
    { stage: 5, date: '2026-04-01', officer: 'Uche Okwuosa', notes: 'Registrar approved' },
  ]},
  { id: 'APP-2026-009', type: 'Mortgage Registration', applicantId: 'CIT-001', parcelId: 'KD/KN/011', currentStage: 3, dateSubmitted: '2026-06-20', assignedOfficer: 'Hadiza Bello', priority: 'High', stageHistory: [
    { stage: 0, date: '2026-06-20', officer: 'System', notes: 'Mortgage registration for Zenith Bank' },
    { stage: 1, date: '2026-06-23', officer: 'Hadiza Bello', notes: 'Documents verified' },
    { stage: 2, date: '2026-06-28', officer: 'Tunde Bakare', notes: 'Survey confirmed' },
  ]},
  { id: 'APP-2026-010', type: 'Certificate of Occupancy', applicantId: 'CIT-004', parcelId: 'KD/ZR/010', currentStage: 0, dateSubmitted: '2026-07-10', assignedOfficer: null, priority: 'Normal', stageHistory: [
    { stage: 0, date: '2026-07-10', officer: 'System', notes: 'Application just submitted' },
  ]},
  { id: 'APP-2026-011', type: 'Transfer of Ownership', applicantId: 'CIT-002', parcelId: 'KD/IG/008', currentStage: 8, dateSubmitted: '2026-01-05', assignedOfficer: 'Uche Okwuosa', priority: 'Normal', stageHistory: [
    { stage: 0, date: '2026-01-05', officer: 'System', notes: 'Transfer application' },
    { stage: 1, date: '2026-01-08', officer: 'Hadiza Bello', notes: 'Verified' },
    { stage: 2, date: '2026-01-15', officer: 'Tunde Bakare', notes: 'Survey reviewed' },
    { stage: 3, date: '2026-01-22', officer: 'Fatima Aliyu', notes: 'Revenue cleared' },
    { stage: 4, date: '2026-01-29', officer: 'Legal Unit', notes: 'No encumbrances' },
    { stage: 5, date: '2026-02-05', officer: 'Uche Okwuosa', notes: 'Approved' },
    { stage: 6, date: '2026-02-12', officer: "Governor's Office", notes: 'Consent granted' },
    { stage: 7, date: '2026-02-18', officer: 'System', notes: 'Certificate generated' },
  ]},
  { id: 'APP-2026-012', type: 'Duplicate Certificate', applicantId: 'CIT-003', parcelId: 'KD/KS/012', currentStage: 5, dateSubmitted: '2026-04-05', assignedOfficer: 'Uche Okwuosa', priority: 'Low', stageHistory: [
    { stage: 0, date: '2026-04-05', officer: 'System', notes: 'Lost certificate replacement request' },
    { stage: 1, date: '2026-04-08', officer: 'Hadiza Bello', notes: 'Police report verified' },
    { stage: 2, date: '2026-04-14', officer: 'Chidi Eze', notes: 'Survey cross-referenced' },
    { stage: 3, date: '2026-04-20', officer: 'Fatima Aliyu', notes: 'Fees collected' },
    { stage: 4, date: '2026-04-28', officer: 'Legal Unit', notes: 'Gazette publication confirmed' },
  ]},
];

// ── Documents ────────────────────────────────────────────────
export const documents = [
  { id: 'DOC-001', title: 'Survey Plan — KD/KN/001', type: 'PDF', size: '2.4 MB', linkedParcel: 'KD/KN/001', linkedApplication: 'APP-2026-001', uploadedBy: 'Tunde Bakare', uploadDate: '2026-04-10', ocrText: 'SURVEY PLAN\nPlot 12, Unguwan Rimi GRA\nKaduna North LGA, Kaduna State\nArea: 1,200 sq meters\nBeacon coordinates: N10°31\'35.04" E7°26\'17.88"\nSurveyor: Engr. A.B. Yusuf, SURCON Reg. No. 1234\nDate: March 2024', versions: [
    { version: '1.0', date: '2026-04-10', uploadedBy: 'Tunde Bakare', notes: 'Original scan' },
    { version: '1.1', date: '2026-04-12', uploadedBy: 'Tunde Bakare', notes: 'Re-scanned at higher resolution' },
  ]},
  { id: 'DOC-002', title: 'Tax Clearance — Amaka Obi', type: 'PDF', size: '890 KB', linkedParcel: 'KD/KN/001', linkedApplication: 'APP-2026-001', uploadedBy: 'Fatima Aliyu', uploadDate: '2026-04-20', ocrText: 'KADUNA STATE INTERNAL REVENUE SERVICE\nTAX CLEARANCE CERTIFICATE\nName: Amaka Obi\nTIN: 1234567890\nTax Years: 2023, 2024, 2025\nStatus: CLEARED\nIssue Date: April 15, 2026', versions: [
    { version: '1.0', date: '2026-04-20', uploadedBy: 'Fatima Aliyu', notes: 'Original document' },
  ]},
  { id: 'DOC-003', title: 'Deed of Assignment — KD/KS/003', type: 'PDF', size: '1.8 MB', linkedParcel: 'KD/KS/003', linkedApplication: 'APP-2026-003', uploadedBy: 'Grace Adeyemi', uploadDate: '2026-05-28', ocrText: 'DEED OF ASSIGNMENT\nBetween: Chief Adebayo Okonkwo (Assignor)\nAnd: Grace Adeyemi (Assignee)\nProperty: Plot 28, Barnawa GRA\nConsideration: ₦45,000,000\nDate: May 20, 2026', versions: [
    { version: '1.0', date: '2026-05-28', uploadedBy: 'Grace Adeyemi', notes: 'Signed deed' },
  ]},
  { id: 'DOC-004', title: 'CAD Drawing — KD/CH/005', type: 'DWG', size: '5.1 MB', linkedParcel: 'KD/CH/005', linkedApplication: 'APP-2026-006', uploadedBy: 'Emeka Nwankwo', uploadDate: '2026-01-25', ocrText: null, versions: [
    { version: '1.0', date: '2026-01-25', uploadedBy: 'Emeka Nwankwo', notes: 'Original CAD file' },
    { version: '2.0', date: '2026-02-10', uploadedBy: 'Emeka Nwankwo', notes: 'Updated with contour lines' },
  ]},
  { id: 'DOC-005', title: 'Passport Photo — Ibrahim Musa', type: 'JPEG', size: '340 KB', linkedParcel: 'KD/KN/002', linkedApplication: 'APP-2026-002', uploadedBy: 'Ibrahim Musa', uploadDate: '2026-05-03', ocrText: null, versions: [
    { version: '1.0', date: '2026-05-03', uploadedBy: 'Ibrahim Musa', notes: 'Applicant passport photo' },
  ]},
  { id: 'DOC-006', title: 'Site Inspection Report — KD/KN/001', type: 'PDF', size: '3.2 MB', linkedParcel: 'KD/KN/001', linkedApplication: 'APP-2026-001', uploadedBy: 'Chidi Eze', uploadDate: '2026-04-16', ocrText: 'FIELD INSPECTION REPORT\nParcel: KD/KN/001\nInspection Date: April 14, 2026\nOfficer: Chidi Eze\nFindings: Plot is vacant, properly beaconed, no encroachment observed.\nGPS Verified: Yes\nPhotos: 4 attached\nRecommendation: APPROVED for registration', versions: [
    { version: '1.0', date: '2026-04-16', uploadedBy: 'Chidi Eze', notes: 'Initial report' },
  ]},
  { id: 'DOC-007', title: 'Survey Plan — KD/KN/002', type: 'PDF', size: '2.1 MB', linkedParcel: 'KD/KN/002', linkedApplication: 'APP-2026-002', uploadedBy: 'Tunde Bakare', uploadDate: '2026-05-05', ocrText: 'SURVEY PLAN\nPlot 5, Kabala Costain\nKaduna North LGA\nArea: 850 sq meters\nCommercial zoning\nSurveyor: Engr. M.K. Lawal', versions: [
    { version: '1.0', date: '2026-05-05', uploadedBy: 'Tunde Bakare', notes: 'Original' },
  ]},
  { id: 'DOC-008', title: 'Certificate of Occupancy — KD/CH/005', type: 'PDF', size: '1.5 MB', linkedParcel: 'KD/CH/005', linkedApplication: 'APP-2026-006', uploadedBy: 'System', uploadDate: '2026-03-01', ocrText: 'KADUNA STATE OF NIGERIA\nCERTIFICATE OF OCCUPANCY\nNo: KD/COO/2026/0156\nGranted to: Musa Garba\nPlot 3, Rido New Layout\nArea: 5,000 sq meters\nTerm: 99 years from January 2026', versions: [
    { version: '1.0', date: '2026-03-01', uploadedBy: 'System', notes: 'Auto-generated certificate' },
  ]},
  { id: 'DOC-009', title: 'Mortgage Agreement — KD/KN/011', type: 'PDF', size: '4.8 MB', linkedParcel: 'KD/KN/011', linkedApplication: 'APP-2026-009', uploadedBy: 'Amaka Obi', uploadDate: '2026-06-20', ocrText: 'MORTGAGE AGREEMENT\nBetween: Amaka Obi (Mortgagor)\nAnd: Zenith Bank PLC (Mortgagee)\nProperty: Plot 1, Hayin Banki Layout\nLoan Amount: ₦25,000,000\nTenor: 15 years\nInterest: 18% per annum', versions: [
    { version: '1.0', date: '2026-06-20', uploadedBy: 'Amaka Obi', notes: 'Bank mortgage document' },
  ]},
  { id: 'DOC-010', title: 'Environmental Impact — KD/IG/008', type: 'PDF', size: '6.2 MB', linkedParcel: 'KD/IG/008', linkedApplication: 'APP-2026-011', uploadedBy: 'Emeka Nwankwo', uploadDate: '2026-01-10', ocrText: 'ENVIRONMENTAL IMPACT ASSESSMENT\nProject: Industrial facility at Afaka Road\nApplicant: Ibrahim Musa\nConclusion: Low environmental risk\nMitigation measures recommended for drainage', versions: [
    { version: '1.0', date: '2026-01-10', uploadedBy: 'Emeka Nwankwo', notes: 'EIA report' },
    { version: '1.1', date: '2026-01-20', uploadedBy: 'Emeka Nwankwo', notes: 'Added mitigation appendix' },
  ]},
  { id: 'DOC-011', title: 'Power of Attorney — KD/KS/003', type: 'PDF', size: '1.1 MB', linkedParcel: 'KD/KS/003', linkedApplication: 'APP-2026-003', uploadedBy: 'Grace Adeyemi', uploadDate: '2026-05-28', ocrText: 'IRREVOCABLE POWER OF ATTORNEY\nGrantor: Chief Adebayo Okonkwo\nGrantee: Grace Adeyemi\nProperty: Plot 28, Barnawa GRA\nNotarized: May 25, 2026\nHigh Court Registration No: KD/HC/2026/POA/089', versions: [
    { version: '1.0', date: '2026-05-28', uploadedBy: 'Grace Adeyemi', notes: 'Notarized PoA' },
  ]},
  { id: 'DOC-012', title: 'Aerial Photo — KD/ZR/009', type: 'JPEG', size: '8.5 MB', linkedParcel: 'KD/ZR/009', linkedApplication: 'APP-2026-007', uploadedBy: 'Emeka Nwankwo', uploadDate: '2026-06-05', ocrText: null, versions: [
    { version: '1.0', date: '2026-06-05', uploadedBy: 'Emeka Nwankwo', notes: 'Drone photo' },
  ]},
  { id: 'DOC-013', title: 'Police Report — KD/KS/012', type: 'PDF', size: '450 KB', linkedParcel: 'KD/KS/012', linkedApplication: 'APP-2026-012', uploadedBy: 'Chioma Uzoma', uploadDate: '2026-04-05', ocrText: 'NIGERIA POLICE FORCE\nKADUNA STATE COMMAND\nREPORT OF LOST DOCUMENT\nComplainant: Grace Adeyemi\nDocument: Certificate of Occupancy for Plot 44, Narayi\nIncident: Lost during office relocation\nReport No: KD/POL/2026/CR/0234', versions: [
    { version: '1.0', date: '2026-04-05', uploadedBy: 'Chioma Uzoma', notes: 'Police report for lost C of O' },
  ]},
  { id: 'DOC-014', title: 'Building Plan — KD/KN/002', type: 'DWG', size: '12.3 MB', linkedParcel: 'KD/KN/002', linkedApplication: 'APP-2026-002', uploadedBy: 'Sani Abdullahi', uploadDate: '2026-05-08', ocrText: null, versions: [
    { version: '1.0', date: '2026-05-08', uploadedBy: 'Sani Abdullahi', notes: 'Architectural drawings' },
    { version: '2.0', date: '2026-05-15', uploadedBy: 'Sani Abdullahi', notes: 'Revised per planning feedback' },
    { version: '3.0', date: '2026-06-01', uploadedBy: 'Sani Abdullahi', notes: 'Final approved version' },
  ]},
  { id: 'DOC-015', title: 'Gazette Notice — KD/KS/012', type: 'PDF', size: '220 KB', linkedParcel: 'KD/KS/012', linkedApplication: 'APP-2026-012', uploadedBy: 'Uche Okwuosa', uploadDate: '2026-04-15', ocrText: 'KADUNA STATE GOVERNMENT GAZETTE\nNOTICE OF LOST CERTIFICATE\nApplication by Grace Adeyemi for replacement of\nCertificate of Occupancy No. KD/COO/2024/0088\nAny objection should be filed within 21 days.', versions: [
    { version: '1.0', date: '2026-04-15', uploadedBy: 'Uche Okwuosa', notes: 'Gazette publication' },
  ]},
];

// ── Invoices ─────────────────────────────────────────────────
export const invoices = [
  { id: 'INV-2026-001', applicationId: 'APP-2026-001', citizenId: 'CIT-001', type: 'C of O Application Fee', amount: 150000, status: 'Paid', dateIssued: '2026-04-10', datePaid: '2026-04-10', paymentRef: 'PAY-PK-78234', paymentMethod: 'Paystack' },
  { id: 'INV-2026-002', applicationId: 'APP-2026-001', citizenId: 'CIT-001', type: 'Survey Fee', amount: 75000, status: 'Paid', dateIssued: '2026-04-10', datePaid: '2026-04-11', paymentRef: 'PAY-PK-78235', paymentMethod: 'Paystack' },
  { id: 'INV-2026-003', applicationId: 'APP-2026-002', citizenId: 'CIT-002', type: 'C of O Application Fee', amount: 150000, status: 'Paid', dateIssued: '2026-05-03', datePaid: '2026-05-03', paymentRef: 'PAY-FW-41256', paymentMethod: 'Flutterwave' },
  { id: 'INV-2026-004', applicationId: 'APP-2026-003', citizenId: 'CIT-003', type: 'Transfer Fee', amount: 350000, status: 'Paid', dateIssued: '2026-05-28', datePaid: '2026-05-30', paymentRef: 'PAY-PK-79001', paymentMethod: 'Paystack' },
  { id: 'INV-2026-005', applicationId: 'APP-2026-004', citizenId: 'CIT-004', type: 'C of O Application Fee', amount: 150000, status: 'Pending', dateIssued: '2026-06-10', datePaid: null, paymentRef: null, paymentMethod: null },
  { id: 'INV-2026-006', applicationId: null, citizenId: 'CIT-006', type: 'Ground Rent 2026', amount: 25000, status: 'Paid', dateIssued: '2026-01-15', datePaid: '2026-02-01', paymentRef: 'PAY-BK-11234', paymentMethod: 'Bank Transfer' },
  { id: 'INV-2026-007', applicationId: null, citizenId: 'CIT-001', type: 'Ground Rent 2026', amount: 35000, status: 'Overdue', dateIssued: '2026-01-15', datePaid: null, paymentRef: null, paymentMethod: null },
  { id: 'INV-2026-008', applicationId: 'APP-2026-007', citizenId: 'CIT-007', type: 'Lease Registration Fee', amount: 200000, status: 'Paid', dateIssued: '2026-06-01', datePaid: '2026-06-02', paymentRef: 'PAY-FW-42100', paymentMethod: 'Flutterwave' },
  { id: 'INV-2026-009', applicationId: 'APP-2026-009', citizenId: 'CIT-001', type: 'Mortgage Registration Fee', amount: 100000, status: 'Pending', dateIssued: '2026-06-20', datePaid: null, paymentRef: null, paymentMethod: null },
  { id: 'INV-2026-010', applicationId: null, citizenId: 'CIT-008', type: 'Ground Rent 2026', amount: 20000, status: 'Overdue', dateIssued: '2026-01-15', datePaid: null, paymentRef: null, paymentMethod: null },
  { id: 'INV-2026-011', applicationId: null, citizenId: 'CIT-003', type: 'Ground Rent 2026', amount: 45000, status: 'Paid', dateIssued: '2026-01-15', datePaid: '2026-01-20', paymentRef: 'PAY-PK-75001', paymentMethod: 'Paystack' },
  { id: 'INV-2026-012', applicationId: 'APP-2026-012', citizenId: 'CIT-003', type: 'Duplicate Certificate Fee', amount: 50000, status: 'Paid', dateIssued: '2026-04-05', datePaid: '2026-04-06', paymentRef: 'PAY-PK-77500', paymentMethod: 'Paystack' },
];

// ── Inspections ──────────────────────────────────────────────
export const inspections = [
  { id: 'INS-001', parcelId: 'KD/KN/001', applicationId: 'APP-2026-001', officer: 'Chidi Eze', date: '2026-04-14', type: 'Site Verification', status: 'Completed', gps: { lat: 10.5264, lng: 7.4383 }, findings: 'Plot is vacant and properly beaconed. No encroachment. Boundaries match survey plan.', photos: 3, synced: true },
  { id: 'INS-002', parcelId: 'KD/KN/002', applicationId: 'APP-2026-002', officer: 'Tunde Bakare', date: '2026-05-10', type: 'Boundary Verification', status: 'Completed', gps: { lat: 10.5150, lng: 7.4310 }, findings: 'Boundaries confirmed. Adjacent owner present and agreed on boundary marks.', photos: 5, synced: true },
  { id: 'INS-003', parcelId: 'KD/CH/006', applicationId: 'APP-2026-005', officer: 'Chidi Eze', date: '2026-04-05', type: 'Dispute Investigation', status: 'Completed', gps: { lat: 10.4580, lng: 7.4100 }, findings: 'Overlapping claim identified. Eastern boundary disputed by adjacent plot holder. Recommending mediation.', photos: 7, synced: true },
  { id: 'INS-004', parcelId: 'KD/KS/004', applicationId: 'APP-2026-004', officer: 'Tunde Bakare', date: '2026-07-12', type: 'Site Verification', status: 'Scheduled', gps: null, findings: null, photos: 0, synced: false },
  { id: 'INS-005', parcelId: 'KD/ZR/009', applicationId: 'APP-2026-007', officer: 'Chidi Eze', date: '2026-06-08', type: 'Lease Verification', status: 'Completed', gps: { lat: 11.0801, lng: 7.7069 }, findings: 'Property in good condition. Tenant in occupation. Lease terms confirmed.', photos: 4, synced: true },
];

// ── Audit Logs ───────────────────────────────────────────────
export const auditLogs = [
  { id: 'AUD-001', timestamp: '2026-07-14 09:15:22', user: 'Aisha Mohammed', action: 'Login', module: 'Auth', entity: 'Session', before: null, after: 'Active session created' },
  { id: 'AUD-002', timestamp: '2026-07-14 09:20:05', user: 'Uche Okwuosa', action: 'Status Change', module: 'Registry', entity: 'APP-2026-001', before: 'Registrar Approval', after: 'Governor Approval' },
  { id: 'AUD-003', timestamp: '2026-07-14 08:45:30', user: 'Fatima Aliyu', action: 'Payment Verified', module: 'Revenue', entity: 'INV-2026-004', before: 'Pending', after: 'Paid' },
  { id: 'AUD-004', timestamp: '2026-07-13 16:30:15', user: 'Tunde Bakare', action: 'Inspection Submitted', module: 'Inspection', entity: 'INS-002', before: null, after: 'Completed with 5 photos' },
  { id: 'AUD-005', timestamp: '2026-07-13 14:22:08', user: 'Hadiza Bello', action: 'Document Uploaded', module: 'Documents', entity: 'DOC-014', before: null, after: 'Building Plan v2.0 uploaded' },
  { id: 'AUD-006', timestamp: '2026-07-13 11:05:44', user: 'Emeka Nwankwo', action: 'Parcel Updated', module: 'Cadastre', entity: 'KD/CH/006', before: 'Land Use: Commercial', after: 'Land Use: Mixed Use' },
  { id: 'AUD-007', timestamp: '2026-07-13 09:48:12', user: 'Uche Okwuosa', action: 'Application Approved', module: 'Registry', entity: 'APP-2026-005', before: 'Legal Review', after: 'Registrar Approval' },
  { id: 'AUD-008', timestamp: '2026-07-12 15:30:00', user: 'System', action: 'Certificate Generated', module: 'Registry', entity: 'APP-2026-011', before: null, after: 'Certificate KD/COO/2026/0201' },
  { id: 'AUD-009', timestamp: '2026-07-12 14:20:33', user: 'Hadiza Bello', action: 'Verification Complete', module: 'Registry', entity: 'APP-2026-004', before: 'Application', after: 'Verification' },
  { id: 'AUD-010', timestamp: '2026-07-12 10:15:18', user: 'Aisha Mohammed', action: 'User Created', module: 'Admin', entity: 'USR-008', before: null, after: 'Yakubu Danladi (Revenue Officer)' },
  { id: 'AUD-011', timestamp: '2026-07-11 16:45:00', user: 'Fatima Aliyu', action: 'Invoice Generated', module: 'Revenue', entity: 'INV-2026-009', before: null, after: '₦100,000 — Mortgage Registration Fee' },
  { id: 'AUD-012', timestamp: '2026-07-11 14:30:22', user: 'Chidi Eze', action: 'Inspection Synced', module: 'Inspection', entity: 'INS-003', before: 'Offline', after: 'Synced — 7 photos uploaded' },
  { id: 'AUD-013', timestamp: '2026-07-11 11:00:55', user: 'Uche Okwuosa', action: 'Comment Added', module: 'Registry', entity: 'APP-2026-003', before: null, after: 'Requested additional land purchase receipt' },
  { id: 'AUD-014', timestamp: '2026-07-10 09:30:00', user: 'System', action: 'Penalty Applied', module: 'Revenue', entity: 'INV-2026-007', before: '₦35,000', after: '₦38,500 (10% late penalty)' },
  { id: 'AUD-015', timestamp: '2026-07-10 08:15:40', user: 'Aisha Mohammed', action: 'Role Modified', module: 'Admin', entity: 'USR-006', before: 'Survey Officer', after: 'Registrar' },
  { id: 'AUD-016', timestamp: '2026-07-09 17:00:12', user: 'Tunde Bakare', action: 'Boundary Updated', module: 'Cadastre', entity: 'KD/KN/001', before: 'East boundary: 7.4380° E', after: 'East boundary: 7.4383° E' },
  { id: 'AUD-017', timestamp: '2026-07-09 13:22:30', user: 'Emeka Nwankwo', action: 'Layer Published', module: 'GIS', entity: 'Revenue Heat Map', before: 'Draft', after: 'Published' },
  { id: 'AUD-018', timestamp: '2026-07-08 10:45:18', user: 'Hadiza Bello', action: 'Status Change', module: 'Registry', entity: 'APP-2026-008', before: 'Legal Review', after: 'Registrar Approval' },
  { id: 'AUD-019', timestamp: '2026-07-08 09:00:00', user: 'System', action: 'Backup Completed', module: 'System', entity: 'Database', before: null, after: 'Full backup — 2.4 GB' },
  { id: 'AUD-020', timestamp: '2026-07-07 14:15:55', user: 'Fatima Aliyu', action: 'Receipt Issued', module: 'Revenue', entity: 'INV-2026-008', before: 'Pending', after: 'Paid — Receipt RCT-2026-0089' },
];

// ── Notifications ────────────────────────────────────────────
export const notifications = [
  { id: 'NOT-001', recipientId: 'USR-002', channel: 'In-App', type: 'Application', title: 'New Application Assigned', message: 'APP-2026-010 (C of O) has been submitted by Sani Abdullahi and requires verification.', read: false, timestamp: '2026-07-14 10:30' },
  { id: 'NOT-002', recipientId: 'USR-003', channel: 'Email', type: 'Revenue', title: 'Overdue Payment Alert', message: 'Ground rent invoice INV-2026-007 for Amaka Obi is 180 days overdue. Total: ₦38,500 (incl. penalty).', read: false, timestamp: '2026-07-14 08:00' },
  { id: 'NOT-003', recipientId: 'USR-002', channel: 'In-App', type: 'Application', title: 'Governor Consent Granted', message: 'APP-2026-008 has received Governor consent. Ready for certificate generation.', read: true, timestamp: '2026-07-13 15:45' },
  { id: 'NOT-004', recipientId: 'USR-004', channel: 'SMS', type: 'Inspection', title: 'Inspection Scheduled', message: 'Site verification for KD/KS/004 scheduled for July 12, 2026. Location: Gonin Gora Layout.', read: true, timestamp: '2026-07-11 09:00' },
  { id: 'NOT-005', recipientId: 'USR-001', channel: 'In-App', type: 'System', title: 'Backup Completed', message: 'Full system backup completed successfully. Size: 2.4 GB.', read: true, timestamp: '2026-07-08 09:05' },
  { id: 'NOT-006', recipientId: 'CIT-001', channel: 'SMS', type: 'Application', title: 'Application Update', message: 'Your application APP-2026-001 has advanced to Governor Approval stage.', read: false, timestamp: '2026-07-14 09:25' },
  { id: 'NOT-007', recipientId: 'CIT-004', channel: 'Email', type: 'Revenue', title: 'Payment Required', message: 'Invoice INV-2026-005 (₦150,000) for your C of O application is pending payment.', read: false, timestamp: '2026-07-13 08:00' },
  { id: 'NOT-008', recipientId: 'USR-002', channel: 'In-App', type: 'Application', title: 'SLA Warning', message: 'APP-2026-003 has been at Survey Review stage for 14 days. SLA target: 10 days.', read: false, timestamp: '2026-07-12 08:00' },
  { id: 'NOT-009', recipientId: 'USR-005', channel: 'In-App', type: 'GIS', title: 'Overlap Detected', message: 'Potential parcel overlap detected between KD/CH/006 and adjacent plot. Review required.', read: true, timestamp: '2026-07-10 14:30' },
  { id: 'NOT-010', recipientId: 'CIT-003', channel: 'WhatsApp', type: 'Application', title: 'Document Required', message: 'Please upload the original purchase receipt for your transfer application APP-2026-003.', read: true, timestamp: '2026-07-11 11:05' },
  { id: 'NOT-011', recipientId: 'USR-001', channel: 'In-App', type: 'System', title: 'New User Registered', message: 'Citizen Aliyu Bature (CIT-008) has registered on the e-Land Portal.', read: true, timestamp: '2026-07-09 16:30' },
  { id: 'NOT-012', recipientId: 'USR-003', channel: 'In-App', type: 'Revenue', title: 'Payment Received', message: 'Payment of ₦200,000 received for INV-2026-008 via Flutterwave.', read: true, timestamp: '2026-07-08 10:45' },
];

// ── Fee Schedule ─────────────────────────────────────────────
export const feeSchedule = [
  { id: 'FEE-001', type: 'Certificate of Occupancy — Application', amount: 150000, description: 'Processing fee for new C of O application', effectiveDate: '2026-01-01', category: 'Application' },
  { id: 'FEE-002', type: 'Survey Fee', amount: 75000, description: 'Field survey and plan preparation', effectiveDate: '2026-01-01', category: 'Survey' },
  { id: 'FEE-003', type: 'Transfer of Ownership', amount: 350000, description: 'Registration of ownership transfer', effectiveDate: '2026-01-01', category: 'Registration' },
  { id: 'FEE-004', type: 'Governor Consent', amount: 500000, description: 'Governor consent processing fee', effectiveDate: '2026-01-01', category: 'Registration' },
  { id: 'FEE-005', type: 'Ground Rent (Residential)', amount: 25000, description: 'Annual ground rent for residential parcels', effectiveDate: '2026-01-01', category: 'Annual' },
  { id: 'FEE-006', type: 'Ground Rent (Commercial)', amount: 50000, description: 'Annual ground rent for commercial parcels', effectiveDate: '2026-01-01', category: 'Annual' },
  { id: 'FEE-007', type: 'Duplicate Certificate', amount: 50000, description: 'Replacement of lost/damaged certificate', effectiveDate: '2026-01-01', category: 'Application' },
  { id: 'FEE-008', type: 'Lease Registration', amount: 200000, description: 'Registration of lease agreement', effectiveDate: '2026-01-01', category: 'Registration' },
  { id: 'FEE-009', type: 'Mortgage Registration', amount: 100000, description: 'Registration of mortgage interest', effectiveDate: '2026-01-01', category: 'Registration' },
  { id: 'FEE-010', type: 'Search Fee', amount: 5000, description: 'Title search and verification', effectiveDate: '2026-01-01', category: 'Service' },
];

// ── Revenue Summary (for dashboard charts) ───────────────────
export const revenueSummary = {
  totalCollected: 1580000,
  outstanding: 300000,
  overdue: 93500,
  monthlyTrend: [
    { month: 'Feb', collected: 225000 },
    { month: 'Mar', collected: 310000 },
    { month: 'Apr', collected: 420000 },
    { month: 'May', collected: 285000 },
    { month: 'Jun', collected: 200000 },
    { month: 'Jul', collected: 140000 },
  ],
  byType: [
    { type: 'Application Fees', amount: 650000 },
    { type: 'Ground Rent', amount: 125000 },
    { type: 'Transfer Fees', amount: 350000 },
    { type: 'Survey Fees', amount: 75000 },
    { type: 'Other Fees', amount: 380000 },
  ],
};

// ── Executive KPIs ───────────────────────────────────────────
export const executiveKPIs = {
  revenueThisMonth: 340000,
  revenueTrend: 12.5,
  applicationsThisMonth: 3,
  applicationsTrend: -8.3,
  avgApprovalDays: 42,
  approvalTrend: -5.2,
  activeParcels: 12,
  parcelsTrend: 16.7,
  applicationsByStage: [
    { stage: 'Application', count: 1 },
    { stage: 'Verification', count: 1 },
    { stage: 'Survey Review', count: 2 },
    { stage: 'Revenue Clearance', count: 2 },
    { stage: 'Legal Review', count: 1 },
    { stage: 'Registrar Approval', count: 2 },
    { stage: 'Governor Approval', count: 2 },
    { stage: 'Certificate Gen.', count: 0 },
    { stage: 'Digital Signature', count: 1 },
    { stage: 'Archive', count: 1 },
  ],
  departmentScorecard: [
    { department: 'Land Registry', processed: 156, avgDays: 8, slaCompliance: 92 },
    { department: 'Survey & Geo', processed: 98, avgDays: 12, slaCompliance: 85 },
    { department: 'Revenue & Billing', processed: 210, avgDays: 3, slaCompliance: 97 },
    { department: 'GIS & Mapping', processed: 45, avgDays: 5, slaCompliance: 91 },
    { department: 'Legal Unit', processed: 78, avgDays: 15, slaCompliance: 72 },
  ],
  monthlyApplications: [
    { month: 'Feb', count: 8 },
    { month: 'Mar', count: 12 },
    { month: 'Apr', count: 15 },
    { month: 'May', count: 11 },
    { month: 'Jun', count: 9 },
    { month: 'Jul', count: 3 },
  ],
};

// ── Devices (for session management) ─────────────────────────
export const devices = [
  { id: 'DEV-001', device: 'Chrome on Windows 11', ip: '105.112.45.128', location: 'Kaduna, Nigeria', lastActive: '2026-07-14 09:15', current: true },
  { id: 'DEV-002', device: 'Safari on iPhone 15', ip: '105.112.45.130', location: 'Kaduna, Nigeria', lastActive: '2026-07-13 22:30', current: false },
  { id: 'DEV-003', device: 'Firefox on MacBook Pro', ip: '41.58.120.44', location: 'Abuja, Nigeria', lastActive: '2026-07-10 14:20', current: false },
];

// ── Complaints ───────────────────────────────────────────────
export const complaints = [
  { id: 'CMP-001', citizenId: 'CIT-005', subject: 'Application Delay', category: 'Processing Time', description: 'My governor consent application APP-2026-005 has been pending for over 4 months. No updates received.', status: 'Under Review', dateSubmitted: '2026-07-10', assignedTo: 'Uche Okwuosa' },
  { id: 'CMP-002', citizenId: 'CIT-008', subject: 'Incorrect Parcel Details', category: 'Data Error', description: 'The area recorded for my parcel KD/IG/007 shows 950 sqm but actual survey shows 1,050 sqm.', status: 'Resolved', dateSubmitted: '2026-06-25', assignedTo: 'Tunde Bakare' },
  { id: 'CMP-003', citizenId: 'CIT-001', subject: 'Ground Rent Penalty Dispute', category: 'Billing', description: 'I was charged a late penalty on INV-2026-007 but I never received the original invoice notification.', status: 'Open', dateSubmitted: '2026-07-12', assignedTo: 'Fatima Aliyu' },
];

// ── Appointments ─────────────────────────────────────────────
export const appointments = [
  { id: 'APT-001', citizenId: 'CIT-004', date: '2026-07-18', time: '10:00 AM', office: 'Survey Department, Block B', purpose: 'Survey Plan Collection', status: 'Confirmed' },
  { id: 'APT-002', citizenId: 'CIT-001', date: '2026-07-20', time: '2:00 PM', office: 'Revenue Office, Main Building', purpose: 'Ground Rent Inquiry', status: 'Confirmed' },
];

// ── Available Appointment Slots ──────────────────────────────
export const availableSlots = [
  { date: '2026-07-15', slots: ['9:00 AM', '10:00 AM', '2:00 PM', '3:00 PM'] },
  { date: '2026-07-16', slots: ['9:00 AM', '11:00 AM', '2:00 PM'] },
  { date: '2026-07-17', slots: ['10:00 AM', '11:00 AM', '3:00 PM', '4:00 PM'] },
  { date: '2026-07-18', slots: ['9:00 AM', '2:00 PM'] },
  { date: '2026-07-21', slots: ['9:00 AM', '10:00 AM', '11:00 AM', '2:00 PM', '3:00 PM'] },
  { date: '2026-07-22', slots: ['10:00 AM', '2:00 PM', '4:00 PM'] },
  { date: '2026-07-23', slots: ['9:00 AM', '11:00 AM', '3:00 PM'] },
  { date: '2026-07-24', slots: ['9:00 AM', '10:00 AM', '2:00 PM', '3:00 PM', '4:00 PM'] },
  { date: '2026-07-25', slots: ['11:00 AM', '2:00 PM'] },
];

// ── API Endpoints (for developer portal) ─────────────────────
export const apiEndpoints = [
  { method: 'GET', path: '/api/v1/parcels', description: 'List all parcels with optional filters', auth: 'API Key', rateLimit: '100/min' },
  { method: 'GET', path: '/api/v1/parcels/:id', description: 'Get parcel details by ID', auth: 'API Key', rateLimit: '100/min' },
  { method: 'POST', path: '/api/v1/applications', description: 'Submit a new land application', auth: 'OAuth 2.0', rateLimit: '50/min' },
  { method: 'GET', path: '/api/v1/applications/:id/status', description: 'Check application status', auth: 'API Key', rateLimit: '200/min' },
  { method: 'POST', path: '/api/v1/verify/certificate', description: 'Verify certificate authenticity via QR code', auth: 'Public', rateLimit: '500/min' },
  { method: 'GET', path: '/api/v1/revenue/invoices', description: 'List invoices for authenticated citizen', auth: 'OAuth 2.0', rateLimit: '100/min' },
  { method: 'POST', path: '/api/v1/payments/initialize', description: 'Initialize a payment transaction', auth: 'OAuth 2.0', rateLimit: '50/min' },
  { method: 'GET', path: '/api/v1/gis/layers', description: 'List available GIS layers', auth: 'API Key', rateLimit: '100/min' },
  { method: 'GET', path: '/api/v1/search', description: 'Full-text search across parcels, applications, and documents', auth: 'API Key', rateLimit: '100/min' },
  { method: 'POST', path: '/api/v1/inspections', description: 'Submit field inspection data (supports offline sync)', auth: 'OAuth 2.0', rateLimit: '30/min' },
];

// ── Helpers ───────────────────────────────────────────────────
export function getCitizenById(id) {
  return citizens.find(c => c.id === id);
}

export function getParcelById(id) {
  return parcels.find(p => p.id === id);
}

export function getApplicationById(id) {
  return applications.find(a => a.id === id);
}

export function getDocumentsByParcel(parcelId) {
  return documents.filter(d => d.linkedParcel === parcelId);
}

export function getDocumentsByApplication(appId) {
  return documents.filter(d => d.linkedApplication === appId);
}

export function getInvoicesByApplication(appId) {
  return invoices.filter(i => i.applicationId === appId);
}

export function getInvoicesByCitizen(citizenId) {
  return invoices.filter(i => i.citizenId === citizenId);
}

export function getStaffByRole(role) {
  return staffUsers.filter(u => u.role === role);
}

export function formatCurrency(amount) {
  return '₦' + amount.toLocaleString('en-NG');
}

export function getStatusColor(status) {
  const map = {
    'Pending': 'amber',
    'Pending Survey': 'amber',
    'Pending Payment': 'amber',
    'Scheduled': 'amber',
    'Open': 'amber',
    'Approved': 'green',
    'Registered': 'green',
    'Paid': 'green',
    'Completed': 'green',
    'Confirmed': 'green',
    'Resolved': 'green',
    'Synced': 'green',
    'active': 'green',
    'Rejected': 'red',
    'Overdue': 'red',
    'Dispute': 'red',
    'In Review': 'blue',
    'Under Review': 'blue',
    'Processing': 'blue',
  };
  return map[status] || 'gray';
}

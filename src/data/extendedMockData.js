// ============================================================
// PlotBase — Extended Land Services Mock Data
// Regularization, Shop Titling, Sectional Titles, Farm Titling,
// Government Allocations, Site Service Schemes, Urban Planning
// ============================================================

import { citizens, parcels } from './mockData';

// ── Regularization Applications ─────────────────────────────
export const regularizations = [
  {
    id: 'REG-2026-001', applicantId: 'CIT-006', parcelId: 'KD/CH/005',
    type: 'Informal Settlement', status: 'Under Review',
    dateSubmitted: '2026-03-10', area: 5000,
    address: 'Plot 3, Rido New Layout, Chikun',
    occupationDate: '2008-05-15',
    evidence: ['Land purchase receipt (2008)', 'Tax clearance', 'Sworn affidavit', 'Community leader endorsement'],
    currentStage: 2,
    stages: ['Application', 'Document Verification', 'Field Inspection', 'Revenue Clearance', 'Committee Review', 'Approval', 'Title Issuance'],
    notes: 'Occupied since 2008. No prior formal title. Community leader confirmed ownership.',
    assignedOfficer: 'Hadiza Bello',
  },
  {
    id: 'REG-2026-002', applicantId: 'CIT-008', parcelId: 'KD/IG/007',
    type: 'Unauthorized Development', status: 'Approved',
    dateSubmitted: '2026-01-20', area: 950,
    address: 'Plot 7, Rigasa Extension, Igabi',
    occupationDate: '2015-09-01',
    evidence: ['Building plan (retrospective)', 'Utility bills', 'Property tax receipts', 'Survey plan'],
    currentStage: 6,
    stages: ['Application', 'Document Verification', 'Field Inspection', 'Revenue Clearance', 'Committee Review', 'Approval', 'Title Issuance'],
    notes: 'Structure built without prior approval. Regularization fee paid. Approved by committee.',
    assignedOfficer: 'Uche Okwuosa',
  },
  {
    id: 'REG-2026-003', applicantId: 'CIT-002', parcelId: 'KD/KN/002',
    type: 'Inherited Land', status: 'Pending Inspection',
    dateSubmitted: '2026-05-28', area: 850,
    address: 'Plot 5, Kabala Costain, Kaduna North',
    occupationDate: '1995-01-01',
    evidence: ['Death certificate', 'Probate court order', 'Family consent letter', 'Sworn affidavit'],
    currentStage: 1,
    stages: ['Application', 'Document Verification', 'Field Inspection', 'Revenue Clearance', 'Committee Review', 'Approval', 'Title Issuance'],
    notes: 'Inherited from late father. Multiple heirs — primary applicant with consent of all siblings.',
    assignedOfficer: 'Hadiza Bello',
  },
  {
    id: 'REG-2026-004', applicantId: 'CIT-005', parcelId: 'KD/CH/006',
    type: 'Informal Settlement', status: 'Rejected',
    dateSubmitted: '2026-02-14', area: 1800,
    address: 'Plot 15, Toll Gate Area, Chikun',
    occupationDate: '2018-03-20',
    evidence: ['Purchase receipt', 'Community letter'],
    currentStage: 4,
    stages: ['Application', 'Document Verification', 'Field Inspection', 'Revenue Clearance', 'Committee Review', 'Approval', 'Title Issuance'],
    notes: 'Rejected — parcel under active boundary dispute. Must resolve dispute before regularization.',
    assignedOfficer: 'Uche Okwuosa',
  },
];

// ── Shop Titling ─────────────────────────────────────────────
export const shopTitlings = [
  {
    id: 'SHP-2026-001', complexName: 'Kaduna Central Market Complex',
    lga: 'Kaduna North', address: 'Central Market Road, Kaduna',
    totalShops: 240, titled: 156, pending: 64, disputed: 20,
    parentParcelId: 'KD/KN/002', managedBy: 'Market Development Authority',
    shops: [
      { unit: 'A-001', owner: 'Aliyu Bature', size: '18 sqm', type: 'General Merchandise', status: 'Titled', titleNo: 'KD/SHT/2026/001' },
      { unit: 'A-002', owner: 'Fatima Hassan', size: '18 sqm', type: 'Textiles', status: 'Titled', titleNo: 'KD/SHT/2026/002' },
      { unit: 'A-003', owner: 'Emmanuel Ojo', size: '24 sqm', type: 'Electronics', status: 'Pending', titleNo: null },
      { unit: 'B-001', owner: 'Musa Garba', size: '36 sqm', type: 'Building Materials', status: 'Titled', titleNo: 'KD/SHT/2026/015' },
      { unit: 'B-002', owner: 'Grace Eze', size: '18 sqm', type: 'Provisions', status: 'Disputed', titleNo: null },
      { unit: 'C-001', owner: 'Ibrahim Danladi', size: '48 sqm', type: 'Auto Parts', status: 'Titled', titleNo: 'KD/SHT/2026/032' },
      { unit: 'C-002', owner: 'Ngozi Ike', size: '24 sqm', type: 'Pharmacy', status: 'Pending', titleNo: null },
      { unit: 'D-001', owner: 'Sani Abdullahi', size: '36 sqm', type: 'Restaurant', status: 'Titled', titleNo: 'KD/SHT/2026/048' },
    ],
  },
  {
    id: 'SHP-2026-002', complexName: 'Barnawa Shopping Plaza',
    lga: 'Kaduna South', address: 'Barnawa Road, Kaduna South',
    totalShops: 48, titled: 32, pending: 16, disputed: 0,
    parentParcelId: 'KD/KS/003', managedBy: 'Private Developer',
    shops: [
      { unit: 'G-01', owner: 'Amaka Obi', size: '30 sqm', type: 'Fashion', status: 'Titled', titleNo: 'KD/SHT/2026/100' },
      { unit: 'G-02', owner: 'Chioma Uzoma', size: '30 sqm', type: 'Hair Salon', status: 'Pending', titleNo: null },
      { unit: '1-01', owner: 'Ibrahim Musa', size: '45 sqm', type: 'Office Space', status: 'Titled', titleNo: 'KD/SHT/2026/105' },
      { unit: '1-02', owner: 'Grace Adeyemi', size: '45 sqm', type: 'Law Office', status: 'Titled', titleNo: 'KD/SHT/2026/106' },
    ],
  },
];

// ── Sectional Titles ─────────────────────────────────────────
export const sectionalTitles = [
  {
    id: 'SEC-2026-001', estateName: 'Millennium Heights Estate',
    lga: 'Kaduna North', address: 'Millennium City, Unguwan Rimi GRA',
    parentCofO: 'KD/COO/2020/0045', parentOwner: 'Millennium Properties Ltd',
    totalUnits: 120, sectioned: 78, pending: 42,
    unitTypes: { '3-Bed Flat': 60, '2-Bed Flat': 40, 'Penthouse': 10, 'Commercial': 10 },
    status: 'Active',
    sections: [
      { unit: 'Block A - Unit 1', type: '3-Bed Flat', area: '145 sqm', owner: 'Amaka Obi', status: 'Titled', sectionTitle: 'KD/SEC/2026/A001' },
      { unit: 'Block A - Unit 2', type: '3-Bed Flat', area: '145 sqm', owner: 'Ibrahim Musa', status: 'Titled', sectionTitle: 'KD/SEC/2026/A002' },
      { unit: 'Block A - Unit 3', type: '2-Bed Flat', area: '98 sqm', owner: null, status: 'Available', sectionTitle: null },
      { unit: 'Block B - Unit 1', type: '3-Bed Flat', area: '145 sqm', owner: 'Grace Adeyemi', status: 'Titled', sectionTitle: 'KD/SEC/2026/B001' },
      { unit: 'Block B - Unit 2', type: 'Penthouse', area: '210 sqm', owner: 'Sani Abdullahi', status: 'Processing', sectionTitle: null },
      { unit: 'Block C - Unit 1', type: 'Commercial', area: '80 sqm', owner: 'Ngozi Ike', status: 'Titled', sectionTitle: 'KD/SEC/2026/C001' },
      { unit: 'Block C - Unit 2', type: '2-Bed Flat', area: '98 sqm', owner: 'Chioma Uzoma', status: 'Titled', sectionTitle: 'KD/SEC/2026/C002' },
      { unit: 'Block D - Unit 1', type: '3-Bed Flat', area: '145 sqm', owner: null, status: 'Available', sectionTitle: null },
    ],
  },
  {
    id: 'SEC-2026-002', estateName: 'Sabon Tasha Gardens',
    lga: 'Chikun', address: 'Sabon Tasha Layout, Chikun',
    parentCofO: 'KD/COO/2022/0112', parentOwner: 'Kaduna Housing Corp',
    totalUnits: 80, sectioned: 45, pending: 35,
    unitTypes: { '4-Bed Duplex': 30, '3-Bed Semi-Detached': 30, '2-Bed Bungalow': 20 },
    status: 'Active',
    sections: [
      { unit: 'Phase 1 - Plot 1', type: '4-Bed Duplex', area: '250 sqm', owner: 'Aliyu Bature', status: 'Titled', sectionTitle: 'KD/SEC/2026/S001' },
      { unit: 'Phase 1 - Plot 2', type: '4-Bed Duplex', area: '250 sqm', owner: 'Musa Garba', status: 'Titled', sectionTitle: 'KD/SEC/2026/S002' },
      { unit: 'Phase 1 - Plot 3', type: '3-Bed Semi', area: '180 sqm', owner: null, status: 'Available', sectionTitle: null },
      { unit: 'Phase 2 - Plot 1', type: '2-Bed Bungalow', area: '120 sqm', owner: 'Fatima Yusuf', status: 'Processing', sectionTitle: null },
    ],
  },
];

// ── Farm Titling ─────────────────────────────────────────────
export const farmTitlings = [
  {
    id: 'FRM-2026-001', farmName: 'Garba Farms', applicantId: 'CIT-006',
    lga: 'Chikun', address: 'Rido-Kujama Road, Chikun',
    area: 50000, areaUnit: 'sqm (5 hectares)', cropType: 'Maize, Sorghum, Vegetables',
    status: 'Titled', titleNo: 'KD/FRM/2026/001',
    gpsCoordinates: [
      { lat: 10.4350, lng: 7.3980 }, { lat: 10.4380, lng: 7.3980 },
      { lat: 10.4380, lng: 7.4020 }, { lat: 10.4350, lng: 7.4020 },
    ],
    dateApplied: '2025-08-15', dateIssued: '2026-02-20',
    infrastructure: ['Borehole', 'Storage barn', 'Fenced perimeter'],
    livestock: 'Poultry (200 birds), Goats (15)',
  },
  {
    id: 'FRM-2026-002', farmName: 'Adeyemi Agro Estate', applicantId: 'CIT-003',
    lga: 'Igabi', address: 'Turunku-Afaka Road, Igabi',
    area: 200000, areaUnit: 'sqm (20 hectares)', cropType: 'Rice, Tomatoes',
    status: 'Processing', titleNo: null,
    gpsCoordinates: [
      { lat: 10.5880, lng: 7.3520 }, { lat: 10.5920, lng: 7.3520 },
      { lat: 10.5920, lng: 7.3580 }, { lat: 10.5880, lng: 7.3580 },
    ],
    dateApplied: '2026-04-01', dateIssued: null,
    infrastructure: ['Irrigation system', 'Processing unit (under construction)'],
    livestock: 'None',
  },
  {
    id: 'FRM-2026-003', farmName: 'Bature Ranch', applicantId: 'CIT-008',
    lga: 'Zaria', address: 'Samaru Road, Zaria',
    area: 80000, areaUnit: 'sqm (8 hectares)', cropType: 'Cattle ranching, Hay',
    status: 'Pending Survey', titleNo: null,
    gpsCoordinates: [
      { lat: 11.0801, lng: 7.7069 }, { lat: 11.0841, lng: 7.7069 },
      { lat: 11.0841, lng: 7.7109 }, { lat: 11.0801, lng: 7.7109 },
    ],
    dateApplied: '2026-06-10', dateIssued: null,
    infrastructure: ['Cattle pen', 'Water trough'],
    livestock: 'Cattle (45 head)',
  },
];

// ── Government Direct Allocations ────────────────────────────
export const allocations = [
  {
    id: 'GOV-2026-001', type: 'Government Housing Scheme',
    description: 'Low-cost housing allocation for civil servants — Phase 3',
    lga: 'Chikun', location: 'Millennium City Extension, Chikun',
    totalPlots: 500, allocated: 320, available: 180,
    plotSize: '450 sqm', landUse: 'Residential',
    approvedBy: "Governor's Office", approvalDate: '2026-01-15',
    beneficiaries: [
      { name: 'Abdulrahman Suleiman', ministry: 'Health', plotNo: 'MC-301', status: 'Allocated', date: '2026-03-01' },
      { name: 'Blessing Okonkwo', ministry: 'Education', plotNo: 'MC-302', status: 'Allocated', date: '2026-03-01' },
      { name: 'Hauwa Ibrahim', ministry: 'Works', plotNo: 'MC-303', status: 'Allocated', date: '2026-03-15' },
      { name: 'Peter Yakubu', ministry: 'Finance', plotNo: 'MC-304', status: 'Title Processing', date: '2026-04-01' },
      { name: 'Zainab Danjuma', ministry: 'Justice', plotNo: 'MC-305', status: 'Pending Payment', date: '2026-05-10' },
    ],
    status: 'Active',
  },
  {
    id: 'GOV-2026-002', type: 'Industrial Layout Allocation',
    description: 'Kaduna Industrial Park — Phase 2 expansion',
    lga: 'Igabi', location: 'Kaduna Industrial Park, Kudenda',
    totalPlots: 80, allocated: 55, available: 25,
    plotSize: '2,000 sqm', landUse: 'Industrial',
    approvedBy: "Governor's Office", approvalDate: '2025-11-20',
    beneficiaries: [
      { name: 'Dangote Industries Ltd', ministry: 'N/A', plotNo: 'KIP-056', status: 'Allocated', date: '2026-01-10' },
      { name: 'BUA Cement Plc', ministry: 'N/A', plotNo: 'KIP-057', status: 'Allocated', date: '2026-01-10' },
      { name: 'Kaduna Textiles Ltd', ministry: 'N/A', plotNo: 'KIP-058', status: 'Title Processing', date: '2026-02-15' },
    ],
    status: 'Active',
  },
  {
    id: 'GOV-2026-003', type: 'Institutional Allocation',
    description: 'Land allocation for new Kaduna State University campus',
    lga: 'Kaduna South', location: 'Gonin Gora, Kaduna South',
    totalPlots: 1, allocated: 1, available: 0,
    plotSize: '500,000 sqm (50 ha)', landUse: 'Institutional',
    approvedBy: "Governor's Office", approvalDate: '2026-05-01',
    beneficiaries: [
      { name: 'Kaduna State University', ministry: 'Education', plotNo: 'INST-001', status: 'Gazetted', date: '2026-06-01' },
    ],
    status: 'Completed',
  },
];

// ── Site Service Schemes ─────────────────────────────────────
export const siteServiceSchemes = [
  {
    id: 'SSS-2026-001', schemeName: 'Rido Model City Layout',
    lga: 'Chikun', location: 'Rido, Chikun LGA',
    totalPlots: 350, servicedPlots: 210, allocatedPlots: 185,
    plotSizes: ['300 sqm', '450 sqm', '600 sqm'],
    infrastructure: {
      roads: { planned: 15, completed: 12, unit: 'km' },
      drainage: { planned: 15, completed: 10, unit: 'km' },
      electricity: { planned: 350, completed: 280, unit: 'connections' },
      water: { planned: 350, completed: 195, unit: 'connections' },
    },
    status: 'Ongoing', startDate: '2025-06-01', expectedCompletion: '2027-06-01',
    developer: 'Kaduna State Urban Planning & Development Authority',
    costPerPlot: { '300 sqm': 2500000, '450 sqm': 3800000, '600 sqm': 5200000 },
  },
  {
    id: 'SSS-2026-002', schemeName: 'Zaria New Town Extension',
    lga: 'Zaria', location: 'Samaru Extension, Zaria',
    totalPlots: 150, servicedPlots: 150, allocatedPlots: 142,
    plotSizes: ['450 sqm', '600 sqm'],
    infrastructure: {
      roads: { planned: 8, completed: 8, unit: 'km' },
      drainage: { planned: 8, completed: 8, unit: 'km' },
      electricity: { planned: 150, completed: 150, unit: 'connections' },
      water: { planned: 150, completed: 148, unit: 'connections' },
    },
    status: 'Completed', startDate: '2024-01-01', expectedCompletion: '2025-12-31',
    developer: 'Zaria Urban Dev. Board',
    costPerPlot: { '450 sqm': 3200000, '600 sqm': 4500000 },
  },
];

// ── Urban Planning ───────────────────────────────────────────
export const urbanPlanningApplications = [
  {
    id: 'UPL-2026-001', type: 'Building Permit', applicantId: 'CIT-004',
    parcelId: 'KD/KS/004', address: 'Plot 8, Gonin Gora Layout',
    buildingType: 'Residential — 4-Bedroom Duplex', floors: 2,
    totalArea: '280 sqm', setback: 'Front: 6m, Side: 3m, Rear: 3m',
    status: 'Approved', dateSubmitted: '2026-04-15', dateApproved: '2026-06-20',
    architect: 'Arc. Sani Abdullahi', architectRegNo: 'ARCON/2015/1234',
    documents: ['Architectural drawings', 'Structural drawings', 'Survey plan', 'C of O copy', 'EIA report'],
    conditions: ['Must commence within 12 months', 'Must comply with approved drawings', 'Fire safety certificate required before occupation'],
  },
  {
    id: 'UPL-2026-002', type: 'Development Permit', applicantId: 'CIT-003',
    parcelId: 'KD/KS/003', address: 'Plot 28, Barnawa GRA',
    buildingType: 'Mixed-Use — Commercial + Residential (12 floors)', floors: 12,
    totalArea: '8,400 sqm', setback: 'Front: 9m, Side: 6m, Rear: 6m',
    status: 'Under Review', dateSubmitted: '2026-06-01', dateApproved: null,
    architect: 'Arc. Bola Adesanya', architectRegNo: 'ARCON/2010/0876',
    documents: ['Architectural drawings', 'Structural calculations', 'EIA report', 'Traffic impact study', 'Fire safety plan'],
    conditions: [],
  },
  {
    id: 'UPL-2026-003', type: 'Zoning Variance', applicantId: 'CIT-002',
    parcelId: 'KD/IG/008', address: 'Plot 22, Afaka Road, Igabi',
    buildingType: 'Industrial Warehouse', floors: 1,
    totalArea: '1,800 sqm', setback: 'Front: 12m, Side: 6m, Rear: 6m',
    status: 'Pending Committee', dateSubmitted: '2026-05-10', dateApproved: null,
    architect: 'N/A', architectRegNo: 'N/A',
    documents: ['Site plan', 'EIA report', 'Noise assessment', 'Community consultation report'],
    conditions: [],
  },
  {
    id: 'UPL-2026-004', type: 'Demolition Permit', applicantId: 'CIT-001',
    parcelId: 'KD/KN/011', address: 'Plot 1, Hayin Banki Layout',
    buildingType: 'Old structure — to be replaced', floors: 1,
    totalArea: '120 sqm', setback: 'N/A',
    status: 'Approved', dateSubmitted: '2026-03-20', dateApproved: '2026-04-10',
    architect: 'N/A', architectRegNo: 'N/A',
    documents: ['Structural assessment', 'Demolition plan', 'Waste disposal plan'],
    conditions: ['Safety hoarding required', 'Demolition during daylight hours only', 'Debris removal within 14 days'],
  },
];

// ── Zoning Data ──────────────────────────────────────────────
export const zoningDistricts = [
  { zone: 'R1', name: 'Low Density Residential', maxFloors: 2, maxCoverage: '40%', minPlotSize: '600 sqm', color: '#22C55E' },
  { zone: 'R2', name: 'Medium Density Residential', maxFloors: 4, maxCoverage: '50%', minPlotSize: '450 sqm', color: '#3B82F6' },
  { zone: 'R3', name: 'High Density Residential', maxFloors: 12, maxCoverage: '60%', minPlotSize: '300 sqm', color: '#8B5CF6' },
  { zone: 'C1', name: 'Commercial', maxFloors: 8, maxCoverage: '70%', minPlotSize: '200 sqm', color: '#F59E0B' },
  { zone: 'I1', name: 'Industrial', maxFloors: 3, maxCoverage: '65%', minPlotSize: '2000 sqm', color: '#EF4444' },
  { zone: 'G1', name: 'Government / Institutional', maxFloors: 6, maxCoverage: '45%', minPlotSize: '1000 sqm', color: '#6366F1' },
  { zone: 'A1', name: 'Agricultural', maxFloors: 1, maxCoverage: '10%', minPlotSize: '10000 sqm', color: '#10B981' },
  { zone: 'OS', name: 'Open Space / Recreation', maxFloors: 1, maxCoverage: '5%', minPlotSize: 'N/A', color: '#14B8A6' },
];

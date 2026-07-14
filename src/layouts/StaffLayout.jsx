import { Outlet, NavLink, useLocation } from 'react-router-dom';
import { useContext } from 'react';
import { AppContext } from '../App';
import {
  LayoutDashboard, Map, FileText, FolderOpen, GitBranch, Globe,
  DollarSign, Layers, ClipboardCheck, BarChart3, Shield, Bell,
  FileBarChart, Code, Settings, Monitor, Receipt, Users, MapPin, CreditCard, LogOut,
  FileCheck, Store, Building2, Tractor, Landmark, HardHat, Building
} from 'lucide-react';

const navConfig = [
  {
    group: 'Overview',
    items: [
      { label: 'Executive Dashboard', icon: LayoutDashboard, path: '/', roles: ['Super Admin', 'Registrar'] },
    ],
  },
  {
    group: 'Land Management',
    items: [
      { label: 'Digital Cadastre', icon: Map, path: '/cadastre', roles: ['Super Admin', 'Registrar', 'Survey Officer', 'GIS Officer'] },
      { label: 'Land Registry', icon: FileText, path: '/registry', roles: ['Super Admin', 'Registrar', 'Survey Officer', 'GIS Officer'] },
      { label: 'Workflow Engine', icon: GitBranch, path: '/workflow', roles: ['Super Admin', 'Registrar'] },
    ],
  },
  {
    group: 'Land Services',
    items: [
      { label: 'Regularization', icon: FileCheck, path: '/services/regularization', roles: ['Super Admin', 'Registrar', 'Survey Officer'] },
      { label: 'Shop Titling', icon: Store, path: '/services/shop-titling', roles: ['Super Admin', 'Registrar'] },
      { label: 'Sectional Titles', icon: Building2, path: '/services/sectional-titles', roles: ['Super Admin', 'Registrar'] },
      { label: 'Farm Titling', icon: Tractor, path: '/services/farm-titling', roles: ['Super Admin', 'Registrar', 'Survey Officer'] },
      { label: 'Govt Allocations', icon: Landmark, path: '/services/allocations', roles: ['Super Admin', 'Registrar'] },
      { label: 'Site Service Schemes', icon: HardHat, path: '/services/site-service', roles: ['Super Admin', 'Registrar', 'Survey Officer'] },
    ],
  },
  {
    group: 'Urban Planning',
    items: [
      { label: 'Permits & Zoning', icon: Building, path: '/services/urban-planning', roles: ['Super Admin', 'Registrar', 'Survey Officer', 'GIS Officer'] },
    ],
  },
  {
    group: 'Documents',
    items: [
      { label: 'Document Library', icon: FolderOpen, path: '/documents', roles: ['Super Admin', 'Registrar', 'Survey Officer'] },
    ],
  },
  {
    group: 'Revenue',
    items: [
      { label: 'Revenue Dashboard', icon: DollarSign, path: '/revenue', roles: ['Super Admin', 'Revenue Officer', 'Registrar'] },
      { label: 'Invoices', icon: Receipt, path: '/invoices', roles: ['Super Admin', 'Revenue Officer', 'Registrar'] },
    ],
  },
  {
    group: 'GIS & Spatial',
    items: [
      { label: 'GIS Analytics', icon: Layers, path: '/gis', roles: ['Super Admin', 'GIS Officer', 'Survey Officer'] },
    ],
  },
  {
    group: 'Field Operations',
    items: [
      { label: 'Inspections', icon: ClipboardCheck, path: '/inspections', roles: ['Super Admin', 'Survey Officer'] },
    ],
  },
  {
    group: 'Communication',
    items: [
      { label: 'Notifications', icon: Bell, path: '/notifications', roles: ['Super Admin', 'Registrar', 'Revenue Officer', 'Survey Officer', 'GIS Officer'] },
    ],
  },
  {
    group: 'Reports & Audit',
    items: [
      { label: 'Report Builder', icon: FileBarChart, path: '/reports', roles: ['Super Admin', 'Registrar'] },
      { label: 'Audit Log', icon: Shield, path: '/audit', roles: ['Super Admin', 'Registrar'] },
    ],
  },
  {
    group: 'Platform',
    items: [
      { label: 'API Gateway', icon: Code, path: '/api', roles: ['Super Admin'] },
      { label: 'Users & Roles', icon: Users, path: '/admin/users', roles: ['Super Admin'] },
      { label: 'Geography', icon: MapPin, path: '/admin/geography', roles: ['Super Admin'] },
      { label: 'Fee Schedule', icon: CreditCard, path: '/admin/fees', roles: ['Super Admin'] },
    ],
  },
  {
    group: 'Security',
    items: [
      { label: 'Devices & Sessions', icon: Monitor, path: '/settings/devices', roles: ['Super Admin', 'Registrar', 'Revenue Officer', 'Survey Officer', 'GIS Officer'] },
    ],
  },
];

const roleUsers = {
  'Super Admin': { name: 'Aisha Mohammed', avatar: 'AM' },
  'Registrar': { name: 'Uche Okwuosa', avatar: 'UO' },
  'Revenue Officer': { name: 'Fatima Aliyu', avatar: 'FA' },
  'Survey Officer': { name: 'Tunde Bakare', avatar: 'TB' },
  'GIS Officer': { name: 'Emeka Nwankwo', avatar: 'EN' },
  'Citizen': { name: 'Amaka Obi', avatar: 'AO' },
};

// Map routes to breadcrumb labels
const routeLabels = {
  '': 'Dashboard',
  'cadastre': 'Digital Cadastre',
  'registry': 'Land Registry',
  'documents': 'Document Library',
  'workflow': 'Workflow Engine',
  'revenue': 'Revenue Dashboard',
  'invoices': 'Invoices',
  'gis': 'GIS Analytics',
  'inspections': 'Inspections',
  'audit': 'Audit Log',
  'notifications': 'Notifications',
  'reports': 'Report Builder',
  'api': 'API Gateway',
  'admin': 'Administration',
  'users': 'Users & Roles',
  'geography': 'Geography',
  'fees': 'Fee Schedule',
  'settings': 'Settings',
  'devices': 'Devices & Sessions',
  'certificate': 'Certificate',
  'services': 'Land Services',
  'regularization': 'Regularization',
  'shop-titling': 'Shop Titling',
  'sectional-titles': 'Sectional Titles',
  'farm-titling': 'Farm Titling',
  'allocations': 'Government Allocations',
  'site-service': 'Site Service Schemes',
  'urban-planning': 'Urban Planning',
};

export default function StaffLayout() {
  const { role, setRole, handleLogout } = useContext(AppContext);
  const location = useLocation();
  const currentUser = roleUsers[role] || roleUsers['Super Admin'];

  // Build breadcrumbs from path
  const pathParts = location.pathname.split('/').filter(Boolean);
  const breadcrumbs = pathParts.map((part, i) => ({
    label: routeLabels[part] || part,
    path: '/' + pathParts.slice(0, i + 1).join('/'),
    isLast: i === pathParts.length - 1,
  }));

  return (
    <div className="staff-layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-logo">
          <div className="sidebar-logo-icon">P</div>
          <div className="sidebar-logo-text">
            <h1>PlotBase</h1>
            <span>Land Administration</span>
          </div>
        </div>

        <div className="sidebar-role-switcher">
          <label>Active Role</label>
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option>Super Admin</option>
            <option>Registrar</option>
            <option>Revenue Officer</option>
            <option>Survey Officer</option>
            <option>GIS Officer</option>
          </select>
        </div>

        <nav className="sidebar-nav">
          {navConfig.map((group) => {
            const visibleItems = group.items.filter(item => item.roles.includes(role));
            if (visibleItems.length === 0) return null;
            return (
              <div key={group.group} className="sidebar-group">
                <div className="sidebar-group-label">{group.group}</div>
                {visibleItems.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.path === '/'}
                    className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}
                  >
                    <item.icon />
                    <span>{item.label}</span>
                    {item.label === 'Notifications' && <span className="badge-count">3</span>}
                  </NavLink>
                ))}
              </div>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-footer-avatar">{currentUser.avatar}</div>
          <div className="sidebar-footer-info">
            <div className="sidebar-footer-name">{currentUser.name}</div>
            <div className="sidebar-footer-role">{role}</div>
          </div>
          <button className="btn-ghost btn-icon" onClick={handleLogout} title="Sign Out" style={{ color: 'rgba(255,255,255,0.5)' }}>
            <LogOut size={16} />
          </button>
        </div>
      </aside>

      {/* Main Area */}
      <div className="staff-main">
        <header className="staff-header">
          <div className="header-left">
            <nav className="breadcrumbs">
              <NavLink to="/">Home</NavLink>
              {breadcrumbs.map((bc, i) => (
                <span key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span className="breadcrumb-sep">›</span>
                  {bc.isLast ? (
                    <span className="breadcrumb-current">{bc.label}</span>
                  ) : (
                    <NavLink to={bc.path}>{bc.label}</NavLink>
                  )}
                </span>
              ))}
            </nav>
          </div>
          <div className="header-right">
            <NavLink to="/notifications" className="header-notification-btn">
              <Bell size={18} />
              <span className="notification-dot"></span>
            </NavLink>
            <div className="header-avatar">{currentUser.avatar}</div>
          </div>
        </header>

        <main className="staff-content animate-in">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

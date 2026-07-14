import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useState, createContext } from 'react';

// Layouts
import StaffLayout from './layouts/StaffLayout';
import PublicLayout from './layouts/PublicLayout';

// Auth
import LoginPage from './modules/auth/LoginPage';
import MFAPage from './modules/auth/MFAPage';
import DevicesPage from './modules/auth/DevicesPage';

// Modules
import ExecutiveDashboard from './modules/executive/ExecutiveDashboard';
import ParcelList from './modules/cadastre/ParcelList';
import ParcelDetail from './modules/cadastre/ParcelDetail';
import ApplicationQueue from './modules/registry/ApplicationQueue';
import ApplicationDetail from './modules/registry/ApplicationDetail';
import CertificateView from './modules/registry/CertificateView';
import DocumentLibrary from './modules/documents/DocumentLibrary';
import WorkflowBuilder from './modules/workflow/WorkflowBuilder';
import RevenueDashboard from './modules/revenue/RevenueDashboard';
import InvoiceList from './modules/revenue/InvoiceList';
import InvoiceDetail from './modules/revenue/InvoiceDetail';
import GISAnalytics from './modules/gis/GISAnalytics';
import InspectionForm from './modules/inspection/InspectionForm';
import AuditLog from './modules/audit/AuditLog';
import NotificationCenter from './modules/notifications/NotificationCenter';
import ReportBuilder from './modules/reporting/ReportBuilder';
import DeveloperPortal from './modules/api/DeveloperPortal';
import UserManager from './modules/admin/UserManager';
import GeographyTree from './modules/admin/GeographyTree';
import FeeSchedule from './modules/admin/FeeSchedule';

// Land Services
import RegularizationPage from './modules/services/RegularizationPage';
import ShopTitlingPage from './modules/services/ShopTitlingPage';
import SectionalTitlesPage from './modules/services/SectionalTitlesPage';
import FarmTitlingPage from './modules/services/FarmTitlingPage';
import AllocationsPage from './modules/services/AllocationsPage';
import SiteServicePage from './modules/services/SiteServicePage';
import UrbanPlanningPage from './modules/services/UrbanPlanningPage';

// Portal (public)
import PortalLanding from './modules/portal/PortalLanding';
import ApplicationForm from './modules/portal/ApplicationForm';
import PaymentScreen from './modules/portal/PaymentScreen';
import TrackingPage from './modules/portal/TrackingPage';
import ComplaintForm from './modules/portal/ComplaintForm';
import AppointmentBooking from './modules/portal/AppointmentBooking';

export const AppContext = createContext();

function App() {
  const [role, setRole] = useState('Super Admin');
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleLogin = (selectedRole) => {
    setRole(selectedRole);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setRole('Super Admin');
  };

  return (
    <AppContext.Provider value={{ role, setRole, isAuthenticated, handleLogin, handleLogout }}>
      <BrowserRouter>
        <Routes>
          {/* Auth */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/mfa" element={<MFAPage />} />

          {/* Public Portal */}
          <Route path="/portal" element={<PublicLayout />}>
            <Route index element={<PortalLanding />} />
            <Route path="apply" element={<ApplicationForm />} />
            <Route path="payment" element={<PaymentScreen />} />
            <Route path="track" element={<TrackingPage />} />
            <Route path="complaint" element={<ComplaintForm />} />
            <Route path="appointment" element={<AppointmentBooking />} />
          </Route>

          {/* Staff Dashboard */}
          <Route path="/" element={isAuthenticated ? <StaffLayout /> : <Navigate to="/login" />}>
            <Route index element={<ExecutiveDashboard />} />
            <Route path="cadastre" element={<ParcelList />} />
            <Route path="cadastre/:id" element={<ParcelDetail />} />
            <Route path="registry" element={<ApplicationQueue />} />
            <Route path="registry/:id" element={<ApplicationDetail />} />
            <Route path="registry/:id/certificate" element={<CertificateView />} />
            <Route path="documents" element={<DocumentLibrary />} />
            <Route path="workflow" element={<WorkflowBuilder />} />
            <Route path="revenue" element={<RevenueDashboard />} />
            <Route path="invoices" element={<InvoiceList />} />
            <Route path="invoices/:id" element={<InvoiceDetail />} />
            <Route path="gis" element={<GISAnalytics />} />
            <Route path="inspections" element={<InspectionForm />} />
            <Route path="audit" element={<AuditLog />} />
            <Route path="notifications" element={<NotificationCenter />} />
            <Route path="reports" element={<ReportBuilder />} />
            <Route path="api" element={<DeveloperPortal />} />
            <Route path="admin/users" element={<UserManager />} />
            <Route path="admin/geography" element={<GeographyTree />} />
            <Route path="admin/fees" element={<FeeSchedule />} />
            <Route path="settings/devices" element={<DevicesPage />} />
            <Route path="services/regularization" element={<RegularizationPage />} />
            <Route path="services/shop-titling" element={<ShopTitlingPage />} />
            <Route path="services/sectional-titles" element={<SectionalTitlesPage />} />
            <Route path="services/farm-titling" element={<FarmTitlingPage />} />
            <Route path="services/allocations" element={<AllocationsPage />} />
            <Route path="services/site-service" element={<SiteServicePage />} />
            <Route path="services/urban-planning" element={<UrbanPlanningPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppContext.Provider>
  );
}

export default App;

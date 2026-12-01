import { Navigate, Route, Routes } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import HomePage from './pages/HomePage';
import CaseStudiesPage from './pages/CaseStudiesPage';
import DocumentationPage from './pages/DocumentationPage';
import OdooModulesPage from './pages/OdooModulesPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsOfServicePage from './pages/TermsOfServicePage';
import DhakaPage from './pages/DhakaPage';
import AiPage from './pages/services/AiPage';
import CustomPage from './pages/services/CustomPage';
import DesignPage from './pages/services/DesignPage';
import ErpPage from './pages/services/ErpPage';
import MvpPage from './pages/services/MvpPage';
import OdooPage from './pages/services/OdooPage';
import FleetPulsePage from './pages/products/FleetPulsePage';
import School360Page from './pages/products/School360Page';
import LogicDashboardSuitePage from './pages/odoo-modules/LogicDashboardSuitePage';
import UaeDistributionPage from './pages/odoo-modules/UaeDistributionPage';

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path="case-studies" element={<CaseStudiesPage />} />
        <Route path="documentation" element={<DocumentationPage />} />
        <Route path="odoo-modules" element={<OdooModulesPage />} />
        <Route path="odoo-modules/logic-dashboard-suite" element={<LogicDashboardSuitePage />} />
        <Route path="odoo-modules/uae-distribution" element={<UaeDistributionPage />} />
        <Route path="privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="terms-of-service" element={<TermsOfServicePage />} />
        <Route path="dhaka" element={<DhakaPage />} />
        <Route path="services/ai" element={<AiPage />} />
        <Route path="services/custom" element={<CustomPage />} />
        <Route path="services/design" element={<DesignPage />} />
        <Route path="services/erp" element={<ErpPage />} />
        <Route path="services/mvp" element={<MvpPage />} />
        <Route path="services/odoo" element={<OdooPage />} />
        <Route path="products/fleetpulse" element={<FleetPulsePage />} />
        <Route path="products/school-360" element={<School360Page />} />
        {/* Legacy .html URLs */}
        <Route path="index.html" element={<Navigate to="/" replace />} />
        <Route path="case-studies.html" element={<Navigate to="/case-studies" replace />} />
        <Route path="documentation.html" element={<Navigate to="/documentation" replace />} />
        <Route path="odoo-modules.html" element={<Navigate to="/odoo-modules" replace />} />
        <Route path="privacy-policy.html" element={<Navigate to="/privacy-policy" replace />} />
        <Route path="terms-of-service.html" element={<Navigate to="/terms-of-service" replace />} />
        <Route path="services-ai.html" element={<Navigate to="/services/ai" replace />} />
        <Route path="services-custom.html" element={<Navigate to="/services/custom" replace />} />
        <Route path="services-design.html" element={<Navigate to="/services/design" replace />} />
        <Route path="services-erp.html" element={<Navigate to="/services/erp" replace />} />
        <Route path="services-mvp.html" element={<Navigate to="/services/mvp" replace />} />
        <Route path="services-odoo.html" element={<Navigate to="/services/odoo" replace />} />
        <Route path="products/fleetpulse.html" element={<Navigate to="/products/fleetpulse" replace />} />
        <Route path="products/school-360.html" element={<Navigate to="/products/school-360" replace />} />
        <Route
          path="odoo-modules/logic-dashboard-suite.html"
          element={<Navigate to="/odoo-modules/logic-dashboard-suite" replace />}
        />
        <Route
          path="odoo-modules/uae-distribution.html"
          element={<Navigate to="/odoo-modules/uae-distribution" replace />}
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}

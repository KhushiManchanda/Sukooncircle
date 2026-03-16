import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './hooks/useAuth';
import ProtectedRoute from './components/admin/ProtectedRoute';

// Public Pages
import Home from './pages/public/Home';
import Events from './pages/public/Events';
import EventDetails from './pages/public/EventDetails';
import About from './pages/public/About';
import WhyItMatters from './pages/public/WhyItMatters';
import Join from './pages/public/Join';
import Collaborate from './pages/public/Collaborate';
import PrivacyPolicy from './pages/public/PrivacyPolicy';
import TermsOfService from './pages/public/TermsOfService';

// Admin Pages
import AdminLogin from './pages/admin/Login';
import AdminDashboard from './pages/admin/Dashboard';
import CreateEvent from './pages/admin/CreateEvent';
import ManageEvents from './pages/admin/ManageEvents';
import EditEvent from './pages/admin/EditEvent';
import ManageSubscribers from './pages/admin/ManageSubscribers';
import ManageCollaborations from './pages/admin/ManageCollaborations';
import ManageContent from './pages/admin/ManageContent';

// Layout
import MainLayout from './components/layout/MainLayout';
import AdminDashboardLayout from './components/layout/AdminDashboardLayout';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route element={<MainLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/events" element={<Events />} />
            <Route path="/events/:id" element={<EventDetails />} />
            <Route path="/about" element={<About />} />
            <Route path="/why-it-matters" element={<WhyItMatters />} />
            <Route path="/join" element={<Join />} />
            <Route path="/collaborate" element={<Collaborate />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/terms" element={<TermsOfService />} />
          </Route>

          {/* Admin Routes */}
          <Route path="/admin/login" element={<AdminLogin />} />

          <Route element={<ProtectedRoute />}>
            <Route element={<AdminDashboardLayout />}>
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
              <Route path="/admin/create-event" element={<CreateEvent />} />
              <Route path="/admin/manage-events" element={<ManageEvents />} />
              <Route path="/admin/edit-event/:id" element={<EditEvent />} />
              <Route path="/admin/manage-subscribers" element={<ManageSubscribers />} />
              <Route path="/admin/manage-collaborations" element={<ManageCollaborations />} />
              <Route path="/admin/manage-content" element={<ManageContent />} />
            </Route>
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;

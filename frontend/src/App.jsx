import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import Home from './pages/Home.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import AdminLayout from './layouts/AdminLayout.jsx';
import DashboardConfig from './pages/admin/DashboardConfig.jsx';
import ManageFocusAreas from './pages/admin/ManageFocusAreas.jsx';
import ManageUpdates from './pages/admin/ManageUpdates.jsx';
import ManageGrievances from './pages/admin/ManageGrievances.jsx';
import ManageTestimonials from './pages/admin/ManageTestimonials.jsx';
import ManageGallery from './pages/admin/ManageGallery.jsx';
import ManageAdmins from './pages/admin/ManageAdmins.jsx';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public */}
        <Route path="/" element={<Home />} />

        {/* Protected Admin */}
        <Route element={<ProtectedRoute />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<DashboardConfig />} />
            <Route path="focus-areas" element={<ManageFocusAreas />} />
            <Route path="updates" element={<ManageUpdates />} />
            <Route path="grievances" element={<ManageGrievances />} />
            <Route path="testimonials" element={<ManageTestimonials />} />
            <Route path="gallery" element={<ManageGallery />} />
            <Route path="admins" element={<ManageAdmins />} />
          </Route>
        </Route>
      </Routes>

      <ToastContainer
        position="bottom-right"
        autoClose={4000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        theme="colored"
      />
    </BrowserRouter>
  );
}

export default App;

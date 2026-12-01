import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import HomePage from './pages/HomePage';
import NotFoundPage from './pages/NotFoundPage';
import AdminLayout from './layouts/AdminLayout';
import AdminLoginPage from './admin/AdminLoginPage';
import AdminDashboardPage from './admin/AdminDashboardPage';
import AdminProjectsPage from './admin/AdminProjectsPage';
import AdminProjectFormPage from './admin/AdminProjectFormPage';
import AdminCategoriesPage from './admin/AdminCategoriesPage';
import AdminTestimonialsPage from './admin/AdminTestimonialsPage';
import AdminMessagesPage from './admin/AdminMessagesPage';
import AdminProfilePage from './admin/AdminProfilePage';
import AdminSettingsPage from './admin/AdminSettingsPage';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ToastProvider>
        <AuthProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<HomePage />} />

              <Route path="/admin/login" element={<AdminLoginPage />} />

              <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<AdminDashboardPage />} />
                <Route path="projects" element={<AdminProjectsPage />} />
                <Route path="projects/new" element={<AdminProjectFormPage />} />
                <Route path="projects/:id/edit" element={<AdminProjectFormPage />} />
                <Route path="categories" element={<AdminCategoriesPage />} />
                <Route path="testimonials" element={<AdminTestimonialsPage />} />
                <Route path="messages" element={<AdminMessagesPage />} />
                <Route path="profile" element={<AdminProfilePage />} />
                <Route path="settings" element={<AdminSettingsPage />} />
              </Route>

              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </BrowserRouter>
        </AuthProvider>
      </ToastProvider>
    </MotionConfig>
  );
}

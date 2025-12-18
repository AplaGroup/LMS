import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import AdminPanel from './pages/admin-panel';
import MentorDashboard from './pages/mentor-dashboard';
import LoginAndRegistration from './pages/login-and-registration';
import StudentDashboard from './pages/student-dashboard';
import CourseViewer from './pages/course-viewer';
import CertificateDownload from './pages/certificate-download';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<LoginAndRegistration />} />
        <Route path="/admin-panel" element={<AdminPanel />} />
        <Route path="/mentor-dashboard" element={<MentorDashboard />} />
        <Route path="/login-and-registration" element={<LoginAndRegistration />} />
        <Route path="/student-dashboard" element={<StudentDashboard />} />
        <Route path="/course-viewer" element={<CourseViewer />} />
        <Route path="/certificate-download" element={<CertificateDownload />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;

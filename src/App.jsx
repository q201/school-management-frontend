import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import ProtectedRoute from './components/auth/ProtectedRoute';
import Layout from './components/common/Layout';
import LoginPage from './pages/LoginPage';
import StudentDashboard from './pages/StudentDashboard';
import TeacherDashboard from './pages/TeacherDashboard';
import AdminDashboard from './pages/AdminDashboard';

// Admin Pages
import StudentsPage from './pages/admin/StudentsPage';
import TeachersPage from './pages/admin/TeachersPage';
import CoursesPage from './pages/admin/CoursesPage';
import ReportsPage from './pages/admin/ReportsPage';
import SettingsPage from './pages/admin/SettingsPage';

// Teacher Pages
import MyClassesPage from './pages/teacher/MyClassesPage';
import SubjectsPage from './pages/teacher/SubjectsPage';
import AnalyticsPage from './pages/teacher/AnalyticsPage';

// Student Pages
import MyCoursesPage from './pages/student/MyCoursesPage';
import PerformancePage from './pages/student/PerformancePage';
import AchievementsPage from './pages/student/AchievementsPage';

// Shared Pages
import CalendarPage from './pages/shared/CalendarPage';
import AssignmentsPage from './pages/shared/AssignmentsPage';
import AttendancePage from './pages/shared/AttendancePage';

import './index.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<LoginPage />} />

            {/* Protected Routes */}
            <Route path="/" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
              <Route index element={<Navigate to="/dashboard" replace />} />

              {/* Dashboard */}
              <Route path="dashboard" element={<ProtectedRoute><DashboardRouter /></ProtectedRoute>} />

              {/* Admin Routes */}
              <Route path="students" element={<ProtectedRoute><StudentsPage /></ProtectedRoute>} />
              <Route path="teachers" element={<ProtectedRoute><TeachersPage /></ProtectedRoute>} />
              <Route path="courses" element={<ProtectedRoute><CoursesPage /></ProtectedRoute>} />
              <Route path="reports" element={<ProtectedRoute><ReportsPage /></ProtectedRoute>} />
              <Route path="settings" element={<ProtectedRoute><SettingsPage /></ProtectedRoute>} />

              {/* Teacher Routes */}
              <Route path="classes" element={<ProtectedRoute><MyClassesPage /></ProtectedRoute>} />
              <Route path="subjects" element={<ProtectedRoute><SubjectsPage /></ProtectedRoute>} />
              <Route path="analytics" element={<ProtectedRoute><AnalyticsPage /></ProtectedRoute>} />

              {/* Student Routes */}
              <Route path="my-courses" element={<ProtectedRoute><MyCoursesPage /></ProtectedRoute>} />
              <Route path="performance" element={<ProtectedRoute><PerformancePage /></ProtectedRoute>} />
              <Route path="achievements" element={<ProtectedRoute><AchievementsPage /></ProtectedRoute>} />

              {/* Shared Routes */}
              <Route path="calendar" element={<ProtectedRoute><CalendarPage /></ProtectedRoute>} />
              <Route path="assignments" element={<ProtectedRoute><AssignmentsPage /></ProtectedRoute>} />
              <Route path="attendance" element={<ProtectedRoute><AttendancePage /></ProtectedRoute>} />
            </Route>

            {/* Catch all route */}
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

// Component to route to appropriate dashboard based on user role
const DashboardRouter = () => {
  const { user } = useAuth();

  if (!user) return <Navigate to="/login" replace />;

  switch (user.role) {
    case 'student':
      return <StudentDashboard />;
    case 'teacher':
      return <TeacherDashboard />;
    case 'admin':
      return <AdminDashboard />;
    default:
      return <Navigate to="/login" replace />;
  }
};

export default App;

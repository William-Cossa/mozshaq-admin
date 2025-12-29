
import React, { useState } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Users from './pages/Users';
import Students from './pages/Students';
import Courses from './pages/Courses';
import Instructors from './pages/Instructors';
import InstructorForm from './pages/InstructorForm';
import CourseStructure from './pages/CourseStructure';
import CourseForm from './pages/CourseForm';
import Enrollments from './pages/Enrollments';
import Reports from './pages/Reports';
import Layout from './components/Layout';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return localStorage.getItem('edu_auth') === 'true';
  });

  const login = () => {
    setIsAuthenticated(true);
    localStorage.setItem('edu_auth', 'true');
  };

  const logout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('edu_auth');
  };

  return (
    <HashRouter>
      <Routes>
        <Route path="/login" element={
          isAuthenticated ? <Navigate to="/dashboard" replace /> : <Login onLogin={login} />
        } />
        
        <Route element={
          isAuthenticated ? <Layout onLogout={logout} /> : <Navigate to="/login" replace />
        }>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/users" element={<Users />} />
          <Route path="/students" element={<Students />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/courses/new" element={<CourseForm />} />
          <Route path="/courses/:id/edit" element={<CourseForm />} />
          <Route path="/courses/:id/structure" element={<CourseStructure />} />
          <Route path="/instructors" element={<Instructors />} />
          <Route path="/instructors/new" element={<InstructorForm />} />
          <Route path="/instructors/:id/edit" element={<InstructorForm />} />
          <Route path="/enrollments" element={<Enrollments />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
        </Route>
      </Routes>
    </HashRouter>
  );
};

export default App;

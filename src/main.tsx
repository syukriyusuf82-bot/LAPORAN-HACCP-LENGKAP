import React from 'react';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import App from './App.tsx';
import { AdminPanel } from './AdminPanel.tsx';
import { MainLayout } from './MainLayout.tsx';
import { Dashboard } from './Dashboard.tsx';
import { AuthProvider, useAuth } from './AuthContext.tsx';
import { Login } from './Login.tsx';
import { CompleteProfile } from './CompleteProfile.tsx';
import { PendingApproval } from './PendingApproval.tsx';
import './index.css';

function ProtectedRoute({ children, requireAdmin = false }: { children: React.ReactNode, requireAdmin?: boolean }) {
  const { user, profile, loading } = useAuth();

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  if (!user) return <Navigate to="/login" />;
  if (!profile) return <Navigate to="/complete-profile" />;
  if (profile.status === 'PENDING') return <Navigate to="/pending" />;
  if (profile.status === 'NONAKTIF') return <div className="min-h-screen flex items-center justify-center">Akun Anda Dinonaktifkan. Hubungi Admin.</div>;
  if (requireAdmin && profile.role !== 'ADMIN') return <Navigate to="/" />;

  return <>{children}</>;
}

function AuthRouter() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/complete-profile" element={<CompleteProfile />} />
      <Route path="/pending" element={<PendingApproval />} />
      <Route path="/" element={<ProtectedRoute><MainLayout /></ProtectedRoute>}>
        <Route index element={<Dashboard />} />
        <Route path="report" element={<App />} />
        <Route path="admin" element={<ProtectedRoute requireAdmin><AdminPanel /></ProtectedRoute>} />
      </Route>
    </Routes>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider>
      <BrowserRouter>
        <AuthRouter />
      </BrowserRouter>
    </AuthProvider>
  </StrictMode>,
);

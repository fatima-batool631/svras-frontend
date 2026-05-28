import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import ProjectList from './pages/ProjectList';
import CreateProject from './pages/projects/CreateProject';
import ScanPage from './pages/ScanPage';
import Dashboard from './pages/Dashboard';
import ReportPage from './pages/ReportPage';
import UserManagement from './pages/UserManagement';
import AuditLog from './pages/AuditLog';
import ProtectedRoute from './components/ProtectedRoute';
import AdminRoute from './components/AdminRoute';
import RoleRoute from './components/RoleRoute';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ScanProvider } from './context/ScanContext';
import { ToastProvider } from './context/ToastContext';

const RootRedirect = () => {
  const { token, ready } = useAuth();

  if (!ready) {
    return null;
  }

  return <Navigate to={token ? '/projects' : '/login'} replace />;
};

function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <ScanProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route element={<ProtectedRoute />}>
                <Route path="/projects" element={<ProjectList />} />
                <Route path="/dashboard" element={<Dashboard />} />
              </Route>
              <Route element={<RoleRoute roles={['admin', 'developer']} />}>
                <Route path="/projects/new" element={<CreateProject />} />
              </Route>
              <Route element={<RoleRoute roles={['admin', 'analyst']} />}>
                <Route path="/scan" element={<ScanPage />} />
                <Route path="/reports" element={<ReportPage />} />
              </Route>
              <Route element={<AdminRoute />}>
                <Route path="/admin/users" element={<UserManagement />} />
                <Route path="/admin/audit" element={<AuditLog />} />
              </Route>
              <Route path="/" element={<RootRedirect />} />
              <Route path="*" element={<RootRedirect />} />
            </Routes>
          </BrowserRouter>
        </ScanProvider>
      </ToastProvider>
    </AuthProvider>
  );
}

export default App;

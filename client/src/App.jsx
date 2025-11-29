import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './store/useAuthStore';
import LoginPage from './pages/LoginPage';
import StudentDashboard from './pages/StudentDashboard';
import CanteenMenu from './pages/CanteenMenu';
import MyOrders from './pages/MyOrders';
import OwnerDashboard from './pages/OwnerDashboard';
import OwnerOrders from './pages/OwnerOrders';
import AdminDashboard from './pages/AdminDashboard';

const ProtectedRoute = ({ children, role }) => {
  const { user, token } = useAuthStore();

  if (!token) {
    return <Navigate to="/login" />;
  }

  if (role && user?.role !== role) {
    return <Navigate to="/login" />;
  }

  return children;
};

function App() {
  const { user } = useAuthStore();

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />

        {/* Student Routes */}
        <Route
          path="/"
          element={
            <ProtectedRoute role="student">
              <StudentDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/canteen/:id"
          element={
            <ProtectedRoute role="student">
              <CanteenMenu />
            </ProtectedRoute>
          }
        />
        <Route
          path="/my-orders"
          element={
            <ProtectedRoute role="student">
              <MyOrders />
            </ProtectedRoute>
          }
        />

        {/* Canteen Owner Routes */}
        <Route
          path="/owner/dashboard"
          element={
            <ProtectedRoute role="canteen_owner">
              <OwnerDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/owner/orders"
          element={
            <ProtectedRoute role="canteen_owner">
              <OwnerOrders />
            </ProtectedRoute>
          }
        />

        {/* Admin Routes */}
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute role="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Navigate to={
          user?.role === 'admin' ? '/admin/dashboard' :
          user?.role === 'canteen_owner' ? '/owner/dashboard' :
          '/'
        } />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
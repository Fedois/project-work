import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

type UserRole = 'MEMBER' | 'LIBRARIAN' | 'ADMIN';

interface ProtectedRouteProps {
  allowedRoles?: UserRole[];
  blockedRoles?: UserRole[];
  requireAuth?: boolean;
  unauthorizedRedirect?: string;
}

export default function ProtectedRoute({ allowedRoles, blockedRoles, requireAuth = true, unauthorizedRedirect = '/' }: ProtectedRouteProps = {}) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return requireAuth ? <></> : <Outlet />;
  }

  if (requireAuth && !user) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  if (user) {
    const userRole = (user.role ?? 'MEMBER') as UserRole;

    if (blockedRoles?.includes(userRole)) {
      return <Navigate to={unauthorizedRedirect} replace />;
    }

    if (allowedRoles && allowedRoles.length > 0 && !['ADMIN', ...allowedRoles].includes(userRole)) {
      return <Navigate to={unauthorizedRedirect} replace />;
    }
  }

  return <Outlet />;
}

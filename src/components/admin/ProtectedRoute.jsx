import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

const ProtectedRoute = () => {
    const { currentUser, isAdmin, loading } = useAuth();
    const location = useLocation();

    if (loading) return <div>Loading...</div>;

    if (!currentUser || !isAdmin) {
        return <Navigate to="/admin/login" state={{ from: location }} replace />;
    }

    return <Outlet />;
};

export default ProtectedRoute;

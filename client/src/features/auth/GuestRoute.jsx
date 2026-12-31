import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from './useAuth';

// Logged-in users skip the role and login pages
const GuestRoute = () => {
    const { user, loading } = useAuth();

    if (loading) return null;

    if (user) {
        return <Navigate to={`/${user.role}/dashboard`} replace />;
    }

    return <Outlet />;
};

export default GuestRoute;

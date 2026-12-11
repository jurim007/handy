// app/router.jsx
import { createBrowserRouter } from 'react-router-dom';
import ProtectedRoute from '../features/auth/ProtectedRoute';
import AppLayout from '../components/layout/AppLayout/AppLayout';
import { CUSTOMER_NAV } from '../constants/navigation';

import RoleSelect from '../features/auth/pages/RoleSelect/RoleSelect';
import AuthPage from '../features/auth/pages/AuthPage/AuthPage';
import CustomerDashboard from '../features/customer/pages/Dashboard/Dashboard';
import ProviderProfile from '../features/customer/pages/ProviderProfile/ProviderProfile';
import Profile from '../features/customer/pages/Profile/Profile';
import Requests from '../features/customer/pages/Requests/Requests';

const router = createBrowserRouter([
    {
        path: '/',
        element: <RoleSelect />,
    },
    {
        path: '/customer/login',
        element: <AuthPage role="customer" />,
    },
    {
        path: '/provider/login',
        element: <AuthPage role="provider" />,
    },

    {
        element: <ProtectedRoute role="customer" />,
        children: [
            {
                path: '/customer',
                element: <AppLayout navItems={CUSTOMER_NAV} />,
                children: [
                    { path: 'dashboard', element: <CustomerDashboard /> },
                    { path: 'requests', element: <Requests /> },
                    { path: 'profile', element: <Profile /> },
                    { path: 'provider/:id', element: <ProviderProfile /> },
                ], // closes the four pages
            }, // closes the "/customer" route
        ], // closes the ProtectedRoute children
    }, // closes the ProtectedRoute route
]);

export default router;

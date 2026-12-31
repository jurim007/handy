// app/router.jsx
import { createBrowserRouter } from 'react-router-dom';
import GuestRoute from '../features/auth/GuestRoute';
import ProtectedRoute from '../features/auth/ProtectedRoute';
import AppLayout from '../components/layout/AppLayout/AppLayout';
import { CUSTOMER_NAV, PROVIDER_NAV } from '../constants/navigation';

import RoleSelect from '../features/auth/pages/RoleSelect/RoleSelect';
import AuthPage from '../features/auth/pages/AuthPage/AuthPage';
import CustomerDashboard from '../features/customer/pages/Dashboard/Dashboard';
import ProviderProfile from '../features/customer/pages/ProviderProfile/ProviderProfile';
import CustomerProfile from '../features/customer/pages/Profile/Profile';
import Requests from '../features/customer/pages/Requests/Requests';
import ProviderDashboard from '../features/provider/pages/Dashboard/Dashboard';
import ProviderAccount from '../features/provider/pages/Profile/Profile';

const router = createBrowserRouter([
    {
        element: <GuestRoute />,
        children: [
            { path: '/', element: <RoleSelect /> },
            { path: '/customer/login', element: <AuthPage role="customer" /> },
            { path: '/provider/login', element: <AuthPage role="provider" /> },
        ],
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
                    { path: 'profile', element: <CustomerProfile /> },
                    { path: 'provider/:id', element: <ProviderProfile /> },
                ],
            },
        ],
    },

    {
        element: <ProtectedRoute role="provider" />,
        children: [
            {
                path: '/provider',
                element: <AppLayout navItems={PROVIDER_NAV} />,
                children: [
                    { path: 'dashboard', element: <ProviderDashboard /> },
                    { path: 'profile', element: <ProviderAccount /> },
                ],
            },
        ],
    },
]);

export default router;

// features/customer/pages/Profile/Profile.jsx
import './Profile.css';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../auth/AuthContext';
import Button from '../../../../components/ui/Button/Button.jsx';

const Profile = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const [error, setError] = useState('');

    const handleLogout = async () => {
        try {
            await logout();
            navigate('/');
        } catch {
            setError('Dalja dështoi. Provo përsëri.');
        }
    };

    return (
        <div>
            <p>{user.name}</p>
            <p>{user.phone}</p>
            <Button variant="soft" onClick={handleLogout}>
                Dil
            </Button>
            {error && <p className="text-sm text-red-500">{error}</p>}
        </div>
    );
};

export default Profile;

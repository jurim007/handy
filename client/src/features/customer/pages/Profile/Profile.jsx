// features/customer/pages/Profile/Profile.jsx
import './Profile.css';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../auth/AuthContext';
import Button from '../../../../components/ui/Button/Button.jsx';

const Profile = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <div>
            <p>{user.name}</p>
            <p>{user.phone}</p>
            <Button variant="soft" onClick={handleLogout}>
                Dil
            </Button>
        </div>
    );
};

export default Profile;

// features/auth/components/AccountCard/AccountCard.jsx
import { useState } from 'react';
import { LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../useAuth';
import Button from '../../../../components/ui/Button/Button';
import ProfilePhoto from '../../../../components/ui/ProfilePhoto/ProfilePhoto';

const AccountCard = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const [error, setError] = useState('');

    const handleLogout = async () => {
        setError('');

        try {
            await logout();
            navigate('/');
        } catch {
            setError('Dalja dështoi. Provo përsëri.');
        }
    };

    return (
        <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm md:p-6">
            <div className="flex items-center gap-4">
                <ProfilePhoto name={user.name} className="h-16 w-16 rounded-full" />

                <div className="min-w-0 flex-1">
                    <h2 className="truncate text-lg font-bold">{user.name}</h2>
                    <p className="text-sm text-(--color-muted)">{user.phone}</p>
                </div>

                <Button
                    variant="outline"
                    onClick={handleLogout}
                    className="flex shrink-0 items-center gap-2"
                >
                    <LogOut size={18} aria-hidden="true" />
                    Dil
                </Button>
            </div>

            {error && <p className="mt-3 text-sm text-red-500">{error}</p>}
        </section>
    );
};

export default AccountCard;

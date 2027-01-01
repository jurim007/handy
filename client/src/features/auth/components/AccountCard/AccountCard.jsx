// features/auth/components/AccountCard/AccountCard.jsx
import { useState } from 'react';
import { LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Customer from '../../../../assets/images/customer.webp';
import Worker from '../../../../assets/images/provider.webp';
import PageBanner from '../../../../components/layout/PageBanner/PageBanner';
import { useAuth } from '../../useAuth';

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
        <div>
            <PageBanner
                title={user.name}
                text={user.phone}
                image={user.role === 'provider' ? Worker : Customer}
            />

            <div className="relative -mt-6 flex flex-wrap items-center gap-3 px-5 md:px-10 lg:px-14">
                <button
                    type="button"
                    onClick={handleLogout}
                    className="flex items-center gap-2 rounded-2xl bg-white px-5 py-3 font-semibold shadow-md transition-colors hover:bg-orange-50 hover:text-orange-700 focus-visible:outline-3 focus-visible:outline-orange-500"
                >
                    <LogOut size={18} className="text-orange-500" aria-hidden="true" />
                    Dil nga llogaria
                </button>

                {error && (
                    <p role="alert" className="rounded-xl bg-red-50 px-4 py-2 text-sm text-red-600">
                        {error}
                    </p>
                )}
            </div>
        </div>
    );
};

export default AccountCard;

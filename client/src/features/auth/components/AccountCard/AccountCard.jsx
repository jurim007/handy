// features/auth/components/AccountCard/AccountCard.jsx
import Customer from '../../../../assets/images/customer.webp';
import Worker from '../../../../assets/images/provider.webp';
import PageBanner from '../../../../components/layout/PageBanner/PageBanner';
import { useAuth } from '../../useAuth';
import LogoutButton from '../LogoutButton/LogoutButton';

const AccountCard = () => {
    const { user } = useAuth();

    return (
        <div>
            <PageBanner
                title={user.name}
                text={user.phone}
                image={user.role === 'provider' ? Worker : Customer}
            />
            <LogoutButton />
        </div>
    );
};

export default AccountCard;

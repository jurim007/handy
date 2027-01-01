// features/provider/pages/Profile/Profile.jsx
import { useEffect, useState } from 'react';
import { getJson } from '../../../../lib/api';
import AccountCard from '../../../auth/components/AccountCard/AccountCard';
import AccountHeader from '../../components/AccountHeader/AccountHeader';
import ProfileForm from '../../components/ProfileForm/ProfileForm';

const Profile = () => {
    const [provider, setProvider] = useState(null);
    const [error, setError] = useState('');

    useEffect(() => {
        getJson('/providers/me')
            .then(setProvider)
            .catch((err) => setError(err.message));
    }, []);

    return (
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-5 px-4 pb-10 sm:px-6 md:gap-6 lg:px-10">
            {!provider && !error && (
                <p className="p-8 text-center text-(--color-muted)">Duke ngarkuar profilin...</p>
            )}

            {/* Without the profile there is still a way to log out */}
            {error && (
                <>
                    <AccountCard />
                    <p className="rounded-2xl border border-dashed border-gray-300 bg-white p-8 text-center text-(--color-muted)">
                        {error}
                    </p>
                </>
            )}

            {provider && (
                <>
                    <AccountHeader provider={provider} onSaved={setProvider} />
                    <ProfileForm provider={provider} onSaved={setProvider} />
                </>
            )}
        </div>
    );
};

export default Profile;

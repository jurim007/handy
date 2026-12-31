// features/provider/pages/Profile/Profile.jsx
import { useEffect, useState } from 'react';
import { getJson } from '../../../../lib/api';
import AccountCard from '../../../auth/components/AccountCard/AccountCard';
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
        <div className="mx-auto flex w-full max-w-3xl flex-col gap-4 px-4 pb-10 sm:px-6">
            <h1 className="mb-2 text-3xl font-bold tracking-tight md:text-4xl">Profili im</h1>

            <AccountCard />

            {!provider && !error && (
                <p className="p-8 text-center text-(--color-muted)">Duke ngarkuar profilin...</p>
            )}

            {error && (
                <p className="rounded-2xl border border-dashed border-gray-300 bg-white/70 p-8 text-center text-(--color-muted)">
                    {error}
                </p>
            )}

            {provider && <ProfileForm provider={provider} />}
        </div>
    );
};

export default Profile;

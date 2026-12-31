// features/customer/pages/Profile/Profile.jsx
import './Profile.css';
import { useState } from 'react';
import { MapPin, User } from 'lucide-react';
import { CITIES } from '../../../../constants/cities';
import { patchJson } from '../../../../lib/api';
import { useAuth } from '../../../auth/useAuth';
import AccountCard from '../../../auth/components/AccountCard/AccountCard';
import Button from '../../../../components/ui/Button/Button';
import Dropdown from '../../../../components/ui/Dropdown/Dropdown';
import Input from '../../../../components/ui/Input/Input';

const Profile = () => {
    const { user, updateUser } = useAuth();

    const [name, setName] = useState(user.name);
    const [city, setCity] = useState(user.city ?? '');
    const [address, setAddress] = useState(user.address ?? '');
    const [status, setStatus] = useState('idle'); // idle, saving or saved
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setStatus('saving');

        try {
            updateUser(await patchJson('/auth/me', { name, city, address }));
            setStatus('saved');
        } catch (err) {
            setError(err.message);
            setStatus('idle');
        }
    };

    return (
        <div className="mx-auto flex w-full max-w-3xl flex-col gap-4 px-4 pb-10 sm:px-6">
            <h1 className="mb-2 text-3xl font-bold tracking-tight md:text-4xl">Profili im</h1>

            <AccountCard />

            <form
                onSubmit={handleSubmit}
                onChange={() => setStatus('idle')}
                className="flex flex-col gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm md:p-6"
            >
                <h2 className="text-lg font-bold">Të dhënat e mia</h2>

                <Input
                    label="Emri i plotë"
                    icon={User}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <Dropdown
                        label="Qyteti"
                        icon={MapPin}
                        options={CITIES}
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="Zgjidh qytetin"
                        required
                    />
                    <Input
                        label="Adresa"
                        icon={MapPin}
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="P.sh. Rruga Qemal Stafa 12"
                        required
                    />
                </div>

                <p className="text-sm text-(--color-muted)">
                    Adresa e re përdoret vetëm për kërkesat që dërgon nga tani e tutje.
                </p>

                {error && <p className="text-sm text-red-500">{error}</p>}
                {status === 'saved' && (
                    <p role="status" className="text-sm font-medium text-green-700">
                        Ndryshimet u ruajtën.
                    </p>
                )}

                <Button type="submit" disabled={status === 'saving'} className="md:w-fit md:px-8">
                    {status === 'saving' ? 'Duke ruajtur...' : 'Ruaj ndryshimet'}
                </Button>
            </form>
        </div>
    );
};

export default Profile;

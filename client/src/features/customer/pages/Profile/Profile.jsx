// features/customer/pages/Profile/Profile.jsx
import './Profile.css';
import { useState } from 'react';
import { CircleCheck, House, MapPin, User } from 'lucide-react';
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
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-5 px-4 pb-10 sm:px-6 md:gap-6 lg:px-10">
            <AccountCard />

            <form
                onSubmit={handleSubmit}
                onChange={() => setStatus('idle')}
                className="grid gap-5 rounded-3xl bg-white p-4 shadow-sm md:p-6 lg:grid-cols-[1fr_2fr] lg:gap-14 lg:p-10"
            >
                <div>
                    <h2 className="text-xl font-bold lg:text-2xl">Të dhënat e mia</h2>
                    <p className="mt-1 text-sm text-(--color-muted) lg:mt-2 lg:text-base">
                        Adresa e re përdoret vetëm për kërkesat që dërgon nga tani e tutje.
                    </p>
                </div>

                <div className="flex min-w-0 flex-col gap-4 lg:gap-5">
                    <Input
                        label="Emri i plotë"
                        icon={User}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        autoComplete="name"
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
                            icon={House}
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                            placeholder="P.sh. Rruga Qemal Stafa 12"
                            autoComplete="street-address"
                            required
                        />
                    </div>

                    {error && (
                        <p
                            role="alert"
                            className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600"
                        >
                            {error}
                        </p>
                    )}
                    {status === 'saved' && (
                        <p
                            role="status"
                            className="flex items-center gap-2 rounded-xl bg-green-50 px-4 py-3 text-sm font-semibold text-green-700"
                        >
                            <CircleCheck size={18} aria-hidden="true" />
                            Ndryshimet u ruajtën.
                        </p>
                    )}

                    <Button
                        type="submit"
                        disabled={status === 'saving'}
                        className="rounded-full! py-3 md:w-fit md:px-10"
                    >
                        {status === 'saving' ? 'Duke ruajtur...' : 'Ruaj ndryshimet'}
                    </Button>
                </div>
            </form>
        </div>
    );
};

export default Profile;

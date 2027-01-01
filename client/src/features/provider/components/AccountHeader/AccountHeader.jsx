// features/provider/components/AccountHeader/AccountHeader.jsx
import { useState } from 'react';
import { Camera, LoaderCircle, Phone } from 'lucide-react';
import { deleteJson, putPhoto } from '../../../../lib/api';
import { shrinkPhoto } from '../../../../lib/shrinkPhoto';
import { useAuth } from '../../../auth/useAuth';
import ProviderHeader from '../../../../components/layout/ProviderHeader/ProviderHeader';
import LogoutButton from '../../../auth/components/LogoutButton/LogoutButton';

const AccountHeader = ({ provider, onSaved }) => {
    const { user } = useAuth();

    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');

    const save = async (sendChange) => {
        setError('');
        setSaving(true);

        try {
            onSaved(await sendChange());
        } catch (err) {
            setError(err.message);
        } finally {
            setSaving(false);
        }
    };

    const handleFile = (e) => {
        const [file] = e.target.files;
        e.target.value = ''; // so the same photo can be chosen again
        if (file) save(async () => putPhoto('/providers/me/photo', await shrinkPhoto(file)));
    };

    const Icon = saving ? LoaderCircle : Camera;

    return (
        <div className="mt-4 md:mt-10">
            <ProviderHeader
                provider={provider}
                photoButton={
                    <label
                        title={provider.photo ? 'Ndrysho foton' : 'Shto foto'}
                        className={`absolute -right-3 -bottom-3 grid h-10 w-10 place-items-center rounded-full border-4 border-[#1b3350] bg-orange-500 text-white transition-colors has-focus-visible:outline-3 has-focus-visible:outline-white md:h-12 md:w-12 ${
                            saving ? '' : 'cursor-pointer hover:bg-orange-600'
                        }`}
                    >
                        <Icon
                            className={`h-4 w-4 md:h-5 md:w-5 ${saving ? 'animate-spin' : ''}`}
                            aria-hidden="true"
                        />
                        <input
                            type="file"
                            accept="image/*"
                            aria-label={provider.photo ? 'Ndrysho foton' : 'Shto foto'}
                            onChange={handleFile}
                            disabled={saving}
                            className="sr-only"
                        />
                    </label>
                }
            >
                <span className="flex items-center gap-1">
                    <Phone size={16} aria-hidden="true" />
                    {user.phone}
                </span>

                {provider.photo && (
                    <button
                        type="button"
                        onClick={() => save(() => deleteJson('/providers/me/photo'))}
                        disabled={saving}
                        className="underline hover:text-white disabled:opacity-50"
                    >
                        Hiqe foton
                    </button>
                )}

                {error && (
                    <p role="alert" className="w-full text-sm font-semibold text-red-300">
                        {error}
                    </p>
                )}
            </ProviderHeader>

            <LogoutButton />
        </div>
    );
};

export default AccountHeader;

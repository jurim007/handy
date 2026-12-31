// features/provider/components/ProfileForm/ProfileForm.jsx
import { useState } from 'react';
import { Banknote, Clock, ListSortDescending, MapPin, User } from 'lucide-react';
import { CATEGORIES } from '../../../../constants/categories';
import { CITIES } from '../../../../constants/cities';
import { HOURS } from '../../../../constants/hours';
import { patchJson } from '../../../../lib/api';
import { useAuth } from '../../../auth/useAuth';
import Button from '../../../../components/ui/Button/Button';
import Dropdown from '../../../../components/ui/Dropdown/Dropdown';
import Input from '../../../../components/ui/Input/Input';
import Label from '../../../../components/ui/Label/Label';
import WorkdaysPicker from '../../../../components/ui/WorkdaysPicker/WorkdaysPicker';
import ServicesInput from '../ServicesInput/ServicesInput';

const CATEGORY_OPTIONS = CATEGORIES.map((c) => ({ value: c.id, label: c.name }));
const MAX_ABOUT = 300;

const ProfileForm = ({ provider }) => {
    const { user, updateUser } = useAuth();

    const [form, setForm] = useState({
        name: provider.name,
        category: provider.category,
        city: provider.city ?? '',
        price: provider.price ?? '',
        about: provider.about ?? '',
        services: provider.services,
        workdays: provider.workdays,
        startTime: provider.startTime ?? '',
        endTime: provider.endTime ?? '',
        available: provider.available,
    });
    const [status, setStatus] = useState('idle'); // idle, saving or saved
    const [error, setError] = useState('');

    const setField = (field, value) => {
        setForm((current) => ({ ...current, [field]: value }));
        setStatus('idle');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (form.workdays.length === 0) {
            setError('Zgjidh të paktën një ditë pune.');
            return;
        }

        setStatus('saving');

        try {
            const saved = await patchJson('/providers/me', form);
            updateUser({ ...user, name: saved.name });
            setStatus('saved');
        } catch (err) {
            setError(err.message);
            setStatus('idle');
        }
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-5 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm md:p-6"
        >
            <h2 className="text-lg font-bold">Të dhënat e punës</h2>

            <div
                className={`flex items-center justify-between gap-4 rounded-2xl p-4 ${
                    form.available ? 'bg-green-50 text-green-800' : 'bg-gray-100 text-gray-700'
                }`}
            >
                <div>
                    <p className="font-semibold">
                        {form.available ? 'I disponueshëm' : 'Jo i disponueshëm'}
                    </p>
                    <p className="text-sm">
                        {form.available
                            ? 'Klientët mund të të dërgojnë kërkesa.'
                            : 'Klientët nuk mund të të dërgojnë kërkesa.'}
                    </p>
                </div>
                <button
                    type="button"
                    role="switch"
                    aria-checked={form.available}
                    aria-label="Merr kërkesa nga klientët"
                    onClick={() => setField('available', !form.available)}
                    className={`flex h-7 w-12 shrink-0 items-center rounded-full p-1 transition-colors ${
                        form.available ? 'justify-end bg-orange-500' : 'justify-start bg-gray-400'
                    }`}
                >
                    <span className="h-5 w-5 rounded-full bg-white" />
                </button>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <Input
                    label="Emri i plotë"
                    icon={User}
                    value={form.name}
                    onChange={(e) => setField('name', e.target.value)}
                    required
                />
                <Dropdown
                    label="Kategoria"
                    icon={ListSortDescending}
                    options={CATEGORY_OPTIONS}
                    value={form.category}
                    onChange={(e) => setField('category', e.target.value)}
                    placeholder="Zgjidh kategorinë"
                    required
                />
                <Dropdown
                    label="Qyteti"
                    icon={MapPin}
                    options={CITIES}
                    value={form.city}
                    onChange={(e) => setField('city', e.target.value)}
                    placeholder="Zgjidh qytetin"
                    required
                />
                <Input
                    label="Çmimi për orë (Lekë)"
                    type="number"
                    min="1"
                    icon={Banknote}
                    value={form.price}
                    onChange={(e) => setField('price', e.target.value)}
                    required
                />
            </div>

            <div>
                <Label htmlFor="about">Përshkrim i shkurtër</Label>
                <textarea
                    id="about"
                    value={form.about}
                    onChange={(e) => setField('about', e.target.value)}
                    placeholder="P.sh. Kam 5 vjet përvojë me riparime hidraulike"
                    maxLength={MAX_ABOUT}
                    rows={4}
                    className="w-full rounded-2xl border border-gray-300 px-3 py-2 text-sm focus:border-orange-400 focus:outline-none"
                />
                <p className="text-right text-xs text-(--color-muted)">
                    {form.about.length}/{MAX_ABOUT}
                </p>
            </div>

            <ServicesInput
                value={form.services}
                onChange={(services) => setField('services', services)}
            />

            <WorkdaysPicker
                label="Ditët e punës"
                value={form.workdays}
                onChange={(workdays) => setField('workdays', workdays)}
            />

            <div className="grid grid-cols-2 gap-4">
                <Dropdown
                    label="Nga ora"
                    icon={Clock}
                    options={HOURS}
                    value={form.startTime}
                    onChange={(e) => setField('startTime', e.target.value)}
                    required
                />
                <Dropdown
                    label="Deri në orë"
                    icon={Clock}
                    options={HOURS}
                    value={form.endTime}
                    onChange={(e) => setField('endTime', e.target.value)}
                    required
                />
            </div>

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
    );
};

export default ProfileForm;

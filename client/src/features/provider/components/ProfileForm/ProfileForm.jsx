// features/provider/components/ProfileForm/ProfileForm.jsx
import { useState } from 'react';
import { Banknote, Briefcase, CalendarDays, Clock, FileText, LayoutGrid, MapPin, User } from 'lucide-react';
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

const Section = ({ icon: Icon, title, children }) => (
    <section className="flex min-w-0 flex-col gap-4 rounded-3xl bg-white p-4 shadow-sm md:p-6">
        <h2 className="flex items-center gap-2 text-lg font-bold">
            <Icon size={20} className="shrink-0 text-orange-500" aria-hidden="true" />
            {title}
        </h2>
        {children}
    </section>
);

const ProfileForm = ({ provider, onSaved }) => {
    const { user, updateUser } = useAuth();

    const [form, setForm] = useState({
        name: provider.name,
        category: provider.category,
        city: provider.city ?? '',
        price: provider.price ?? '',
        experienceYears: provider.experienceYears ?? '',
        about: provider.about ?? '',
        services: provider.services,
        workdays: provider.workdays,
        startTime: provider.startTime ?? '',
        endTime: provider.endTime ?? '',
        available: provider.available,
    });
    const [status, setStatus] = useState('idle'); // idle, changed, saving or saved
    const [error, setError] = useState('');

    const setField = (field, value) => {
        setForm((current) => ({ ...current, [field]: value }));
        setStatus('changed');
        setError('');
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
            onSaved(saved);
            setStatus('saved');
        } catch (err) {
            setError(err.message);
            setStatus('changed');
        }
    };

    const showSaveBar = status !== 'idle' || error;

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 lg:gap-6">
            <div className="flex items-center justify-between gap-4 rounded-3xl bg-white p-4 shadow-sm md:p-6">
                <div>
                    <h2 className="flex items-center gap-2 text-lg font-bold">
                        <span
                            className={`h-3 w-3 shrink-0 rounded-full ${
                                form.available ? 'bg-green-500' : 'bg-gray-400'
                            }`}
                        />
                        {form.available ? 'I disponueshëm' : 'Jo i disponueshëm'}
                    </h2>
                    <p className="mt-1 text-sm text-(--color-muted) sm:text-base">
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
                    className={`flex h-9 w-16 shrink-0 items-center rounded-full p-1 transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-orange-500 ${
                        form.available ? 'justify-end bg-green-600' : 'justify-start bg-gray-400'
                    }`}
                >
                    <span className="h-7 w-7 rounded-full bg-white shadow-sm" />
                </button>
            </div>

            <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-2 lg:gap-6">
                <div className="flex min-w-0 flex-col gap-4 lg:gap-6">
                    <Section icon={User} title="Të dhënat e punës">
                        <Input
                            label="Emri i plotë"
                            icon={User}
                            value={form.name}
                            onChange={(e) => setField('name', e.target.value)}
                            autoComplete="name"
                            required
                        />
                        <Dropdown
                            label="Kategoria"
                            icon={LayoutGrid}
                            options={CATEGORY_OPTIONS}
                            value={form.category}
                            onChange={(e) => setField('category', e.target.value)}
                            placeholder="Zgjidh kategorinë"
                            required
                        />
                        <div className="grid grid-cols-1 gap-4 min-[360px]:grid-cols-2">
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
                                label="Lekë për orë"
                                type="number"
                                min="1"
                                icon={Banknote}
                                value={form.price}
                                onChange={(e) => setField('price', e.target.value)}
                                required
                            />
                        </div>
                        <Input
                            label="Vite përvojë"
                            type="number"
                            min="0"
                            max="60"
                            icon={Briefcase}
                            value={form.experienceYears}
                            onChange={(e) => setField('experienceYears', e.target.value)}
                            placeholder="P.sh. 5 (jo e detyrueshme)"
                        />
                    </Section>

                    <Section icon={CalendarDays} title="Orari i punës">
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
                    </Section>
                </div>

                <Section icon={FileText} title="Çfarë shohin klientët">
                    <div>
                        <Label htmlFor="about">Përshkrim i shkurtër</Label>
                        <textarea
                            id="about"
                            value={form.about}
                            onChange={(e) => setField('about', e.target.value)}
                            placeholder="P.sh. Kam 5 vjet përvojë me riparime hidraulike"
                            maxLength={MAX_ABOUT}
                            rows={5}
                            className="mt-1 w-full rounded-2xl border border-gray-200 px-4 py-3 text-sm focus:border-orange-400 focus:ring-2 focus:ring-orange-400/20 focus:outline-none"
                        />
                        <p className="text-right text-xs text-(--color-muted)">
                            {form.about.length}/{MAX_ABOUT}
                        </p>
                    </div>

                    <ServicesInput
                        value={form.services}
                        onChange={(services) => setField('services', services)}
                    />
                </Section>
            </div>

            {/* Follows the screen once something has changed. On phones it stays above the menu. */}
            <div
                className={`flex flex-col gap-3 md:flex-row md:items-center md:justify-between ${
                    showSaveBar
                        ? 'sticky bottom-[calc(6rem+env(safe-area-inset-bottom))] z-20 rounded-3xl bg-white p-3 shadow-[0_4px_24px_rgba(27,51,80,0.25)] md:bottom-6 md:pl-6'
                        : ''
                }`}
            >
                {showSaveBar && (
                    <p
                        role={error ? 'alert' : 'status'}
                        className={`text-center text-sm font-semibold ${
                            error ? 'text-red-600' : status === 'saved' ? 'text-green-700' : ''
                        }`}
                    >
                        {error ||
                            (status === 'saved'
                                ? 'Ndryshimet u ruajtën.'
                                : 'Ke ndryshime të paruajtura.')}
                    </p>
                )}

                <Button
                    type="submit"
                    disabled={status === 'saving'}
                    className="rounded-full! py-3 md:px-10"
                >
                    {status === 'saving' ? 'Duke ruajtur...' : 'Ruaj ndryshimet'}
                </Button>
            </div>
        </form>
    );
};

export default ProfileForm;

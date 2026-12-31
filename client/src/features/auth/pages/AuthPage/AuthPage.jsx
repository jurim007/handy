// features/auth/pages/AuthPage/AuthPage.jsx
import './AuthPage.css';
import { useAuth } from '../../useAuth';
import { postJson } from '../../../../lib/api';

import HandyLogo from '../../../../assets/logo/handy-logo.svg';
import Customer from '../../../../assets/images/customer.webp';
import Provider from '../../../../assets/images/provider.webp';

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import PageBackground from '../../../../components/layout/PageBackground/PageBackground';
import Button from '../../../../components/ui/Button/Button';
import Input from '../../../../components/ui/Input/Input';
import Label from '../../../../components/ui/Label/Label';
import Dropdown from '../../../../components/ui/Dropdown/Dropdown.jsx';
import WorkdaysPicker from '../../../../components/ui/WorkdaysPicker/WorkdaysPicker';

import { HOURS } from '../../../../constants/hours';
import { CATEGORIES } from '../../../../constants/categories';
import { CITIES } from '../../../../constants/cities';

import {
    ArrowLeft,
    ArrowRight,
    Banknote,
    Clock,
    ListSortDescending,
    Lock,
    MapPin,
    Phone,
    User,
} from 'lucide-react';

const MODES = [
    { id: 'login', label: 'Hyr' },
    { id: 'register', label: 'Regjistrohu' },
];

const AuthPage = ({ role }) => {
    const [mode, setMode] = useState('login');
    const [phone, setPhone] = useState('');
    const [name, setName] = useState('');
    const [address, setAddress] = useState('');
    const [category, setCategory] = useState('');
    const [city, setCity] = useState('');
    const [price, setPrice] = useState('');
    const [workdays, setWorkdays] = useState([]);
    const [startTime, setStartTime] = useState('');
    const [endTime, setEndTime] = useState('');
    const [password, setPassword] = useState('');

    const [error, setError] = useState('');
    const [sending, setSending] = useState(false);
    const { login } = useAuth();

    const navigate = useNavigate();

    const isLogin = mode === 'login';
    const roleName = role === 'customer' ? 'klient' : 'ofrues shërbimi';

    let submitText = isLogin ? 'Hyr' : 'Regjistrohu';
    if (sending) submitText = 'Prit pak…';

    const changeMode = (newMode) => {
        setMode(newMode);
        setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!isLogin && role === 'provider' && workdays.length === 0) {
            setError('Zgjidh të paktën një ditë pune');
            return;
        }

        setSending(true);
        try {
            if (!isLogin) {
                await postJson('/auth/register', {
                    name,
                    phone,
                    password,
                    address,
                    role,
                    category,
                    city,
                    price,
                    workdays,
                    startTime,
                    endTime,
                });
            }
            const { user } = await postJson('/auth/login', { phone, password });
            login(user);
            navigate(`/${user.role}/dashboard`);
        } catch (err) {
            setError(err.message);
            setSending(false);
        }
    };

    return (
        <div className="auth-page">
            <PageBackground />

            <div className="relative z-10 mx-auto w-full max-w-xl px-4 py-6">
                <img className="mx-auto h-30 md:h-36 lg:h-44" src={HandyLogo} alt="Handy Logo" />

                <div className="mt-2 flex items-end justify-between gap-3 px-2 md:px-6">
                    <div className="pb-5">
                        <h1 className="text-3xl leading-tight font-bold md:text-4xl">
                            {isLogin ? 'Mirë se vini' : 'Krijo llogari'}
                        </h1>
                        <p className="text-gray-600 md:text-lg">
                            {isLogin ? 'Hyni' : 'Regjistrohu'} si {roleName}
                        </p>
                        <Link
                            to="/"
                            className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-orange-600 hover:underline"
                        >
                            <ArrowLeft size={16} />
                            Ndrysho rolin
                        </Link>
                    </div>
                    <img
                        className="auth-person h-36 shrink-0 md:h-44"
                        src={role === 'customer' ? Customer : Provider}
                        alt=""
                    />
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="relative flex flex-col gap-4 rounded-3xl bg-white p-4 shadow-[0_8px_32px_rgba(255,122,26,0.18)] md:gap-5 md:p-8"
                >
                    <div className="relative flex rounded-full bg-orange-500/10">
                        <span
                            className={`absolute inset-y-0 left-0 w-1/2 rounded-full bg-orange-500 transition-transform duration-300 motion-reduce:transition-none ${
                                isLogin ? '' : 'translate-x-full'
                            }`}
                        />
                        {MODES.map(({ id, label }) => (
                            <button
                                key={id}
                                type="button"
                                onClick={() => changeMode(id)}
                                aria-pressed={mode === id}
                                className={`relative flex-1 rounded-full py-2.5 text-sm font-medium transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-orange-500 md:text-base ${
                                    mode === id ? 'text-white' : 'text-gray-700 hover:text-orange-600'
                                }`}
                            >
                                {label}
                            </button>
                        ))}
                    </div>

                    <div className={`grid gap-4 md:gap-5 ${isLogin ? '' : 'md:grid-cols-2'}`}>
                        <Input
                            label="Numri i telefonit"
                            icon={Phone}
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="P.sh. 069 123 4567"
                            type="tel"
                            autoComplete="tel"
                            required
                        />

                        <Input
                            label="Fjalëkalimi"
                            type="password"
                            icon={Lock}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="P.sh. Fjalëkalimi123"
                            autoComplete={isLogin ? 'current-password' : 'new-password'}
                            required
                        />

                        {!isLogin && (
                            <>
                                <Input
                                    label="Emri i plotë"
                                    icon={User}
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="P.sh. Arben Krasniqi"
                                    autoComplete="name"
                                    required
                                />

                                <Dropdown
                                    label="Qyteti"
                                    icon={MapPin}
                                    options={CITIES}
                                    value={city}
                                    onChange={(e) => setCity(e.target.value)}
                                    placeholder="Zgjidh qytetin"
                                    required
                                />

                                {role === 'customer' && (
                                    <div className="md:col-span-2">
                                        <Input
                                            label="Adresa"
                                            icon={MapPin}
                                            value={address}
                                            onChange={(e) => setAddress(e.target.value)}
                                            placeholder="P.sh. Rruga Qemal Stafa 12"
                                            autoComplete="street-address"
                                            required
                                        />
                                    </div>
                                )}

                                {role === 'provider' && (
                                    <>
                                        <Dropdown
                                            label="Kategoria"
                                            icon={ListSortDescending}
                                            options={CATEGORIES.map((c) => ({
                                                value: c.id,
                                                label: c.name,
                                            }))}
                                            value={category}
                                            onChange={(e) => setCategory(e.target.value)}
                                            placeholder="Zgjidh kategorinë"
                                            required
                                        />

                                        <Input
                                            label="Çmimi për orë (Lekë)"
                                            type="number"
                                            icon={Banknote}
                                            value={price}
                                            onChange={(e) => setPrice(e.target.value)}
                                            placeholder="P.sh. 700"
                                            required
                                        />

                                        <div className="md:col-span-2">
                                            <WorkdaysPicker
                                                label="Ditët e punës"
                                                value={workdays}
                                                onChange={setWorkdays}
                                            />
                                        </div>

                                        <div className="md:col-span-2">
                                            <Label>Orari</Label>
                                            <div className="flex items-center gap-2">
                                                <Dropdown
                                                    icon={Clock}
                                                    options={HOURS}
                                                    value={startTime}
                                                    onChange={(e) => setStartTime(e.target.value)}
                                                    placeholder="Nga 07:00"
                                                    required
                                                />
                                                <span>–</span>
                                                <Dropdown
                                                    icon={Clock}
                                                    options={HOURS}
                                                    value={endTime}
                                                    onChange={(e) => setEndTime(e.target.value)}
                                                    placeholder="Deri 17:00"
                                                    required
                                                />
                                            </div>
                                        </div>
                                    </>
                                )}
                            </>
                        )}
                    </div>

                    {error && (
                        <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-center text-sm text-red-600">
                            {error}
                        </p>
                    )}

                    <Button type="submit" disabled={sending} className="relative rounded-full!">
                        {submitText}
                        <ArrowRight
                            size={20}
                            className="absolute right-4 top-1/2 -translate-y-1/2"
                        />
                    </Button>
                </form>
            </div>
        </div>
    );
};

export default AuthPage;

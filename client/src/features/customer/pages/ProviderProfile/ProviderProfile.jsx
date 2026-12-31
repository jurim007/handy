// features/customer/pages/ProviderProfile/ProviderProfile.jsx
import './ProviderProfile.css';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Briefcase, Clock, FileText, MapPin, Send, Settings, Star } from 'lucide-react';
import { CATEGORIES } from '../../../../constants/categories';
import { getJson } from '../../../../lib/api';
import Button from '../../../../components/ui/Button/Button.jsx';
import ProfilePhoto from '../../../../components/ui/ProfilePhoto/ProfilePhoto';
import RequestForm from '../../components/RequestForm/RequestForm.jsx';
import InfoCard from '../../components/InfoCard/InfoCard.jsx';
import ReviewList from '../../components/ReviewList/ReviewList';

const DAYS = ['Hën', 'Mar', 'Mër', 'Enj', 'Pre', 'Sht', 'Die'];

const BackLink = () => (
    <Link
        to="/customer/dashboard"
        className="mb-4 inline-flex items-center gap-2 rounded-lg text-sm font-medium text-(--color-muted) transition-colors hover:text-orange-600"
    >
        <ArrowLeft size={18} />
        Kthehu te lista
    </Link>
);

const Chip = ({ children }) => (
    <span className="rounded-full bg-orange-50 px-3 py-1 text-sm font-medium text-orange-600">
        {children}
    </span>
);

const RequestButton = ({ available, onClick, className = '' }) => (
    <Button
        variant="primary"
        onClick={onClick}
        disabled={!available}
        className={`flex w-full items-center justify-center gap-2 py-3 ${className}`}
    >
        <Send size={18} />
        {available ? 'Dërgo kërkesë' : 'Nuk merr kërkesa tani'}
    </Button>
);

const Price = ({ price }) => (
    <p>
        <span className="text-2xl font-bold text-(--color-dark) sm:text-3xl">{price}</span>{' '}
        <span className="text-(--color-muted)">L/orë</span>
    </p>
);

const ProviderProfile = () => {
    const { id } = useParams();

    const [provider, setProvider] = useState(null);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);

    useEffect(() => {
        getJson(`/providers/${id}`)
            .then((data) => {
                setProvider(data);
                setLoading(false);
            })
            .catch(() => {
                setProvider(null);
                setLoading(false);
            });
    }, [id]);

    if (loading) {
        return <p className="p-8 text-center text-(--color-muted)">Duke ngarkuar...</p>;
    }

    if (!provider) {
        return (
            <div className="mx-auto w-full max-w-7xl px-4 pb-10 sm:px-6 lg:px-10">
                <BackLink />
                <p className="rounded-2xl border border-dashed border-gray-300 bg-white/70 p-8 text-center text-(--color-muted)">
                    Punëtori nuk u gjet.
                </p>
            </div>
        );
    }

    const { name, city, price, rating, ratingCount, experienceYears, available, photo } = provider;
    const categoryInfo = CATEGORIES.find((c) => c.id === provider.category);

    return (
        <div className="mx-auto w-full max-w-7xl px-4 pb-10 sm:px-6 lg:px-10">
            <BackLink />

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-3 lg:gap-6">
                {/* Main column */}
                <div className="flex flex-col gap-4 lg:col-span-2 lg:gap-6">
                    <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6 lg:p-8">
                        <div className="flex flex-col items-center gap-5 text-center sm:flex-row sm:items-start sm:text-left">
                            <ProfilePhoto
                                photo={photo}
                                name={name}
                                className="h-28 w-28 rounded-2xl sm:h-36 sm:w-36 lg:h-40 lg:w-40"
                            />

                            <div className="min-w-0 flex-1">
                                <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                                    <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-600">
                                        {categoryInfo.name}
                                    </span>
                                    {available && (
                                        <span className="inline-flex items-center gap-1.5 rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                                            <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
                                            I disponueshëm
                                        </span>
                                    )}
                                </div>

                                <h1 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
                                    {name}
                                </h1>

                                <ul className="mt-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-(--color-muted) sm:justify-start sm:text-base">
                                    {rating != null && (
                                        <li className="flex items-center gap-1.5">
                                            <Star
                                                size={16}
                                                className="fill-orange-400 text-orange-400"
                                            />
                                            <span className="font-semibold text-(--color-dark)">
                                                {rating}
                                            </span>
                                            {ratingCount != null && (
                                                <span>({ratingCount} {ratingCount === 1 ? 'vlerësim' : 'vlerësime'})</span>
                                            )}
                                        </li>
                                    )}
                                    {city && (
                                        <li className="flex items-center gap-1.5">
                                            <MapPin size={16} />
                                            {city}
                                        </li>
                                    )}
                                    {experienceYears != null && (
                                        <li className="flex items-center gap-1.5">
                                            <Briefcase size={16} />
                                            {experienceYears} vjet përvojë
                                        </li>
                                    )}
                                </ul>

                                {/* Price + CTA live in the sidebar on desktop */}
                                <div className="mt-5 flex flex-col items-center gap-4 sm:flex-row sm:justify-between lg:hidden">
                                    <Price price={price} />
                                    <RequestButton
                                        available={available}
                                        onClick={() => setShowForm(true)}
                                        className="sm:w-auto sm:px-6"
                                    />
                                </div>
                            </div>
                        </div>
                    </section>

                    {showForm && <RequestForm providerId={id} />}

                    <InfoCard icon={FileText} title="Rreth ofruesit">
                        <p>{provider.about}</p>
                    </InfoCard>

                    <InfoCard icon={Settings} title="Shërbimet kryesore">
                        <div className="flex flex-wrap gap-2">
                            {provider.services.map((service) => (
                                <Chip key={service}>{service}</Chip>
                            ))}
                        </div>
                    </InfoCard>

                    <InfoCard icon={Star} title="Vlerësimet">
                        <ReviewList providerId={id} />
                    </InfoCard>
                </div>

                {/* Sidebar */}
                <aside className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:sticky lg:top-6 lg:grid-cols-1 lg:gap-6 lg:self-start">
                    <section className="hidden rounded-2xl border border-gray-100 bg-white p-6 shadow-sm lg:block">
                        <p className="text-sm font-medium text-(--color-muted)">Çmimi</p>
                        <Price price={price} />
                        <RequestButton
                            available={available}
                            onClick={() => setShowForm(true)}
                            className="mt-5"
                        />
                    </section>

                    <InfoCard icon={Clock} title="Orari i punës">
                        <div className="grid grid-cols-7 gap-1">
                            {DAYS.map((day) => {
                                const works = provider.workdays.includes(day);
                                return (
                                    <span
                                        key={day}
                                        className={`rounded-lg py-1.5 text-center text-xs font-semibold ${
                                            works
                                                ? 'bg-orange-500 text-white'
                                                : 'bg-gray-100 text-gray-400'
                                        }`}
                                    >
                                        {day}
                                    </span>
                                );
                            })}
                        </div>
                        <p className="mt-3 font-semibold text-(--color-dark)">
                            {provider.startTime} – {provider.endTime}
                        </p>
                    </InfoCard>

                    <InfoCard icon={MapPin} title="Zona e shërbimit">
                        <div className="flex flex-wrap gap-2">
                            {provider.serviceArea.map((area) => (
                                <Chip key={area}>{area}</Chip>
                            ))}
                        </div>
                    </InfoCard>
                </aside>
            </div>
        </div>
    );
};

export default ProviderProfile;

// features/customer/pages/ProviderProfile/ProviderProfile.jsx
import './ProviderProfile.css';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check, Clock, FileText, MapPin, Send, Star, Wrench } from 'lucide-react';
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

const Stat = ({ value, label }) => (
    <li className="flex-1 rounded-2xl bg-white px-1 py-3 text-center shadow-md md:max-w-52 md:py-4">
        <p className="flex items-center justify-center gap-1 text-lg leading-tight font-bold md:text-2xl">
            {value}
        </p>
        <p className="text-xs text-(--color-muted) md:text-sm">{label}</p>
    </li>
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
                <p className="rounded-2xl border border-dashed border-gray-300 bg-white p-8 text-center text-(--color-muted)">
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

            <section className="flex items-center gap-4 rounded-3xl bg-[#1b3350] p-5 pb-14 text-white shadow-lg md:gap-8 md:p-10 md:pb-18">
                <ProfilePhoto
                    photo={photo}
                    name={name}
                    className="h-26 w-26 rounded-3xl bg-orange-100! ring-4 ring-[#ffb03b] md:h-44 md:w-44"
                />

                <div className="min-w-0 flex-1">
                    <p className="font-semibold text-[#ffb03b] md:text-xl">{categoryInfo.name}</p>
                    <h1 className="text-2xl leading-tight font-bold wrap-break-word md:text-5xl">
                        {name}
                    </h1>
                    <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-white/80 md:mt-3 md:text-lg">
                        {city && (
                            <span className="flex items-center gap-1">
                                <MapPin size={16} aria-hidden="true" />
                                {city}
                            </span>
                        )}
                        <span className="flex items-center gap-1.5">
                            <span
                                className={`h-2 w-2 rounded-full ${available ? 'bg-green-400' : 'bg-gray-400'}`}
                            />
                            {available ? 'I disponueshëm' : 'I zënë'}
                        </span>
                    </div>
                </div>
            </section>

            <ul className="relative -mt-9 mb-5 flex gap-2 px-3 md:-mt-10 md:mb-6 md:gap-4 md:px-10">
                {rating > 0 ? (
                    <Stat
                        value={
                            <>
                                <Star
                                    size={18}
                                    className="fill-orange-400 text-orange-400"
                                    aria-hidden="true"
                                />
                                {rating}
                            </>
                        }
                        label={`${ratingCount} ${ratingCount === 1 ? 'vlerësim' : 'vlerësime'}`}
                    />
                ) : (
                    <Stat value="I ri" label="pa vlerësime" />
                )}
                <Stat value={price} label="L/orë" />
                {experienceYears > 0 && (
                    <Stat
                        value={experienceYears}
                        label={experienceYears === 1 ? 'vit përvojë' : 'vjet përvojë'}
                    />
                )}
            </ul>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_25rem] lg:gap-6">
                {/* First on phones, on the right on computers */}
                <aside className="min-w-0 lg:sticky lg:top-6 lg:col-start-2 lg:self-start">
                    {!available && (
                        <p className="rounded-3xl bg-white p-6 text-center font-semibold text-(--color-muted) shadow-sm">
                            Ky punëtor nuk merr kërkesa tani.
                        </p>
                    )}

                    {available && !showForm && (
                        <Button
                            onClick={() => setShowForm(true)}
                            className="flex w-full items-center justify-center gap-2 rounded-full! py-3.5 lg:hidden"
                        >
                            <Send size={18} aria-hidden="true" />
                            Dërgo kërkesë
                        </Button>
                    )}

                    {available && (
                        <div className={showForm ? '' : 'hidden lg:block'}>
                            <RequestForm provider={provider} />
                        </div>
                    )}
                </aside>

                <div className="flex min-w-0 flex-col gap-4 lg:col-start-1 lg:row-start-1 lg:gap-6">
                    {provider.about && (
                        <InfoCard icon={FileText} title="Rreth punëtorit">
                            <p className="wrap-break-word">{provider.about}</p>
                        </InfoCard>
                    )}

                    {provider.services.length > 0 && (
                        <InfoCard icon={Wrench} title="Shërbimet kryesore">
                            <ul className="grid gap-2 sm:grid-cols-2">
                                {provider.services.map((service) => (
                                    <li key={service} className="flex gap-2 text-(--color-dark)">
                                        <Check
                                            size={18}
                                            className="mt-1 shrink-0 text-orange-500"
                                            aria-hidden="true"
                                        />
                                        <span className="min-w-0 wrap-break-word">{service}</span>
                                    </li>
                                ))}
                            </ul>
                        </InfoCard>
                    )}

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-6">
                        <InfoCard icon={Clock} title="Orari i punës">
                            <ul className="grid grid-cols-7 gap-1">
                                {DAYS.map((day) => (
                                    <li
                                        key={day}
                                        className={`rounded-lg py-1.5 text-center text-xs font-semibold ${
                                            provider.workdays.includes(day)
                                                ? 'bg-orange-500 text-white'
                                                : 'bg-gray-100 text-gray-500 line-through'
                                        }`}
                                    >
                                        {day}
                                    </li>
                                ))}
                            </ul>
                            <p className="mt-3 font-semibold text-(--color-dark)">
                                {provider.startTime} – {provider.endTime}
                            </p>
                        </InfoCard>

                        <InfoCard icon={MapPin} title="Zona e shërbimit">
                            <ul className="flex flex-wrap gap-2">
                                {provider.serviceArea.map((area) => (
                                    <li
                                        key={area}
                                        className="rounded-full bg-orange-50 px-3 py-1 text-sm font-medium text-orange-700"
                                    >
                                        {area}
                                    </li>
                                ))}
                            </ul>
                        </InfoCard>
                    </div>

                    <InfoCard icon={Star} title="Vlerësimet">
                        <ReviewList providerId={id} />
                    </InfoCard>
                </div>
            </div>
        </div>
    );
};

export default ProviderProfile;

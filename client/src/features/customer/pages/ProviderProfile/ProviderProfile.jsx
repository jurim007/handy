// features/customer/pages/ProviderProfile/ProviderProfile.jsx
import './ProviderProfile.css';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, Send, Star, FileText, Settings, Clock } from 'lucide-react';
import { PROVIDERS } from '../../../../data/providers';
import { CATEGORIES } from '../../../../constants/categories';
import Button from '../../../../components/ui/Button/Button.jsx';
import InfoCard from '../../components/InfoCard/InfoCard.jsx';

const ProviderProfile = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const provider = PROVIDERS.find((p) => p.id === Number(id));

    if (!provider) {
        return <p className="p-4">Punëtori nuk u gjet.</p>;
    }

    const { name, city, price, rating, photo } = provider;
    const categoryInfo = CATEGORIES.find((c) => c.id === provider.category);

    return (
        <div className="mx-auto max-w-5xl px-4 py-6">
            <div className="flex flex-col gap-4 rounded-2xl bg-white p-4 shadow-sm md:flex-row md:items-center md:justify-between">
                <div className="flex gap-4">
                    <img
                        src={photo}
                        alt={name}
                        className="h-32 w-32 shrink-0 rounded-xl object-cover md:h-44 md:w-44"
                    />
                    <div className="min-w-0">
                        <h1 className="text-xl font-bold md:text-4xl">{name}</h1>
                        <p className="text-gray-500">{categoryInfo.name}</p>
                        <div className="flex items-center gap-1 text-sm">
                            <Star size={16} className="fill-orange-400 text-orange-400" />
                            <span>{rating}</span>
                        </div>
                        <div className="flex items-center gap-1 text-sm">
                            <MapPin size={16} />
                            <span>{city}</span>
                        </div>
                        <p className="font-bold text-orange-400">{price} L/orë</p>
                    </div>
                </div>

                <div className="flex flex-col gap-2 md:w-64">
                    <Button
                        variant="primary"
                        className="flex w-full items-center justify-center gap-2"
                    >
                        <Send size={18} />
                        Dërgo kërkesë
                    </Button>
                    <Button
                        variant="outline"
                        onClick={() => navigate('/customer/dashboard')}
                        className="flex w-full items-center justify-center gap-2"
                    >
                        <ArrowLeft size={18} />
                        Kthehu te lista
                    </Button>
                </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                <InfoCard icon={FileText} title="Rreth ofruesit">
                    <p>{provider.about}</p>
                </InfoCard>

                <InfoCard icon={Settings} title="Shërbimet kryesore">
                    <div className="flex flex-wrap gap-2">
                        {provider.services.map((service) => (
                            <span
                                key={service}
                                className="rounded-full bg-orange-400/15 px-3 py-1 text-sm text-orange-400"
                            >
                                {service}
                            </span>
                        ))}
                    </div>
                </InfoCard>

                <InfoCard icon={Clock} title="Orari i punës">
                    <p>{provider.workdays.join(', ')}</p>
                    <p>
                        {provider.startTime} - {provider.endTime}
                    </p>
                </InfoCard>

                <InfoCard icon={MapPin} title="Zona e shërbimit">
                    <p>{provider.serviceArea.join(', ')}</p>
                </InfoCard>
            </div>
        </div>
    );
};

export default ProviderProfile;

// features/customer/components/ProviderCard/ProviderCard.jsx
import { useNavigate } from 'react-router-dom';
import { CATEGORIES } from '../../../../constants/categories';
import { ArrowRight, MapPin } from 'lucide-react';
import ProfilePhoto from '../../../../components/ui/ProfilePhoto/ProfilePhoto';
import Button from '../../../../components/ui/Button/Button.jsx';

const ProviderCard = ({ provider }) => {
    const { id, name, city, price, photo } = provider;
    const navigate = useNavigate();

    const categoryInfo = CATEGORIES.find((c) => c.id === provider.category);

    return (
        <article className="flex flex-col gap-4 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm transition-shadow hover:shadow-md">
            <div className="flex gap-4">
                <ProfilePhoto
                    photo={photo}
                    name={name}
                    className="h-20 w-20 rounded-xl sm:h-24 sm:w-24"
                />
                <div className="min-w-0 flex-1">
                    <h3 className="truncate font-bold">{name}</h3>

                    <span className="mt-1 inline-block rounded-full bg-orange-50 px-2 py-0.5 text-xs font-medium text-orange-600">
                        {categoryInfo.name}
                    </span>

                    {city && (
                        <div className="mt-2 flex items-center gap-1 text-sm text-(--color-muted)">
                            <MapPin size={14} className="shrink-0" />
                            <span className="truncate">{city}</span>
                        </div>
                    )}

                    <p className="mt-1 text-sm">
                        <span className="text-base font-bold text-(--color-dark)">{price}</span>{' '}
                        <span className="text-(--color-muted)">L/orë</span>
                    </p>
                </div>
            </div>

            <Button
                variant="soft"
                onClick={() => navigate(`/customer/provider/${id}`)}
                className="mt-auto flex w-full items-center justify-between text-sm"
            >
                Shiko Profilin
                <ArrowRight size={18} />
            </Button>
        </article>
    );
};

export default ProviderCard;

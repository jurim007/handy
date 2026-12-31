// features/customer/components/ProviderCard/ProviderCard.jsx
import { Link } from 'react-router-dom';
import { CATEGORIES } from '../../../../constants/categories';
import { ChevronRight, MapPin, Star } from 'lucide-react';
import ProfilePhoto from '../../../../components/ui/ProfilePhoto/ProfilePhoto';

const ProviderCard = ({ provider }) => {
    const { id, name, city, price, photo, rating } = provider;

    const categoryInfo = CATEGORIES.find((c) => c.id === provider.category);

    return (
        <Link
            to={`/customer/provider/${id}`}
            className="group relative flex gap-4 rounded-2xl bg-white p-3 shadow-sm transition duration-300 hover:scale-102 hover:shadow-[0_0_32px_rgba(255,122,26,0.3)] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-orange-500 active:scale-98 motion-reduce:transition-none"
        >
            <ProfilePhoto photo={photo} name={name} className="h-28 w-24 rounded-xl" />

            <div className="flex min-w-0 flex-1 flex-col py-0.5">
                <h3 className="truncate font-bold">{name}</h3>

                <span className="mt-1 w-fit rounded-full bg-orange-50 px-2 py-0.5 text-xs font-medium text-orange-700">
                    {categoryInfo.name}
                </span>

                <div className="mt-2 flex items-center gap-3 text-sm text-(--color-muted)">
                    {rating > 0 && (
                        <span className="flex items-center gap-1 font-medium text-(--color-dark)">
                            <Star
                                size={14}
                                className="shrink-0 fill-orange-400 text-orange-400"
                                aria-hidden="true"
                            />
                            {rating}
                        </span>
                    )}
                    {city && (
                        <span className="flex min-w-0 items-center gap-1">
                            <MapPin size={14} className="shrink-0" aria-hidden="true" />
                            <span className="truncate">{city}</span>
                        </span>
                    )}
                </div>

                <p className="mt-auto text-sm text-(--color-muted)">
                    <span className="text-lg font-bold text-(--color-dark)">{price}</span> L/orë
                </p>
            </div>

            <span className="absolute right-3 bottom-3 grid h-8 w-8 place-items-center rounded-full bg-orange-500/10 text-orange-600 transition-colors group-hover:bg-orange-500 group-hover:text-white">
                <ChevronRight size={18} aria-hidden="true" />
            </span>
        </Link>
    );
};

export default ProviderCard;

// features/customer/components/TopRated/TopRated.jsx
import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import { CATEGORIES } from '../../../../constants/categories';
import ProfilePhoto from '../../../../components/ui/ProfilePhoto/ProfilePhoto';

const TopRated = ({ providers }) => {
    const topProviders = providers
        .filter((p) => p.available && p.rating > 0)
        .sort((a, b) => b.rating - a.rating || b.ratingCount - a.ratingCount)
        .slice(0, 5);

    if (topProviders.length === 0) return null;

    return (
        <section className="min-w-0 lg:rounded-2xl lg:bg-white lg:p-4 lg:shadow-sm">
            <h2 className="text-xl font-bold lg:text-lg">Më të vlerësuarit</h2>

            <ul className="-mx-4 flex snap-x scroll-px-4 gap-3 overflow-x-auto px-4 pt-3 pb-2 [scrollbar-width:none] sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:p-0 lg:pt-2">
                {topProviders.map(({ id, name, photo, category, rating }) => (
                    <li key={id} className="shrink-0 snap-start">
                        <Link
                            to={`/customer/provider/${id}`}
                            className="relative block w-34 rounded-2xl bg-white p-2 shadow-sm transition active:scale-97 focus-visible:outline-3 focus-visible:outline-orange-500 motion-reduce:transition-none lg:flex lg:w-full lg:items-center lg:gap-3 lg:rounded-xl lg:shadow-none lg:hover:bg-orange-50"
                        >
                            <ProfilePhoto
                                photo={photo}
                                name={name}
                                className="h-30 w-full rounded-xl lg:h-12 lg:w-12"
                            />
                            <div className="min-w-0 px-1 pt-2 lg:flex-1 lg:p-0">
                                <p className="truncate text-sm font-bold">{name}</p>
                                <p className="text-xs text-(--color-muted)">
                                    {CATEGORIES.find((c) => c.id === category).name}
                                </p>
                            </div>
                            <span className="absolute top-3.5 left-3.5 flex items-center gap-1 rounded-full bg-white px-2 py-0.5 text-xs font-bold shadow-sm lg:static lg:p-0 lg:text-sm lg:shadow-none">
                                <Star
                                    size={13}
                                    className="fill-orange-400 text-orange-400"
                                    aria-hidden="true"
                                />
                                {rating}
                            </span>
                        </Link>
                    </li>
                ))}
            </ul>
        </section>
    );
};

export default TopRated;

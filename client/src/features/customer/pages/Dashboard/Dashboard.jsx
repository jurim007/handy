// features/customer/pages/Dashboard/Dashboard.jsx
import './Dashboard.css';
import { getJson } from '../../../../lib/api';
import { useAuth } from '../../../auth/useAuth';
import ProviderCard from '../../components/ProviderCard/ProviderCard';
import CategoryTiles from '../../components/CategoryTiles/CategoryTiles';
import ReviewReminder from '../../components/ReviewReminder/ReviewReminder';
import FilterBar from '../../components/FilterBar/FilterBar.jsx';
import { useEffect, useState } from 'react';

const Dashboard = () => {
    const [selectedCategory, setSelectedCategory] = useState('');
    const [sortOrder, setSortOrder] = useState('');
    const [day, setDay] = useState('');
    const [zone, setZone] = useState('');

    const [providers, setProviders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    const { user } = useAuth();

    useEffect(() => {
        getJson('/providers')
            .then((data) => {
                setProviders(data);
                setLoading(false);
            })
            .catch(() => {
                setError(true);
                setLoading(false);
            });
    }, []);

    const hasFilters = [selectedCategory, sortOrder, day, zone].some((value) => value !== '');

    const clearFilters = () => {
        setSelectedCategory('');
        setSortOrder('');
        setDay('');
        setZone('');
    };

    const filteredProviders = providers.filter(
        (p) =>
            (selectedCategory === '' || p.category === selectedCategory) &&
            (zone === '' || p.serviceArea.includes(zone)) &&
            (day === '' || p.workdays.includes(day)),
    );

    if (sortOrder === 'asc') filteredProviders.sort((a, b) => a.price - b.price);
    if (sortOrder === 'desc') filteredProviders.sort((a, b) => b.price - a.price);

    return (
        <div className="mx-auto w-full max-w-7xl px-4 pb-10 sm:px-6 lg:px-10">
            <section className="mb-5 text-center md:mb-8">
                <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                    Përshëndetje, {user.name.split(' ')[0]}
                </h1>
                <p className="mt-1 text-base text-(--color-muted) sm:text-lg">
                    Çfarë shërbimi ju duhet sot?
                </p>
            </section>

            <ReviewReminder />

            <CategoryTiles selectedCategory={selectedCategory} onSelect={setSelectedCategory} />

            <FilterBar
                selectedCategory={selectedCategory}
                onCategoryChange={setSelectedCategory}
                sortOrder={sortOrder}
                onSortChange={setSortOrder}
                day={day}
                onDayChange={setDay}
                zone={zone}
                onZoneChange={setZone}
            />

            <section>
                <div className="mb-3 flex items-baseline justify-between gap-3 md:mb-4">
                    <h2 className="text-xl font-bold sm:text-2xl">Punëtorë pranë jush</h2>
                    {!loading && !error && (
                        <p className="shrink-0 text-sm text-(--color-muted)">
                            {filteredProviders.length}{' '}
                            {filteredProviders.length === 1 ? 'rezultat' : 'rezultate'}
                            {hasFilters && (
                                <button
                                    type="button"
                                    onClick={clearFilters}
                                    className="ml-3 font-semibold text-orange-600 hover:underline"
                                >
                                    Pastro
                                </button>
                            )}
                        </p>
                    )}
                </div>

                {loading && (
                    <p className="p-8 text-center text-(--color-muted)">
                        Duke ngarkuar punëtorët...
                    </p>
                )}

                {error && (
                    <p className="rounded-2xl border border-dashed border-gray-300 bg-white/90 p-8 text-center text-(--color-muted)">
                        Nuk u arrit lidhja me serverin.
                    </p>
                )}

                {!loading &&
                    !error &&
                    (filteredProviders.length === 0 ? (
                        <p className="rounded-2xl border border-dashed border-gray-300 bg-white/90 p-8 text-center text-(--color-muted)">
                            Nuk u gjet asnjë punëtor me këto filtra.
                        </p>
                    ) : (
                        <div className="grid grid-cols-1 gap-3 sm:gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                            {filteredProviders.map((provider) => (
                                <ProviderCard key={provider.id} provider={provider} />
                            ))}
                        </div>
                    ))}
            </section>
        </div>
    );
};

export default Dashboard;

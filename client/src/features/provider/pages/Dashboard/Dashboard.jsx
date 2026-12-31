// features/provider/pages/Dashboard/Dashboard.jsx
import { useEffect, useState } from 'react';
import { useAuth } from '../../../auth/useAuth';
import { getJson } from '../../../../lib/api';
import Tabs from '../../../../components/ui/Tabs/Tabs';
import ReceivedRequestCard from '../../components/ReceivedRequestCard/ReceivedRequestCard';

const TABS = [
    { id: 'new', label: 'Të reja', statuses: ['pending'] },
    { id: 'accepted', label: 'Të pranuara', statuses: ['accepted'] },
    { id: 'closed', label: 'Të përfunduara', statuses: ['rejected', 'cancelled'] },
];

const Dashboard = () => {
    const { user } = useAuth();

    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const [activeTab, setActiveTab] = useState('new');

    useEffect(() => {
        getJson('/requests/received')
            .then(setRequests)
            .catch(() => setError(true))
            .finally(() => setLoading(false));
    }, []);

    const updateStatus = (id, status) =>
        setRequests((current) =>
            current.map((request) => (request.id === id ? { ...request, status } : request)),
        );

    const requestsIn = (tab) =>
        requests.filter((request) => tab.statuses.includes(request.status));

    const tabsWithCount = TABS.map((tab) => ({
        id: tab.id,
        label: `${tab.label} (${requestsIn(tab).length})`,
    }));
    const visibleRequests = requestsIn(TABS.find((tab) => tab.id === activeTab));

    return (
        <div className="mx-auto w-full max-w-7xl px-4 pb-10 sm:px-6 lg:px-10">
            <section className="mb-6 text-center md:mb-8">
                <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                    Përshëndetje, {user.name.split(' ')[0]}
                </h1>
                <p className="mt-2 text-base text-(--color-muted) sm:text-lg">
                    Menaxho kërkesat e klientëve dhe organizo punën tënde
                </p>
            </section>

            <section className="mx-auto max-w-3xl">
                <h2 className="mb-4 text-xl font-bold sm:text-2xl">Kërkesat e klientëve</h2>

                {loading && (
                    <p className="p-8 text-center text-(--color-muted)">Duke ngarkuar kërkesat...</p>
                )}

                {error && (
                    <p className="rounded-2xl border border-dashed border-gray-300 bg-white/70 p-8 text-center text-(--color-muted)">
                        Kërkesat nuk u ngarkuan. Provo përsëri.
                    </p>
                )}

                {!loading && !error && (
                    <>
                        <Tabs tabs={tabsWithCount} activeTab={activeTab} onChange={setActiveTab} />

                        {visibleRequests.length === 0 ? (
                            <p className="rounded-2xl border border-dashed border-gray-300 bg-white/70 p-8 text-center text-(--color-muted)">
                                Nuk ka kërkesa në këtë listë.
                            </p>
                        ) : (
                            <ul className="flex flex-col gap-4">
                                {visibleRequests.map((request) => (
                                    <li key={request.id}>
                                        <ReceivedRequestCard
                                            request={request}
                                            onAnswered={updateStatus}
                                        />
                                    </li>
                                ))}
                            </ul>
                        )}
                    </>
                )}
            </section>
        </div>
    );
};

export default Dashboard;

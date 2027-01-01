// features/provider/pages/Dashboard/Dashboard.jsx
import { useEffect, useState } from 'react';
import { useAuth } from '../../../auth/useAuth';
import { getJson } from '../../../../lib/api';
import { todayInAlbania } from '../../../../lib/today';
import Worker from '../../../../assets/images/provider.webp';
import PageBanner from '../../../../components/layout/PageBanner/PageBanner';
import ReceivedRequestCard from '../../components/ReceivedRequestCard/ReceivedRequestCard';
import StatTabs from '../../components/StatTabs/StatTabs';

const TABS = [
    { id: 'new', label: 'Të reja', statuses: ['pending'] },
    { id: 'accepted', label: 'Të pranuara', statuses: ['accepted'] },
    { id: 'closed', label: 'Të përfunduara', statuses: ['completed', 'rejected', 'cancelled'] },
];

// The dates and times are text like "2027-01-08 09:00", so they can be compared as text
const byDate = (a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`);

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

    const replaceRequest = (updated) =>
        setRequests((current) =>
            current.map((request) => (request.id === updated.id ? updated : request)),
        );

    const tabsWithCount = TABS.map(({ id, label, statuses }) => ({
        id,
        label,
        count: requests.filter((request) => statuses.includes(request.status)).length,
    }));

    const { statuses } = TABS.find((tab) => tab.id === activeTab);
    const visibleRequests = requests.filter((request) => statuses.includes(request.status));
    if (activeTab === 'accepted') visibleRequests.sort(byDate);

    const today = todayInAlbania();
    const jobsToday = requests.filter(
        (request) => request.status === 'accepted' && request.date === today,
    ).length;

    return (
        <div className="mx-auto w-full max-w-7xl px-4 pb-10 sm:px-6 lg:px-10">
            <PageBanner
                title={
                    <>
                        Përshëndetje, <br className="sm:hidden" />
                        {user.name.split(' ')[0]}
                    </>
                }
                text={
                    loading || error
                        ? 'Organizo punën tënde.'
                        : jobsToday > 0
                          ? `Ke ${jobsToday} punë sot.`
                          : 'Nuk ke punë sot.'
                }
                image={Worker}
            />

            {loading && (
                <p className="p-8 text-center text-(--color-muted)">Duke ngarkuar kërkesat...</p>
            )}

            {error && (
                <p className="mt-5 rounded-2xl border border-dashed border-gray-300 bg-white p-8 text-center text-(--color-muted)">
                    Kërkesat nuk u ngarkuan. Provo përsëri.
                </p>
            )}

            {!loading && !error && (
                <>
                    <StatTabs tabs={tabsWithCount} activeTab={activeTab} onChange={setActiveTab} />

                    <h2 className="mb-4 text-xl font-bold sm:text-2xl">Kërkesat e klientëve</h2>

                    {visibleRequests.length === 0 ? (
                        <p className="rounded-2xl border border-dashed border-gray-300 bg-white p-8 text-center text-(--color-muted)">
                            Nuk ka kërkesa në këtë listë.
                        </p>
                    ) : (
                        <ul className="grid grid-cols-1 items-start gap-4 lg:grid-cols-2">
                            {visibleRequests.map((request) => (
                                <li key={request.id}>
                                    <ReceivedRequestCard
                                        request={request}
                                        onUpdated={replaceRequest}
                                    />
                                </li>
                            ))}
                        </ul>
                    )}
                </>
            )}
        </div>
    );
};

export default Dashboard;

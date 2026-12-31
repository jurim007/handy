// features/customer/pages/Requests/Requests.jsx
import './Requests.css';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { REQUEST_STATUS } from '../../../../constants/requestStatus';
import { getJson } from '../../../../lib/api';
import Customer from '../../../../assets/images/customer.webp';
import PageBanner from '../../../../components/layout/PageBanner/PageBanner';
import Tabs from '../../../../components/ui/Tabs/Tabs';
import RequestCard from '../../components/RequestCard/RequestCard';

const ACTIVE = ['pending', 'accepted'];

const TABS = [
    { id: 'all', label: 'Të gjitha', statuses: Object.keys(REQUEST_STATUS) },
    { id: 'active', label: 'Aktive', statuses: ACTIVE },
    { id: 'closed', label: 'Të përfunduara', statuses: ['completed', 'rejected', 'cancelled'] },
];

const countText = (count) => {
    if (count === 0) return 'Nuk ke kërkesa aktive.';
    return `Ke ${count} ${count === 1 ? 'kërkesë aktive' : 'kërkesa aktive'}.`;
};

const Requests = () => {
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const [activeTab, setActiveTab] = useState('all');

    useEffect(() => {
        getJson('/requests')
            .then(setRequests)
            .catch(() => setError(true))
            .finally(() => setLoading(false));
    }, []);

    const updateRequest = (id, changes) =>
        setRequests((current) =>
            current.map((request) => (request.id === id ? { ...request, ...changes } : request)),
        );

    const { statuses } = TABS.find((tab) => tab.id === activeTab);
    const isActive = (request) => ACTIVE.includes(request.status);
    const visibleRequests = requests
        .filter((request) => statuses.includes(request.status))
        .sort((a, b) => isActive(b) - isActive(a)); // active requests first

    return (
        <div className="mx-auto w-full max-w-7xl px-4 pb-10 sm:px-6 lg:px-10">
            <PageBanner
                title="Kërkesat e mia"
                text={
                    loading || error
                        ? 'Ndiq punët e tua këtu.'
                        : countText(requests.filter(isActive).length)
                }
                image={Customer}
            />

            {loading && (
                <p className="p-8 text-center text-(--color-muted)">Duke ngarkuar kërkesat...</p>
            )}

            {error && (
                <p className="mt-5 rounded-2xl border border-dashed border-gray-300 bg-white p-8 text-center text-(--color-muted)">
                    Kërkesat nuk u ngarkuan. Provo përsëri.
                </p>
            )}

            {!loading &&
                !error &&
                (requests.length === 0 ? (
                    <div className="mt-5 rounded-2xl border border-dashed border-gray-300 bg-white p-8 text-center text-(--color-muted)">
                        <p>Nuk ke dërguar ende asnjë kërkesë.</p>
                        <Link
                            to="/customer/dashboard"
                            className="mt-2 inline-block font-semibold text-orange-600 hover:underline"
                        >
                            Gjej një punëtor
                        </Link>
                    </div>
                ) : (
                    <>
                        <div className="relative -mt-8 px-3 md:px-8 lg:px-12">
                            <Tabs tabs={TABS} activeTab={activeTab} onChange={setActiveTab} />
                        </div>

                        {visibleRequests.length === 0 ? (
                            <p className="rounded-2xl border border-dashed border-gray-300 bg-white p-8 text-center text-(--color-muted)">
                                Nuk ka kërkesa në këtë listë.
                            </p>
                        ) : (
                            <ul className="grid grid-cols-1 items-start gap-4 lg:grid-cols-2">
                                {visibleRequests.map((request) => (
                                    <li key={request.id}>
                                        <RequestCard
                                            request={request}
                                            onCancelled={(id) => updateRequest(id, { status: 'cancelled' })}
                                            onReviewed={(id, review) => updateRequest(id, { review })}
                                        />
                                    </li>
                                ))}
                            </ul>
                        )}
                    </>
                ))}
        </div>
    );
};

export default Requests;

// features/customer/pages/Requests/Requests.jsx
import './Requests.css';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getJson } from '../../../../lib/api';
import RequestCard from '../../components/RequestCard/RequestCard';

const Requests = () => {
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    useEffect(() => {
        getJson('/requests')
            .then(setRequests)
            .catch(() => setError(true))
            .finally(() => setLoading(false));
    }, []);

    return (
        <div className="mx-auto w-full max-w-3xl px-4 pb-10 sm:px-6">
            <h1 className="mb-6 text-3xl font-bold tracking-tight md:text-4xl">Kërkesat e mia</h1>

            {loading && (
                <p className="p-8 text-center text-(--color-muted)">Duke ngarkuar kërkesat...</p>
            )}

            {error && (
                <p className="rounded-2xl border border-dashed border-gray-300 bg-white/70 p-8 text-center text-(--color-muted)">
                    Kërkesat nuk u ngarkuan. Provo përsëri.
                </p>
            )}

            {!loading &&
                !error &&
                (requests.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-gray-300 bg-white/70 p-8 text-center text-(--color-muted)">
                        <p>Nuk ke dërguar ende asnjë kërkesë.</p>
                        <Link
                            to="/customer/dashboard"
                            className="mt-2 inline-block font-semibold text-orange-600 hover:underline"
                        >
                            Gjej një punëtor
                        </Link>
                    </div>
                ) : (
                    <ul className="flex flex-col gap-4">
                        {requests.map((request) => (
                            <li key={request.id}>
                                <RequestCard request={request} />
                            </li>
                        ))}
                    </ul>
                ))}
        </div>
    );
};

export default Requests;

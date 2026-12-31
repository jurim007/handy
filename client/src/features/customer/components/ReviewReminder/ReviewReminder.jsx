// features/customer/components/ReviewReminder/ReviewReminder.jsx
import { useEffect, useState } from 'react';
import { Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getJson } from '../../../../lib/api';

const ReviewReminder = () => {
    const [request, setRequest] = useState(null);

    useEffect(() => {
        getJson('/requests')
            .then((requests) =>
                setRequest(
                    requests.find((r) => r.status === 'completed' && r.provider && !r.review),
                ),
            )
            .catch(() => setRequest(null)); // only a reminder, so the page works without it
    }, []);

    if (!request) return null;

    return (
        <Link
            to="/customer/requests"
            className="mx-auto mb-6 flex w-full max-w-3xl items-center gap-3 rounded-2xl border border-orange-200 bg-orange-50 p-4 transition-colors hover:bg-orange-100"
        >
            <Star size={24} className="shrink-0 text-orange-500" aria-hidden="true" />
            <span className="text-sm">
                Puna me <strong>{request.provider.name}</strong> përfundoi.{' '}
                <span className="font-semibold text-orange-700">Lër një vlerësim</span>
            </span>
        </Link>
    );
};

export default ReviewReminder;

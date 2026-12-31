// features/customer/components/ReviewList/ReviewList.jsx
import { useEffect, useState } from 'react';
import { getJson } from '../../../../lib/api';
import { formatDate } from '../../../../lib/formatDate';
import Stars from '../../../../components/ui/Stars/Stars';

const ReviewList = ({ providerId }) => {
    const [reviews, setReviews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        getJson(`/providers/${providerId}/reviews`)
            .then(setReviews)
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, [providerId]);

    if (loading) return <p>Duke ngarkuar vlerësimet...</p>;
    if (error) return <p>{error}</p>;
    if (reviews.length === 0) return <p>Ende nuk ka komente nga klientët.</p>;

    return (
        <ul className="flex flex-col gap-4">
            {reviews.map((review) => (
                <li key={review.id} className="flex gap-3">
                    <span
                        aria-hidden="true"
                        className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-orange-400/15 font-bold text-orange-600"
                    >
                        {review.name[0].toUpperCase()}
                    </span>
                    <div className="min-w-0 flex-1 rounded-2xl rounded-tl-none bg-orange-50 px-4 py-3">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                            <span className="font-semibold text-(--color-dark)">{review.name}</span>
                            <Stars rating={review.rating} />
                            <span className="text-xs">
                                {formatDate(review.createdAt.slice(0, 10))}
                            </span>
                        </div>
                        {review.comment && (
                            <p className="mt-1 text-sm wrap-break-word">{review.comment}</p>
                        )}
                    </div>
                </li>
            ))}
        </ul>
    );
};

export default ReviewList;

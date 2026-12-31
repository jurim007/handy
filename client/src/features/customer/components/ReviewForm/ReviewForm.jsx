// features/customer/components/ReviewForm/ReviewForm.jsx
import { useState } from 'react';
import { Star } from 'lucide-react';
import { postJson } from '../../../../lib/api';
import Button from '../../../../components/ui/Button/Button';

const MAX_COMMENT = 300;

const ReviewForm = ({ requestId, onReviewed }) => {
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState('');
    const [sending, setSending] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (rating === 0) {
            setError('Zgjidh nga 1 deri në 5 yje.');
            return;
        }

        setSending(true);

        try {
            const { review } = await postJson(`/requests/${requestId}/review`, { rating, comment });
            onReviewed(requestId, review);
        } catch (err) {
            setError(err.message);
            setSending(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="mt-4 rounded-xl bg-orange-50 p-3">
            <fieldset>
                <legend className="text-sm font-semibold">Si ishte puna?</legend>
                <div className="mt-1 flex">
                    {[1, 2, 3, 4, 5].map((star) => (
                        <label
                            key={star}
                            className="cursor-pointer rounded p-1 has-focus-visible:outline-2 has-focus-visible:outline-orange-500"
                        >
                            <input
                                type="radio"
                                name={`rating-${requestId}`}
                                checked={rating === star}
                                onChange={() => setRating(star)}
                                aria-label={`${star} yje`}
                                className="sr-only"
                            />
                            <Star
                                size={28}
                                aria-hidden="true"
                                className={
                                    star <= rating
                                        ? 'fill-orange-400 text-orange-400'
                                        : 'text-gray-400'
                                }
                            />
                        </label>
                    ))}
                </div>
            </fieldset>

            <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                maxLength={MAX_COMMENT}
                rows={2}
                aria-label="Komenti (jo i detyrueshëm)"
                placeholder="Shkruaj një koment (jo i detyrueshëm)"
                className="mt-2 w-full rounded-xl border border-gray-300 bg-white px-3 py-2 text-sm focus:border-orange-400 focus:outline-none"
            />

            {error && <p className="mt-1 text-sm text-red-500">{error}</p>}

            <Button type="submit" disabled={sending} className="mt-2 w-full text-sm md:w-fit">
                {sending ? 'Duke dërguar...' : 'Dërgo vlerësimin'}
            </Button>
        </form>
    );
};

export default ReviewForm;

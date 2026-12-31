// features/customer/components/RequestCard/RequestCard.jsx
import { CalendarDays, Clock, Phone } from 'lucide-react';
import { CATEGORIES } from '../../../../constants/categories';
import { REQUEST_STATUS } from '../../../../constants/requestStatus';
import { formatDate } from '../../../../lib/formatDate';
import Stars from '../../../../components/ui/Stars/Stars';
import CancelRequest from '../CancelRequest/CancelRequest';
import ReviewForm from '../ReviewForm/ReviewForm';
import ProfilePhoto from '../../../../components/ui/ProfilePhoto/ProfilePhoto';

const RequestCard = ({ request, onCancelled, onReviewed }) => {
    const { id, provider, description, date, time, status, review } = request;

    // The provider is null when their account no longer exists
    const name = provider?.name ?? 'Ofrues i fshirë';
    const categoryInfo = CATEGORIES.find((c) => c.id === provider?.category);
    const statusInfo = REQUEST_STATUS[status];
    const phone = provider?.user?.phone;
    const canCancel = status === 'pending' || status === 'accepted';

    return (
        <article className="flex gap-4 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
            <ProfilePhoto
                photo={provider?.photo}
                name={name}
                className="h-16 w-16 rounded-full md:h-20 md:w-20"
            />

            <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-2">
                    <h2 className="truncate font-bold">{name}</h2>
                    <span
                        className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${statusInfo.className}`}
                    >
                        {statusInfo.label}
                    </span>
                </div>

                {categoryInfo && (
                    <p className="text-sm text-(--color-muted)">{categoryInfo.name}</p>
                )}

                <p className="mt-2 line-clamp-2 text-sm wrap-break-word">{description}</p>

                <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-(--color-muted)">
                    <span className="flex items-center gap-1">
                        <CalendarDays size={14} aria-hidden="true" />
                        {formatDate(date)}
                    </span>
                    <span className="flex items-center gap-1">
                        <Clock size={14} aria-hidden="true" />
                        {time}
                    </span>
                </div>

                {status === 'accepted' && phone && (
                    <a
                        href={`tel:${phone}`}
                        className="mt-4 flex items-center justify-center gap-2 rounded-lg bg-orange-500 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-orange-600 md:w-fit md:px-8"
                    >
                        <Phone size={18} aria-hidden="true" />
                        Telefono {phone}
                    </a>
                )}

                {status === 'completed' && provider && !review && (
                    <ReviewForm requestId={id} onReviewed={onReviewed} />
                )}

                {review && (
                    <div className="mt-3 text-sm">
                        <Stars rating={review.rating} />
                        {review.comment && (
                            <p className="mt-1 wrap-break-word">{review.comment}</p>
                        )}
                    </div>
                )}

                {canCancel && <CancelRequest requestId={id} onCancelled={onCancelled} />}
            </div>
        </article>
    );
};

export default RequestCard;

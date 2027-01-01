// features/customer/components/RequestCard/RequestCard.jsx
import { Lightbulb, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CATEGORIES } from '../../../../constants/categories';
import { REQUEST_STATUS } from '../../../../constants/requestStatus';
import DateLeaf from '../../../../components/ui/DateLeaf/DateLeaf';
import Stars from '../../../../components/ui/Stars/Stars';
import CancelRequest from '../CancelRequest/CancelRequest';
import RequestProgress from '../RequestProgress/RequestProgress';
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
    const isStopped = status === 'rejected' || status === 'cancelled';

    return (
        <article className="flex flex-col gap-4 rounded-3xl bg-white p-4 shadow-sm md:p-5">
            <div className={`flex items-center gap-3 ${isStopped ? 'opacity-60 grayscale' : ''}`}>
                <ProfilePhoto
                    photo={provider?.photo}
                    name={name}
                    className="h-18 w-18 rounded-2xl"
                />

                <div className="min-w-0 flex-1">
                    <h2 className="line-clamp-2 text-lg leading-tight font-bold wrap-break-word">{name}</h2>
                    {categoryInfo && (
                        <p className="text-sm text-(--color-muted)">{categoryInfo.name}</p>
                    )}
                </div>

                <DateLeaf date={date} time={time} />
            </div>

            <p className="text-sm wrap-break-word">{description}</p>

            {isStopped ? (
                <p className={`rounded-xl px-4 py-3 text-sm ${statusInfo.className}`}>
                    <strong>{statusInfo.label}.</strong>{' '}
                    {status === 'rejected' && (
                        <Link to="/customer/dashboard" className="font-semibold underline">
                            Gjej një punëtor tjetër
                        </Link>
                    )}
                </p>
            ) : (
                <RequestProgress status={status} />
            )}

            {status === 'completed' && provider && !review && (
                <ReviewForm requestId={id} onReviewed={onReviewed} />
            )}

            {review && (
                <div className="rounded-xl bg-orange-50 p-3 text-sm">
                    <Stars rating={review.rating} />
                    {review.comment && <p className="mt-1 wrap-break-word">{review.comment}</p>}
                </div>
            )}

            {status === 'accepted' && phone && (
                <p className="flex items-start gap-3 rounded-xl bg-orange-50 p-3 text-sm">
                    <Lightbulb
                        size={22}
                        className="shrink-0 text-orange-500"
                        aria-hidden="true"
                    />
                    <span>
                        <strong>Këshillë:</strong> Telefono punëtorin dhe bini dakord për çmimin dhe
                        punën para se të fillojë.
                    </span>
                </p>
            )}

            {canCancel && (
                <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                    {status === 'accepted' && phone && (
                        <a
                            href={`tel:${phone}`}
                            className="flex grow items-center justify-center gap-2 rounded-full bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-orange-600"
                        >
                            <Phone size={18} aria-hidden="true" />
                            Telefono {phone}
                        </a>
                    )}
                    <CancelRequest requestId={id} onCancelled={onCancelled} />
                </div>
            )}
        </article>
    );
};

export default RequestCard;

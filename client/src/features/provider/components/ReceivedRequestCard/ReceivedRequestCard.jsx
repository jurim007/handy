// features/provider/components/ReceivedRequestCard/ReceivedRequestCard.jsx
import { useState } from 'react';
import { CalendarDays, Clock, MapPin, Phone } from 'lucide-react';
import { REQUEST_STATUS } from '../../../../constants/requestStatus';
import { patchJson } from '../../../../lib/api';
import { formatDate } from '../../../../lib/formatDate';
import { todayInAlbania } from '../../../../lib/today';
import Button from '../../../../components/ui/Button/Button';
import ProfilePhoto from '../../../../components/ui/ProfilePhoto/ProfilePhoto';
import Stars from '../../../../components/ui/Stars/Stars';
import FinishRequest from '../FinishRequest/FinishRequest';

const mapsUrl = (address) =>
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${address}, Albania`)}`;

const ReceivedRequestCard = ({ request, onUpdated }) => {
    const { id, customer, description, address, date, time, status, review } = request;

    const [sending, setSending] = useState(false);
    const [error, setError] = useState('');

    // The customer is null when their account no longer exists
    const name = customer?.name ?? 'Klient i fshirë';
    const phone = customer?.phone;
    const canFinish = status === 'accepted' && date <= todayInAlbania();
    const statusInfo = REQUEST_STATUS[status];

    const answer = async (newStatus) => {
        setError('');
        setSending(true);

        try {
            onUpdated(await patchJson(`/requests/${id}/answer`, { status: newStatus }));
        } catch (err) {
            setError(err.message);
        } finally {
            setSending(false);
        }
    };

    return (
        <article className="flex gap-4 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
            <ProfilePhoto name={name} className="h-14 w-14 rounded-full md:h-16 md:w-16" />

            <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-2">
                    <h3 className="truncate font-bold">{name}</h3>
                    <span
                        className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${statusInfo.className}`}
                    >
                        {statusInfo.label}
                    </span>
                </div>

                <p className="mt-1 text-sm wrap-break-word">{description}</p>

                <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-(--color-muted)">
                    {address && (
                        <span className="flex items-center gap-1">
                            <MapPin size={14} className="shrink-0" aria-hidden="true" />
                            {address}
                        </span>
                    )}
                    <span className="flex items-center gap-1">
                        <CalendarDays size={14} aria-hidden="true" />
                        {formatDate(date)}
                    </span>
                    <span className="flex items-center gap-1">
                        <Clock size={14} aria-hidden="true" />
                        {time}
                    </span>
                </div>

                {status === 'pending' && (
                    <div className="mt-4 flex gap-2">
                        <Button
                            onClick={() => answer('accepted')}
                            disabled={sending}
                            className="flex-1 md:flex-none md:px-8"
                        >
                            Prano
                        </Button>
                        <Button
                            variant="outline"
                            onClick={() => answer('rejected')}
                            disabled={sending}
                            className="flex-1 md:flex-none md:px-8"
                        >
                            Refuzo
                        </Button>
                    </div>
                )}

                {status === 'accepted' && (
                    <div className="mt-4 flex flex-col gap-2 md:flex-row">
                        {phone && (
                            <a
                                href={`tel:${phone}`}
                                className="flex items-center justify-center gap-2 rounded-lg bg-green-700 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-green-800"
                            >
                                <Phone size={18} aria-hidden="true" />
                                Telefono {phone}
                            </a>
                        )}
                        {address && (
                            <a
                                href={mapsUrl(address)}
                                target="_blank"
                                rel="noreferrer"
                                className="flex items-center justify-center gap-2 rounded-lg bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700 transition-colors hover:bg-blue-100"
                            >
                                <MapPin size={18} aria-hidden="true" />
                                Hap në Maps
                            </a>
                        )}
                    </div>
                )}

                {review && (
                    <div className="mt-3 text-sm">
                        <Stars rating={review.rating} />
                        {review.comment && (
                            <p className="mt-1 wrap-break-word">{review.comment}</p>
                        )}
                    </div>
                )}

                {canFinish && <FinishRequest requestId={id} onFinished={onUpdated} />}

                {error && <p className="mt-2 text-sm text-red-500">{error}</p>}
            </div>
        </article>
    );
};

export default ReceivedRequestCard;

// features/provider/components/ReceivedRequestCard/ReceivedRequestCard.jsx
import { useState } from 'react';
import { MapPin, Phone } from 'lucide-react';
import { REQUEST_STATUS } from '../../../../constants/requestStatus';
import { patchJson } from '../../../../lib/api';
import { todayInAlbania } from '../../../../lib/today';
import Button from '../../../../components/ui/Button/Button';
import DateLeaf from '../../../../components/ui/DateLeaf/DateLeaf';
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
    const today = todayInAlbania();
    const isToday = status === 'accepted' && date === today;
    const canFinish = status === 'accepted' && date <= today;
    const isStopped = status === 'rejected' || status === 'cancelled';
    const isClosed = isStopped || status === 'completed';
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
        <article
            className={`flex flex-col gap-4 rounded-3xl bg-white p-4 shadow-sm md:p-5 ${
                isToday ? 'ring-2 ring-orange-500' : ''
            }`}
        >
            <div className={`flex items-center gap-3 ${isStopped ? 'opacity-60 grayscale' : ''}`}>
                <ProfilePhoto name={name} className="h-14 w-14 rounded-2xl" />

                <div className="min-w-0 flex-1">
                    {isToday && <p className="text-sm font-bold text-orange-600">Sot</p>}
                    <h3 className="line-clamp-2 text-lg leading-tight font-bold wrap-break-word">
                        {name}
                    </h3>
                    {address && (
                        <p className="mt-0.5 text-sm wrap-break-word text-(--color-muted)">
                            {address}
                        </p>
                    )}
                </div>

                <DateLeaf date={date} time={time} />
            </div>

            <p className="wrap-break-word">{description}</p>

            {status === 'pending' && (
                <div className="grid grid-cols-2 gap-3">
                    <Button
                        onClick={() => answer('accepted')}
                        disabled={sending}
                        className="rounded-full! py-3"
                    >
                        Prano
                    </Button>
                    <Button
                        variant="outline"
                        onClick={() => answer('rejected')}
                        disabled={sending}
                        className="rounded-full! py-3"
                    >
                        Refuzo
                    </Button>
                </div>
            )}

            {status === 'accepted' && (phone || address) && (
                <div className="flex flex-wrap gap-3">
                    {phone && (
                        <a
                            href={`tel:${phone}`}
                            className="flex grow items-center justify-center gap-2 rounded-full bg-orange-500 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-orange-600"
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
                            className="flex grow items-center justify-center gap-2 rounded-full bg-[#1b3350] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#274569]"
                        >
                            <MapPin size={18} aria-hidden="true" />
                            Hap në Maps
                        </a>
                    )}
                </div>
            )}

            {canFinish && <FinishRequest requestId={id} onFinished={onUpdated} />}

            {isClosed && (
                <p
                    className={`w-fit rounded-full px-3 py-1 text-xs font-semibold ${statusInfo.className}`}
                >
                    {statusInfo.label}
                </p>
            )}

            {review && (
                <div className="rounded-xl bg-orange-50 p-3 text-sm">
                    <Stars rating={review.rating} />
                    {review.comment && <p className="mt-1 wrap-break-word">{review.comment}</p>}
                </div>
            )}

            {error && (
                <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">
                    {error}
                </p>
            )}
        </article>
    );
};

export default ReceivedRequestCard;

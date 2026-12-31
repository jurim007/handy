// features/customer/components/RequestCard/RequestCard.jsx
import { CalendarDays, Clock } from 'lucide-react';
import { CATEGORIES } from '../../../../constants/categories';
import { REQUEST_STATUS } from '../../../../constants/requestStatus';
import CancelRequest from '../CancelRequest/CancelRequest';
import ProviderPhoto from '../ProviderPhoto/ProviderPhoto';

// Browsers do not always support Albanian dates, so the month names are written here
const MONTHS = ['Jan', 'Shk', 'Mar', 'Pri', 'Maj', 'Qer', 'Kor', 'Gus', 'Sht', 'Tet', 'Nën', 'Dhj'];

const formatDate = (date) => {
    const [year, month, day] = date.split('-').map(Number);
    return `${day} ${MONTHS[month - 1]} ${year}`;
};

const RequestCard = ({ request, onCancelled }) => {
    const { id, provider, description, date, time, status } = request;

    // The provider is null when their account no longer exists
    const name = provider?.name ?? 'Ofrues i fshirë';
    const categoryInfo = CATEGORIES.find((c) => c.id === provider?.category);
    const statusInfo = REQUEST_STATUS[status];
    const canCancel = status === 'pending' || status === 'accepted';

    return (
        <article className="flex gap-4 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
            <ProviderPhoto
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

                {canCancel && <CancelRequest requestId={id} onCancelled={onCancelled} />}
            </div>
        </article>
    );
};

export default RequestCard;

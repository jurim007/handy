// components/ui/DateLeaf/DateLeaf.jsx
import { formatDate } from '../../../lib/formatDate';

// A date and time that look like a page of a calendar
const DateLeaf = ({ date, time }) => {
    const [day, month, year] = formatDate(date).split(' ');

    return (
        <div className="w-18 shrink-0 overflow-hidden rounded-2xl bg-orange-50 text-center">
            <p className="bg-orange-500 py-0.5 text-xs font-semibold text-white">
                <span className="sr-only">{day} </span>
                {month} {year}
            </p>
            <p aria-hidden="true" className="pt-0.5 text-2xl leading-tight font-bold">
                {day}
            </p>
            <p className="pb-1 text-xs font-semibold text-(--color-muted)">{time}</p>
        </div>
    );
};

export default DateLeaf;

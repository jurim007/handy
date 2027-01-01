// features/customer/components/DatePicker/DatePicker.jsx
import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const WEEKDAYS = ['Hën', 'Mar', 'Mër', 'Enj', 'Pre', 'Sht', 'Die'];
const MONTHS = [
    'Janar', 'Shkurt', 'Mars', 'Prill', 'Maj', 'Qershor',
    'Korrik', 'Gusht', 'Shtator', 'Tetor', 'Nëntor', 'Dhjetor',
];

// "2027-01" becomes ["2027-01-01", "2027-01-02", ...]
const daysOfMonth = (yearMonth) => {
    const [year, month] = yearMonth.split('-').map(Number);
    const count = new Date(Date.UTC(year, month, 0)).getUTCDate(); // day 0 is the last day of the month before

    return Array.from({ length: count }, (_, i) => `${yearMonth}-${String(i + 1).padStart(2, '0')}`);
};

// getUTCDay() starts on Sunday, but the calendar starts on Monday
const weekdayIndex = (date) => (new Date(date).getUTCDay() + 6) % 7;

const MonthButton = ({ label, disabled, onClick, children }) => (
    <button
        type="button"
        onClick={onClick}
        disabled={disabled}
        aria-label={label}
        className="grid h-10 w-10 place-items-center rounded-full bg-orange-50 text-orange-600 transition-colors hover:bg-orange-100 focus-visible:outline-2 focus-visible:outline-orange-500 disabled:invisible"
    >
        {children}
    </button>
);

// Only the dates in the list can be chosen
const DatePicker = ({ label, dates, value, onChange }) => {
    const months = [...new Set(dates.map((date) => date.slice(0, 7)))];
    const [monthIndex, setMonthIndex] = useState(0);

    if (months.length === 0) return null;

    const days = daysOfMonth(months[monthIndex]);
    const [year, month] = months[monthIndex].split('-').map(Number);
    const monthName = `${MONTHS[month - 1]} ${year}`;

    return (
        <fieldset className="min-w-0">
            <legend className="font-semibold text-black">{label}</legend>

            <div className="mt-1 flex items-center justify-between">
                <MonthButton
                    label="Muaji i kaluar"
                    disabled={monthIndex === 0}
                    onClick={() => setMonthIndex(monthIndex - 1)}
                >
                    <ChevronLeft size={20} aria-hidden="true" />
                </MonthButton>
                <p aria-live="polite" className="font-bold">
                    {monthName}
                </p>
                <MonthButton
                    label="Muaji tjetër"
                    disabled={monthIndex === months.length - 1}
                    onClick={() => setMonthIndex(monthIndex + 1)}
                >
                    <ChevronRight size={20} aria-hidden="true" />
                </MonthButton>
            </div>

            <div className="mt-2 grid grid-cols-7 gap-1 text-center">
                {WEEKDAYS.map((weekday) => (
                    <span
                        key={weekday}
                        aria-hidden="true"
                        className="pb-1 text-xs font-semibold text-(--color-muted)"
                    >
                        {weekday}
                    </span>
                ))}

                {days.map((date, index) => {
                    const day = index + 1;
                    const position = { gridColumnStart: weekdayIndex(date) + 1 };

                    if (!dates.includes(date)) {
                        return (
                            <span
                                key={date}
                                style={position}
                                aria-hidden="true"
                                className="grid h-10 place-items-center text-sm text-gray-400"
                            >
                                {day}
                            </span>
                        );
                    }

                    return (
                        <label
                            key={date}
                            style={position}
                            className={`relative grid h-10 cursor-pointer place-items-center rounded-xl text-sm font-bold transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-1 has-focus-visible:outline-orange-500 ${
                                value === date
                                    ? 'bg-orange-500 text-white'
                                    : 'bg-orange-50 hover:bg-orange-200'
                            }`}
                        >
                            <input
                                type="radio"
                                name="date"
                                checked={value === date}
                                onChange={() => onChange(date)}
                                aria-label={`${WEEKDAYS[weekdayIndex(date)]}, ${day} ${monthName}`}
                                required={!value} // the chosen day can be in another month
                                className="sr-only"
                            />
                            {day}
                        </label>
                    );
                })}
            </div>
        </fieldset>
    );
};

export default DatePicker;

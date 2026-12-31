// features/customer/components/RequestForm/RequestForm.jsx
import { useState } from 'react';
import { CircleCheck, Send } from 'lucide-react';
import { Link } from 'react-router-dom';
import { postJson } from '../../../../lib/api';
import { formatDate } from '../../../../lib/formatDate';
import { getWorkDates, getWorkHours } from '../../../../lib/workTimes';
import Button from '../../../../components/ui/Button/Button';
import Label from '../../../../components/ui/Label/Label';

// A radio button that looks like a tile
const Choice = ({ name, checked, onChange, label, className = '', children }) => (
    <label
        className={`cursor-pointer rounded-xl text-center transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-1 has-focus-visible:outline-orange-500 ${
            checked ? 'bg-orange-500 text-white' : 'bg-orange-50 hover:bg-orange-100'
        } ${className}`}
    >
        <input
            type="radio"
            name={name}
            checked={checked}
            onChange={onChange}
            aria-label={label}
            required
            className="sr-only"
        />
        {children}
    </label>
);

const RequestForm = ({ provider }) => {
    const [description, setDescription] = useState('');
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [status, setStatus] = useState('idle'); // idle, sending or sent
    const [error, setError] = useState('');

    const dates = getWorkDates(provider);

    const chooseDate = (newDate) => {
        setDate(newDate);
        if (!getWorkHours(provider, newDate).includes(time)) setTime('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setStatus('sending');

        try {
            await postJson('/requests', { providerId: provider.id, description, date, time });
            setStatus('sent');
        } catch (err) {
            setError(err.message);
            setStatus('idle');
        }
    };

    if (status === 'sent') {
        return (
            <div role="status" className="rounded-3xl bg-white p-6 text-center shadow-sm">
                <CircleCheck size={48} className="mx-auto text-green-600" aria-hidden="true" />
                <p className="mt-3 text-lg font-bold">Kërkesa u dërgua!</p>
                <p className="mt-1 text-sm text-(--color-muted)">Prit që punëtori ta pranojë.</p>
                <Link
                    to="/customer/requests"
                    className="mt-4 inline-block font-semibold text-orange-600 hover:underline"
                >
                    Shiko kërkesat e mia
                </Link>
            </div>
        );
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-5 rounded-3xl bg-white p-4 shadow-sm md:p-6"
        >
            <h2 className="text-xl font-bold">Dërgo kërkesë</h2>

            <div>
                <Label htmlFor="description">Çfarë ju duhet?</Label>
                <textarea
                    id="description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="P.sh. Rrjedh rubineti në kuzhinë"
                    maxLength={300}
                    rows={3}
                    required
                    className="mt-1 w-full rounded-2xl border border-gray-200 px-4 py-3 text-sm focus:border-orange-400 focus:ring-2 focus:ring-orange-400/20 focus:outline-none"
                />
            </div>

            <fieldset className="min-w-0">
                <legend className="font-semibold text-black">Kur?</legend>
                <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pt-2 pb-2 [scrollbar-width:none] md:-mx-6 md:px-6 lg:[scrollbar-color:var(--color-orange-300)_transparent] lg:[scrollbar-width:thin]">
                    {dates.map(({ date: option, weekday }) => {
                        const [day, month] = formatDate(option).split(' ');

                        return (
                            <Choice
                                key={option}
                                name="date"
                                checked={date === option}
                                onChange={() => chooseDate(option)}
                                label={`${weekday}, ${formatDate(option)}`}
                                className="relative w-14 shrink-0 py-2"
                            >
                                <span className="block text-xs opacity-80">{weekday}</span>
                                <span className="block text-xl leading-tight font-bold">{day}</span>
                                <span className="block text-xs opacity-80">{month}</span>
                            </Choice>
                        );
                    })}
                </div>
            </fieldset>

            {date && (
                <fieldset>
                    <legend className="font-semibold text-black">Në ç’orë?</legend>
                    <div className="mt-2 grid grid-cols-4 gap-2">
                        {getWorkHours(provider, date).map((hour) => (
                            <Choice
                                key={hour}
                                name="time"
                                checked={time === hour}
                                onChange={() => setTime(hour)}
                                label={hour}
                                className="relative py-2 text-sm font-semibold"
                            >
                                {hour}
                            </Choice>
                        ))}
                    </div>
                </fieldset>
            )}

            {error && (
                <p
                    role="alert"
                    className="rounded-xl bg-red-50 px-4 py-3 text-center text-sm text-red-600"
                >
                    {error}
                </p>
            )}

            <Button
                type="submit"
                disabled={status === 'sending'}
                className="flex items-center justify-center gap-2 rounded-full! py-3"
            >
                <Send size={18} aria-hidden="true" />
                {status === 'sending' ? 'Duke dërguar...' : 'Dërgo kërkesën'}
            </Button>
        </form>
    );
};

export default RequestForm;

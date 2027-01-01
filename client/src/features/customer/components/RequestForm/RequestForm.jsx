// features/customer/components/RequestForm/RequestForm.jsx
import { useState } from 'react';
import { CircleCheck, Clock, Send } from 'lucide-react';
import { Link } from 'react-router-dom';
import { postJson } from '../../../../lib/api';
import { getWorkDates, getWorkHours } from '../../../../lib/workTimes';
import Button from '../../../../components/ui/Button/Button';
import Dropdown from '../../../../components/ui/Dropdown/Dropdown';
import Label from '../../../../components/ui/Label/Label';
import DatePicker from '../DatePicker/DatePicker';

const RequestForm = ({ provider }) => {
    const [description, setDescription] = useState('');
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [status, setStatus] = useState('idle'); // idle, sending or sent
    const [error, setError] = useState('');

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

            <DatePicker
                label="Cilën ditë?"
                dates={getWorkDates(provider)}
                value={date}
                onChange={chooseDate}
            />

            <Dropdown
                label="Në ç’orë?"
                icon={Clock}
                options={getWorkHours(provider, date)}
                value={time}
                onChange={(e) => setTime(e.target.value)}
                placeholder="Zgjidh orën"
                required
            />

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

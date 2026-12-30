// features/customer/components/RequestForm/RequestForm.jsx
import { useState } from 'react';
import { CalendarDays, Clock } from 'lucide-react';
import { HOURS } from '../../../../constants/hours';
import { postJson } from '../../../../lib/api';
import Button from '../../../../components/ui/Button/Button';
import Dropdown from '../../../../components/ui/Dropdown/Dropdown';
import Input from '../../../../components/ui/Input/Input';
import Label from '../../../../components/ui/Label/Label';

const today = () => new Date().toISOString().slice(0, 10); // "2027-01-03"

const RequestForm = ({ providerId }) => {
    const [description, setDescription] = useState('');
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [status, setStatus] = useState('idle'); // idle, sending or sent
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setStatus('sending');

        try {
            await postJson('/requests', { providerId, description, date, time });
            setStatus('sent');
        } catch (err) {
            setError(err.message);
            setStatus('idle');
        }
    };

    if (status === 'sent') {
        return (
            <p className="rounded-2xl bg-green-50 p-5 text-center font-semibold text-green-700">
                Kërkesa u dërgua! Prit që ofruesi ta pranojë.
            </p>
        );
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6"
        >
            <h2 className="text-lg font-bold">Dërgo kërkesë</h2>

            <div>
                <Label>Çfarë ju duhet?</Label>
                <textarea
                    aria-label="Çfarë ju duhet?"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="P.sh. Rrjedh rubineti në kuzhinë"
                    maxLength={300}
                    rows={3}
                    required
                    className="w-full rounded-2xl border border-gray-300 px-3 py-2 text-sm focus:border-orange-400 focus:outline-none"
                />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Input
                    label="Data"
                    type="date"
                    icon={CalendarDays}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    min={today()}
                    required
                />
                <Dropdown
                    label="Ora"
                    icon={Clock}
                    options={HOURS}
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    placeholder="Zgjidh orën"
                    required
                />
            </div>

            {error && <p className="text-center text-sm text-red-500">{error}</p>}

            <Button type="submit" disabled={status === 'sending'}>
                {status === 'sending' ? 'Duke dërguar...' : 'Dërgo'}
            </Button>
        </form>
    );
};

export default RequestForm;

// features/provider/components/FinishRequest/FinishRequest.jsx
import { useState } from 'react';
import { patchJson } from '../../../../lib/api';
import Button from '../../../../components/ui/Button/Button';

const FinishRequest = ({ requestId, onFinished }) => {
    const [confirming, setConfirming] = useState(false);
    const [sending, setSending] = useState(false);
    const [error, setError] = useState('');

    const handleFinish = async () => {
        setError('');
        setSending(true);

        try {
            onFinished(await patchJson(`/requests/${requestId}/complete`));
        } catch (err) {
            setError(err.message);
            setSending(false);
        }
    };

    if (!confirming) {
        return (
            <Button
                variant="outline"
                onClick={() => setConfirming(true)}
                className="w-full rounded-full! py-3 text-sm"
            >
                Shëno si të përfunduar
            </Button>
        );
    }

    return (
        <div className="rounded-xl bg-orange-50 p-3">
            <p className="text-sm font-medium">A e ke përfunduar këtë punë?</p>
            <div className="mt-2 flex gap-2">
                <Button onClick={handleFinish} disabled={sending} className="text-sm">
                    {sending ? 'Duke ruajtur...' : 'Po, përfundoi'}
                </Button>
                <Button
                    variant="outline"
                    onClick={() => setConfirming(false)}
                    disabled={sending}
                    className="text-sm"
                >
                    Jo ende
                </Button>
            </div>
            {error && <p className="mt-2 text-sm text-red-500">{error}</p>}
        </div>
    );
};

export default FinishRequest;

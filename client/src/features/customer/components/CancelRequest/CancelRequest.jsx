// features/customer/components/CancelRequest/CancelRequest.jsx
import { useState } from 'react';
import { patchJson } from '../../../../lib/api';
import Button from '../../../../components/ui/Button/Button';

const CancelRequest = ({ requestId, onCancelled }) => {
    const [confirming, setConfirming] = useState(false);
    const [sending, setSending] = useState(false);
    const [error, setError] = useState('');

    const handleCancel = async () => {
        setError('');
        setSending(true);

        try {
            await patchJson(`/requests/${requestId}/cancel`);
            onCancelled(requestId);
        } catch (err) {
            setError(err.message);
            setSending(false);
        }
    };

    if (!confirming) {
        return (
            <button
                type="button"
                onClick={() => setConfirming(true)}
                className="py-1 text-sm font-medium text-red-600 hover:underline"
            >
                Anulo kërkesën
            </button>
        );
    }

    return (
        <div className="w-full rounded-xl bg-red-50 p-3">
            <p className="text-sm font-medium">Je i sigurt që do ta anulosh?</p>
            <div className="mt-2 flex gap-2">
                <Button onClick={handleCancel} disabled={sending} className="text-sm">
                    {sending ? 'Duke anuluar...' : 'Po, anuloje'}
                </Button>
                <Button
                    variant="outline"
                    onClick={() => setConfirming(false)}
                    disabled={sending}
                    className="text-sm"
                >
                    Jo
                </Button>
            </div>
            {error && <p className="mt-2 text-sm text-red-500">{error}</p>}
        </div>
    );
};

export default CancelRequest;

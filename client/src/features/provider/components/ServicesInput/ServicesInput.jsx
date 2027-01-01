// features/provider/components/ServicesInput/ServicesInput.jsx
import { useState } from 'react';
import { X } from 'lucide-react';
import Button from '../../../../components/ui/Button/Button';
import Label from '../../../../components/ui/Label/Label';

const MAX_SERVICES = 10;

const ServicesInput = ({ value, onChange }) => {
    const [newService, setNewService] = useState('');

    const isFull = value.length >= MAX_SERVICES;

    const addService = () => {
        const service = newService.trim();
        if (!service || isFull) return;

        if (!value.includes(service)) onChange([...value, service]);
        setNewService('');
    };

    const handleKeyDown = (e) => {
        if (e.key !== 'Enter') return;
        e.preventDefault(); // Enter adds the service and does not submit the form
        addService();
    };

    return (
        <div>
            <Label htmlFor="new-service">Shërbimet kryesore</Label>

            {value.length > 0 && (
                <ul className="my-2 flex flex-wrap gap-2">
                    {value.map((service) => (
                        <li
                            key={service}
                            className="flex max-w-full items-center gap-1 rounded-full bg-orange-50 py-1 pr-1 pl-3 text-sm font-medium text-orange-600"
                        >
                            <span className="truncate">{service}</span>
                            <button
                                type="button"
                                onClick={() => onChange(value.filter((s) => s !== service))}
                                aria-label={`Hiq ${service}`}
                                className="shrink-0 rounded-full p-1 hover:bg-orange-100"
                            >
                                <X size={14} aria-hidden="true" />
                            </button>
                        </li>
                    ))}
                </ul>
            )}

            <div className="flex gap-2">
                <input
                    id="new-service"
                    value={newService}
                    onChange={(e) => setNewService(e.target.value)}
                    onKeyDown={handleKeyDown}
                    maxLength={40}
                    disabled={isFull}
                    placeholder={isFull ? 'Ke arritur 10 shërbime' : 'P.sh. Riparim rrjedhjesh'}
                    className="min-w-0 flex-1 rounded-full border border-gray-200 px-4 py-2 text-sm focus:border-orange-400 focus:ring-2 focus:ring-orange-400/20 focus:outline-none"
                />
                <Button variant="soft" onClick={addService} disabled={isFull} className="rounded-full! px-5! text-sm">
                    Shto
                </Button>
            </div>
        </div>
    );
};

export default ServicesInput;

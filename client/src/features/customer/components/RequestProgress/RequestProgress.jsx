// features/customer/components/RequestProgress/RequestProgress.jsx
import { Check } from 'lucide-react';

const STEPS = [
    { status: 'pending', label: 'Dërguar' },
    { status: 'accepted', label: 'Pranuar' },
    { status: 'completed', label: 'Përfunduar' },
];

const RequestProgress = ({ status }) => {
    const currentStep = STEPS.findIndex((step) => step.status === status);

    return (
        <ol className="flex">
            {STEPS.map(({ status: stepStatus, label }, index) => {
                const done = index <= currentStep;

                return (
                    <li
                        key={stepStatus}
                        aria-current={index === currentStep ? 'step' : undefined}
                        className="relative flex flex-1 flex-col items-center gap-1.5"
                    >
                        {index > 0 && (
                            <span
                                className={`absolute top-3 right-1/2 h-1 w-full ${
                                    done ? 'bg-orange-500' : 'bg-gray-200'
                                }`}
                            />
                        )}
                        <span
                            className={`relative z-10 grid h-7 w-7 place-items-center rounded-full text-xs font-bold ${
                                done ? 'bg-orange-500 text-white' : 'bg-gray-200 text-gray-500'
                            }`}
                        >
                            {done ? <Check size={16} strokeWidth={3} aria-hidden="true" /> : index + 1}
                        </span>
                        <span
                            className={`text-xs font-semibold ${
                                done ? 'text-(--color-dark)' : 'text-(--color-muted)'
                            }`}
                        >
                            {label}
                        </span>
                    </li>
                );
            })}
        </ol>
    );
};

export default RequestProgress;

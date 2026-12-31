import { useEffect, useRef, useState } from 'react';
import { EllipsisVertical, Share, SquarePlus } from 'lucide-react';
import Button from '../../../../components/ui/Button/Button';
import HandyIcon from '../../../../assets/logo/logo-icon.svg';
import {
    askAgainIn,
    installApp,
    isAppleDevice,
    shouldAskToInstall,
} from '../../../../lib/installApp';
import { hideSplash } from '../../../../lib/splash';

const APPLE_STEPS = [
    { icon: Share, text: 'Shtyp butonin "Share" të shfletuesit' },
    { icon: SquarePlus, text: 'Zgjidh "Add to Home Screen"' },
];

const ANDROID_STEPS = [
    { icon: EllipsisVertical, text: 'Hap menunë e shfletuesit' },
    { icon: SquarePlus, text: 'Zgjidh "Instalo" ose "Shto në ekranin kryesor"' },
];

const TEXTS = {
    ask: {
        title: 'Instalo Handy',
        text: 'Hape më shpejt, direkt nga ekrani kryesor.',
    },
    steps: {
        title: 'Edhe dy hapa',
        text: 'Ky shfletues kërkon ta shtosh vetë:',
    },
    done: {
        title: 'Handy po instalohet',
        text: 'Pas pak do ta gjesh në ekranin kryesor.',
    },
};

const InstallPrompt = () => {
    const dialogRef = useRef(null);
    const [stage, setStage] = useState('ask');

    // The short wait lets people see the page first
    useEffect(() => {
        if (!shouldAskToInstall()) return;

        let timer;
        let leftPage = false;

        hideSplash().then(() => {
            if (!leftPage) timer = setTimeout(() => dialogRef.current.showModal(), 1000);
        });

        return () => {
            leftPage = true;
            clearTimeout(timer);
        };
    }, []);

    const close = () => dialogRef.current.close();

    const handleInstall = async () => {
        const result = await installApp();

        if (result === 'manual') {
            setStage('steps');
        } else if (result === 'accepted') {
            askAgainIn(365);
            setStage('done');
        } else {
            close();
        }
    };

    // Also runs when the user closes the window with Esc or the back button
    const handleClose = () => {
        if (stage !== 'done') askAgainIn(30);
    };

    const { title, text } = TEXTS[stage];
    const steps = isAppleDevice() ? APPLE_STEPS : ANDROID_STEPS;

    return (
        <dialog
            ref={dialogRef}
            onClose={handleClose}
            aria-labelledby="install-title"
            className="m-auto w-[calc(100%-2rem)] max-w-md rounded-3xl bg-white p-6 text-center text-(--color-dark) shadow-xl transition duration-300 backdrop:bg-black/40 motion-reduce:transition-none md:p-8 starting:scale-95 starting:opacity-0"
        >
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl border border-gray-100 shadow-sm">
                <img className="h-11" src={HandyIcon} alt="" />
            </div>

            <h2 id="install-title" className="mt-4 text-xl font-bold">
                {title}
            </h2>
            <p className="mt-1 text-(--color-muted)">{text}</p>

            {stage === 'steps' && (
                <ol className="mt-5 space-y-3 text-left">
                    {steps.map(({ icon: Icon, text }) => (
                        <li key={text} className="flex items-center gap-3">
                            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-orange-400/15 text-orange-500">
                                <Icon size={20} aria-hidden="true" />
                            </span>
                            {text}
                        </li>
                    ))}
                </ol>
            )}

            {stage === 'ask' ? (
                <div className="mt-6 grid grid-cols-2 gap-3">
                    <Button variant="soft" onClick={close}>
                        Jo tani
                    </Button>
                    <Button onClick={handleInstall}>Po, instalo</Button>
                </div>
            ) : (
                <Button className="mt-6 w-full" onClick={close}>
                    E kuptova
                </Button>
            )}
        </dialog>
    );
};

export default InstallPrompt;

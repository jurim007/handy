const ASK_AFTER_KEY = 'handy-install-ask-after';
const DAY = 24 * 60 * 60 * 1000;

// Chrome, Edge and Samsung Internet send this event when the app can be installed.
// It can arrive before React is ready, so we keep it here until the user says yes.
let installEvent = null;

window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    installEvent = event;
});

// iPads call themselves "Macintosh", but Macs have no touch screen
export const isAppleDevice = () =>
    /iPhone|iPad|iPod/.test(navigator.userAgent) ||
    (navigator.userAgent.includes('Macintosh') && navigator.maxTouchPoints > 1);

export const shouldAskToInstall = () => {
    const isPhoneOrTablet = window.matchMedia('(pointer: coarse) and (max-width: 1400px)').matches;
    // Android opens the installed app in full screen, iPhones open it as "standalone"
    const isInstalledApp = window.matchMedia(
        '(display-mode: fullscreen) or (display-mode: standalone)',
    ).matches;

    return (
        isPhoneOrTablet &&
        !isInstalledApp &&
        Date.now() > Number(localStorage.getItem(ASK_AFTER_KEY))
    );
};

export const askAgainIn = (days) => {
    localStorage.setItem(ASK_AFTER_KEY, Date.now() + days * DAY);
};

// Returns 'accepted', 'dismissed', or 'manual' when the browser can't start the install for us
export const installApp = async () => {
    if (!installEvent) return 'manual';

    const event = installEvent;
    installEvent = null; // the browser lets us use each event only once

    event.prompt();
    const { outcome } = await event.userChoice;
    return outcome;
};

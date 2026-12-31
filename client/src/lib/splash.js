const APP_THEME_COLOR = '#fdf8f3';

let hiding = null;

const waitThenRemove = async () => {
    const splash = document.getElementById('splash');

    // If the app is ready before the logo is finished, the drawing still plays to the end
    const lines = splash.getAnimations({ subtree: true });
    await Promise.all(lines.map((line) => line.finished));

    // index.html reads this, so a refresh in the same tab doesn't draw the logo again
    sessionStorage.setItem('handy-splash-seen', 'yes');

    // The slow fade keeps the change from orange to the light page soft.
    // After a refresh the splash screen is already light, so it can be quick.
    const isRefresh = document.documentElement.classList.contains('splash-seen');
    const fade = isRefresh
        ? { duration: 300 }
        : { duration: 900, delay: lines.length ? 400 : 0 };
    await splash.animate({ opacity: 0 }, { ...fade, easing: 'ease-in-out', fill: 'forwards' })
        .finished;

    splash.remove();
    document.querySelector('meta[name="theme-color"]').content = APP_THEME_COLOR;
};

// The splash screen itself is in index.html.
// Every call gets the same promise, which finishes when the splash screen is gone.
export const hideSplash = () => {
    hiding ??= waitThenRemove();
    return hiding;
};

const APP_THEME_COLOR = '#ffeedd';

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
    const { classList } = document.documentElement;
    let fade = { duration: 900, delay: lines.length ? 400 : 0 };

    if (classList.contains('splash-seen')) {
        fade = { duration: 300 };
    } else if (classList.contains('android-app')) {
        // Chrome hides the phone's bars just after the app opens. The screen stays plain
        // orange until they are gone, so the change is hard to notice.
        fade = { duration: 900, delay: 700 };
    }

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

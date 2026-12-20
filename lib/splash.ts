/**
 * Opening splash screen settings (components/shared/SplashScreen.tsx). Kept out of the "use client" file so the
 * root layout (a Server Component) can import the inline script as a plain string.
 */

/** localStorage key holding the time the splash was last shown. */
export const SPLASH_STORAGE_KEY = "angika-splash-shown-at";

/** Show the splash again after this long away (6 hours). */
export const SPLASH_INTERVAL_MS = 6 * 60 * 60 * 1000;

/**
 * Inline script for <head>. Runs before the first paint, so there is no flash: on a first visit, after site data
 * is cleared, or after SPLASH_INTERVAL_MS away, it sets <html data-splash="show"> (CSS then reveals the splash
 * and locks scrolling) and records the time. Any storage error simply skips the splash.
 */
export const splashScript = `(function(){try{var k=${JSON.stringify(SPLASH_STORAGE_KEY)},n=Date.now(),t=Number(localStorage.getItem(k));if(!t||n-t>${SPLASH_INTERVAL_MS}){document.documentElement.dataset.splash="show";localStorage.setItem(k,String(n))}}catch(e){}})();`;

// DOWNLOAD — the banner's "Download Connext" button opens the store that suits
// the visitor's device: the App Store on iPhone/iPad, Google Play on Android.
// Anywhere else it glides to the app section, where both badges are. The store
// addresses are read from those badges, so they live in one place (index.html).

export function getStore({ userAgent = '', platform = '', maxTouchPoints = 0 } = navigator) {
  // Android first: some Android browsers also mention iPhone in their UA
  if (/android/i.test(userAgent)) return 'android';
  if (/iphone|ipad|ipod/i.test(userAgent)) return 'ios';
  // iPadOS introduces itself as a Mac, but no Mac has a touch screen
  if (platform === 'MacIntel' && maxTouchPoints > 1) return 'ios';
  return null;
}

export function initDownload() {
  const button = document.querySelector('.hero-btn-primary');
  if (!button) return;

  const store = getStore();
  const badge = store && document.querySelector(`.app-store-btn[data-store="${store}"]`);
  if (badge) {
    // same tab on purpose: the phone hands the link to its store app, and a
    // new tab would be left behind empty
    button.href = badge.href;
    button.setAttribute('aria-label', store === 'ios'
      ? 'Download Connext on the App Store'
      : 'Download Connext on Google Play');
    return;
  }

  button.addEventListener('click', (event) => {
    const section = document.querySelector('#download');
    if (!section || !window.lenis) return; // the browser follows #download
    event.preventDefault();
    window.lenis.scrollTo(section, { duration: 1.6 });
  });
}

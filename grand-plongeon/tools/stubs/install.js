// js/install.js : plus d'application Android ; on garde le mode hors ligne.
const phoneApp = { buttons: '', show() {} };
if (self === top && isSecureContext && navigator.serviceWorker) navigator.serviceWorker.register('sw.js').catch(() => {});

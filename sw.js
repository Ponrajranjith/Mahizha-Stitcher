// Shows booking alerts (even when the site is closed) and opens the owner dashboard.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(clients.claim()));

self.addEventListener('push', event => {
  let data = {};
  try { data = event.data.json().data || {}; } catch (e) { /* not JSON */ }
  event.waitUntil(self.registration.showNotification('You have received a new booking!', {
    body: data.body || 'Tap to view the booking.',
    tag: data.id, icon: 'logo.png', data: { id: data.id || '' }
  }));
});

self.addEventListener('notificationclick', event => {
  event.notification.close();
  const id = (event.notification.data && event.notification.data.id) || '';
  event.waitUntil((async () => {
    const tabs = await clients.matchAll({ type: 'window', includeUncontrolled: true });
    const tab = tabs.find(c => c.url.startsWith(self.registration.scope) && c.url.endsWith('#owner'));
    if (!tab) return clients.openWindow('./?booking=' + encodeURIComponent(id) + '#owner');
    await tab.focus();
    tab.postMessage({ type: 'open-booking', id });
  })());
});

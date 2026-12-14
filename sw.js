// Opens the owner dashboard when a booking notification is tapped.
self.addEventListener('notificationclick', event => {
  event.notification.close();
  const id = event.notification.data && event.notification.data.id;
  event.waitUntil((async () => {
    const tabs = await clients.matchAll({ type: 'window', includeUncontrolled: true });
    const mine = tabs.filter(c => c.url.startsWith(self.registration.scope));
    const tab = mine.find(c => c.url.endsWith('#owner')) || mine[0];
    if (!tab) return clients.openWindow('./#owner');
    await tab.focus();
    tab.postMessage({ type: 'open-booking', id });
  })());
});

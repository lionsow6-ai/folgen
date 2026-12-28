// Zeigt Benachrichtigungen an und öffnet beim Antippen die passende Folge.
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()))
self.addEventListener('push', e => {
  let d = {}; try { d = e.data.json() } catch {}
  e.waitUntil(self.registration.showNotification(d.titel || 'Neue Folgen', { body: d.text || 'Es gibt etwas Neues.', icon: 'icon-192.png', tag: 'folge-' + d.folge, renotify: true, data: { folge: d.folge } }))
})
self.addEventListener('notificationclick', e => {
  e.notification.close(); const folge = Number(e.notification.data?.folge) || 0
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(l => {
    if (l.length) { l[0].postMessage({ folge }); return l[0].focus() }
    return self.clients.openWindow('./?folge=' + folge)
  }))
})

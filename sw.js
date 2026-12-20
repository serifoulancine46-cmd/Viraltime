
self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('push', (event) => {
  let data = {};

  if (event.data) {
    try {
      data = event.data.json();
    } catch (error) {
      data = { body: event.data.text() };
    }
  }

  const title = data.title || 'ViralTime 🔔';

  const options = {
    body: data.body || 'C’est le moment de publier ta vidéo TikTok ! 🚀',
    icon: './icon-192.png',
    badge: './icon-192.png',
    vibrate: [180, 100, 180, 100, 350],
    silent: false,
    data: {
      url: './'
    }
  };

  event.waitUntil(
    self.registration.showNotification(title, options)
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();

  event.waitUntil(
    self.clients.openWindow('./')
  );
});

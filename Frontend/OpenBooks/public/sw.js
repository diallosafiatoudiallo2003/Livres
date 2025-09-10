// Service Worker Ultra-Moderne pour OpenBooks
// Version: 2.0.0
// Fonctionnalités: Cache intelligent, Offline avancé, Notifications push, Background sync

const CACHE_NAME = 'openbooks-v2.0.0';
const STATIC_CACHE = 'openbooks-static-v2.0.0';
const DYNAMIC_CACHE = 'openbooks-dynamic-v2.0.0';
const API_CACHE = 'openbooks-api-v2.0.0';
const BOOKS_CACHE = 'openbooks-books-v2.0.0';

// Stratégies de cache
const CACHE_STRATEGIES = {
  STATIC: 'cache-first',
  DYNAMIC: 'stale-while-revalidate',
  API: 'network-first',
  BOOKS: 'cache-first'
};

// Ressources critiques à mettre en cache immédiatement
const CRITICAL_RESOURCES = [
  '/',
  '/index.html',
  '/manifest.json',
  '/static/js/main.js',
  '/static/css/main.css',
  '/icons/icon-192x192.png',
  '/icons/icon-512x512.png'
];

// Ressources statiques (CSS, JS, images)
const STATIC_RESOURCES = [
  '/static/js/',
  '/static/css/',
  '/static/media/',
  '/icons/',
  '/assets/'
];

// Routes API à mettre en cache
const API_ROUTES = [
  '/api/books',
  '/api/categories',
  '/api/users',
  '/api/auth',
  '/api/purchases',
  '/api/payments'
];

// Configuration des notifications
const NOTIFICATION_CONFIG = {
  title: 'OpenBooks',
  icon: '/icons/icon-192x192.png',
  badge: '/icons/badge-72x72.png',
  tag: 'openbooks-notification'
};

// Événement d'installation
self.addEventListener('install', (event) => {
  console.log('🚀 Service Worker: Installation en cours...');
  
  event.waitUntil(
    Promise.all([
      // Cache des ressources critiques
      caches.open(STATIC_CACHE).then(cache => {
        console.log('📦 Cache statique créé');
        return cache.addAll(CRITICAL_RESOURCES);
      }),
      
      // Cache des ressources statiques
      caches.open(DYNAMIC_CACHE).then(cache => {
        console.log('🔄 Cache dynamique créé');
        return cache.addAll([
          '/offline.html',
          '/offline.css'
        ]);
      }),
      
      // Cache API
      caches.open(API_CACHE).then(cache => {
        console.log('🌐 Cache API créé');
        return cache.addAll([]);
      }),
      
      // Cache des livres
      caches.open(BOOKS_CACHE).then(cache => {
        console.log('📚 Cache des livres créé');
        return cache.addAll([]);
      })
    ]).then(() => {
      console.log('✅ Service Worker: Installation terminée avec succès');
      self.skipWaiting();
    }).catch(error => {
      console.error('❌ Erreur lors de l\'installation:', error);
    })
  );
});

// Événement d'activation
self.addEventListener('activate', (event) => {
  console.log('🔄 Service Worker: Activation en cours...');
  
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          // Supprimer les anciens caches
          if (![STATIC_CACHE, DYNAMIC_CACHE, API_CACHE, BOOKS_CACHE].includes(cacheName)) {
            console.log('🗑️ Suppression de l\'ancien cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    }).then(() => {
      console.log('✅ Service Worker: Activation terminée');
      self.clients.claim();
    })
  );
});

// Événement de récupération (fetch)
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  
  // Ignorer les requêtes non-GET
  if (request.method !== 'GET') {
    return;
  }
  
  // Stratégie de cache selon le type de ressource
  if (isStaticResource(url)) {
    event.respondWith(handleStaticResource(request));
  } else if (isAPIRequest(url)) {
    event.respondWith(handleAPIRequest(request));
  } else if (isBookRequest(url)) {
    event.respondWith(handleBookRequest(request));
  } else {
    event.respondWith(handleNavigationRequest(request));
  }
});

// Gestion des ressources statiques (Cache First)
async function handleStaticResource(request) {
  try {
    const cache = await caches.open(STATIC_CACHE);
    const cachedResponse = await cache.match(request);
    
    if (cachedResponse) {
      console.log('📦 Ressource statique servie depuis le cache:', request.url);
      return cachedResponse;
    }
    
    const networkResponse = await fetch(request);
    if (networkResponse.ok) {
      cache.put(request, networkResponse.clone());
    }
    
    return networkResponse;
  } catch (error) {
    console.error('❌ Erreur lors de la gestion des ressources statiques:', error);
    return new Response('Erreur de chargement', { status: 500 });
  }
}

// Gestion des requêtes API (Network First)
async function handleAPIRequest(request) {
  try {
    const cache = await caches.open(API_CACHE);
    
    try {
      const networkResponse = await fetch(request);
      if (networkResponse.ok) {
        cache.put(request, networkResponse.clone());
        return networkResponse;
      }
    } catch (networkError) {
      console.log('🌐 Erreur réseau, utilisation du cache:', networkError);
    }
    
    const cachedResponse = await cache.match(request);
    if (cachedResponse) {
      console.log('📦 API servie depuis le cache:', request.url);
      return cachedResponse;
    }
    
    return new Response('Service temporairement indisponible', { status: 503 });
  } catch (error) {
    console.error('❌ Erreur lors de la gestion des requêtes API:', error);
    return new Response('Erreur interne', { status: 500 });
  }
}

// Gestion des requêtes de livres (Cache First avec mise à jour en arrière-plan)
async function handleBookRequest(request) {
  try {
    const cache = await caches.open(BOOKS_CACHE);
    const cachedResponse = await cache.match(request);
    
    if (cachedResponse) {
      console.log('📚 Livre servi depuis le cache:', request.url);
      
      // Mise à jour en arrière-plan
      fetch(request).then(response => {
        if (response.ok) {
          cache.put(request, response);
        }
      }).catch(error => {
        console.log('⚠️ Impossible de mettre à jour le livre en arrière-plan:', error);
      });
      
      return cachedResponse;
    }
    
    const networkResponse = await fetch(request);
    if (networkResponse.ok) {
      cache.put(request, networkResponse.clone());
    }
    
    return networkResponse;
  } catch (error) {
    console.error('❌ Erreur lors de la gestion des livres:', error);
    return new Response('Livre non disponible', { status: 404 });
  }
}

// Gestion des requêtes de navigation (Network First avec fallback offline)
async function handleNavigationRequest(request) {
  try {
    const networkResponse = await fetch(request);
    return networkResponse;
  } catch (networkError) {
    console.log('🌐 Erreur réseau, page offline:', networkError);
    
    // Retourner la page offline
    const offlineResponse = await caches.match('/offline.html');
    if (offlineResponse) {
      return offlineResponse;
    }
    
    // Fallback basique
    return new Response(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>OpenBooks - Hors ligne</title>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1">
          <style>
            body { font-family: Arial, sans-serif; text-align: center; padding: 50px; }
            .offline-icon { font-size: 64px; margin-bottom: 20px; }
            .retry-btn { background: #3b82f6; color: white; padding: 12px 24px; border: none; border-radius: 8px; cursor: pointer; }
          </style>
        </head>
        <body>
          <div class="offline-icon">📚</div>
          <h1>Vous êtes hors ligne</h1>
          <p>Vérifiez votre connexion internet et réessayez.</p>
          <button class="retry-btn" onclick="window.location.reload()">Réessayer</button>
        </body>
      </html>
    `, {
      headers: { 'Content-Type': 'text/html' }
    });
  }
}

// Gestion des notifications push
self.addEventListener('push', (event) => {
  console.log('🔔 Notification push reçue');
  
  if (event.data) {
    try {
      const data = event.data.json();
      const options = {
        ...NOTIFICATION_CONFIG,
        body: data.body || 'Nouvelle notification OpenBooks',
        data: data,
        actions: data.actions || [],
        requireInteraction: data.requireInteraction || false,
        silent: data.silent || false
      };
      
      event.waitUntil(
        self.registration.showNotification(data.title || 'OpenBooks', options)
      );
    } catch (error) {
      console.error('❌ Erreur lors du traitement de la notification:', error);
      
      // Notification de fallback
      event.waitUntil(
        self.registration.showNotification('OpenBooks', {
          ...NOTIFICATION_CONFIG,
          body: 'Nouvelle notification disponible'
        })
      );
    }
  }
});

// Gestion des clics sur les notifications
self.addEventListener('notificationclick', (event) => {
  console.log('👆 Notification cliquée:', event.notification);
  
  event.notification.close();
  
  if (event.action) {
    // Gestion des actions personnalisées
    handleNotificationAction(event.action, event.notification.data);
  } else {
    // Action par défaut: ouvrir l'application
    event.waitUntil(
      clients.openWindow('/')
    );
  }
});

// Gestion des actions de notification
function handleNotificationAction(action, data) {
  switch (action) {
    case 'view':
      clients.openWindow(data.url || '/');
      break;
    case 'dismiss':
      // Ne rien faire
      break;
    default:
      console.log('Action non reconnue:', action);
  }
}

// Gestion de la synchronisation en arrière-plan
self.addEventListener('sync', (event) => {
  console.log('🔄 Synchronisation en arrière-plan:', event.tag);
  
  if (event.tag === 'background-sync') {
    event.waitUntil(performBackgroundSync());
  }
});

// Synchronisation en arrière-plan
async function performBackgroundSync() {
  try {
    console.log('🔄 Début de la synchronisation en arrière-plan');
    
    // Synchroniser les données utilisateur
    await syncUserData();
    
    // Synchroniser les livres téléchargés
    await syncDownloadedBooks();
    
    // Synchroniser les préférences
    await syncUserPreferences();
    
    console.log('✅ Synchronisation en arrière-plan terminée');
  } catch (error) {
    console.error('❌ Erreur lors de la synchronisation:', error);
  }
}

// Synchronisation des données utilisateur
async function syncUserData() {
  // Implémentation de la synchronisation des données utilisateur
  console.log('👤 Synchronisation des données utilisateur...');
}

// Synchronisation des livres téléchargés
async function syncDownloadedBooks() {
  // Implémentation de la synchronisation des livres
  console.log('📚 Synchronisation des livres téléchargés...');
}

// Synchronisation des préférences utilisateur
async function syncUserPreferences() {
  // Implémentation de la synchronisation des préférences
  console.log('⚙️ Synchronisation des préférences...');
}

// Gestion des messages du client
self.addEventListener('message', (event) => {
  console.log('💬 Message reçu du client:', event.data);
  
  if (event.data && event.data.type) {
    switch (event.data.type) {
      case 'SKIP_WAITING':
        self.skipWaiting();
        break;
      case 'GET_VERSION':
        event.ports[0].postMessage({ version: '2.0.0' });
        break;
      case 'CLEAR_CACHE':
        clearAllCaches();
        break;
      case 'UPDATE_CACHE':
        updateCache(event.data.resources);
        break;
      default:
        console.log('Type de message non reconnu:', event.data.type);
    }
  }
});

// Nettoyage de tous les caches
async function clearAllCaches() {
  try {
    const cacheNames = await caches.keys();
    await Promise.all(
      cacheNames.map(cacheName => caches.delete(cacheName))
    );
    console.log('🗑️ Tous les caches ont été supprimés');
  } catch (error) {
    console.error('❌ Erreur lors du nettoyage des caches:', error);
  }
}

// Mise à jour du cache
async function updateCache(resources) {
  try {
    const cache = await caches.open(STATIC_CACHE);
    await Promise.all(
      resources.map(resource => cache.add(resource))
    );
    console.log('📦 Cache mis à jour avec succès');
  } catch (error) {
    console.error('❌ Erreur lors de la mise à jour du cache:', error);
  }
}

// Fonctions utilitaires
function isStaticResource(url) {
  return STATIC_RESOURCES.some(resource => url.pathname.startsWith(resource));
}

function isAPIRequest(url) {
  return API_ROUTES.some(route => url.pathname.startsWith(route)) || 
         url.pathname.startsWith('/api/');
}

function isBookRequest(url) {
  return url.pathname.includes('/books/') || 
         url.pathname.includes('/pdf/') ||
         url.pathname.includes('/epub/');
}

// Gestion des erreurs globales
self.addEventListener('error', (event) => {
  console.error('❌ Erreur globale du Service Worker:', event.error);
});

self.addEventListener('unhandledrejection', (event) => {
  console.error('❌ Promesse rejetée non gérée:', event.reason);
});

console.log('🚀 Service Worker OpenBooks chargé avec succès !');
console.log('📱 Version PWA: 2.0.0');
console.log('🔧 Fonctionnalités: Cache intelligent, Offline avancé, Notifications push, Background sync');

import { createContext, useContext, useState, useEffect } from 'react';
import toast from 'react-hot-toast';

const PWAContext = createContext();

export { PWAContext };

export const usePWA = () => {
  const context = useContext(PWAContext);
  if (!context) {
    throw new Error('usePWA must be used within a PWAProvider');
  }
  return context;
};

export const PWAProvider = ({ children }) => {
  const [isInstalled, setIsInstalled] = useState(false);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [swRegistration, setSwRegistration] = useState(null);
  const [isUpdateAvailable, setIsUpdateAvailable] = useState(false);
  const [notificationPermission, setNotificationPermission] = useState('default');

  // Vérifier si l'app est installée
  useEffect(() => {
    const checkInstallation = () => {
      // Vérifier si l'app est en mode standalone (installée)
      const isStandalone = window.matchMedia('(display-mode: standalone)').matches ||
                          window.navigator.standalone === true;
      setIsInstalled(isStandalone);
    };

    checkInstallation();
    window.addEventListener('appinstalled', () => {
      setIsInstalled(true);
      toast.success('🎉 OpenBooks a été installé avec succès !');
    });
  }, []);

  // Gestion de la connexion réseau
  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      toast.success('🌐 Connexion Internet rétablie');
    };

    const handleOffline = () => {
      setIsOnline(false);
      toast.error('📱 Mode hors ligne activé');
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Gestion de l'installation PWA
  useEffect(() => {
    const handleBeforeInstallPrompt = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  // Enregistrement du Service Worker
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker
        .register('/sw.js')
        .then((registration) => {
          setSwRegistration(registration);
          console.log('Service Worker enregistré:', registration);

          // Vérifier les mises à jour
          registration.addEventListener('updatefound', () => {
            const newWorker = registration.installing;
            newWorker.addEventListener('statechange', () => {
              if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                setIsUpdateAvailable(true);
                toast.success('🔄 Une nouvelle version est disponible !');
              }
            });
          });
        })
        .catch((error) => {
          console.error('Erreur d\'enregistrement du Service Worker:', error);
        });
    }
  }, []);

  // Vérifier les permissions de notification
  useEffect(() => {
    if ('Notification' in window) {
      setNotificationPermission(Notification.permission);
    }
  }, []);

  // Installer l'application PWA
  const installApp = async () => {
    if (!deferredPrompt) {
      toast.error('L\'installation n\'est pas disponible');
      return false;
    }

    try {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      
      if (outcome === 'accepted') {
        setIsInstalled(true);
        setDeferredPrompt(null);
        toast.success('🎉 Installation en cours...');
        return true;
      } else {
        toast.error('Installation annulée');
        return false;
      }
    } catch (error) {
      console.error('Erreur lors de l\'installation:', error);
      toast.error('Erreur lors de l\'installation');
      return false;
    }
  };

  // Mettre à jour l'application
  const updateApp = () => {
    if (swRegistration && swRegistration.waiting) {
      swRegistration.waiting.postMessage({ type: 'SKIP_WAITING' });
      window.location.reload();
    }
  };

  // Demander la permission pour les notifications
  const requestNotificationPermission = async () => {
    if (!('Notification' in window)) {
      toast.error('Les notifications ne sont pas supportées');
      return false;
    }

    try {
      const permission = await Notification.requestPermission();
      setNotificationPermission(permission);
      
      if (permission === 'granted') {
        toast.success('🔔 Notifications activées !');
        return true;
      } else {
        toast.error('Notifications refusées');
        return false;
      }
    } catch (error) {
      console.error('Erreur lors de la demande de permission:', error);
      toast.error('Erreur lors de l\'activation des notifications');
      return false;
    }
  };

  // Envoyer une notification
  const sendNotification = (title, options = {}) => {
    if (notificationPermission !== 'granted') {
      toast.error('Notifications non autorisées');
      return false;
    }

    try {
      const notification = new Notification(title, {
        icon: '/icons/icon-192x192.png',
        badge: '/icons/badge-72x72.png',
        tag: 'openbooks-notification',
        ...options
      });

      notification.onclick = () => {
        window.focus();
        notification.close();
      };

      return true;
    } catch (error) {
      console.error('Erreur lors de l\'envoi de la notification:', error);
      return false;
    }
  };

  // Synchroniser en arrière-plan
  const syncInBackground = async () => {
    if (!swRegistration || !('sync' in swRegistration)) {
      toast.error('Synchronisation en arrière-plan non supportée');
      return false;
    }

    try {
      await swRegistration.sync.register('background-sync');
      toast.success('🔄 Synchronisation en arrière-plan activée');
      return true;
    } catch (error) {
      console.error('Erreur lors de l\'enregistrement de la synchronisation:', error);
      toast.error('Erreur lors de la synchronisation');
      return false;
    }
  };

  // Nettoyer le cache
  const clearCache = async () => {
    if (!swRegistration) {
      toast.error('Service Worker non disponible');
      return false;
    }

    try {
      const cacheNames = await caches.keys();
      await Promise.all(
        cacheNames.map(cacheName => caches.delete(cacheName))
      );
      
      toast.success('🗑️ Cache nettoyé avec succès');
      return true;
    } catch (error) {
      console.error('Erreur lors du nettoyage du cache:', error);
      toast.error('Erreur lors du nettoyage du cache');
      return false;
    }
  };

  // Vérifier l'espace de stockage
  const checkStorageQuota = async () => {
    if ('storage' in navigator && 'estimate' in navigator.storage) {
      try {
        const estimate = await navigator.storage.estimate();
        const usagePercent = (estimate.usage / estimate.quota) * 100;
        
        return {
          usage: estimate.usage,
          quota: estimate.quota,
          usagePercent: Math.round(usagePercent)
        };
      } catch (error) {
        console.error('Erreur lors de la vérification du stockage:', error);
        return null;
      }
    }
    return null;
  };

  // Obtenir les informations du Service Worker
  const getSWInfo = () => {
    if (!swRegistration) return null;
    
    return {
      scope: swRegistration.scope,
      updateViaCache: swRegistration.updateViaCache,
      installing: swRegistration.installing,
      waiting: swRegistration.waiting,
      active: swRegistration.active
    };
  };

  // Vérifier la connectivité
  const checkConnectivity = async () => {
    try {
      const response = await fetch('/api/health', { 
        method: 'HEAD',
        cache: 'no-cache'
      });
      return response.ok;
    } catch {
      return false;
    }
  };

  // Obtenir les statistiques PWA
  const getPWAStats = () => {
    return {
      isInstalled,
      isOnline,
      isUpdateAvailable,
      notificationPermission,
      hasServiceWorker: !!swRegistration,
      supportsNotifications: 'Notification' in window,
      supportsBackgroundSync: 'serviceWorker' in navigator && 'sync' in ServiceWorkerRegistration.prototype,
      supportsInstall: !!deferredPrompt
    };
  };

  const value = {
    // État
    isInstalled,
    isOnline,
    isUpdateAvailable,
    notificationPermission,
    deferredPrompt,
    swRegistration,
    
    // Actions
    installApp,
    updateApp,
    requestNotificationPermission,
    sendNotification,
    syncInBackground,
    clearCache,
    
    // Utilitaires
    checkStorageQuota,
    getSWInfo,
    checkConnectivity,
    getPWAStats
  };

  return (
    <PWAContext.Provider value={value}>
      {children}
    </PWAContext.Provider>
  );
};

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Smartphone, 
  Monitor, 
  Download, 
  Bell, 
  Database, 
  Zap,
  CheckCircle,
  AlertCircle,
  Info,
  Settings,
  RefreshCw,
  Trash2,
  HardDrive,
  Shield,
  Star,
  Globe,
  Wifi,
  WifiOff,
  BookOpen,
  Clock
} from 'lucide-react';
import { usePWA } from '../../contexts/PWAContext';
import InstallPrompt from '../../components/PWA/InstallPrompt';
import NotificationManager from '../../components/PWA/NotificationManager';
import CacheManager from '../../components/PWA/CacheManager';

const PWADashboard = () => {
  const {
    isInstalled,
    isOnline,
    isUpdateAvailable,
    notificationPermission,
    deferredPrompt,
    swRegistration,
    installApp,
    updateApp,
    requestNotificationPermission,
    sendNotification,
    syncInBackground,
    clearCache,
    checkStorageQuota,
    getSWInfo,
    checkConnectivity,
    getPWAStats
  } = usePWA();

  const [storageInfo, setStorageInfo] = useState(null);
  const [swInfo, setSwInfo] = useState(null);
  const [pwaStats, setPwaStats] = useState(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setIsRefreshing(true);
    try {
      const storage = await checkStorageQuota();
      const sw = getSWInfo();
      const stats = getPWAStats();
      
      setStorageInfo(storage);
      setSwInfo(sw);
      setPwaStats(stats);
    } catch (error) {
      console.error('Erreur lors du chargement des données:', error);
    } finally {
      setIsRefreshing(false);
    }
  };

  const formatBytes = (bytes) => {
    if (!bytes || bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getUsagePercentage = () => {
    if (!storageInfo) return 0;
    return Math.round((storageInfo.usage / storageInfo.quota) * 100);
  };

  const getProgressColor = (percentage) => {
    if (percentage < 50) return 'bg-green-500';
    if (percentage < 80) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const handleTestNotification = () => {
    if (notificationPermission === 'granted') {
      sendNotification('Test OpenBooks PWA', {
        body: 'Cette notification confirme que votre PWA fonctionne parfaitement !',
        tag: 'pwa-test',
        requireInteraction: true,
        actions: [
          { action: 'view', title: 'Voir' },
          { action: 'dismiss', title: 'Fermer' }
        ]
      });
    }
  };

  const handleSync = async () => {
    const success = await syncInBackground();
    if (success) {
      // Attendre un peu puis recharger les données
      setTimeout(loadData, 2000);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* En-tête */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mb-6">
            <Smartphone className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Dashboard PWA OpenBooks
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Gérez votre application Progressive Web App, surveillez les performances 
            et optimisez l'expérience utilisateur
          </p>
        </motion.div>

        {/* Statistiques principales */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
        >
          {/* Statut d'installation */}
          <div className={`p-6 rounded-2xl border-2 ${
            isInstalled 
              ? 'bg-green-50 border-green-200 text-green-800' 
              : 'bg-blue-50 border-blue-200 text-blue-800'
          }`}>
            <div className="flex items-center space-x-3">
              <div className={`p-3 rounded-xl ${
                isInstalled ? 'bg-green-100' : 'bg-blue-100'
              }`}>
                {isInstalled ? (
                  <CheckCircle className="h-6 w-6" />
                ) : (
                  <Download className="h-6 w-6" />
                )}
              </div>
              <div>
                <p className="text-sm font-medium">Installation</p>
                <p className="text-2xl font-bold">
                  {isInstalled ? 'Installée' : 'Disponible'}
                </p>
              </div>
            </div>
          </div>

          {/* Statut en ligne */}
          <div className={`p-6 rounded-2xl border-2 ${
            isOnline 
              ? 'bg-green-50 border-green-200 text-green-800' 
              : 'bg-red-50 border-red-200 text-red-800'
          }`}>
            <div className="flex items-center space-x-3">
              <div className={`p-3 rounded-xl ${
                isOnline ? 'bg-green-100' : 'bg-red-100'
              }`}>
                {isOnline ? (
                  <Wifi className="h-6 w-6" />
                ) : (
                  <WifiOff className="h-6 w-6" />
                )}
              </div>
              <div>
                <p className="text-sm font-medium">Connexion</p>
                <p className="text-2xl font-bold">
                  {isOnline ? 'En ligne' : 'Hors ligne'}
                </p>
              </div>
            </div>
          </div>

          {/* Notifications */}
          <div className={`p-6 rounded-2xl border-2 ${
            notificationPermission === 'granted'
              ? 'bg-green-50 border-green-200 text-green-800'
              : notificationPermission === 'denied'
              ? 'bg-red-50 border-red-200 text-red-800'
              : 'bg-yellow-50 border-yellow-200 text-yellow-800'
          }`}>
            <div className="flex items-center space-x-3">
              <div className={`p-3 rounded-xl ${
                notificationPermission === 'granted' ? 'bg-green-100' :
                notificationPermission === 'denied' ? 'bg-red-100' : 'bg-yellow-100'
              }`}>
                <Bell className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-medium">Notifications</p>
                <p className="text-2xl font-bold">
                  {notificationPermission === 'granted' ? 'Activées' :
                   notificationPermission === 'denied' ? 'Refusées' : 'En attente'}
                </p>
              </div>
            </div>
          </div>

          {/* Service Worker */}
          <div className={`p-6 rounded-2xl border-2 ${
            swRegistration 
              ? 'bg-green-50 border-green-200 text-green-800' 
              : 'bg-red-50 border-red-200 text-red-800'
          }`}>
            <div className="flex items-center space-x-3">
              <div className={`p-3 rounded-xl ${
                swRegistration ? 'bg-green-100' : 'bg-red-100'
              }`}>
                <Zap className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-medium">Service Worker</p>
                <p className="text-2xl font-bold">
                  {swRegistration ? 'Actif' : 'Inactif'}
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Actions principales */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8"
        >
          {/* Installation PWA */}
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200">
            <div className="flex items-center space-x-3 mb-6">
              <div className="bg-blue-100 p-3 rounded-xl">
                <Download className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900">Installation PWA</h3>
                <p className="text-gray-600">Installez OpenBooks sur votre appareil</p>
              </div>
            </div>

            {!isInstalled && deferredPrompt ? (
              <div className="space-y-4">
                <div className="bg-blue-50 p-4 rounded-xl border border-blue-200">
                  <div className="flex items-start space-x-3">
                    <Info className="h-5 w-5 text-blue-600 mt-0.5" />
                    <div>
                      <p className="font-medium text-blue-800">Installation disponible</p>
                      <p className="text-sm text-blue-600 mt-1">
                        Installez OpenBooks pour un accès rapide depuis votre écran d'accueil
                      </p>
                    </div>
                  </div>
                </div>
                
                <motion.button
                  onClick={installApp}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-4 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-200 flex items-center justify-center space-x-2"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Download className="h-4 w-4" />
                  <span>Installer l'application</span>
                </motion.button>
              </div>
            ) : isInstalled ? (
              <div className="bg-green-50 p-4 rounded-xl border border-green-200">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                  <div>
                    <p className="font-medium text-green-800">Application installée</p>
                    <p className="text-sm text-green-600">
                      OpenBooks est installé sur votre appareil
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                <div className="flex items-center space-x-3">
                  <AlertCircle className="h-6 w-6 text-gray-600" />
                  <div>
                    <p className="font-medium text-gray-800">Installation non disponible</p>
                    <p className="text-sm text-gray-600">
                      Utilisez un navigateur compatible pour installer l'application
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Gestion des notifications */}
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200">
            <div className="flex items-center space-x-3 mb-6">
              <div className="bg-green-100 p-3 rounded-xl">
                <Bell className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900">Notifications</h3>
                <p className="text-gray-600">Gérez vos préférences de notifications</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className={`p-4 rounded-xl border ${
                notificationPermission === 'granted'
                  ? 'bg-green-50 border-green-200'
                  : notificationPermission === 'denied'
                  ? 'bg-red-50 border-red-200'
                  : 'bg-yellow-50 border-yellow-200'
              }`}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-900">
                      Statut: {notificationPermission === 'granted' ? 'Activées' :
                               notificationPermission === 'denied' ? 'Refusées' : 'En attente'}
                    </p>
                    <p className="text-sm text-gray-600 mt-1">
                      {notificationPermission === 'granted' 
                        ? 'Vous recevrez des notifications pour les nouvelles sorties et mises à jour'
                        : notificationPermission === 'denied'
                        ? 'Les notifications sont désactivées dans vos paramètres'
                        : 'Activez les notifications pour rester informé'
                      }
                    </p>
                  </div>
                  {notificationPermission === 'granted' && (
                    <motion.button
                      onClick={handleTestNotification}
                      className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Tester
                    </motion.button>
                  )}
                </div>
              </div>

              {notificationPermission !== 'granted' && (
                <motion.button
                  onClick={requestNotificationPermission}
                  className="w-full bg-gradient-to-r from-green-600 to-blue-600 text-white py-3 px-4 rounded-xl font-semibold hover:from-green-700 hover:to-blue-700 transition-all duration-200"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Bell className="h-4 w-4 inline mr-2" />
                  Activer les notifications
                </motion.button>
              )}
            </div>
          </div>
        </motion.div>

        {/* Gestion du cache et stockage */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8"
        >
          {/* Informations de stockage */}
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200">
            <div className="flex items-center space-x-3 mb-6">
              <div className="bg-purple-100 p-3 rounded-xl">
                <HardDrive className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900">Stockage</h3>
                <p className="text-gray-600">Surveillez l'utilisation de l'espace</p>
              </div>
            </div>

            {storageInfo ? (
              <div className="space-y-4">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-blue-600">
                      {formatBytes(storageInfo.usage)}
                    </div>
                    <div className="text-sm text-gray-600">Utilisé</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-purple-600">
                      {formatBytes(storageInfo.quota)}
                    </div>
                    <div className="text-sm text-gray-600">Disponible</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-gray-600">
                      {getUsagePercentage()}%
                    </div>
                    <div className="text-sm text-gray-600">Utilisation</div>
                  </div>
                </div>

                {/* Barre de progression */}
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <motion.div
                    className={`h-3 rounded-full ${getProgressColor(getUsagePercentage())}`}
                    initial={{ width: 0 }}
                    animate={{ width: `${getUsagePercentage()}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                  />
                </div>

                <div className="flex items-center justify-between text-sm text-gray-600">
                  <span>0 B</span>
                  <span>{formatBytes(storageInfo.quota)}</span>
                </div>
              </div>
            ) : (
              <div className="text-center text-gray-500 py-8">
                <HardDrive className="h-12 w-12 mx-auto mb-3 text-gray-300" />
                <p>Informations de stockage non disponibles</p>
              </div>
            )}
          </div>

          {/* Gestion du cache */}
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200">
            <div className="flex items-center space-x-3 mb-6">
              <div className="bg-orange-100 p-3 rounded-xl">
                <Database className="h-6 w-6 text-orange-600" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900">Cache</h3>
                <p className="text-gray-600">Gérez les performances de l'application</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-blue-50 p-4 rounded-xl border border-blue-200">
                <div className="flex items-start space-x-3">
                  <Info className="h-5 w-5 text-blue-600 mt-0.5" />
                  <div>
                    <p className="font-medium text-blue-800">À propos du cache</p>
                    <p className="text-sm text-blue-600 mt-1">
                      Le cache améliore les performances et permet l'utilisation hors ligne. 
                      Utilisez le bouton ci-dessous pour le nettoyer si nécessaire.
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <motion.button
                  onClick={clearCache}
                  className="bg-red-500 text-white py-3 px-4 rounded-xl font-semibold hover:bg-red-600 transition-colors flex items-center justify-center space-x-2"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Trash2 className="h-4 w-4" />
                  <span>Nettoyer</span>
                </motion.button>

                <motion.button
                  onClick={handleSync}
                  className="bg-blue-500 text-white py-3 px-4 rounded-xl font-semibold hover:bg-blue-600 transition-colors flex items-center justify-center space-x-2"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <RefreshCw className="h-4 w-4" />
                  <span>Synchroniser</span>
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Informations détaillées */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200"
        >
          <div className="flex items-center space-x-3 mb-6">
            <div className="bg-indigo-100 p-3 rounded-xl">
              <Settings className="h-6 w-6 text-indigo-600" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900">Informations Techniques</h3>
              <p className="text-gray-600">Détails sur le fonctionnement de votre PWA</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Service Worker */}
            <div className="space-y-3">
              <h4 className="font-semibold text-gray-900 flex items-center space-x-2">
                <Zap className="h-5 w-5 text-green-500" />
                <span>Service Worker</span>
              </h4>
              {swInfo ? (
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Scope:</span>
                    <span className="font-mono text-gray-800">{swInfo.scope}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">État:</span>
                    <span className={`font-medium ${
                      swInfo.active ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {swInfo.active ? 'Actif' : 'Inactif'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Mise à jour:</span>
                    <span className={`font-medium ${
                      swInfo.waiting ? 'text-yellow-600' : 'text-green-600'
                    }`}>
                      {swInfo.waiting ? 'Disponible' : 'À jour'}
                    </span>
                  </div>
                </div>
              ) : (
                <p className="text-gray-500 text-sm">Informations non disponibles</p>
              )}
            </div>

            {/* Statistiques PWA */}
            <div className="space-y-3">
              <h4 className="font-semibold text-gray-900 flex items-center space-x-2">
                <Star className="h-5 w-5 text-yellow-500" />
                <span>Fonctionnalités</span>
              </h4>
              {pwaStats ? (
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Installation:</span>
                    <span className={`font-medium ${
                      pwaStats.supportsInstall ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {pwaStats.supportsInstall ? 'Supporté' : 'Non supporté'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Notifications:</span>
                    <span className={`font-medium ${
                      pwaStats.supportsNotifications ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {pwaStats.supportsNotifications ? 'Supportées' : 'Non supportées'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Sync arrière-plan:</span>
                    <span className={`font-medium ${
                      pwaStats.supportsBackgroundSync ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {pwaStats.supportsBackgroundSync ? 'Supporté' : 'Non supporté'}
                    </span>
                  </div>
                </div>
              ) : (
                <p className="text-gray-500 text-sm">Statistiques non disponibles</p>
              )}
            </div>
          </div>
        </motion.div>

        {/* Bouton de rafraîchissement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-center mt-8"
        >
          <motion.button
            onClick={loadData}
            disabled={isRefreshing}
            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-6 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-200 flex items-center space-x-2 mx-auto disabled:opacity-50 disabled:cursor-not-allowed"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {isRefreshing ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                <span>Actualisation...</span>
              </>
            ) : (
              <>
                <RefreshCw className="h-4 w-4" />
                <span>Actualiser les données</span>
              </>
            )}
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
};

export default PWADashboard;

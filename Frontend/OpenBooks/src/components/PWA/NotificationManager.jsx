import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Bell, 
  BellOff, 
  Settings, 
  CheckCircle,
  AlertCircle,
  X,
  Zap,
  Shield
} from 'lucide-react';
import { usePWA } from '../../contexts/PWAContext';

const NotificationManager = () => {
  const { 
    notificationPermission, 
    requestNotificationPermission,
    sendNotification 
  } = usePWA();
  
  const [showSettings, setShowSettings] = useState(false);
  const [testNotification, setTestNotification] = useState(false);

  const isSupported = 'Notification' in window;
  const isGranted = notificationPermission === 'granted';
  const isDenied = notificationPermission === 'denied';

  // Demander la permission
  const handleRequestPermission = async () => {
    const success = await requestNotificationPermission();
    if (success) {
      setShowSettings(false);
    }
  };

  // Tester les notifications
  const handleTestNotification = () => {
    if (isGranted) {
      sendNotification('Test OpenBooks', {
        body: 'Cette notification confirme que les notifications fonctionnent correctement !',
        tag: 'test-notification',
        requireInteraction: true,
        actions: [
          { action: 'view', title: 'Voir' },
          { action: 'dismiss', title: 'Fermer' }
        ]
      });
      setTestNotification(true);
      setTimeout(() => setTestNotification(false), 2000);
    }
  };

  // Ouvrir les paramètres système
  const openSystemSettings = () => {
    if (navigator.userAgent.includes('Chrome')) {
      // Chrome
      window.open('chrome://settings/content/notifications');
    } else if (navigator.userAgent.includes('Firefox')) {
      // Firefox
      window.open('about:preferences#privacy');
    } else {
      // Autres navigateurs
      toast.info('Ouvrez les paramètres de votre navigateur pour gérer les notifications');
    }
  };

  if (!isSupported) {
    return null;
  }

  return (
    <>
      {/* Bouton principal */}
      <motion.button
        onClick={() => setShowSettings(true)}
        className={`p-2 rounded-xl transition-all duration-200 ${
          isGranted 
            ? 'bg-green-100 text-green-600 hover:bg-green-200' 
            : isDenied
            ? 'bg-red-100 text-red-600 hover:bg-red-200'
            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
        }`}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        title="Gérer les notifications"
      >
        {isGranted ? (
          <Bell className="h-5 w-5" />
        ) : isDenied ? (
          <BellOff className="h-5 w-5" />
        ) : (
          <Bell className="h-5 w-5" />
        )}
      </motion.button>

      {/* Modal des paramètres */}
      <AnimatePresence>
        {showSettings && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={() => setShowSettings(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl p-6 w-full max-w-md"
              onClick={(e) => e.stopPropagation()}
            >
              {/* En-tête */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-xl ${
                    isGranted ? 'bg-green-100' : isDenied ? 'bg-red-100' : 'bg-blue-100'
                  }`}>
                    {isGranted ? (
                      <CheckCircle className="h-6 w-6 text-green-600" />
                    ) : isDenied ? (
                      <AlertCircle className="h-6 w-6 text-red-600" />
                    ) : (
                      <Bell className="h-6 w-6 text-blue-600" />
                    )}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      Notifications
                    </h3>
                    <p className="text-sm text-gray-600">
                      Gérez vos préférences de notifications
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setShowSettings(false)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Statut actuel */}
              <div className={`p-4 rounded-xl mb-6 ${
                isGranted ? 'bg-green-50 border border-green-200' :
                isDenied ? 'bg-red-50 border border-red-200' :
                'bg-blue-50 border border-blue-200'
              }`}>
                <div className="flex items-center space-x-3">
                  {isGranted ? (
                    <>
                      <CheckCircle className="h-5 w-5 text-green-600" />
                      <div>
                        <p className="font-medium text-green-800">Notifications activées</p>
                        <p className="text-sm text-green-600">
                          Vous recevrez des notifications pour les nouvelles sorties et mises à jour
                        </p>
                      </div>
                    </>
                  ) : isDenied ? (
                    <>
                      <AlertCircle className="h-5 w-5 text-red-600" />
                      <div>
                        <p className="font-medium text-red-800">Notifications désactivées</p>
                        <p className="text-sm text-red-600">
                          Vous ne recevrez pas de notifications
                        </p>
                      </div>
                    </>
                  ) : (
                    <>
                      <Bell className="h-5 w-5 text-blue-600" />
                      <div>
                        <p className="font-medium text-blue-800">Permission requise</p>
                        <p className="text-sm text-blue-600">
                          Activez les notifications pour rester informé
                        </p>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="space-y-3">
                {!isGranted && (
                  <motion.button
                    onClick={handleRequestPermission}
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-4 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-200 flex items-center justify-center space-x-2"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Bell className="h-4 w-4" />
                    <span>Activer les notifications</span>
                  </motion.button>
                )}

                {isGranted && (
                  <motion.button
                    onClick={handleTestNotification}
                    className="w-full bg-gray-100 text-gray-700 py-3 px-4 rounded-xl font-medium hover:bg-gray-200 transition-colors flex items-center justify-center space-x-2"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Zap className="h-4 w-4" />
                    <span>Tester les notifications</span>
                  </motion.button>
                )}

                <motion.button
                  onClick={openSystemSettings}
                  className="w-full bg-gray-100 text-gray-700 py-3 px-4 rounded-xl font-medium hover:bg-gray-200 transition-colors flex items-center justify-center space-x-2"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Settings className="h-4 w-4" />
                  <span>Paramètres système</span>
                </motion.button>
              </div>

              {/* Types de notifications */}
              {isGranted && (
                <div className="mt-6 p-4 bg-gray-50 rounded-xl">
                  <h4 className="font-medium text-gray-900 mb-3">Types de notifications</h4>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span className="text-sm text-gray-600">Nouvelles sorties de livres</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span className="text-sm text-gray-600">Promotions et offres</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span className="text-sm text-gray-600">Mises à jour de l'application</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span className="text-sm text-gray-600">Recommandations personnalisées</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Informations de confidentialité */}
              <div className="mt-6 p-4 bg-blue-50 rounded-xl border border-blue-200">
                <div className="flex items-start space-x-3">
                  <Shield className="h-5 w-5 text-blue-600 mt-0.5" />
                  <div>
                    <p className="font-medium text-blue-800 text-sm">Confidentialité</p>
                    <p className="text-xs text-blue-600 mt-1">
                      Vos données restent privées. Les notifications sont envoyées uniquement 
                      pour améliorer votre expérience de lecture.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Confirmation de test */}
      <AnimatePresence>
        {testNotification && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="fixed top-4 right-4 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg z-50"
          >
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-4 w-4" />
              <span>Notification de test envoyée !</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default NotificationManager;

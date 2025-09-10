import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Download, 
  X, 
  Smartphone, 
  Monitor, 
  CheckCircle,
  Info,
  Star
} from 'lucide-react';
import { usePWA } from '../../contexts/PWAContext';

const InstallPrompt = () => {
  const { 
    isInstalled, 
    deferredPrompt, 
    installApp,
    isOnline 
  } = usePWA();
  
  const [showPrompt, setShowPrompt] = useState(false);
  const [isInstalling, setIsInstalling] = useState(false);
  const [hasSeenPrompt, setHasSeenPrompt] = useState(false);

  // Afficher le prompt après un délai
  useEffect(() => {
    if (deferredPrompt && !isInstalled && !hasSeenPrompt && isOnline) {
      const timer = setTimeout(() => {
        setShowPrompt(true);
      }, 3000); // 3 secondes

      return () => clearTimeout(timer);
    }
  }, [deferredPrompt, isInstalled, hasSeenPrompt, isOnline]);

  // Gérer l'installation
  const handleInstall = async () => {
    setIsInstalling(true);
    const success = await installApp();
    
    if (success) {
      setShowPrompt(false);
      setHasSeenPrompt(true);
    }
    
    setIsInstalling(false);
  };

  // Fermer le prompt
  const handleDismiss = () => {
    setShowPrompt(false);
    setHasSeenPrompt(true);
  };

  // Ne pas afficher si déjà installé ou pas de prompt
  if (isInstalled || !deferredPrompt || !showPrompt) {
    return null;
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 100, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 100, scale: 0.9 }}
        className="fixed bottom-4 left-4 right-4 md:left-auto md:right-4 md:w-96 z-50"
      >
        <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden">
          {/* En-tête avec gradient */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-4 text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="bg-white/20 p-2 rounded-xl">
                  <Download className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Installer OpenBooks</h3>
                  <p className="text-blue-100 text-sm">
                    Accès rapide depuis votre écran d'accueil
                  </p>
                </div>
              </div>
              <button
                onClick={handleDismiss}
                className="text-white/80 hover:text-white transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Contenu */}
          <div className="p-4 space-y-4">
            {/* Avantages */}
            <div className="grid grid-cols-2 gap-3">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="flex items-center space-x-2 text-sm text-gray-600"
              >
                <Smartphone className="h-4 w-4 text-blue-500" />
                <span>App native</span>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="flex items-center space-x-2 text-sm text-gray-600"
              >
                <Monitor className="h-4 w-4 text-green-500" />
                <span>Mode hors ligne</span>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="flex items-center space-x-2 text-sm text-gray-600"
              >
                <Star className="h-4 w-4 text-yellow-500" />
                <span>Performance</span>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="flex items-center space-x-2 text-sm text-gray-600"
              >
                <CheckCircle className="h-4 w-4 text-purple-500" />
                <span>Gratuit</span>
              </motion.div>
            </div>

            {/* Boutons d'action */}
            <div className="flex space-x-3">
              <motion.button
                onClick={handleInstall}
                disabled={isInstalling}
                className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-4 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {isInstalling ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    <span>Installation...</span>
                  </>
                ) : (
                  <>
                    <Download className="h-4 w-4" />
                    <span>Installer</span>
                  </>
                )}
              </motion.button>
              
              <motion.button
                onClick={handleDismiss}
                className="px-4 py-3 text-gray-600 hover:text-gray-800 transition-colors rounded-xl border border-gray-200 hover:border-gray-300"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Plus tard
              </motion.button>
            </div>

            {/* Info supplémentaire */}
            <div className="flex items-center space-x-2 text-xs text-gray-500 bg-gray-50 p-3 rounded-lg">
              <Info className="h-4 w-4 text-blue-500" />
              <span>
                L'application sera installée sur votre appareil et accessible depuis l'écran d'accueil
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default InstallPrompt;

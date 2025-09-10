import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Database, 
  Trash2, 
  RefreshCw, 
  HardDrive,
  CheckCircle,
  AlertCircle,
  Info,
  X,
  Zap,
  Shield
} from 'lucide-react';
import { usePWA } from '../../contexts/PWAContext';

const CacheManager = () => {
  const { clearCache, checkStorageQuota, getSWInfo } = usePWA();
  
  const [showManager, setShowManager] = useState(false);
  const [storageInfo, setStorageInfo] = useState(null);
  const [swInfo, setSwInfo] = useState(null);
  const [isClearing, setIsClearing] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Charger les informations de stockage
  useEffect(() => {
    if (showManager) {
      loadStorageInfo();
      loadSWInfo();
    }
  }, [showManager]);

  const loadStorageInfo = async () => {
    const info = await checkStorageQuota();
    setStorageInfo(info);
  };

  const loadSWInfo = () => {
    const info = getSWInfo();
    setSwInfo(info);
  };

  // Nettoyer le cache
  const handleClearCache = async () => {
    setIsClearing(true);
    try {
      const success = await clearCache();
      if (success) {
        await loadStorageInfo();
        toast.success('Cache nettoyé avec succès !');
      }
    } catch (error) {
      console.error('Erreur lors du nettoyage du cache:', error);
    } finally {
      setIsClearing(false);
    }
  };

  // Rafraîchir les informations
  const handleRefresh = async () => {
    setIsRefreshing(true);
    try {
      await loadStorageInfo();
      loadSWInfo();
    } catch (error) {
      console.error('Erreur lors du rafraîchissement:', error);
    } finally {
      setIsRefreshing(false);
    }
  };

  // Formater la taille en bytes
  const formatBytes = (bytes) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  // Calculer le pourcentage d'utilisation
  const getUsagePercentage = () => {
    if (!storageInfo) return 0;
    return Math.round((storageInfo.usage / storageInfo.quota) * 100);
  };

  // Obtenir la couleur de la barre de progression
  const getProgressColor = (percentage) => {
    if (percentage < 50) return 'bg-green-500';
    if (percentage < 80) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <>
      {/* Bouton principal */}
      <motion.button
        onClick={() => setShowManager(true)}
        className="p-2 rounded-xl bg-gray-100 text-gray-600 hover:bg-gray-200 transition-all duration-200"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        title="Gérer le cache"
      >
        <Database className="h-5 w-5" />
      </motion.button>

      {/* Modal de gestion du cache */}
      <AnimatePresence>
        {showManager && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={() => setShowManager(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* En-tête */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <div className="bg-blue-100 p-2 rounded-xl">
                    <Database className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      Gestionnaire de Cache
                    </h3>
                    <p className="text-sm text-gray-600">
                      Gérez le stockage et les performances de l'application
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setShowManager(false)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Informations de stockage */}
              {storageInfo && (
                <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-xl border border-blue-200 mb-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <HardDrive className="h-6 w-6 text-blue-600" />
                    <h4 className="text-lg font-semibold text-gray-900">
                      Utilisation du Stockage
                    </h4>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-600">
                        {formatBytes(storageInfo.usage)}
                      </div>
                      <div className="text-sm text-gray-600">Utilisé</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-purple-600">
                        {formatBytes(storageInfo.quota)}
                      </div>
                      <div className="text-sm text-gray-600">Disponible</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-gray-600">
                        {getUsagePercentage()}%
                      </div>
                      <div className="text-sm text-gray-600">Utilisation</div>
                    </div>
                  </div>

                  {/* Barre de progression */}
                  <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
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
              )}

              {/* Informations du Service Worker */}
              {swInfo && (
                <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 mb-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <Zap className="h-6 w-6 text-green-600" />
                    <h4 className="text-lg font-semibold text-gray-900">
                      Service Worker
                    </h4>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span className="text-sm text-gray-600">
                          Scope: {swInfo.scope}
                        </span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span className="text-sm text-gray-600">
                          État: {swInfo.active ? 'Actif' : 'Inactif'}
                        </span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span className="text-sm text-gray-600">
                          Mise à jour: {swInfo.waiting ? 'Disponible' : 'À jour'}
                        </span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span className="text-sm text-gray-600">
                          Cache: {swInfo.updateViaCache}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <motion.button
                  onClick={handleClearCache}
                  disabled={isClearing}
                  className="bg-red-500 text-white py-3 px-4 rounded-xl font-semibold hover:bg-red-600 transition-colors flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {isClearing ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                      <span>Nettoyage...</span>
                    </>
                  ) : (
                    <>
                      <Trash2 className="h-4 w-4" />
                      <span>Nettoyer le Cache</span>
                    </>
                  )}
                </motion.button>

                <motion.button
                  onClick={handleRefresh}
                  disabled={isRefreshing}
                  className="bg-blue-500 text-white py-3 px-4 rounded-xl font-semibold hover:bg-blue-600 transition-colors flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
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
                      <span>Actualiser</span>
                    </>
                  )}
                </motion.button>
              </div>

              {/* Informations sur le cache */}
              <div className="bg-blue-50 p-4 rounded-xl border border-blue-200">
                <div className="flex items-start space-x-3">
                  <Info className="h-5 w-5 text-blue-600 mt-0.5" />
                  <div>
                    <p className="font-medium text-blue-800 text-sm">À propos du cache</p>
                    <p className="text-xs text-blue-600 mt-1">
                      Le cache améliore les performances et permet l'utilisation hors ligne. 
                      Le nettoyage libère de l'espace mais peut ralentir temporairement l'application.
                    </p>
                  </div>
                </div>
              </div>

              {/* Conseils d'optimisation */}
              <div className="mt-6 p-4 bg-green-50 rounded-xl border border-green-200">
                <div className="flex items-start space-x-3">
                  <Shield className="h-5 w-5 text-green-600 mt-0.5" />
                  <div>
                    <p className="font-medium text-green-800 text-sm">Conseils d'optimisation</p>
                    <ul className="text-xs text-green-600 mt-1 space-y-1">
                      <li>• Gardez au moins 100 MB d'espace libre pour de meilleures performances</li>
                      <li>• Nettoyez le cache uniquement si nécessaire</li>
                      <li>• L'application se synchronise automatiquement en arrière-plan</li>
                      <li>• Les livres téléchargés restent disponibles hors ligne</li>
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default CacheManager;

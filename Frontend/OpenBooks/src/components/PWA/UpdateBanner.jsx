import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RefreshCw, X } from 'lucide-react';
import { usePWA } from '../../contexts/PWAContext';

const UpdateBanner = () => {
  const { isUpdateAvailable, updateApp } = usePWA();
  const [dismissed, setDismissed] = useState(false);

  if (!isUpdateAvailable || dismissed) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 80, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
        className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 w-[95%] sm:w-auto"
      >
        <div className="flex items-center gap-3 bg-gray-900 text-white rounded-xl shadow-2xl px-4 py-3 sm:px-5 sm:py-3.5">
          <div className="hidden sm:flex items-center justify-center w-8 h-8 rounded-full bg-primary-600/20">
            <RefreshCw className="w-4 h-4 text-primary-300" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium">Nouvelle version disponible</p>
            <p className="text-xs text-gray-300 hidden sm:block">Mettez à jour pour profiter des dernières améliorations.</p>
          </div>
          <button
            onClick={updateApp}
            className="inline-flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white text-sm font-medium px-3 py-2 rounded-lg transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
            Mettre à jour
          </button>
          <button
            onClick={() => setDismissed(true)}
            aria-label="Fermer la bannière de mise à jour"
            className="ml-1 text-gray-300 hover:text-white p-1 rounded-lg"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default UpdateBanner;



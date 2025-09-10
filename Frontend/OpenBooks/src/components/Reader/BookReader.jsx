import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowLeft } from 'lucide-react';
import { useReader } from '../../contexts/ReaderContext';
import PDFReader from './PDFReader';
import ReaderControls from './ReaderControls';
import ReaderSidebar from './ReaderSidebar';
import { useAuth } from '../../contexts/AuthContext';
import toast from 'react-hot-toast';

const BookReader = () => {
  const {
    currentBook,
    isFullscreen,
    closeBook,
    showSidebar
  } = useReader();
  const { user } = useAuth();

  // Gérer les raccourcis clavier
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key === 'Escape' && isFullscreen) {
        // toggleFullscreen sera géré par ReaderControls
      }
    };

    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, [isFullscreen]);

  // Empêcher le défilement du body en mode plein écran
  useEffect(() => {
    if (isFullscreen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isFullscreen]);

  // Anti-piratage renforcé
  useEffect(() => {
    // Empêcher la capture d'écran
    const preventScreenshot = (e) => {
      if (e.key === 'PrintScreen' || (e.ctrlKey && e.shiftKey && e.key === 'I')) {
        e.preventDefault();
        toast.error('La capture d\'écran n\'est pas autorisée pour protéger le contenu.');
        return false;
      }
    };

    // Empêcher l'impression
    const preventPrint = () => {
      toast.error('L\'impression n\'est pas autorisée pour protéger le contenu.');
      return false;
    };

    // Empêcher le clic droit
    const preventContextMenu = (e) => {
      e.preventDefault();
      toast.error('Le menu contextuel est désactivé pour protéger le contenu.');
      return false;
    };

    // Empêcher la sélection de texte
    const preventSelection = (e) => {
      if (e.target.closest('.reader-content')) {
        e.preventDefault();
        return false;
      }
    };

    // Empêcher le glisser-déposer
    const preventDrag = (e) => {
      e.preventDefault();
      return false;
    };

    // Empêcher la copie
    const preventCopy = (e) => {
      if (e.target.closest('.reader-content')) {
        e.preventDefault();
        toast.error('La copie n\'est pas autorisée pour protéger le contenu.');
        return false;
      }
    };

    // Empêcher les raccourcis clavier de copie
    const preventCopyShortcuts = (e) => {
      if (e.target.closest('.reader-content')) {
        if ((e.ctrlKey || e.metaKey) && (e.key === 'c' || e.key === 'C')) {
          e.preventDefault();
          toast.error('La copie n\'est pas autorisée pour protéger le contenu.');
          return false;
        }
      }
    };

    // Empêcher la sauvegarde de page
    const preventSave = (e) => {
      if ((e.ctrlKey || e.metaKey) && (e.key === 's' || e.key === 'S')) {
        e.preventDefault();
        toast.error('La sauvegarde n\'est pas autorisée pour protéger le contenu.');
        return false;
      }
    };

    // Empêcher l'inspection des éléments
    const preventInspect = (e) => {
      if (e.key === 'F12' || ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'I')) {
        e.preventDefault();
        toast.error('L\'inspection des éléments n\'est pas autorisée.');
        return false;
      }
    };

    // Ajouter les écouteurs d'événements
    document.addEventListener('keydown', preventScreenshot);
    document.addEventListener('keydown', preventCopyShortcuts);
    document.addEventListener('keydown', preventSave);
    document.addEventListener('keydown', preventInspect);
    document.addEventListener('beforeprint', preventPrint);
    document.addEventListener('contextmenu', preventContextMenu);
    document.addEventListener('selectstart', preventSelection);
    document.addEventListener('dragstart', preventDrag);
    document.addEventListener('copy', preventCopy);

    // Empêcher la sélection de texte via CSS
    document.body.style.userSelect = 'none';
    document.body.style.webkitUserSelect = 'none';
    document.body.style.mozUserSelect = 'none';
    document.body.style.msUserSelect = 'none';

    return () => {
      // Nettoyer les écouteurs d'événements
      document.removeEventListener('keydown', preventScreenshot);
      document.removeEventListener('keydown', preventCopyShortcuts);
      document.removeEventListener('keydown', preventSave);
      document.removeEventListener('keydown', preventInspect);
      document.removeEventListener('beforeprint', preventPrint);
      document.removeEventListener('contextmenu', preventContextMenu);
      document.removeEventListener('selectstart', preventSelection);
      document.removeEventListener('dragstart', preventDrag);
      document.removeEventListener('copy', preventCopy);

      // Restaurer la sélection de texte
      document.body.style.userSelect = '';
      document.body.style.webkitUserSelect = '';
      document.body.style.mozUserSelect = '';
      document.body.style.msUserSelect = '';
    };
  }, []);

  if (!currentBook) {
    return null;
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className={`fixed inset-0 z-50 bg-white ${
          isFullscreen ? 'z-50' : 'z-40'
        }`}
      >
        {/* En-tête de navigation */}
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between"
        >
          <div className="flex items-center space-x-3">
            <motion.button
              onClick={closeBook}
              className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              title="Fermer le lecteur"
            >
              <ArrowLeft className="h-5 w-5" />
            </motion.button>
            
            <div>
              <h1 className="text-lg font-semibold text-gray-900">
                Lecteur de livres
              </h1>
              <p className="text-sm text-gray-600">
                {currentBook.title} • {currentBook.author}
              </p>
            </div>
          </div>

          <motion.button
            onClick={closeBook}
            className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            title="Fermer"
          >
            <X className="h-5 w-5" />
          </motion.button>
        </motion.div>

        {/* Contenu principal */}
        <div className="flex h-[calc(100vh-80px)]">
          {/* Zone de lecture */}
          <div className={`relative flex-1 transition-all duration-300 reader-content ${showSidebar ? 'mr-80' : ''}`}>
            <PDFReader />
            {/* Watermark overlay anti-piratage */}
            {currentBook && (
              <div className="pointer-events-none select-none absolute inset-0">
                <div className="absolute inset-0 opacity-5" style={{
                  backgroundImage: 'repeating-linear-gradient(45deg, rgba(0,0,0,0.7) 0, rgba(0,0,0,0.7) 1px, transparent 1px, transparent 120px)'
                }} />
                <div className="absolute inset-0 grid place-items-center text-gray-800 opacity-10" style={{ transform: 'rotate(-20deg)' }}>
                  <div className="text-center space-y-1">
                    <div>{user?.email || 'user@example.com'}</div>
                    <div>{new Date().toLocaleString()}</div>
                    <div>OpenBooks • Watermark</div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <ReaderSidebar />
        </div>

        {/* Contrôles de lecture */}
        <ReaderControls />

        {/* Overlay pour le mode plein écran */}
        {isFullscreen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 bg-black/5 pointer-events-none"
          />
        )}
      </motion.div>
    </AnimatePresence>
  );
};

export default BookReader;

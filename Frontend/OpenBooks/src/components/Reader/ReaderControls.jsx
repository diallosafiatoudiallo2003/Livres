import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronLeft, 
  ChevronRight, 
  ZoomIn, 
  ZoomOut, 
  RotateCcw,
  Maximize, 
  Minimize,
  Bookmark,
  BookmarkCheck,
  Menu,
  X,
  Settings,
  Download,
  Share2,
  Eye,
  EyeOff
} from 'lucide-react';
import { useReader } from '../../contexts/ReaderContext';

const ReaderControls = () => {
  const {
    currentPage,
    totalPages,
    zoom,
    isFullscreen,
    showSidebar,
    currentBook,
    nextPage,
    previousPage,
    zoomIn,
    zoomOut,
    resetZoom,
    toggleFullscreen,
    toggleSidebar,
    changeSidebarTab,
    addBookmark,
    getBookmarksForPage,
    getProgressPercentage,
    getEstimatedReadingTime
  } = useReader();

  const [showBookmarkModal, setShowBookmarkModal] = useState(false);
  const [bookmarkTitle, setBookmarkTitle] = useState('');
  const [bookmarkNote, setBookmarkNote] = useState('');

  const currentPageBookmarks = getBookmarksForPage(currentPage);
  const hasBookmark = currentPageBookmarks.length > 0;

  const handleAddBookmark = async () => {
    if (bookmarkTitle.trim()) {
      await addBookmark(currentPage, bookmarkTitle.trim(), bookmarkNote.trim());
      setBookmarkTitle('');
      setBookmarkNote('');
      setShowBookmarkModal(false);
    }
  };

  const handleKeyPress = (e) => {
    switch (e.key) {
      case 'ArrowLeft':
        previousPage();
        break;
      case 'ArrowRight':
        nextPage();
        break;
      case 'Escape':
        if (isFullscreen) toggleFullscreen();
        break;
      case ' ':
        e.preventDefault();
        nextPage();
        break;
      default:
        break;
    }
  };

  // Ajouter les écouteurs de clavier
  useState(() => {
    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  });

  if (!currentBook) return null;

  return (
    <>
      {/* Barre de contrôles principale */}
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        className={`fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-sm border-t border-gray-200 shadow-lg z-40 ${
          isFullscreen ? 'md:bottom-4 md:left-4 md:right-4 md:rounded-xl' : ''
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            {/* Navigation des pages */}
            <div className="flex items-center space-x-4">
              <motion.button
                onClick={previousPage}
                disabled={currentPage <= 1}
                className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <ChevronLeft className="h-5 w-5" />
              </motion.button>

              <div className="flex items-center space-x-2">
                <input
                  type="number"
                  value={currentPage}
                  onChange={(e) => {
                    const page = parseInt(e.target.value);
                    if (page >= 1 && page <= totalPages) {
                      // goToPage sera implémenté dans le contexte
                    }
                  }}
                  className="w-16 px-2 py-1 text-center border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  min="1"
                  max={totalPages}
                />
                <span className="text-sm text-gray-600">/ {totalPages}</span>
              </div>

              <motion.button
                onClick={nextPage}
                disabled={currentPage >= totalPages}
                className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <ChevronRight className="h-5 w-5" />
              </motion.button>
            </div>

            {/* Contrôles centraux */}
            <div className="flex items-center space-x-2">
              {/* Zoom */}
              <div className="flex items-center space-x-1 bg-gray-100 rounded-lg p-1">
                <motion.button
                  onClick={zoomOut}
                  className="p-1.5 rounded-md hover:bg-gray-200 transition-colors"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <ZoomOut className="h-4 w-4" />
                </motion.button>
                
                <span className="px-2 py-1 text-sm font-medium min-w-[3rem] text-center">
                  {zoom}%
                </span>
                
                <motion.button
                  onClick={zoomIn}
                  className="p-1.5 rounded-md hover:bg-gray-200 transition-colors"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <ZoomIn className="h-4 w-4" />
                </motion.button>
              </div>

              {/* Reset zoom */}
              <motion.button
                onClick={resetZoom}
                className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                title="Réinitialiser le zoom"
              >
                <RotateCcw className="h-4 w-4" />
              </motion.button>

              {/* Marque-page */}
              <motion.button
                onClick={() => setShowBookmarkModal(true)}
                className={`p-2 rounded-lg transition-colors ${
                  hasBookmark 
                    ? 'bg-yellow-100 text-yellow-600 hover:bg-yellow-200' 
                    : 'bg-gray-100 hover:bg-gray-200'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                title="Ajouter un marque-page"
              >
                {hasBookmark ? (
                  <BookmarkCheck className="h-4 w-4" />
                ) : (
                  <Bookmark className="h-4 w-4" />
                )}
              </motion.button>
            </div>

            {/* Contrôles de droite */}
            <div className="flex items-center space-x-2">
              {/* Sidebar */}
              <motion.button
                onClick={toggleSidebar}
                className={`p-2 rounded-lg transition-colors ${
                  showSidebar 
                    ? 'bg-primary-100 text-primary-600' 
                    : 'bg-gray-100 hover:bg-gray-200'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                title="Ouvrir le panneau latéral"
              >
                <Menu className="h-4 w-4" />
              </motion.button>

              {/* Plein écran */}
              <motion.button
                onClick={toggleFullscreen}
                className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                title={isFullscreen ? 'Quitter le plein écran' : 'Plein écran'}
              >
                {isFullscreen ? (
                  <Minimize className="h-4 w-4" />
                ) : (
                  <Maximize className="h-4 w-4" />
                )}
              </motion.button>
            </div>
          </div>

          {/* Barre de progression */}
          <div className="mt-3">
            <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
              <span>Progression: {getProgressPercentage()}%</span>
              <span>Temps restant: {getEstimatedReadingTime()}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <motion.div
                className="bg-primary-600 h-2 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${getProgressPercentage()}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Modal d'ajout de marque-page */}
      <AnimatePresence>
        {showBookmarkModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={() => setShowBookmarkModal(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-xl p-6 w-full max-w-md"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">
                  Ajouter un marque-page
                </h3>
                <button
                  onClick={() => setShowBookmarkModal(false)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Titre du marque-page
                  </label>
                  <input
                    type="text"
                    value={bookmarkTitle}
                    onChange={(e) => setBookmarkTitle(e.target.value)}
                    placeholder={`Page ${currentPage}`}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    autoFocus
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Note (optionnelle)
                  </label>
                  <textarea
                    value={bookmarkNote}
                    onChange={(e) => setBookmarkNote(e.target.value)}
                    placeholder="Ajoutez une note..."
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end space-x-3 mt-6">
                <button
                  onClick={() => setShowBookmarkModal(false)}
                  className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Annuler
                </button>
                <motion.button
                  onClick={handleAddBookmark}
                  className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Ajouter
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ReaderControls;

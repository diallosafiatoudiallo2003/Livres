import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Bookmark, 
  MessageSquare, 
  List, 
  X, 
  Trash2, 
  Edit3,
  Calendar,
  MapPin,
  Search,
  Filter
} from 'lucide-react';
import { useReader } from '../../contexts/ReaderContext';

const ReaderSidebar = () => {
  const {
    showSidebar,
    sidebarTab,
    changeSidebarTab,
    bookmarks,
    annotations,
    currentPage,
    goToPage,
    removeBookmark,
    removeAnnotation
  } = useReader();

  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('all');

  const tabs = [
    { id: 'bookmarks', label: 'Marque-pages', icon: Bookmark },
    { id: 'annotations', label: 'Annotations', icon: MessageSquare },
    { id: 'toc', label: 'Table des matières', icon: List }
  ];

  // Filtrer les marque-pages
  const filteredBookmarks = bookmarks.filter(bookmark => {
    const matchesSearch = bookmark.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         bookmark.note.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  // Filtrer les annotations
  const filteredAnnotations = annotations.filter(annotation => {
    const matchesSearch = annotation.text.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = filterType === 'all' || annotation.type === filterType;
    return matchesSearch && matchesType;
  });

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const renderBookmarks = () => (
    <div className="space-y-4">
      {filteredBookmarks.length > 0 ? (
        filteredBookmarks.map((bookmark) => (
          <motion.div
            key={bookmark.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer group"
            onClick={() => goToPage(bookmark.page)}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-2">
                  <MapPin className="h-4 w-4 text-yellow-600 flex-shrink-0" />
                  <span className="text-sm font-medium text-gray-900 truncate">
                    {bookmark.title}
                  </span>
                </div>
                
                {bookmark.note && (
                  <p className="text-sm text-gray-600 mb-2 line-clamp-2">
                    {bookmark.note}
                  </p>
                )}
                
                <div className="flex items-center space-x-4 text-xs text-gray-500">
                  <span>Page {bookmark.page}</span>
                  <span className="flex items-center space-x-1">
                    <Calendar className="h-3 w-3" />
                    <span>{formatDate(bookmark.createdAt)}</span>
                  </span>
                </div>
              </div>
              
              <motion.button
                onClick={(e) => {
                  e.stopPropagation();
                  removeBookmark(bookmark.id);
                }}
                className="opacity-0 group-hover:opacity-100 p-1 text-red-600 hover:bg-red-100 rounded transition-all"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Trash2 className="h-4 w-4" />
              </motion.button>
            </div>
          </motion.div>
        ))
      ) : (
        <div className="text-center py-8">
          <Bookmark className="h-12 w-12 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 text-sm">
            {searchQuery ? 'Aucun marque-page trouvé' : 'Aucun marque-page'}
          </p>
        </div>
      )}
    </div>
  );

  const renderAnnotations = () => (
    <div className="space-y-4">
      {filteredAnnotations.length > 0 ? (
        filteredAnnotations.map((annotation) => (
          <motion.div
            key={annotation.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer group"
            onClick={() => goToPage(annotation.page)}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-2">
                  <div 
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: annotation.color }}
                  />
                  <span className="text-sm font-medium text-gray-900 capitalize">
                    {annotation.type}
                  </span>
                </div>
                
                <p className="text-sm text-gray-600 mb-2">
                  {annotation.text}
                </p>
                
                <div className="flex items-center space-x-4 text-xs text-gray-500">
                  <span>Page {annotation.page}</span>
                  <span className="flex items-center space-x-1">
                    <Calendar className="h-3 w-3" />
                    <span>{formatDate(annotation.createdAt)}</span>
                  </span>
                </div>
              </div>
              
              <motion.button
                onClick={(e) => {
                  e.stopPropagation();
                  removeAnnotation(annotation.id);
                }}
                className="opacity-0 group-hover:opacity-100 p-1 text-red-600 hover:bg-red-100 rounded transition-all"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Trash2 className="h-4 w-4" />
              </motion.button>
            </div>
          </motion.div>
        ))
      ) : (
        <div className="text-center py-8">
          <MessageSquare className="h-12 w-12 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 text-sm">
            {searchQuery ? 'Aucune annotation trouvée' : 'Aucune annotation'}
          </p>
        </div>
      )}
    </div>
  );

  const renderTableOfContents = () => (
    <div className="space-y-4">
      {/* Table des matières simulée */}
      {[
        { title: 'Introduction', page: 1 },
        { title: 'Chapitre 1: Les bases', page: 15 },
        { title: 'Chapitre 2: Développement', page: 42 },
        { title: 'Chapitre 3: Applications', page: 78 },
        { title: 'Conclusion', page: 120 }
      ].map((chapter, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.05 }}
          className={`p-3 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer ${
            chapter.page === currentPage ? 'bg-primary-50 border border-primary-200' : ''
          }`}
          onClick={() => goToPage(chapter.page)}
        >
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-900">
              {chapter.title}
            </span>
            <span className="text-xs text-gray-500">
              Page {chapter.page}
            </span>
          </div>
        </motion.div>
      ))}
    </div>
  );

  const renderContent = () => {
    switch (sidebarTab) {
      case 'bookmarks':
        return renderBookmarks();
      case 'annotations':
        return renderAnnotations();
      case 'toc':
        return renderTableOfContents();
      default:
        return renderBookmarks();
    }
  };

  if (!showSidebar) return null;

  return (
    <motion.div
      initial={{ x: 400, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: 400, opacity: 0 }}
      className="fixed right-0 top-0 h-full w-80 bg-white border-l border-gray-200 shadow-xl z-30 flex flex-col"
    >
      {/* En-tête */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">
            Panneau de lecture
          </h3>
          <button
            onClick={() => changeSidebarTab('bookmarks')}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Onglets */}
        <div className="flex space-x-1 bg-gray-100 rounded-lg p-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => changeSidebarTab(tab.id)}
                className={`flex-1 flex items-center justify-center space-x-2 py-2 px-3 rounded-md text-sm font-medium transition-colors ${
                  sidebarTab === tab.id
                    ? 'bg-white text-primary-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Recherche et filtres */}
      <div className="p-4 border-b border-gray-200">
        <div className="relative mb-3">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Rechercher..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>

        {sidebarTab === 'annotations' && (
          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-gray-400" />
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="flex-1 text-sm border border-gray-300 rounded-lg px-3 py-1 focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="all">Tous les types</option>
              <option value="highlight">Surlignage</option>
              <option value="note">Note</option>
              <option value="comment">Commentaire</option>
            </select>
          </div>
        )}
      </div>

      {/* Contenu */}
      <div className="flex-1 overflow-y-auto p-4">
        {renderContent()}
      </div>

      {/* Pied de page */}
      <div className="p-4 border-t border-gray-200 bg-gray-50">
        <div className="text-xs text-gray-500 text-center">
          {sidebarTab === 'bookmarks' && `${bookmarks.length} marque-page${bookmarks.length > 1 ? 's' : ''}`}
          {sidebarTab === 'annotations' && `${annotations.length} annotation${annotations.length > 1 ? 's' : ''}`}
          {sidebarTab === 'toc' && 'Table des matières'}
        </div>
      </div>
    </motion.div>
  );
};

export default ReaderSidebar;

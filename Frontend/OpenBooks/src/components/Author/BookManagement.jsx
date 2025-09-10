import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, 
  Search, 
  Filter, 
  MoreVertical, 
  Edit, 
  Trash2, 
  Eye, 
  EyeOff,
  TrendingUp,
  Star,
  Calendar,
  DollarSign,
  BookOpen
} from 'lucide-react';
import { useAuthor } from '../../contexts/AuthorContext';
import BookUploadModal from './BookUploadModal';

const BookManagement = () => {
  const { 
    authorBooks, 
    deleteBook, 
    toggleBookStatus, 
    formatCurrency, 
    formatNumber 
  } = useAuthor();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortBy, setSortBy] = useState('createdAt');
  const [sortOrder, setSortOrder] = useState('desc');
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [selectedBook, setSelectedBook] = useState(null);

  // Filtrer et trier les livres
  const filteredBooks = authorBooks
    .filter(book => {
      const matchesSearch = book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           book.author.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === 'all' || book.status === statusFilter;
      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      let aValue = a[sortBy];
      let bValue = b[sortBy];
      
      if (sortBy === 'createdAt' || sortBy === 'updatedAt') {
        aValue = new Date(aValue);
        bValue = new Date(bValue);
      }
      
      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

  const handleDeleteBook = async (bookId) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce livre ?')) {
      try {
        await deleteBook(bookId);
      } catch (error) {
        console.error('Erreur lors de la suppression:', error);
      }
    }
  };

  const handleToggleStatus = async (bookId, currentStatus) => {
    const newStatus = currentStatus === 'published' ? 'draft' : 'published';
    try {
      await toggleBookStatus(bookId, newStatus);
    } catch (error) {
      console.error('Erreur lors du changement de statut:', error);
    }
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      published: {
        label: 'Publié',
        className: 'bg-green-100 text-green-800',
        icon: Eye
      },
      draft: {
        label: 'Brouillon',
        className: 'bg-yellow-100 text-yellow-800',
        icon: EyeOff
      },
      pending: {
        label: 'En attente',
        className: 'bg-blue-100 text-blue-800',
        icon: Calendar
      }
    };

    const config = statusConfig[status] || statusConfig.draft;
    const Icon = config.icon;

    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.className}`}>
        <Icon className="h-3 w-3 mr-1" />
        {config.label}
      </span>
    );
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200">
      {/* En-tête */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-1">
              Gestion des Livres
            </h3>
            <p className="text-sm text-gray-600">
              Gérez vos livres publiés et brouillons
            </p>
          </div>
          
          <motion.button
            onClick={() => setShowUploadModal(true)}
            className="mt-4 sm:mt-0 flex items-center space-x-2 bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Plus className="h-4 w-4" />
            <span>Nouveau Livre</span>
          </motion.button>
        </div>

        {/* Filtres et recherche */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div className="sm:col-span-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Rechercher un livre..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
          </div>

          <div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="all">Tous les statuts</option>
              <option value="published">Publiés</option>
              <option value="draft">Brouillons</option>
              <option value="pending">En attente</option>
            </select>
          </div>

          <div>
            <select
              value={`${sortBy}-${sortOrder}`}
              onChange={(e) => {
                const [field, order] = e.target.value.split('-');
                setSortBy(field);
                setSortOrder(order);
              }}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="createdAt-desc">Plus récent</option>
              <option value="createdAt-asc">Plus ancien</option>
              <option value="title-asc">Titre A-Z</option>
              <option value="title-desc">Titre Z-A</option>
              <option value="sales-desc">Ventes décroissantes</option>
              <option value="sales-asc">Ventes croissantes</option>
              <option value="rating-desc">Note décroissante</option>
              <option value="rating-asc">Note croissante</option>
            </select>
          </div>
        </div>
      </div>

      {/* Liste des livres */}
      <div className="divide-y divide-gray-200">
        <AnimatePresence>
          {filteredBooks.map((book, index) => (
            <motion.div
              key={book.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ delay: index * 0.05 }}
              className="p-6 hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-start space-x-4">
                {/* Couverture du livre */}
                <div className="flex-shrink-0">
                  <div className="w-16 h-20 bg-gray-200 rounded-lg overflow-hidden">
                    {book.cover ? (
                      <img
                        src={book.cover}
                        alt={book.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <BookOpen className="h-8 w-8 text-gray-400" />
                      </div>
                    )}
                  </div>
                </div>

                {/* Informations du livre */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h4 className="text-lg font-semibold text-gray-900 truncate">
                          {book.title}
                        </h4>
                        {getStatusBadge(book.status)}
                      </div>
                      
                      <p className="text-sm text-gray-600 mb-3">
                        par {book.author}
                      </p>

                      {/* Statistiques */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
                        <div className="flex items-center space-x-1">
                          <TrendingUp className="h-4 w-4 text-green-600" />
                          <span className="text-gray-600">
                            {formatNumber(book.sales)} ventes
                          </span>
                        </div>
                        
                        <div className="flex items-center space-x-1">
                          <DollarSign className="h-4 w-4 text-purple-600" />
                          <span className="text-gray-600">
                            {formatCurrency(book.revenue)}
                          </span>
                        </div>
                        
                        <div className="flex items-center space-x-1">
                          <Star className="h-4 w-4 text-yellow-600" />
                          <span className="text-gray-600">
                            {book.rating > 0 ? book.rating.toFixed(1) : 'N/A'}
                          </span>
                        </div>
                        
                        <div className="flex items-center space-x-1">
                          <Calendar className="h-4 w-4 text-blue-600" />
                          <span className="text-gray-600">
                            {new Date(book.createdAt).toLocaleDateString('fr-FR')}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center space-x-2 ml-4">
                      <motion.button
                        onClick={() => handleToggleStatus(book.id, book.status)}
                        className={`p-2 rounded-lg transition-colors ${
                          book.status === 'published'
                            ? 'text-yellow-600 hover:bg-yellow-100'
                            : 'text-green-600 hover:bg-green-100'
                        }`}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        title={book.status === 'published' ? 'Retirer de la vente' : 'Publier'}
                      >
                        {book.status === 'published' ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </motion.button>

                      <motion.button
                        onClick={() => setSelectedBook(book)}
                        className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        title="Modifier"
                      >
                        <Edit className="h-4 w-4" />
                      </motion.button>

                      <motion.button
                        onClick={() => handleDeleteBook(book.id)}
                        className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        title="Supprimer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </motion.button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {filteredBooks.length === 0 && (
          <div className="p-12 text-center">
            <BookOpen className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              {searchQuery || statusFilter !== 'all' 
                ? 'Aucun livre trouvé'
                : 'Aucun livre pour le moment'
              }
            </h3>
            <p className="text-gray-600 mb-6">
              {searchQuery || statusFilter !== 'all'
                ? 'Essayez de modifier vos critères de recherche.'
                : 'Commencez par uploader votre premier livre.'
              }
            </p>
            {(!searchQuery && statusFilter === 'all') && (
              <motion.button
                onClick={() => setShowUploadModal(true)}
                className="bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Uploader un livre
              </motion.button>
            )}
          </div>
        )}
      </div>

      {/* Modales */}
      <AnimatePresence>
        {showUploadModal && (
          <BookUploadModal
            isOpen={showUploadModal}
            onClose={() => setShowUploadModal(false)}
            book={null}
          />
        )}
        
        {selectedBook && (
          <BookUploadModal
            isOpen={!!selectedBook}
            onClose={() => setSelectedBook(null)}
            book={selectedBook}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default BookManagement;

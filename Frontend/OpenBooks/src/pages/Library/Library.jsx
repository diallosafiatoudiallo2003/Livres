import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useBooks } from '../../contexts/BookContext';
import { 
  BookOpen, 
  Search, 
  Filter, 
  Grid, 
  List, 
  Download,
  Eye,
  Calendar,
  Star,
  Clock,
  TrendingUp,
  Bookmark,
  Play,
  History,
  SortAsc,
  SortDesc
} from 'lucide-react';
import BookCard from '../../components/Books/BookCard';

const Library = () => {
  const { userLibrary, fetchUserLibrary } = useBooks();
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterDate, setFilterDate] = useState('all');
  const [sortBy, setSortBy] = useState('recent');
  const [sortOrder, setSortOrder] = useState('desc');
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    loadLibrary();
  }, []);

  const loadLibrary = async () => {
    setLoading(true);
    try {
      await fetchUserLibrary();
    } catch (error) {
      console.error('Erreur lors du chargement de la bibliothèque:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredBooks = userLibrary.filter(purchase => {
    const book = purchase.book;
    const matchesSearch = book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         book.author.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = !filterCategory || book.category === filterCategory;
    const matchesStatus = filterStatus === 'all' || 
                         (filterStatus === 'reading' && purchase.lastReadAt) ||
                         (filterStatus === 'completed' && purchase.completed) ||
                         (filterStatus === 'notStarted' && !purchase.lastReadAt);
    const matchesDate = filterDate === 'all' || 
                       (filterDate === 'recent' && isRecentPurchase(purchase.purchaseDate)) ||
                       (filterDate === 'month' && isThisMonth(purchase.purchaseDate)) ||
                       (filterDate === 'year' && isThisYear(purchase.purchaseDate));
    
    return matchesSearch && matchesCategory && matchesStatus && matchesDate;
  });

  // Fonctions de filtrage par date
  const isRecentPurchase = (date) => {
    const purchaseDate = new Date(date);
    const now = new Date();
    const diffTime = Math.abs(now - purchaseDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays <= 30;
  };

  const isThisMonth = (date) => {
    const purchaseDate = new Date(date);
    const now = new Date();
    return purchaseDate.getMonth() === now.getMonth() && 
           purchaseDate.getFullYear() === now.getFullYear();
  };

  const isThisYear = (date) => {
    const purchaseDate = new Date(date);
    const now = new Date();
    return purchaseDate.getFullYear() === now.getFullYear();
  };

  // Tri des livres
  const sortedBooks = [...filteredBooks].sort((a, b) => {
    let aValue, bValue;
    
    switch (sortBy) {
      case 'title':
        aValue = a.book.title.toLowerCase();
        bValue = b.book.title.toLowerCase();
        break;
      case 'author':
        aValue = a.book.author.toLowerCase();
        bValue = b.book.author.toLowerCase();
        break;
      case 'rating':
        aValue = a.book.rating || 0;
        bValue = b.book.rating || 0;
        break;
      case 'price':
        aValue = a.purchasePrice;
        bValue = b.purchasePrice;
        break;
      case 'recent':
      default:
        aValue = new Date(a.purchaseDate);
        bValue = new Date(b.purchaseDate);
        break;
    }
    
    if (sortOrder === 'asc') {
      return aValue > bValue ? 1 : -1;
    } else {
      return aValue < bValue ? 1 : -1;
    }
  });

  const categories = [...new Set(userLibrary.map(p => p.book.category).filter(Boolean))];

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'XOF'
    }).format(price);
  };

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Star
          key={i}
          className={`h-4 w-4 ${i <= rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
        />
      );
    }
    return stars;
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* En-tête */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center space-x-3 mb-4">
            <div className="bg-primary-100 p-3 rounded-full">
              <BookOpen className="h-8 w-8 text-primary-600" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Ma Bibliothèque</h1>
              <p className="text-gray-600">
                {userLibrary.length} livre(s) dans votre collection
              </p>
            </div>
          </div>

          {/* Statistiques */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="flex items-center">
                <BookOpen className="h-8 w-8 text-primary-600 mr-3" />
                <div>
                  <p className="text-sm text-gray-600">Total des livres</p>
                  <p className="text-2xl font-bold text-gray-900">{userLibrary.length}</p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="flex items-center">
                <Eye className="h-8 w-8 text-green-600 mr-3" />
                <div>
                  <p className="text-sm text-gray-600">Lus récemment</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {userLibrary.filter(p => p.lastReadAt).length}
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="flex items-center">
                <Download className="h-8 w-8 text-blue-600 mr-3" />
                <div>
                  <p className="text-sm text-gray-600">Téléchargés</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {userLibrary.filter(p => p.downloaded).length}
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="flex items-center">
                <Star className="h-8 w-8 text-yellow-600 mr-3" />
                <div>
                  <p className="text-sm text-gray-600">Avis donnés</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {userLibrary.filter(p => p.reviewed).length}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Section "Reprendre la lecture" */}
          {userLibrary.filter(p => p.lastReadAt).length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
              className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-6 mb-6"
            >
              <div className="flex items-center space-x-3 mb-4">
                <div className="bg-blue-100 p-2 rounded-full">
                  <Play className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-blue-900">Reprendre la lecture</h2>
                  <p className="text-blue-700">Continuez où vous vous êtes arrêtés</p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {userLibrary
                  .filter(p => p.lastReadAt)
                  .sort((a, b) => new Date(b.lastReadAt) - new Date(a.lastReadAt))
                  .slice(0, 3)
                  .map(purchase => {
                    const book = purchase.book;
                    const lastRead = new Date(purchase.lastReadAt);
                    const daysAgo = Math.floor((new Date() - lastRead) / (1000 * 60 * 60 * 24));
                    
                    return (
                      <motion.div
                        key={purchase.id}
                        whileHover={{ scale: 1.02 }}
                        className="bg-white rounded-lg p-4 shadow-sm border border-blue-200"
                      >
                        <div className="flex items-center space-x-3">
                          <img
                            src={book.coverImage || '/placeholder-book.jpg'}
                            alt={book.title}
                            className="w-12 h-16 object-cover rounded"
                            onError={(e) => {
                              e.target.src = '/placeholder-book.jpg';
                            }}
                          />
                          <div className="flex-1 min-w-0">
                            <h3 className="font-semibold text-gray-900 truncate">{book.title}</h3>
                            <p className="text-sm text-gray-600 truncate">par {book.author}</p>
                            <div className="flex items-center space-x-2 mt-2">
                              <Clock className="h-4 w-4 text-blue-500" />
                              <span className="text-sm text-blue-600">
                                {daysAgo === 0 ? 'Aujourd\'hui' : 
                                 daysAgo === 1 ? 'Hier' : 
                                 `Il y a ${daysAgo} jours`}
                              </span>
                            </div>
                          </div>
                          <Link
                            to={`/reader?book=${book.id}`}
                            className="bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700 transition-colors"
                          >
                            <Play className="h-4 w-4" />
                          </Link>
                        </div>
                      </motion.div>
                    );
                  })}
              </div>
            </motion.div>
          )}

          {/* Barre de recherche et filtres */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Rechercher dans votre bibliothèque..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value="">Toutes les catégories</option>
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded ${viewMode === 'grid' ? 'bg-primary-100 text-primary-600' : 'text-gray-400 hover:text-gray-600'}`}
                >
                  <Grid className="h-5 w-5" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded ${viewMode === 'list' ? 'bg-primary-100 text-primary-600' : 'text-gray-400 hover:text-gray-600'}`}
                >
                  <List className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Liste des livres */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          {sortedBooks.length > 0 ? (
            <div className={viewMode === 'grid' 
              ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
              : 'space-y-4'
            }>
              {sortedBooks.map((purchase) => {
                const book = purchase.book;
                return viewMode === 'grid' ? (
                  <div key={purchase.id} className="relative">
                    <BookCard book={book} />
                    <div className="absolute top-2 left-2 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                      Acheté
                    </div>
                    {purchase.downloaded && (
                      <div className="absolute top-2 right-2 bg-blue-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                        <Download className="h-3 w-3 inline mr-1" />
                        Téléchargé
                      </div>
                    )}
                  </div>
                ) : (
                  <div key={purchase.id} className="bg-white rounded-lg shadow-sm p-6">
                    <div className="flex items-center space-x-4">
                      <img
                        src={book.coverImage || '/placeholder-book.jpg'}
                        alt={book.title}
                        className="w-16 h-20 object-cover rounded"
                        onError={(e) => {
                          e.target.src = '/placeholder-book.jpg';
                        }}
                      />
                      <div className="flex-1">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-1">
                              {book.title}
                            </h3>
                            <p className="text-gray-600 mb-2">par {book.author}</p>
                            <div className="flex items-center space-x-4 text-sm text-gray-500">
                              <span className="flex items-center">
                                <Calendar className="h-4 w-4 mr-1" />
                                Acheté le {formatDate(purchase.purchaseDate)}
                              </span>
                              <span className="flex items-center">
                                <Eye className="h-4 w-4 mr-1" />
                                {purchase.readCount || 0} lectures
                              </span>
                              {book.rating && (
                                <span className="flex items-center">
                                  {renderStars(book.rating)}
                                  <span className="ml-1">{book.rating.toFixed(1)}</span>
                                </span>
                              )}
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-sm text-gray-500 mb-2">
                              {formatPrice(purchase.purchasePrice)}
                            </p>
                            <div className="flex space-x-2">
                              <Link
                                to={`/books/${book.id}`}
                                className="btn-primary text-sm px-3 py-1"
                              >
                                Lire
                              </Link>
                              <button className="btn-secondary text-sm px-3 py-1">
                                <Download className="h-4 w-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <BookOpen className="h-16 w-16 mx-auto" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                {searchQuery || filterCategory || filterStatus !== 'all' || filterDate !== 'all' ? 'Aucun livre trouvé' : 'Votre bibliothèque est vide'}
              </h3>
              <p className="text-gray-600 mb-6">
                {searchQuery || filterCategory || filterStatus !== 'all' || filterDate !== 'all'
                  ? 'Essayez de modifier vos critères de recherche.'
                  : 'Commencez par explorer notre catalogue et achetez votre premier livre !'
                }
              </p>
              {!searchQuery && !filterCategory && filterStatus === 'all' && filterDate === 'all' && (
                <Link
                  to="/search"
                  className="btn-primary"
                >
                  Explorer le catalogue
                </Link>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Library;

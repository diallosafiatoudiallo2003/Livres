import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useBooks } from '../../contexts/BookContext';
import { useAuth } from '../../contexts/AuthContext';
import { 
  Heart, 
  Search, 
  Filter, 
  Grid, 
  List, 
  ShoppingCart,
  Eye,
  Calendar,
  Star,
  Trash2
} from 'lucide-react';
import BookCard from '../../components/Books/BookCard';
import ShareButton from '../../components/Share/ShareButton';

const Favorites = () => {
  const { favorites, fetchFavorites, removeFromFavorites, addToCart } = useBooks();
  const { isAuthenticated } = useAuth();
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('');

  useEffect(() => {
    loadFavorites();
  }, []);

  const loadFavorites = async () => {
    setLoading(true);
    try {
      await fetchFavorites();
    } catch (error) {
      console.error('Erreur lors du chargement des favoris:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredFavorites = favorites.filter(book => {
    const matchesSearch = book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         book.author.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = !filterCategory || book.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const categories = [...new Set(favorites.map(book => book.category).filter(Boolean))];

  const formatPrice = (price) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'XOF'
    }).format(price);
  };

  const handleRemoveFavorite = async (bookId) => {
    await removeFromFavorites(bookId);
  };

  const handleAddToCart = (book) => {
    addToCart(book);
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
            <div className="bg-red-100 p-3 rounded-full">
              <Heart className="h-8 w-8 text-red-600" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Mes Favoris</h1>
              <p className="text-gray-600">
                {favorites.length} livre(s) dans vos favoris
              </p>
            </div>
          </div>

          {/* Statistiques */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="flex items-center">
                <Heart className="h-8 w-8 text-red-600 mr-3" />
                <div>
                  <p className="text-sm text-gray-600">Total des favoris</p>
                  <p className="text-2xl font-bold text-gray-900">{favorites.length}</p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="flex items-center">
                <ShoppingCart className="h-8 w-8 text-blue-600 mr-3" />
                <div>
                  <p className="text-sm text-gray-600">Prix total</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {formatPrice(favorites.reduce((total, book) => total + book.price, 0))}
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="flex items-center">
                <Star className="h-8 w-8 text-yellow-600 mr-3" />
                <div>
                  <p className="text-sm text-gray-600">Note moyenne</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {favorites.length > 0 
                      ? (favorites.reduce((total, book) => total + (book.rating || 0), 0) / favorites.length).toFixed(1)
                      : '0.0'
                    }
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Barre de recherche et filtres */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Rechercher dans vos favoris..."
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

        {/* Liste des favoris */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          {filteredFavorites.length > 0 ? (
            <div className={viewMode === 'grid' 
              ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
              : 'space-y-4'
            }>
              {filteredFavorites.map((book) => (
                viewMode === 'grid' ? (
                  <div key={book._id || book.id} className="relative">
                    <BookCard book={book} />
                    <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center">
                      <Heart className="h-3 w-3 mr-1" />
                      Favori
                    </div>
                    <button
                      onClick={() => handleRemoveFavorite(book._id || book.id)}
                      className="absolute top-2 right-2 bg-white/90 backdrop-blur-md text-red-600 p-2 rounded-full hover:bg-red-50 shadow-lg transition"
                      title="Retirer des favoris"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ) : (
                  <div key={book._id || book.id} className="bg-white rounded-lg shadow-sm p-6">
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
                                <Star className="h-4 w-4 mr-1" />
                                {book.rating?.toFixed(1) || 'N/A'}
                              </span>
                              <span className="flex items-center">
                                <Heart className="h-4 w-4 mr-1 text-red-500" />
                                Favori
                              </span>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-sm text-gray-500 mb-2">
                              {formatPrice(book.price)}
                            </p>
                            <div className="flex space-x-2">
                              <Link
                                to={`/books/${book._id || book.id}`}
                                className="btn-primary text-sm px-3 py-1"
                              >
                                <Eye className="h-4 w-4 mr-1" />
                                Voir
                              </Link>
                                                             <button 
                                 onClick={() => handleAddToCart(book)}
                                 className="btn-secondary text-sm px-3 py-1"
                               >
                                 <ShoppingCart className="h-4 w-4 mr-1" />
                                 Panier
                               </button>
                               <ShareButton 
                                 book={book} 
                                 variant="secondary" 
                                 size="sm"
                                 className="text-sm px-3 py-1"
                               />
                               <button
                                 onClick={() => handleRemoveFavorite(book._id || book.id)}
                                 className="text-red-600 hover:text-red-800 text-sm px-3 py-1"
                                 title="Retirer des favoris"
                               >
                                 <Trash2 className="h-4 w-4" />
                               </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <Heart className="h-16 w-16 mx-auto" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                {searchQuery || filterCategory ? 'Aucun favori trouvé' : 'Vos favoris sont vides'}
              </h3>
              <p className="text-gray-600 mb-6">
                {searchQuery || filterCategory 
                  ? 'Essayez de modifier vos critères de recherche.'
                  : 'Commencez par explorer notre catalogue et ajoutez des livres à vos favoris !'
                }
              </p>
              {!searchQuery && !filterCategory && (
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

export default Favorites;

import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, ShoppingCart, Heart, Eye, BookOpen } from 'lucide-react';
import { useBooks } from '../../contexts/BookContext';
import { useCart } from '../../contexts/CartContext';
import { useAuth } from '../../contexts/AuthContext';
import { useReader } from '../../contexts/ReaderContext';
import ShareButton from '../Share/ShareButton';

const BookCard = ({ book }) => {
  const { addToFavorites, removeFromFavorites, isFavorite } = useBooks();
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();
  const { openBook } = useReader();

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isAuthenticated) {
      // Rediriger vers la page de connexion
      return;
    }
    addToCart(book);
  };

  const handleToggleFavorite = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isAuthenticated) {
      // Rediriger vers la page de connexion
      return;
    }
    
    const bookId = book._id || book.id;
    if (isFavorite(bookId)) {
      await removeFromFavorites(bookId);
    } else {
      await addToFavorites(bookId);
    }
  };

  const handleReadBook = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isAuthenticated) {
      // Rediriger vers la page de connexion
      return;
    }
    openBook(book);
  };

  const formatPrice = (price) =>
    new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'XOF',
    }).format(price);

  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    const emptyStars = 5 - Math.ceil(rating);

    return (
      <>
        {[...Array(fullStars)].map((_, i) => (
          <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
        ))}
        {hasHalfStar && (
          <Star key="half" className="h-4 w-4 text-yellow-400 fill-current" />
        )}
        {[...Array(emptyStars)].map((_, i) => (
          <Star key={`empty-${i}`} className="h-4 w-4 text-gray-300" />
        ))}
      </>
    );
  };

  return (
    <motion.div whileHover={{ y: -8 }} transition={{ duration: 0.3, ease: 'easeOut' }}>
      <Link to={`/books/${book.id}`} className="group block">
        <div className="overflow-hidden rounded-2xl shadow-md bg-white transition hover:shadow-xl">
          {/* Image du livre */}
          <div className="relative overflow-hidden">
            <motion.img
              src={book.coverImage || '/placeholder-book.jpg'}
              alt={book.title}
              className="w-full h-72 object-cover sm:h-80 md:h-64 lg:h-72"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
              onError={(e) => {
                e.target.src = '/placeholder-book.jpg';
              }}
            />

            {/* Badges promo/prix */}
            <motion.div
              className="absolute top-3 right-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-md"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.15 }}
            >
              {formatPrice(book.price)}
            </motion.div>
            {book.originalPrice && book.originalPrice > book.price && (
              <motion.div
                className="absolute top-3 right-3 translate-y-8 bg-red-600 text-white px-2 py-0.5 rounded-full text-[10px] font-bold shadow-md"
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
              >
                -{Math.round((1 - book.price / book.originalPrice) * 100)}%
              </motion.div>
            )}

            {/* Actions sur survol */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent flex items-end justify-center pb-5 opacity-0 group-hover:opacity-100 transition duration-300"
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
            >
              <div className="flex gap-3">
                {[ 
                  { icon: BookOpen, action: handleReadBook, title: 'Lire le livre', className: 'text-primary-600' },
                  { icon: ShoppingCart, action: handleAddToCart, title: 'Ajouter au panier' },
                  { 
                    icon: Heart, 
                    action: handleToggleFavorite, 
                    title: isFavorite(book._id || book.id) ? 'Retirer des favoris' : 'Ajouter aux favoris',
                    className: isFavorite(book._id || book.id) ? 'text-red-500' : 'text-gray-900'
                  },
                  { icon: Eye, action: () => {}, title: 'Voir détails' }
                ].map(({ icon: Icon, action, title, className: iconClass }, idx) => (
                  <motion.button
                    key={idx}
                    onClick={action}
                    className="bg-white/95 backdrop-blur-md text-gray-900 p-3 rounded-xl hover:bg-gray-100 shadow-lg transition"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    title={title}
                  >
                    <Icon className={`h-5 w-5 ${iconClass || ''}`} />
                  </motion.button>
                ))}
                
                {/* Bouton de partage */}
                <div className="bg-white/95 backdrop-blur-md rounded-xl shadow-lg">
                  <ShareButton 
                    book={book} 
                    variant="ghost" 
                    size="default"
                    className="p-3 hover:bg-gray-100"
                  />
                </div>
              </div>
            </motion.div>

            {/* Catégorie */}
            {book.category && (
              <div className="absolute top-3 left-3">
                <span className="bg-white/90 backdrop-blur-md text-gray-700 text-xs px-3 py-1 rounded-full font-medium">
                  {book.category}
                </span>
              </div>
            )}
          </div>

          {/* Infos livre */}
          <div className="p-5 space-y-4">
            <div>
              <h3 className="font-semibold text-gray-900 group-hover:text-primary-600 transition-colors duration-200 line-clamp-2 text-lg leading-snug">
                {book.title}
              </h3>
              <p className="text-gray-600 mt-1 text-sm font-medium">{book.author}</p>
            </div>

            {/* Note et prix */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1">
                {renderStars(book.rating || 0)}
                <span className="text-sm text-gray-500 font-medium">
                  ({book.reviewCount || 0})
                </span>
              </div>
              <div className="text-right">
                <span className="text-lg font-bold text-gray-900">{formatPrice(book.price)}</span>
                {book.originalPrice && book.originalPrice > book.price && (
                  <div className="text-sm text-gray-400 line-through">
                    {formatPrice(book.originalPrice)}
                  </div>
                )}
              </div>
            </div>

            {/* Description courte */}
            {book.description && (
              <p className="text-gray-600 text-sm line-clamp-2 leading-relaxed">
                {book.description}
              </p>
            )}

            {/* Tags */}
            {book.tags?.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {book.tags.slice(0, 3).map((tag, i) => (
                  <span
                    key={i}
                    className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-md font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default BookCard;

import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useBooks } from '../../contexts/BookContext';
import { useAuth } from '../../contexts/AuthContext';
import { useReader } from '../../contexts/ReaderContext';
import { 
  Star, ShoppingCart, Heart, Share2, BookOpen, Calendar,
  User, Tag, Eye 
} from 'lucide-react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import ShareButton from '../../components/Share/ShareButton';
import ShareModal from '../../components/Share/ShareModal';
import { setDocumentTitle, setMetaDescription, setCanonical, setOpenGraph, setTwitter } from '../../utils/seo';

// Composant pour afficher les étoiles
const StarsRating = ({ rating }) => (
  <div className="flex items-center">
    {[1,2,3,4,5].map(i => (
      <Star
        key={i}
        className={`h-5 w-5 ${i <= rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
      />
    ))}
  </div>
);

// Composant pour les boutons d'action
const ActionButton = ({ onClick, children, variant='primary', icon: Icon }) => (
  <button
    onClick={onClick}
    className={`${variant === 'primary' ? 'btn-primary' : 'btn-secondary'} flex items-center`}
  >
    {Icon && <Icon className="h-5 w-5 mr-2" />}
    {children}
  </button>
);

const BookDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { fetchBookById, addToCart, purchaseBook, getBookReviews, addReview, pollPurchaseStatus } = useBooks();
  const { isAuthenticated, user } = useAuth();
  const { openBook } = useReader();
  
  const [book, setBook] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewData, setReviewData] = useState({ rating: 5, comment: '' });
  const [showShareModal, setShowShareModal] = useState(false);

  useEffect(() => {
    loadBookDetails();
  }, [id]);

  const loadBookDetails = async () => {
    setLoading(true);
    setError('');
    try {
      const bookData = await fetchBookById(id);
      if (!bookData) {
        setError('Livre introuvable');
        setBook(null);
      } else {
        setBook(bookData);
        const reviewsData = await getBookReviews(id);
        setReviews(reviewsData);
        // SEO
        const title = `${bookData.title} — ${bookData.author}`;
        const description = bookData.description?.slice(0, 150);
        const image = bookData.cover || bookData.coverImage;
        setDocumentTitle(title);
        setMetaDescription(description);
        setCanonical(window.location.href);
        setOpenGraph({ title, description, image });
        setTwitter({ title, description, image });
      }
    } catch (err) {
      console.error(err);
      setError('Impossible de charger le livre. Réessayez plus tard.');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: `/books/${id}` } });
      return;
    }
    addToCart(book);
    toast.success('Livre ajouté au panier !');
  };

  const handleReadBook = () => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: `/books/${id}` } });
      return;
    }
    openBook(book);
  };

  const handlePurchase = async () => {
    if (!paymentMethod) {
      toast.error('Veuillez sélectionner une méthode de paiement');
      return;
    }
    setIsProcessing(true);
    try {
      const result = await purchaseBook(book.id, paymentMethod);
      if (!result.success) throw new Error(result.error || 'Erreur de création de l\'achat');

      // Ouvrir l'url de paiement si fournie (dans un nouvel onglet)
      if (result.paymentUrl) window.open(result.paymentUrl, '_blank', 'noopener');

      // Polling du statut d'achat
      const poll = await pollPurchaseStatus(result.purchaseId, { intervalMs: 2000, maxAttempts: 15 });
      if (poll.success) {
        setShowPaymentModal(false);
        toast.success('Paiement confirmé !');
        navigate('/library');
      } else {
        toast.error(poll.error || 'Paiement non confirmé');
      }
    } catch (err) {
      console.error(err);
      toast.error('Erreur lors de l\'achat. Réessayez.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleAddReview = async () => {
    try {
      const result = await addReview(book.id, reviewData);
      if (result.success) {
        setShowReviewForm(false);
        setReviewData({ rating: 5, comment: '' });
        toast.success('Avis publié !');
        await loadBookDetails();
      }
    } catch (err) {
      console.error(err);
      toast.error('Erreur lors de l\'ajout de l\'avis.');
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'XOF'
    }).format(price);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">{error}</h2>
          <button onClick={() => navigate('/')} className="btn-primary">
            Retour à l'accueil
          </button>
        </div>
      </div>
    );
  }

  if (!book) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      <ToastContainer position="top-right" autoClose={3000} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* En-tête du livre */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-xl shadow-sm p-8 mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Image */}
            <div className="lg:col-span-1">
              <div className="relative">
                <img
                  src={book.coverImage || '/placeholder-book.jpg'}
                  alt={book.title}
                  className="w-full h-96 object-cover rounded-lg shadow-lg"
                  onError={(e) => { e.target.src = '/placeholder-book.jpg'; }}
                />
                {book.originalPrice && book.originalPrice > book.price && (
                  <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                    -{Math.round(((book.originalPrice - book.price)/book.originalPrice)*100)}%
                  </div>
                )}
              </div>
            </div>

            {/* Infos */}
            <div className="lg:col-span-2 space-y-6">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">{book.title}</h1>
                <p className="text-xl text-gray-600 mb-4">par {book.author}</p>
                <div className="flex items-center space-x-4 mb-4">
                  <StarsRating rating={book.rating || 0} />
                  <span className="ml-2 text-gray-600">{book.rating?.toFixed(1) || '0.0'} ({book.reviewCount || 0} avis)</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                <div className="flex items-center"><Tag className="h-4 w-4 mr-2" />{book.category || 'Non catégorisé'}</div>
                <div className="flex items-center"><Calendar className="h-4 w-4 mr-2" />{book.publicationDate ? new Date(book.publicationDate).getFullYear() : 'N/A'}</div>
                <div className="flex items-center"><BookOpen className="h-4 w-4 mr-2" />{book.pages || 'N/A'} pages</div>
                <div className="flex items-center"><Eye className="h-4 w-4 mr-2" />{book.views || 0} vues</div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Description</h3>
                <p className="text-gray-700 leading-relaxed">{book.description || 'Aucune description disponible.'}</p>
              </div>

              <div className="border-t pt-6 flex items-center justify-between">
                <div>
                  <span className="text-3xl font-bold text-gray-900">{formatPrice(book.price)}</span>
                  {book.originalPrice && book.originalPrice > book.price && (
                    <span className="ml-2 text-lg text-gray-500 line-through">{formatPrice(book.originalPrice)}</span>
                  )}
                </div>
                <div className="flex space-x-3">
                  <ActionButton onClick={handleReadBook} icon={BookOpen}>Lire le livre</ActionButton>
                  <ActionButton onClick={() => setShowPaymentModal(true)} icon={ShoppingCart}>Acheter maintenant</ActionButton>
                  <ActionButton onClick={handleAddToCart} variant="secondary" icon={ShoppingCart}>Ajouter au panier</ActionButton>
                  <ActionButton variant="secondary" icon={Heart} />
                  <ShareButton 
                    book={book} 
                    variant="secondary" 
                    showText={true}
                    onClick={() => setShowShareModal(true)}
                  />
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Section avis */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-white rounded-xl shadow-sm p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Avis des lecteurs ({reviews.length})</h2>
            {isAuthenticated && <button onClick={() => setShowReviewForm(true)} className="btn-primary">Ajouter un avis</button>}
          </div>

          {showReviewForm && (
            <div className="bg-gray-50 rounded-lg p-6 mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Votre avis</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  {[1,2,3,4,5].map(star => (
                    <button key={star} onClick={() => setReviewData({...reviewData, rating: star})} className="focus:outline-none">
                      <Star className={`h-6 w-6 ${star <= reviewData.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
                    </button>
                  ))}
                </div>
                <textarea
                  value={reviewData.comment}
                  onChange={(e) => setReviewData({...reviewData, comment: e.target.value})}
                  rows={4}
                  className="input-field"
                  placeholder="Partagez votre expérience de lecture..."
                />
                <div className="flex space-x-3">
                  <button onClick={handleAddReview} className="btn-primary">Publier l'avis</button>
                  <button onClick={() => setShowReviewForm(false)} className="btn-secondary">Annuler</button>
                </div>
              </div>
            </div>
          )}

          <div className="space-y-6">
            {reviews.length > 0 ? reviews.map(review => (
              <div key={review.id} className="border-b border-gray-200 pb-6 last:border-b-0">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                      <User className="h-5 w-5 text-primary-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{review.user?.firstName} {review.user?.lastName}</p>
                      <div className="flex items-center">
                        <StarsRating rating={review.rating} />
                        <span className="ml-2 text-sm text-gray-500">{new Date(review.createdAt).toLocaleDateString('fr-FR')}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <p className="text-gray-700">{review.comment}</p>
              </div>
            )) : (
              <div className="text-center py-8 text-gray-500">Aucun avis pour le moment. Soyez le premier !</div>
            )}
          </div>
        </motion.div>

        {/* Modal paiement */}
        {showPaymentModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-8 max-w-md w-full mx-4">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Choisir le mode de paiement</h3>
              <p className="text-sm text-gray-600 mb-4">Confirmez votre achat en sélectionnant une méthode.</p>
              <div className="space-y-4 mb-6">
                <label className="flex items-center space-x-3">
                  <input type="radio" name="paymentMethod" value="orange-money" checked={paymentMethod==='orange-money'} onChange={(e)=>setPaymentMethod(e.target.value)} className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300"/>
                  <span>Orange Money</span>
                </label>
                <label className="flex items-center space-x-3">
                  <input type="radio" name="paymentMethod" value="mobile-money" checked={paymentMethod==='mobile-money'} onChange={(e)=>setPaymentMethod(e.target.value)} className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300"/>
                  <span>Mobile Money</span>
                </label>
              </div>
              <div className="flex space-x-3">
                <button onClick={handlePurchase} disabled={!paymentMethod || isProcessing} className="btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed">{isProcessing ? 'Traitement...' : `Payer ${formatPrice(book.price)}`}</button>
                <button onClick={()=>setShowPaymentModal(false)} className="btn-secondary flex-1">Annuler</button>
              </div>
            </div>
          </div>
        )}

        {/* Modal de partage */}
        <ShareModal 
          isOpen={showShareModal} 
          onClose={() => setShowShareModal(false)} 
          book={book} 
        />

      </div>
    </div>
  );
};

export default BookDetails;

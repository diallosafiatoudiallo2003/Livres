import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  ShoppingCart, Trash2, Plus, Minus, CreditCard, Lock, ArrowLeft, BookOpen, Star 
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../contexts/CartContext';
import { useBooks } from '../../contexts/BookContext';
import toast from 'react-hot-toast';

const Cart = () => {
  const navigate = useNavigate();
  const { items: cart, removeFromCart, updateQuantity, clearCart } = useCart();
  const { purchaseBook, pollPurchaseStatus } = useBooks();
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('');
  const [paymentStatus, setPaymentStatus] = useState('idle'); // idle | pending | success | fail
  const [paymentError, setPaymentError] = useState('');
  const [bulkProgress, setBulkProgress] = useState([]); // [{id,title,status,error}]

  const formatPrice = (amount) => {
    return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(amount);
  };

  const handleQuantityChange = (bookId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(bookId);
      toast.success('Livre retiré du panier');
    } else {
      updateQuantity(bookId, newQuantity);
    }
  };

  const handleRemoveItem = (bookId) => {
    removeFromCart(bookId);
    toast.success('Livre retiré du panier');
  };

  const handleClearCart = () => {
    if (window.confirm('Êtes-vous sûr de vouloir vider votre panier ?')) {
      clearCart();
      toast.success('Panier vidé');
    }
  };

  const calculateSubtotal = () => cart.reduce((total, item) => total + item.price * item.quantity, 0);
  const calculateTax = () => calculateSubtotal() * 0.20;
  const calculateTotal = () => calculateSubtotal() + calculateTax();

  const handleCheckout = () => {
    if (cart.length === 0) {
      toast.error('Votre panier est vide');
      return;
    }
    setShowPaymentModal(true);
  };

  const handlePayment = async () => {
    if (!paymentMethod) {
      toast.error('Veuillez sélectionner un mode de paiement');
      return;
    }
    setPaymentStatus('pending');
    setPaymentError('');
    setIsCheckingOut(true);
    try {
      const progress = cart.map(item => ({ id: item.id, title: item.title, status: 'pending', error: '' }));
      setBulkProgress(progress);

      for (let i = 0; i < cart.length; i++) {
        const item = cart[i];
        setBulkProgress(prev => prev.map(p => p.id === item.id ? { ...p, status: 'processing' } : p));

        const result = await purchaseBook(item.id, paymentMethod);
        if (!result.success) {
          setBulkProgress(prev => prev.map(p => p.id === item.id ? { ...p, status: 'fail', error: result.error || 'Erreur de création' } : p));
          continue;
        }
        if (result.paymentUrl && i === 0) {
          // Ouvrir la passerelle pour le premier article, les suivants seront confirmés côté backend
          window.open(result.paymentUrl, '_blank', 'noopener');
        }

        const poll = await pollPurchaseStatus(result.purchaseId, { intervalMs: 1500, maxAttempts: 15 });
        if (poll.success) {
          setBulkProgress(prev => prev.map(p => p.id === item.id ? { ...p, status: 'success' } : p));
        } else {
          setBulkProgress(prev => prev.map(p => p.id === item.id ? { ...p, status: 'fail', error: poll.error || 'Non confirmé' } : p));
        }
      }

      setIsCheckingOut(false);
      const allOk = (prev => (prev || [])).call(null, bulkProgress).every(p => p.status === 'success');
      // recalcul à partir de state actuel
      const finalOk = (await new Promise(r => setTimeout(() => r(0), 0))) === 0 && (bulkProgress.length ? bulkProgress.every(p => p.status === 'success') : false);
      const success = (bulkProgress.length && bulkProgress.every(p => p.status === 'success')) || allOk || finalOk;
      if (success) {
        setPaymentStatus('success');
        clearCart();
        toast.success('Tous les paiements confirmés !');
        setTimeout(() => {
          setShowPaymentModal(false);
          navigate('/library');
          setPaymentStatus('idle');
          setBulkProgress([]);
        }, 1200);
      } else {
        setPaymentStatus('fail');
        setPaymentError('Certains articles n\'ont pas été confirmés.');
      }
    } catch (e) {
      setIsCheckingOut(false);
      setPaymentStatus('fail');
      setPaymentError(e.message || 'Erreur inattendue');
    }
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center py-12">
            <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingCart className="w-12 h-12 text-gray-400" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Votre panier est vide</h1>
            <p className="text-gray-600 mb-8">Découvrez notre collection de livres et commencez à remplir votre bibliothèque numérique</p>
            <button onClick={() => navigate('/')} className="btn-primary flex items-center space-x-2 mx-auto">
              <ArrowLeft className="w-4 h-4" />
              <span>Continuer les achats</span>
            </button>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Mon Panier</h1>
          <p className="text-gray-600 mt-2">{cart.length} article{cart.length > 1 ? 's' : ''} dans votre panier</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="bg-white rounded-lg shadow-sm">
              <div className="p-6 border-b border-gray-200 flex justify-between items-center">
                <h2 className="text-lg font-semibold text-gray-900">Articles</h2>
                <button onClick={handleClearCart} className="text-red-600 hover:text-red-700 text-sm font-medium">Vider le panier</button>
              </div>

              <div className="p-6 space-y-6 max-h-[60vh] overflow-y-auto">
                {cart.map((item) => (
                  <motion.div key={item.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                    <div className="w-16 h-20 bg-gray-200 rounded flex items-center justify-center flex-shrink-0">
                      <BookOpen className="w-8 h-8 text-gray-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-medium text-gray-900 truncate">{item.title}</h3>
                      <p className="text-sm text-gray-600">{item.author}</p>
                      <div className="flex items-center mt-1">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className={`w-4 h-4 ${i < (item.rating || 0) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
                        ))}
                        <span className="text-sm text-gray-500 ml-2">{item.rating || 0}/5</span>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3">
                      <div className="flex items-center border border-gray-300 rounded-lg">
                        <button onClick={() => handleQuantityChange(item.id, item.quantity - 1)} className="p-2 hover:bg-gray-100 transition-colors" disabled={item.quantity === 1}>
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="px-4 py-2 text-sm font-medium">{item.quantity}</span>
                        <button onClick={() => handleQuantityChange(item.id, item.quantity + 1)} className="p-2 hover:bg-gray-100 transition-colors">
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-semibold text-gray-900">{formatPrice(item.price * item.quantity)}</p>
                        <p className="text-sm text-gray-500">{formatPrice(item.price)} l'unité</p>
                      </div>
                      <button onClick={() => handleRemoveItem(item.id)} className="text-red-600 hover:text-red-700 p-2">
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="bg-white rounded-lg shadow-sm p-6 sticky top-8">
              <h2 className="text-lg font-semibold text-gray-900 mb-6">Résumé de la commande</h2>
              <div className="space-y-4">
                <div className="flex justify-between text-sm"><span>Sous-total</span><span>{formatPrice(calculateSubtotal())}</span></div>
                <div className="flex justify-between text-sm"><span>TVA (20%)</span><span>{formatPrice(calculateTax())}</span></div>
                <div className="border-t border-gray-200 pt-4 flex justify-between text-lg font-semibold"><span>Total</span><span>{formatPrice(calculateTotal())}</span></div>
              </div>

              <div className="mt-6 space-y-4">
                <button onClick={handleCheckout} disabled={isCheckingOut} className="w-full btn-primary flex items-center justify-center space-x-2">
                  <CreditCard className="w-4 h-4" />
                  <span>{isCheckingOut ? 'Traitement...' : 'Procéder au paiement'}</span>
                </button>
                <div className="flex items-center justify-center space-x-2 text-sm text-gray-500">
                  <Lock className="w-4 h-4" />
                  <span>Paiement sécurisé</span>
                </div>
                <button onClick={() => navigate('/')} className="w-full btn-secondary flex items-center justify-center space-x-2">
                  <ArrowLeft className="w-4 h-4" />
                  <span>Continuer les achats</span>
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Payment Modal */}
      {showPaymentModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 max-w-md w-full mx-4">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Paiement</h3>
            <p className="text-sm text-gray-600 mb-4">Choisissez votre méthode et confirmez.</p>

            {/* Status */}
            {paymentStatus === 'pending' && (
              <div className="mb-4 p-3 rounded bg-yellow-50 text-yellow-800 text-sm">Paiement en cours, veuillez patienter...</div>
            )}
            {paymentStatus === 'success' && (
              <div className="mb-4 p-3 rounded bg-green-50 text-green-800 text-sm">Paiement réussi ! Redirection en cours...</div>
            )}
            {paymentStatus === 'fail' && (
              <div className="mb-4 p-3 rounded bg-red-50 text-red-800 text-sm">{paymentError}</div>
            )}

            <div className={`space-y-4 mb-6 ${paymentStatus==='pending' ? 'opacity-60 pointer-events-none' : ''}`}>
              <label className="flex items-center space-x-3">
                <input type="radio" name="paymentMethod" value="orange-money" checked={paymentMethod === 'orange-money'} onChange={(e) => setPaymentMethod(e.target.value)} className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300" />
                <span>Orange Money</span>
              </label>
              <label className="flex items-center space-x-3">
                <input type="radio" name="paymentMethod" value="mobile-money" checked={paymentMethod === 'mobile-money'} onChange={(e) => setPaymentMethod(e.target.value)} className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300" />
                <span>Mobile Money</span>
              </label>
            </div>
            <div className="flex space-x-3">
              <button onClick={handlePayment} disabled={isCheckingOut || !paymentMethod} className="btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed">{isCheckingOut ? 'Paiement...' : `Payer ${formatPrice(calculateTotal())}`}</button>
              <button onClick={() => setShowPaymentModal(false)} disabled={isCheckingOut} className="btn-secondary flex-1">Annuler</button>
            </div>

            {/* Progress liste */}
            {bulkProgress.length > 0 && (
              <div className="mt-6 bg-gray-50 rounded-lg p-4 max-h-56 overflow-auto">
                <h4 className="text-sm font-semibold text-gray-800 mb-3">Progression des articles</h4>
                <ul className="space-y-2">
                  {bulkProgress.map(item => (
                    <li key={item.id} className="flex items-center justify-between text-sm">
                      <span className="truncate pr-3">{item.title}</span>
                      <span className={
                        item.status === 'success' ? 'text-green-600' : item.status === 'fail' ? 'text-red-600' : 'text-yellow-600'
                      }>
                        {item.status === 'success' ? 'Confirmé' : item.status === 'fail' ? 'Échec' : 'En cours'}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;

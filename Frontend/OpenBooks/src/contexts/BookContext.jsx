import { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const BookContext = createContext();

export { BookContext };

export const useBooks = () => {
  const context = useContext(BookContext);
  if (!context) {
    throw new Error('useBooks must be used within a BookProvider');
  }
  return context;
};

// Données de fallback pour le mode hors ligne
const fallbackBooks = [
  {
    id: 1,
    title: "Le Petit Prince",
    author: "Antoine de Saint-Exupéry",
    price: 1500,
    coverImage: "https://via.placeholder.com/300x400?text=Le+Petit+Prince",
    rating: 4.8,
    reviewCount: 1250,
    category: "Fiction",
    description: "Un conte poétique et philosophique sous l'apparence d'un livre pour enfants."
  },
  {
    id: 2,
    title: "1984",
    author: "George Orwell",
    price: 1800,
    coverImage: "https://via.placeholder.com/300x400?text=1984",
    rating: 4.6,
    reviewCount: 890,
    category: "Science-Fiction",
    description: "Une dystopie qui dépeint une société totalitaire sous surveillance constante."
  },
  {
    id: 3,
    title: "L'Étranger",
    author: "Albert Camus",
    price: 1200,
    coverImage: "https://via.placeholder.com/300x400?text=L'Étranger",
    rating: 4.7,
    reviewCount: 756,
    category: "Fiction",
    description: "Un roman existentialiste sur l'absurdité de la vie et la condition humaine."
  },
  {
    id: 4,
    title: "Le Seigneur des Anneaux",
    author: "J.R.R. Tolkien",
    price: 2500,
    coverImage: "https://via.placeholder.com/300x400?text=Le+Seigneur+des+Anneaux",
    rating: 4.9,
    reviewCount: 2100,
    category: "Fantasy",
    description: "Une épopée fantastique dans un monde de magie et d'aventure."
  }
];

export const BookProvider = ({ children }) => {
  const [books, setBooks] = useState([]);
  const [featuredBooks, setFeaturedBooks] = useState([]);
  const [userLibrary, setUserLibrary] = useState([]);
  const [cart, setCart] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hasDataError, setHasDataError] = useState(false);

  // Charger les livres en vedette au montage du composant
  useEffect(() => {
    fetchFeaturedBooks();
  }, []);

  const fetchBooks = async (filters = {}) => {
    setLoading(true);
    setError(null);
    setHasDataError(false);
    try {
      const queryParams = new URLSearchParams(filters).toString();
      const response = await axios.get(`/books${queryParams ? `?${queryParams}` : ''}`);
      setBooks(response.data.books);
      return response.data;
    } catch (error) {
      console.error('Erreur lors du chargement des livres:', error);
      if (error.code === 'ERR_NETWORK') {
        console.log('Mode hors ligne - utilisation des données de fallback');
        setBooks(fallbackBooks);
        setError('Mode hors ligne - données limitées disponibles');
        return { books: fallbackBooks };
      } else {
        setHasDataError(true);
        setError('Impossible de charger les livres pour le moment');
        setBooks([]);
      }
    } finally {
      setLoading(false);
    }
  };

  const fetchFeaturedBooks = async () => {
    try {
      const response = await axios.get('/books?featured=true&limit=8');
      setFeaturedBooks(response.data.books || []);
    } catch (error) {
      console.error('Erreur lors du chargement des livres en vedette:', error);
      if (error.code === 'ERR_NETWORK') {
        console.log('Mode hors ligne - utilisation des livres de fallback');
        setFeaturedBooks(fallbackBooks);
      } else {
        setFeaturedBooks([]);
      }
    }
  };

  const getBookById = async (id) => {
    try {
      const response = await axios.get(`/books/${id}`);
      return response.data.book;
    } catch (error) {
      console.error('Erreur lors du chargement du livre:', error);
      if (error.code === 'ERR_NETWORK') {
        // Retourner un livre de fallback
        return fallbackBooks.find(book => book.id === parseInt(id)) || fallbackBooks[0];
      } else {
        return null;
      }
    }
  };

  const fetchUserLibrary = async () => {
    try {
      const response = await axios.get('/users/library');
      setUserLibrary(response.data.purchases);
      return response.data.purchases;
    } catch (error) {
      console.error('Erreur lors du chargement de la bibliothèque:', error);
      if (error.code === 'ERR_NETWORK') {
        console.log('Mode hors ligne - bibliothèque vide');
        setUserLibrary([]);
      } else {
        setUserLibrary([]);
      }
    }
  };

  const purchaseBook = async (bookId, paymentMethod) => {
    try {
      // L'API attend { bookId, methodePaiement }
      const resp = await axios.post('/purchases', {
        bookId,
        methodePaiement: paymentMethod === 'orange-money' ? 'orange_money' : (paymentMethod === 'mobile-money' ? 'mobile_money' : paymentMethod)
      });
      const data = resp.data?.data || resp.data;
      const created = data?.purchase || data?.data?.purchase || {};
      const paymentUrl = data?.paymentUrl;

      // Retourner l'URL de paiement et l'id d'achat pour polling
      return { success: true, purchaseId: created.id || created._id, paymentUrl };
    } catch (error) {
      const message = error.response?.data?.message || 'Erreur lors de la création de l\'achat';
      setError(message);
      return { success: false, error: message };
    }
  };

  const pollPurchaseStatus = async (purchaseId, { intervalMs = 2000, maxAttempts = 15 } = {}) => {
    let attempts = 0;
    while (attempts < maxAttempts) {
      try {
        const resp = await axios.get(`/purchases/${purchaseId}`);
        const status = resp.data?.data?.statutPaiement || resp.data?.purchase?.statutPaiement || resp.data?.statutPaiement;
        if (status === 'complete') {
          await fetchUserLibrary();
          return { success: true };
        }
        if (status === 'echoue' || status === 'annule') {
          return { success: false, error: 'Paiement échoué ou annulé' };
        }
      } catch (e) {
        // continuer à poller sur erreurs transitoires
      }
      attempts += 1;
      await new Promise(r => setTimeout(r, intervalMs));
    }
    return { success: false, error: 'Délai de paiement dépassé' };
  };

  const addToCart = (book) => {
    const existingItem = cart.find(item => item._id === book._id);
    if (!existingItem) {
      setCart([...cart, { ...book, quantity: 1 }]);
    } else {
      updateCartQuantity(book._id, existingItem.quantity + 1);
    }
  };

  const removeFromCart = (bookId) => {
    setCart(cart.filter(item => item._id !== bookId));
  };

  const updateCartQuantity = (bookId, quantity) => {
    setCart(cart.map(item => 
      item._id === bookId ? { ...item, quantity } : item
    ));
  };

  const clearCart = () => {
    setCart([]);
  };

  const searchBooks = async (query, filters = {}) => {
    setLoading(true);
    setError(null);
    setHasDataError(false);
    try {
      const params = new URLSearchParams({
        search: query,
        ...filters
      });
      const response = await axios.get(`/books/search?${params}`);
      setBooks(response.data.books);
      return response.data;
    } catch (error) {
      console.error('Erreur lors de la recherche:', error);
      if (error.code === 'ERR_NETWORK') {
        // Recherche locale dans les livres de fallback
        const filteredBooks = fallbackBooks.filter(book => 
          book.title.toLowerCase().includes(query.toLowerCase()) ||
          book.author.toLowerCase().includes(query.toLowerCase())
        );
        setBooks(filteredBooks);
        setError('Mode hors ligne - résultats de recherche limités');
        return { books: filteredBooks };
      } else {
        setHasDataError(true);
        setError('Impossible de charger les résultats de recherche pour le moment');
        setBooks([]);
      }
    } finally {
      setLoading(false);
    }
  };

  const addReview = async (bookId, review) => {
    try {
      const response = await axios.post(`/reviews`, {
        bookId,
        ...review
      });
      return { success: true, review: response.data.review };
    } catch (error) {
      const message = error.response?.data?.message || 'Erreur lors de l\'ajout de l\'avis';
      setError(message);
      return { success: false, error: message };
    }
  };

  const fetchBookReviews = async (bookId) => {
    try {
      const response = await axios.get(`/reviews/book/${bookId}`);
      return response.data.reviews;
    } catch (error) {
      console.error('Erreur lors du chargement des avis:', error);
      return [];
    }
  };

  // Fonctions pour la gestion des favoris
  const fetchFavorites = async () => {
    try {
      const response = await axios.get('/users/favorites');
      setFavorites(response.data.favorites || []);
      return response.data.favorites;
    } catch (error) {
      console.error('Erreur lors du chargement des favoris:', error);
      if (error.code === 'ERR_NETWORK') {
        console.log('Mode hors ligne - favoris vides');
        setFavorites([]);
      } else {
        setFavorites([]);
      }
    }
  };

  const addToFavorites = async (bookId) => {
    try {
      const response = await axios.post('/users/favorites', { bookId });
      setFavorites(prev => [...prev, response.data.book]);
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.message || 'Erreur lors de l\'ajout aux favoris';
      setError(message);
      return { success: false, error: message };
    }
  };

  const removeFromFavorites = async (bookId) => {
    try {
      await axios.delete(`/users/favorites/${bookId}`);
      setFavorites(prev => prev.filter(book => book._id !== bookId));
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.message || 'Erreur lors de la suppression des favoris';
      setError(message);
      return { success: false, error: message };
    }
  };

  const isFavorite = (bookId) => {
    return favorites.some(book => book._id === bookId || book.id === bookId);
  };

  const value = {
    books,
    featuredBooks,
    userLibrary,
    cart,
    favorites,
    loading,
    error,
    hasDataError,
    fetchBooks,
    fetchFeaturedBooks,
    getBookById,
    fetchUserLibrary,
    addToCart,
    removeFromCart,
    clearCart,
    addToFavorites,
    removeFromFavorites,
    fetchFavorites,
    purchaseBook,
    searchBooks,
    fetchBookReviews,
    fallbackBooks,
    cartTotal: cart.reduce((total, item) => total + (item.price * (item.quantity || 1)), 0),
    cartCount: cart.length,
  };

  return (
    <BookContext.Provider value={value}>
      {children}
    </BookContext.Provider>
  );
};

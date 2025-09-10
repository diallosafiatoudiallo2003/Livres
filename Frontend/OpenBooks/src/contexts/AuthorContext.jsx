import { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthorContext = createContext();

export { AuthorContext };

export const useAuthor = () => {
  const context = useContext(AuthorContext);
  if (!context) {
    throw new Error('useAuthor must be used within an AuthorProvider');
  }
  return context;
};

// Données de fallback pour le mode hors ligne
const fallbackAuthorStats = {
  totalBooks: 12,
  totalSales: 1247,
  totalRevenue: 18750,
  totalReviews: 89,
  averageRating: 4.3,
  monthlySales: [
    { month: 'Jan', sales: 45, revenue: 675 },
    { month: 'Fév', sales: 67, revenue: 1005 },
    { month: 'Mar', sales: 89, revenue: 1335 },
    { month: 'Avr', sales: 123, revenue: 1845 },
    { month: 'Mai', sales: 156, revenue: 2340 },
    { month: 'Jun', sales: 198, revenue: 2970 }
  ],
  topBooks: [
    { id: 1, title: 'Les Aventures de Tom Sawyer', sales: 234, revenue: 3510, rating: 4.5 },
    { id: 2, title: 'Le Petit Prince', sales: 189, revenue: 2835, rating: 4.8 },
    { id: 3, title: '1984', sales: 156, revenue: 2340, rating: 4.2 }
  ],
  recentReviews: [
    { id: 1, bookTitle: 'Les Aventures de Tom Sawyer', rating: 5, comment: 'Excellent livre !', date: '2024-01-15' },
    { id: 2, bookTitle: 'Le Petit Prince', rating: 4, comment: 'Très touchant', date: '2024-01-14' }
  ]
};

const fallbackBooks = [
  {
    id: 1,
    title: 'Les Aventures de Tom Sawyer',
    author: 'Mark Twain',
    cover: '/covers/tom-sawyer.jpg',
    price: 15,
    status: 'published',
    sales: 234,
    revenue: 3510,
    rating: 4.5,
    reviews: 23,
    createdAt: '2024-01-01',
    updatedAt: '2024-01-15'
  },
  {
    id: 2,
    title: 'Le Petit Prince',
    author: 'Antoine de Saint-Exupéry',
    cover: '/covers/petit-prince.jpg',
    price: 12,
    status: 'published',
    sales: 189,
    revenue: 2268,
    rating: 4.8,
    reviews: 45,
    createdAt: '2024-01-05',
    updatedAt: '2024-01-14'
  },
  {
    id: 3,
    title: '1984',
    author: 'George Orwell',
    cover: '/covers/1984.jpg',
    price: 18,
    status: 'draft',
    sales: 0,
    revenue: 0,
    rating: 0,
    reviews: 0,
    createdAt: '2024-01-10',
    updatedAt: '2024-01-12'
  }
];

export const AuthorProvider = ({ children }) => {
  const [authorStats, setAuthorStats] = useState(null);
  const [authorBooks, setAuthorBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hasDataError, setHasDataError] = useState(false);

  // Charger les données auteur au montage
  useEffect(() => {
    fetchAuthorStats();
    fetchAuthorBooks();
  }, []);

  // Récupérer les statistiques de l'auteur
  const fetchAuthorStats = async () => {
    setLoading(true);
    setError(null);
    setHasDataError(false);
    try {
      const response = await axios.get('/author/stats');
      setAuthorStats(response.data);
      return response.data;
    } catch (error) {
      console.error('Erreur lors du chargement des statistiques auteur:', error);
      if (error.code === 'ERR_NETWORK') {
        console.log('Mode hors ligne - utilisation des statistiques de fallback');
        setAuthorStats(fallbackAuthorStats);
        setError('Mode hors ligne - statistiques limitées disponibles');
        return fallbackAuthorStats;
      } else {
        setHasDataError(true);
        setError('Impossible de charger les statistiques pour le moment');
        setAuthorStats(null);
      }
    } finally {
      setLoading(false);
    }
  };

  // Récupérer les livres de l'auteur
  const fetchAuthorBooks = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get('/author/books');
      setAuthorBooks(response.data.books || []);
      return response.data.books;
    } catch (error) {
      console.error('Erreur lors du chargement des livres auteur:', error);
      if (error.code === 'ERR_NETWORK') {
        console.log('Mode hors ligne - aucun livre disponible');
        setAuthorBooks([]);
        setError('Mode hors ligne - livres non disponibles');
      } else {
        setAuthorBooks([]);
        setError('Impossible de charger vos livres pour le moment');
      }
    } finally {
      setLoading(false);
    }
  };

  // Uploader un nouveau livre
  const uploadBook = async (bookData) => {
    try {
      const formData = new FormData();
      
      // Ajouter les données du livre
      Object.keys(bookData).forEach(key => {
        if (key === 'cover' || key === 'pdf') {
          if (bookData[key]) {
            formData.append(key, bookData[key]);
          }
        } else {
          formData.append(key, bookData[key]);
        }
      });

      const response = await axios.post('/author/books', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      // Ajouter le nouveau livre à la liste
      setAuthorBooks(prev => [response.data.book, ...prev]);
      
      return response.data.book;
    } catch (error) {
      console.error('Erreur lors de l\'upload du livre:', error);
      setError('Erreur lors de l\'upload du livre');
      throw error;
    }
  };

  // Mettre à jour un livre
  const updateBook = async (bookId, bookData) => {
    try {
      const formData = new FormData();
      
      Object.keys(bookData).forEach(key => {
        if (key === 'cover' || key === 'pdf') {
          if (bookData[key]) {
            formData.append(key, bookData[key]);
          }
        } else {
          formData.append(key, bookData[key]);
        }
      });

      const response = await axios.put(`/author/books/${bookId}`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      // Mettre à jour le livre dans la liste
      setAuthorBooks(prev => 
        prev.map(book => 
          book.id === bookId ? response.data.book : book
        )
      );

      return response.data.book;
    } catch (error) {
      console.error('Erreur lors de la mise à jour du livre:', error);
      setError('Erreur lors de la mise à jour du livre');
      throw error;
    }
  };

  // Supprimer un livre
  const deleteBook = async (bookId) => {
    try {
      await axios.delete(`/author/books/${bookId}`);
      
      // Supprimer le livre de la liste
      setAuthorBooks(prev => prev.filter(book => book.id !== bookId));
      
      return;
    } catch (error) {
      console.error('Erreur lors de la suppression du livre:', error);
      setError('Erreur lors de la suppression du livre');
      throw error;
    }
  };

  // Publier/Retirer un livre
  const toggleBookStatus = async (bookId, status) => {
    try {
      const response = await axios.patch(`/author/books/${bookId}/status`, { status });
      
      // Mettre à jour le statut du livre
      setAuthorBooks(prev => 
        prev.map(book => 
          book.id === bookId ? { ...book, status: status } : book
        )
      );

      return response.data.book;
    } catch (error) {
      console.error('Erreur lors du changement de statut:', error);
      setError('Erreur lors du changement de statut');
      throw error;
    }
  };

  // Obtenir les statistiques de performance
  const getPerformanceStats = () => {
    if (!authorStats) return null;

    const totalBooks = authorStats.totalBooks;
    const publishedBooks = authorBooks.filter(book => book.status === 'published').length;
    const draftBooks = totalBooks - publishedBooks;
    const averageSalesPerBook = totalBooks > 0 ? Math.round(authorStats.totalSales / totalBooks) : 0;
    const averageRevenuePerBook = totalBooks > 0 ? Math.round(authorStats.totalRevenue / totalBooks) : 0;

    return {
      totalBooks,
      publishedBooks,
      draftBooks,
      averageSalesPerBook,
      averageRevenuePerBook,
      totalSales: authorStats.totalSales,
      totalRevenue: authorStats.totalRevenue,
      averageRating: authorStats.averageRating,
      totalReviews: authorStats.totalReviews
    };
  };

  // Obtenir les tendances de vente
  const getSalesTrends = () => {
    if (!authorStats?.monthlySales) return [];
    
    return authorStats.monthlySales.map(month => ({
      ...month,
      growth: month.sales > 0 ? Math.round(((month.sales - (authorStats.monthlySales[authorStats.monthlySales.indexOf(month) - 1]?.sales || 0)) / (authorStats.monthlySales[authorStats.monthlySales.indexOf(month) - 1]?.sales || 1)) * 100) : 0
    }));
  };

  // Obtenir les livres les plus performants
  const getTopPerformingBooks = (limit = 5) => {
    return authorBooks
      .filter(book => book.status === 'published')
      .sort((a, b) => b.sales - a.sales)
      .slice(0, limit);
  };

  // Obtenir les livres récents
  const getRecentBooks = (limit = 5) => {
    return authorBooks
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, limit);
  };

  // Formater la devise
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'EUR'
    }).format(amount);
  };

  // Formater les nombres
  const formatNumber = (number) => {
    return new Intl.NumberFormat('fr-FR').format(number);
  };

  const value = {
    authorBooks,
    authorStats,
    loading,
    error,
    hasDataError,
    fetchAuthorStats,
    fetchAuthorBooks,
    uploadBook,
    updateBook,
    deleteBook,
    toggleBookStatus,
    getPerformanceStats,
    getSalesTrends,
    getTopPerformingBooks,
    getRecentBooks,
    formatCurrency,
    formatNumber
  };

  return (
    <AuthorContext.Provider value={value}>
      {children}
    </AuthorContext.Provider>
  );
};

import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Loader2, AlertCircle, ArrowLeft } from 'lucide-react';
import { useReader } from '../../contexts/ReaderContext';
import { useBooks } from '../../contexts/BookContext';
import BookReader from '../../components/Reader/BookReader';

const Reader = () => {
  const { bookId } = useParams();
  const navigate = useNavigate();
  const { openBook, currentBook, isLoading } = useReader();
  const { books, loading: booksLoading } = useBooks();

  // Charger le livre au montage
  useEffect(() => {
    if (bookId && books.length > 0) {
      const book = books.find(b => b.id === parseInt(bookId));
      if (book) {
        openBook(book);
      }
    }
  }, [bookId, books, openBook]);

  const handleGoBack = () => {
    navigate(-1);
  };

  if (booksLoading || isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-12 w-12 text-primary-600 animate-spin mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Chargement du livre
          </h3>
          <p className="text-gray-600">
            Préparation de la lecture...
          </p>
        </div>
      </div>
    );
  }

  if (!currentBook) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <AlertCircle className="h-16 w-16 text-red-500 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Livre non trouvé
          </h3>
          <p className="text-gray-600 mb-6">
            Le livre que vous recherchez n'existe pas ou n'est plus disponible.
          </p>
          <motion.button
            onClick={handleGoBack}
            className="inline-flex items-center space-x-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Retour</span>
          </motion.button>
        </div>
      </div>
    );
  }

  return <BookReader />;
};

export default Reader;

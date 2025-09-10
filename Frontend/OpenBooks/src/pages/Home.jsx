import { useState, useEffect } from 'react';
import { setDocumentTitle, setMetaDescription, setCanonical } from '../utils/seo';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Typewriter } from 'react-simple-typewriter';
import { ArrowRight, BookOpen, Star, Users, Award } from 'lucide-react';
import BookCard from '../components/Books/BookCard';
import CategoryCard from '../components/Categories/CategoryCard';
import { useBooks } from '../contexts/BookContext';
import { useAuth } from '../contexts/AuthContext';
import ErrorMessage from '../components/ErrorMessage';
import LoadingSpinner from '../components/LoadingSpinner';

// Slides pour le Hero avec texte Typewriter
const slides = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=1470&q=80',
    texts: ["Votre bibliothèque numérique moderne", "Découvrez des milliers de livres à portée de main"]
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=1470&q=80',
    texts: ["Lecture immersive sur tous vos appareils", "Fiction, science, romance et bien plus"]
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1529655683826-aba9b3e77383?auto=format&fit=crop&w=1470&q=80',
    texts: ["Explorez des livres sélectionnés pour vous", "Créez votre bibliothèque personnelle"]
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=1470&q=80',
    texts: ["Apprenez à votre rythme", "Profitez de la lecture où que vous soyez"]
  }
];

const Home = () => {
  const { featuredBooks = [], fetchFeaturedBooks, loading, error, hasDataError } = useBooks();
  const { isAuthenticated } = useAuth();
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto slide toutes les 5 secondes
  useEffect(() => {
    // SEO
    setDocumentTitle('Accueil');
    setMetaDescription("OpenBooks - Votre bibliothèque numérique moderne. Découvrez des milliers de livres.");
    setCanonical(window.location.href);

    fetchFeaturedBooks();
  
    const timer = setInterval(() => {
      setCurrentSlide((prev) => {
        return (prev + 1) % slides.length;
      });
    }, 5000); // slide toutes les 5 secondes
  
    return () => clearInterval(timer);
  }, [fetchFeaturedBooks]);
  

  const stats = [
    { icon: BookOpen, label: 'Livres disponibles', value: '10,000+', color: 'text-blue-700' },
    { icon: Star, label: 'Avis positifs', value: '98%', color: 'text-yellow-500' },
    { icon: Users, label: 'Lecteurs actifs', value: '50,000+', color: 'text-indigo-600' },
    { icon: Award, label: 'Support 24/7', value: 'Disponible', color: 'text-green-600' },
  ];

  const categories = [
    { id: 1, name: 'Fiction', icon: BookOpen, count: 1250, color: 'from-blue-500 to-blue-600' },
    { id: 2, name: 'Non-Fiction', icon: BookOpen, count: 890, color: 'from-green-500 to-green-600' },
    { id: 3, name: 'Science-Fiction', icon: BookOpen, count: 456, color: 'from-purple-500 to-purple-600' },
    { id: 4, name: 'Romance', icon: BookOpen, count: 678, color: 'from-pink-500 to-pink-600' },
    { id: 5, name: 'Thriller', icon: BookOpen, count: 543, color: 'from-red-500 to-red-600' },
    { id: 6, name: 'Biographie', icon: BookOpen, count: 234, color: 'from-yellow-500 to-yellow-600' },
  ];

  const safeFeaturedBooks = Array.isArray(featuredBooks) ? featuredBooks : [];

  return (
    <div className="min-h-screen">

      {/* Hero Carousel Section */}
      <section className="relative h-[500px] sm:h-[600px] md:h-[700px] w-full overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={slides[currentSlide].id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0 w-full h-full"
          >
            <img
              src={slides[currentSlide].image}
              alt={`Slide ${currentSlide + 1}`}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/30"></div>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6">
                <Typewriter
                  words={slides[currentSlide].texts}
                  loop={0}
                  cursor
                  cursorStyle="|"
                  typeSpeed={70}
                  deleteSpeed={50}
                  delaySpeed={2000}
                />
              </h1>
              <p className="text-lg sm:text-xl text-gray-200 mb-6 max-w-2xl">
                Accédez à des milliers de livres numériques, de la fiction aux biographies et ouvrages techniques.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/search"
                  className="bg-white text-blue-700 font-semibold py-4 px-8 rounded-xl shadow-lg hover:bg-gray-100 transition"
                >
                  Explorer le catalogue <ArrowRight className="ml-2 inline-block h-5 w-5" />
                </Link>
                {!isAuthenticated && (
                  <Link
                    to="/register"
                    className="border-2 border-white text-white hover:bg-white hover:text-blue-700 font-semibold py-4 px-8 rounded-xl transition"
                  >
                    Créer un compte
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation manuelle (cercles) */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-3">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`w-3 h-3 rounded-full transition-all ${
                idx === currentSlide ? 'bg-white' : 'bg-white/50 hover:bg-white'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, idx) => (
              <div key={idx} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-xl mb-4 shadow">
                  <stat.icon className={`h-8 w-8 ${stat.color}`} />
                </div>
                <h3 className="text-2xl font-bold mb-1">{stat.value}</h3>
                <p className="text-gray-700">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Books Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold">Livres en vedette</h2>
            <Link to="/search" className="text-blue-700 font-medium flex items-center hover:text-blue-800">
              Voir tout <ArrowRight className="ml-1 h-5 w-5" />
            </Link>
          </div>
          {loading && (
            <LoadingSpinner 
              text="Chargement des livres..." 
              className="py-12"
              size="large"
            />
          )}

          {(error || hasDataError) && !loading && (
            <ErrorMessage 
              error={error}
              hasDataError={hasDataError}
              variant="subtle"
              className="mb-8"
            />
          )}

          {!loading && !error && !hasDataError && safeFeaturedBooks.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500">Aucun livre disponible pour le moment</p>
            </div>
          )}

          {!loading && safeFeaturedBooks.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {safeFeaturedBooks.slice(0, 4).map((book) => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 text-center mb-12">
          <h2 className="text-3xl font-bold mb-3">Explorez par catégorie</h2>
          <p className="text-gray-700">Trouvez le type de livre qui vous intéresse parmi nos nombreuses catégories</p>
        </div>
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;

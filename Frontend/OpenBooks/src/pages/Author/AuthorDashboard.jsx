import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  BookOpen, 
  BarChart3, 
  Settings, 
  TrendingUp,
  Users,
  MessageCircle,
  Calendar,
  Award,
  Eye,
  Download
} from 'lucide-react';
import { useAuthor } from '../../contexts/AuthorContext';
import { useAuth } from '../../contexts/AuthContext';
import StatsCards from '../../components/Author/StatsCards';
import SalesChart from '../../components/Author/SalesChart';
import BookManagement from '../../components/Author/BookManagement';

const AuthorDashboard = () => {
  const { 
    authorStats, 
    getTopPerformingBooks, 
    getRecentBooks,
    formatCurrency,
    formatNumber 
  } = useAuthor();
  const { user } = useAuth();
  
  const [activeTab, setActiveTab] = useState('overview');

  const tabs = [
    { id: 'overview', label: 'Vue d\'ensemble', icon: BarChart3 },
    { id: 'books', label: 'Mes Livres', icon: BookOpen },
    { id: 'analytics', label: 'Analyses', icon: TrendingUp },
    { id: 'reviews', label: 'Avis', icon: MessageCircle },
    { id: 'settings', label: 'Paramètres', icon: Settings }
  ];

  const topBooks = getTopPerformingBooks(3);
  const recentBooks = getRecentBooks(3);

  const renderOverview = () => (
    <div className="space-y-8">
      {/* Statistiques principales */}
      <StatsCards />

      {/* Graphique des ventes */}
      <SalesChart />

      {/* Contenu en deux colonnes */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Top livres performants */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <div className="bg-yellow-100 p-2 rounded-lg">
                <Award className="h-6 w-6 text-yellow-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  Top Performances
                </h3>
                <p className="text-sm text-gray-600">
                  Vos livres les mieux vendus
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {topBooks.map((book, index) => (
              <motion.div
                key={book.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="flex-shrink-0">
                  <div className="w-12 h-16 bg-gray-200 rounded-lg overflow-hidden">
                    {book.cover ? (
                      <img
                        src={book.cover}
                        alt={book.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <BookOpen className="h-6 w-6 text-gray-400" />
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-gray-900 truncate">
                    {book.title}
                  </h4>
                  <p className="text-sm text-gray-600">
                    {formatNumber(book.sales)} ventes
                  </p>
                  <p className="text-sm text-green-600 font-medium">
                    {formatCurrency(book.revenue)}
                  </p>
                </div>

                <div className="flex-shrink-0">
                  <div className="flex items-center space-x-1">
                    <span className="text-lg font-bold text-yellow-600">
                      #{index + 1}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}

            {topBooks.length === 0 && (
              <div className="text-center py-8">
                <Award className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">Aucune donnée de performance disponible</p>
              </div>
            )}
          </div>
        </div>

        {/* Activité récente */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <div className="bg-blue-100 p-2 rounded-lg">
                <Calendar className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  Activité Récente
                </h3>
                <p className="text-sm text-gray-600">
                  Vos dernières actions
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {recentBooks.map((book, index) => (
              <motion.div
                key={book.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg"
              >
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                    <BookOpen className="h-5 w-5 text-primary-600" />
                  </div>
                </div>

                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900">
                    {book.status === 'published' ? 'Livre publié' : 'Brouillon créé'}
                  </p>
                  <p className="text-sm text-gray-600 truncate">
                    {book.title}
                  </p>
                  <p className="text-xs text-gray-500">
                    {new Date(book.createdAt).toLocaleDateString('fr-FR')}
                  </p>
                </div>

                <div className="flex-shrink-0">
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                    book.status === 'published' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {book.status === 'published' ? 'Publié' : 'Brouillon'}
                  </span>
                </div>
              </motion.div>
            ))}

            {recentBooks.length === 0 && (
              <div className="text-center py-8">
                <Calendar className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">Aucune activité récente</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Statistiques détaillées */}
      {authorStats && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center space-x-3 mb-4">
              <div className="bg-green-100 p-3 rounded-lg">
                <TrendingUp className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">Ventes ce mois</h4>
                <p className="text-2xl font-bold text-green-600">
                  {formatNumber(authorStats.monthlySales?.[authorStats.monthlySales.length - 1]?.sales || 0)}
                </p>
              </div>
            </div>
            <p className="text-sm text-gray-600">
              +12% par rapport au mois dernier
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center space-x-3 mb-4">
              <div className="bg-blue-100 p-3 rounded-lg">
                <Users className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">Lecteurs actifs</h4>
                <p className="text-2xl font-bold text-blue-600">
                  {formatNumber(authorStats.totalReviews * 3)}
                </p>
              </div>
            </div>
            <p className="text-sm text-gray-600">
              Estimation basée sur les avis
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center space-x-3 mb-4">
              <div className="bg-purple-100 p-3 rounded-lg">
                <MessageCircle className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">Avis reçus</h4>
                <p className="text-2xl font-bold text-purple-600">
                  {formatNumber(authorStats.totalReviews)}
                </p>
              </div>
            </div>
            <p className="text-sm text-gray-600">
              Note moyenne: {authorStats.averageRating.toFixed(1)}/5
            </p>
          </div>
        </div>
      )}
    </div>
  );

  const renderBooks = () => (
    <BookManagement />
  );

  const renderAnalytics = () => (
    <div className="space-y-8">
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">
          Analyses Détaillées
        </h3>
        <div className="text-center py-12">
          <BarChart3 className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <h4 className="text-lg font-medium text-gray-900 mb-2">
            Analyses avancées
          </h4>
          <p className="text-gray-600">
            Fonctionnalité en cours de développement
          </p>
        </div>
      </div>
    </div>
  );

  const renderReviews = () => (
    <div className="space-y-8">
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">
          Avis et Commentaires
        </h3>
        <div className="text-center py-12">
          <MessageCircle className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <h4 className="text-lg font-medium text-gray-900 mb-2">
            Gestion des avis
          </h4>
          <p className="text-gray-600">
            Interface de gestion des avis en cours de développement
          </p>
        </div>
      </div>
    </div>
  );

  const renderSettings = () => (
    <div className="space-y-8">
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">
          Paramètres Auteur
        </h3>
        <div className="text-center py-12">
          <Settings className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <h4 className="text-lg font-medium text-gray-900 mb-2">
            Configuration
          </h4>
          <p className="text-gray-600">
            Paramètres de profil auteur en cours de développement
          </p>
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return renderOverview();
      case 'books':
        return renderBooks();
      case 'analytics':
        return renderAnalytics();
      case 'reviews':
        return renderReviews();
      case 'settings':
        return renderSettings();
      default:
        return renderOverview();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* En-tête */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center space-x-4 mb-6">
            <div className="bg-primary-100 p-4 rounded-2xl">
              <BookOpen className="h-10 w-10 text-primary-600" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Dashboard Auteur
              </h1>
              <p className="text-gray-600">
                Bienvenue, {user?.name || 'Auteur'} • Gérez vos livres et suivez vos performances
              </p>
            </div>
          </div>

          {/* Navigation par onglets */}
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                      activeTab === tab.id
                        ? 'border-primary-500 text-primary-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </motion.div>

        {/* Contenu principal */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {renderContent()}
        </motion.div>
      </div>
    </div>
  );
};

export default AuthorDashboard;

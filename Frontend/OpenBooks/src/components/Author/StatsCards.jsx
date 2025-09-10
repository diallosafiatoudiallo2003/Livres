import { motion } from 'framer-motion';
import { 
  BookOpen, 
  TrendingUp, 
  DollarSign, 
  Star, 
  Eye, 
  MessageCircle,
  Users,
  Calendar
} from 'lucide-react';
import { useAuthor } from '../../contexts/AuthorContext';

const StatsCards = () => {
  const { getPerformanceStats, formatCurrency, formatNumber } = useAuthor();
  const stats = getPerformanceStats();

  if (!stats) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[...Array(4)].map((_, index) => (
          <div key={index} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 animate-pulse">
            <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
            <div className="h-8 bg-gray-200 rounded w-1/2"></div>
          </div>
        ))}
      </div>
    );
  }

  const statsData = [
    {
      title: 'Livres Publiés',
      value: stats.publishedBooks,
      total: stats.totalBooks,
      icon: BookOpen,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
      change: '+12%',
      changeType: 'positive'
    },
    {
      title: 'Ventes Total',
      value: formatNumber(stats.totalSales),
      icon: TrendingUp,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
      change: '+8.2%',
      changeType: 'positive'
    },
    {
      title: 'Revenus Total',
      value: formatCurrency(stats.totalRevenue),
      icon: DollarSign,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
      change: '+15.3%',
      changeType: 'positive'
    },
    {
      title: 'Note Moyenne',
      value: stats.averageRating.toFixed(1),
      icon: Star,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-100',
      change: '+0.2',
      changeType: 'positive'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {statsData.map((stat, index) => (
        <motion.div
          key={stat.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow"
        >
          <div className="flex items-center justify-between mb-4">
            <div className={`p-3 rounded-lg ${stat.bgColor}`}>
              <stat.icon className={`h-6 w-6 ${stat.color}`} />
            </div>
            <div className={`text-sm font-medium px-2 py-1 rounded-full ${
              stat.changeType === 'positive' 
                ? 'text-green-600 bg-green-100' 
                : 'text-red-600 bg-red-100'
            }`}>
              {stat.change}
            </div>
          </div>
          
          <div className="space-y-1">
            <h3 className="text-2xl font-bold text-gray-900">
              {stat.value}
              {stat.total && (
                <span className="text-sm font-normal text-gray-500 ml-1">
                  / {stat.total}
                </span>
              )}
            </h3>
            <p className="text-sm text-gray-600">{stat.title}</p>
          </div>

          {/* Barre de progression pour les livres publiés */}
          {stat.title === 'Livres Publiés' && (
            <div className="mt-4">
              <div className="flex justify-between text-xs text-gray-500 mb-1">
                <span>Publiés</span>
                <span>{Math.round((stats.publishedBooks / stats.totalBooks) * 100)}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <motion.div
                  className="bg-blue-600 h-2 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${(stats.publishedBooks / stats.totalBooks) * 100}%` }}
                  transition={{ delay: 0.5, duration: 1 }}
                />
              </div>
            </div>
          )}
        </motion.div>
      ))}
    </div>
  );
};

export default StatsCards;

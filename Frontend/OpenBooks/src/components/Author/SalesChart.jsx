import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  TrendingDown, 
  Calendar,
  BarChart3,
  LineChart
} from 'lucide-react';
import { useAuthor } from '../../contexts/AuthorContext';

const SalesChart = () => {
  const { getSalesTrends, formatCurrency, formatNumber } = useAuthor();
  const [chartType, setChartType] = useState('line'); // 'line' ou 'bar'
  const [timeRange, setTimeRange] = useState('6months'); // '3months', '6months', '1year'
  
  const salesData = getSalesTrends();
  
  if (!salesData || salesData.length === 0) {
    return (
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded w-1/3 mb-4"></div>
          <div className="h-64 bg-gray-200 rounded"></div>
        </div>
      </div>
    );
  }

  // Filtrer les données selon la période sélectionnée
  const getFilteredData = () => {
    const ranges = {
      '3months': 3,
      '6months': 6,
      '1year': 12
    };
    return salesData.slice(-ranges[timeRange]);
  };

  const filteredData = getFilteredData();
  const maxSales = Math.max(...filteredData.map(d => d.sales));
  const maxRevenue = Math.max(...filteredData.map(d => d.revenue));

  // Calculer les tendances
  const calculateTrend = (data, field) => {
    if (data.length < 2) return 0;
    const first = data[0][field];
    const last = data[data.length - 1][field];
    return ((last - first) / first) * 100;
  };

  const salesTrend = calculateTrend(filteredData, 'sales');
  const revenueTrend = calculateTrend(filteredData, 'revenue');

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
      {/* En-tête */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-1">
            Évolution des Ventes
          </h3>
          <p className="text-sm text-gray-600">
            Performance de vos livres sur la période sélectionnée
          </p>
        </div>
        
        <div className="flex items-center space-x-3 mt-4 sm:mt-0">
          {/* Sélecteur de période */}
          <div className="flex items-center space-x-2">
            <Calendar className="h-4 w-4 text-gray-500" />
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="text-sm border border-gray-300 rounded-lg px-3 py-1 focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="3months">3 mois</option>
              <option value="6months">6 mois</option>
              <option value="1year">1 an</option>
            </select>
          </div>

          {/* Sélecteur de type de graphique */}
          <div className="flex items-center bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setChartType('line')}
              className={`p-2 rounded-md transition-colors ${
                chartType === 'line' 
                  ? 'bg-white text-primary-600 shadow-sm' 
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <LineChart className="h-4 w-4" />
            </button>
            <button
              onClick={() => setChartType('bar')}
              className={`p-2 rounded-md transition-colors ${
                chartType === 'bar' 
                  ? 'bg-white text-primary-600 shadow-sm' 
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <BarChart3 className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Indicateurs de tendance */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <div className="bg-blue-50 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-blue-600 font-medium">Ventes</p>
              <p className="text-2xl font-bold text-blue-900">
                {formatNumber(filteredData[filteredData.length - 1]?.sales || 0)}
              </p>
            </div>
            <div className={`flex items-center space-x-1 ${
              salesTrend >= 0 ? 'text-green-600' : 'text-red-600'
            }`}>
              {salesTrend >= 0 ? (
                <TrendingUp className="h-4 w-4" />
              ) : (
                <TrendingDown className="h-4 w-4" />
              )}
              <span className="text-sm font-medium">
                {Math.abs(salesTrend).toFixed(1)}%
              </span>
            </div>
          </div>
        </div>

        <div className="bg-green-50 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-green-600 font-medium">Revenus</p>
              <p className="text-2xl font-bold text-green-900">
                {formatCurrency(filteredData[filteredData.length - 1]?.revenue || 0)}
              </p>
            </div>
            <div className={`flex items-center space-x-1 ${
              revenueTrend >= 0 ? 'text-green-600' : 'text-red-600'
            }`}>
              {revenueTrend >= 0 ? (
                <TrendingUp className="h-4 w-4" />
              ) : (
                <TrendingDown className="h-4 w-4" />
              )}
              <span className="text-sm font-medium">
                {Math.abs(revenueTrend).toFixed(1)}%
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Graphique */}
      <div className="h-64 relative">
        {chartType === 'line' ? (
          <LineChartComponent data={filteredData} maxSales={maxSales} maxRevenue={maxRevenue} />
        ) : (
          <BarChartComponent data={filteredData} maxSales={maxSales} maxRevenue={maxRevenue} />
        )}
      </div>

      {/* Légende */}
      <div className="flex items-center justify-center space-x-6 mt-4 pt-4 border-t border-gray-200">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
          <span className="text-sm text-gray-600">Ventes</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
          <span className="text-sm text-gray-600">Revenus (€)</span>
        </div>
      </div>
    </div>
  );
};

// Composant de graphique en ligne
const LineChartComponent = ({ data, maxSales, maxRevenue }) => {
  const width = 100;
  const height = 100;
  
  const getX = (index) => (index / (data.length - 1)) * width;
  const getSalesY = (sales) => height - (sales / maxSales) * height;
  const getRevenueY = (revenue) => height - (revenue / maxRevenue) * height;

  const salesPath = data.map((point, index) => {
    const x = getX(index);
    const y = getSalesY(point.sales);
    return `${index === 0 ? 'M' : 'L'} ${x} ${y}`;
  }).join(' ');

  const revenuePath = data.map((point, index) => {
    const x = getX(index);
    const y = getRevenueY(point.revenue);
    return `${index === 0 ? 'M' : 'L'} ${x} ${y}`;
  }).join(' ');

  return (
    <svg viewBox="0 0 100 100" className="w-full h-full">
      {/* Grille */}
      {[0, 25, 50, 75, 100].map(y => (
        <line
          key={y}
          x1="0"
          y1={y}
          x2="100"
          y2={y}
          stroke="#f3f4f6"
          strokeWidth="0.5"
        />
      ))}
      
      {/* Lignes de données */}
      <path
        d={salesPath}
        fill="none"
        stroke="#3b82f6"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={revenuePath}
        fill="none"
        stroke="#10b981"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      
      {/* Points de données */}
      {data.map((point, index) => (
        <g key={index}>
          <circle
            cx={getX(index)}
            cy={getSalesY(point.sales)}
            r="1.5"
            fill="#3b82f6"
          />
          <circle
            cx={getX(index)}
            cy={getRevenueY(point.revenue)}
            r="1.5"
            fill="#10b981"
          />
        </g>
      ))}
    </svg>
  );
};

// Composant de graphique en barres
const BarChartComponent = ({ data, maxSales, maxRevenue }) => {
  const barWidth = 100 / data.length * 0.6;
  const barSpacing = 100 / data.length * 0.4;

  return (
    <svg viewBox="0 0 100 100" className="w-full h-full">
      {/* Grille */}
      {[0, 25, 50, 75, 100].map(y => (
        <line
          key={y}
          x1="0"
          y1={y}
          x2="100"
          y2={y}
          stroke="#f3f4f6"
          strokeWidth="0.5"
        />
      ))}
      
      {/* Barres */}
      {data.map((point, index) => {
        const x = index * (100 / data.length) + barSpacing / 2;
        const salesHeight = (point.sales / maxSales) * 100;
        const revenueHeight = (point.revenue / maxRevenue) * 100;
        
        return (
          <g key={index}>
            {/* Barre des ventes */}
            <rect
              x={x}
              y={100 - salesHeight}
              width={barWidth / 2}
              height={salesHeight}
              fill="#3b82f6"
              opacity="0.8"
            />
            {/* Barre des revenus */}
            <rect
              x={x + barWidth / 2}
              y={100 - revenueHeight}
              width={barWidth / 2}
              height={revenueHeight}
              fill="#10b981"
              opacity="0.8"
            />
          </g>
        );
      })}
    </svg>
  );
};

export default SalesChart;

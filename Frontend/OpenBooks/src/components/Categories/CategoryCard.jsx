import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const CategoryCard = ({ category }) => {
  return (
    <motion.div 
      whileHover={{ y: -6 }} 
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="w-full"
    >
      <Link 
        to={`/search?category=${encodeURIComponent(category.name)}`}
        className="group block"
      >
        <div className="relative overflow-hidden rounded-2xl shadow-md bg-white p-6 text-center transition hover:shadow-xl">
          
          {/* Gradient léger en fond */}
          <div 
            className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-10 group-hover:opacity-20 transition-opacity duration-300`}
          ></div>
          
          {/* Contenu principal */}
          <div className="relative z-10 flex flex-col items-center">
            {/* Icône de catégorie */}
            <motion.div 
              className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${category.color} rounded-2xl mb-4 text-2xl shadow-lg group-hover:shadow-xl transition-all duration-300`}
              whileHover={{ scale: 1.1, rotate: 4 }}
            >
              <category.icon className="h-8 w-8 text-white" />
            </motion.div>
            
            {/* Nom de catégorie */}
            <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-primary-600 transition-colors duration-200 text-lg">
              {category.name}
            </h3>
            
            {/* Nombre de livres */}
            <p className="text-sm text-gray-600 font-medium mb-4">
              {category.count.toLocaleString()} livres
            </p>
            
            {/* Bouton Explorer (apparition au hover) */}
            <motion.div 
              className="flex items-center justify-center text-primary-600 font-medium text-sm"
              initial={{ opacity: 0, y: 10 }}
              whileHover={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
            >
              <span>Explorer</span>
              <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform duration-200" />
            </motion.div>
          </div>
          
          {/* Effet de brillance */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
        </div>
      </Link>
    </motion.div>
  );
};

export default CategoryCard;

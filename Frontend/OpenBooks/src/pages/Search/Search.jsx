import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Filter, Grid, List, Search as SearchIcon, X as XIcon } from 'lucide-react';
import { useBooks } from '../../contexts/BookContext';
import BookCard from '../../components/Books/BookCard';
import { setDocumentTitle, setMetaDescription, setCanonical } from '../../utils/seo';

const Search = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { books, loading, searchBooks } = useBooks();

  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [filters, setFilters] = useState({
    category: searchParams.get('category') || '',
    priceMin: searchParams.get('priceMin') || '',
    priceMax: searchParams.get('priceMax') || '',
    rating: searchParams.get('rating') || '',
    sortBy: searchParams.get('sortBy') || 'relevance',
    popularity: searchParams.get('popularity') || ''
  });
  const [viewMode, setViewMode] = useState('grid');
  const [showFilters, setShowFilters] = useState(false);

  const categories = ['Fiction', 'Non-Fiction', 'Science-Fiction', 'Romance', 'Thriller', 'Biographie', 'Histoire', 'Philosophie', 'Sciences', 'Art'];
  const priceRanges = [
    { label: 'Tous les prix', value: '' },
    { label: 'Moins de 1000 FCFA', value: '0-1000' },
    { label: '1000 - 2000 FCFA', value: '1000-2000' },
    { label: '2000 - 5000 FCFA', value: '2000-5000' },
    { label: 'Plus de 5000 FCFA', value: '5000-999999' }
  ];
  const ratings = [
    { label: 'Toutes les notes', value: '' },
    { label: '4 étoiles et plus', value: '4' },
    { label: '3 étoiles et plus', value: '3' },
    { label: '2 étoiles et plus', value: '2' }
  ];
  const sortOptions = [
    { label: 'Pertinence', value: 'relevance' },
    { label: 'Prix croissant', value: 'price-asc' },
    { label: 'Prix décroissant', value: 'price-desc' },
    { label: 'Note', value: 'rating' },
    { label: 'Date de publication', value: 'date' },
    { label: 'Popularité', value: 'popularity' }
  ];

  useEffect(() => {
    const query = searchParams.get('q') || '';
    const category = searchParams.get('category') || '';
    if (query || category) handleSearch();
    // SEO
    setDocumentTitle(query ? `Recherche: ${query}` : 'Recherche');
    setMetaDescription('Recherchez des livres par auteur, catégorie, prix et popularité.');
    setCanonical(window.location.href);
  }, [searchParams]);

  const handleSearch = async () => {
    const searchFilters = { ...filters, q: searchQuery };
    const newSearchParams = new URLSearchParams();
    if (searchQuery) newSearchParams.set('q', searchQuery);
    if (filters.category) newSearchParams.set('category', filters.category);
    if (filters.priceMin) newSearchParams.set('priceMin', filters.priceMin);
    if (filters.priceMax) newSearchParams.set('priceMax', filters.priceMax);
    if (filters.rating) newSearchParams.set('rating', filters.rating);
    if (filters.sortBy) newSearchParams.set('sortBy', filters.sortBy);
    if (filters.popularity) newSearchParams.set('popularity', filters.popularity);
    setSearchParams(newSearchParams);
    await searchBooks(searchQuery, searchFilters);
  };

  const handleFilterChange = (key, value) => setFilters(prev => ({ ...prev, [key]: value }));
  const clearFilters = () => { setFilters({ category:'', priceMin:'', priceMax:'', rating:'', sortBy:'relevance', popularity:'' }); setSearchQuery(''); setSearchParams({}); };

  const removeFilter = (key) => {
    const newFilters = { ...filters, [key]: '' };
    setFilters(newFilters);
    const params = new URLSearchParams(searchParams);
    params.delete(key);
    setSearchParams(params);
    searchBooks(searchQuery, { ...newFilters, q: searchQuery });
  };

  const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.05 } } };
  const itemVariants = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 max-w-7xl mx-auto">
      {/* Header + Search */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Recherche de livres</h1>
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher un livre, un auteur..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-shadow shadow-sm hover:shadow-md"
            />
          </div>
          <button onClick={handleSearch} className="btn-primary px-8 py-3">Rechercher</button>
          <button onClick={() => setShowFilters(!showFilters)} className="btn-secondary flex items-center gap-2 px-6 py-3">
            <Filter className="h-5 w-5" /> Filtres
          </button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Filters */}
        <motion.div animate={{ height: showFilters ? 'auto' : 0 }} className={`lg:w-64 overflow-hidden transition-all duration-500`}>
          <div className="bg-white rounded-lg shadow p-6 sticky top-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Filtres</h3>
              <button onClick={clearFilters} className="text-sm text-primary-600 hover:text-primary-700">Effacer tout</button>
            </div>
            {/* Categories */}
            <div className="mb-6">
              <h4 className="font-medium text-gray-900 mb-3">Catégorie</h4>
              <select value={filters.category} onChange={(e) => handleFilterChange('category', e.target.value)} className="w-full input-field">
                <option value="">Toutes les catégories</option>
                {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
            </div>
            {/* Price */}
            <div className="mb-6">
              <h4 className="font-medium text-gray-900 mb-3">Prix</h4>
              <div className="space-y-2">
                {priceRanges.map(range => (
                  <label key={range.value} className="flex items-center gap-2">
                    <input type="radio" name="priceRange" value={range.value} checked={filters.priceMin === range.value.split('-')[0] && filters.priceMax === range.value.split('-')[1]} onChange={e => { const [min,max] = e.target.value.split('-'); handleFilterChange('priceMin', min||''); handleFilterChange('priceMax', max||''); }} className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300" />
                    <span className="text-gray-700 text-sm">{range.label}</span>
                  </label>
                ))}
              </div>
            </div>
            {/* Rating */}
            <div className="mb-6">
              <h4 className="font-medium text-gray-900 mb-3">Note minimum</h4>
              <select value={filters.rating} onChange={(e) => handleFilterChange('rating', e.target.value)} className="w-full input-field">
                {ratings.map(r => <option key={r.value} value={r.value}>{r.label}</option>)}
              </select>
            </div>
            {/* Popularity */}
            <div className="mb-6">
              <h4 className="font-medium text-gray-900 mb-3">Popularité</h4>
              <select value={filters.popularity} onChange={(e) => handleFilterChange('popularity', e.target.value)} className="w-full input-field">
                <option value="">Toutes</option>
                <option value="most-viewed">Les plus consultés</option>
                <option value="most-sold">Les plus vendus</option>
              </select>
            </div>
            {/* Sort */}
            <div className="mb-6">
              <h4 className="font-medium text-gray-900 mb-3">Trier par</h4>
              <select value={filters.sortBy} onChange={(e) => handleFilterChange('sortBy', e.target.value)} className="w-full input-field">
                {sortOptions.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
              </select>
            </div>
          </div>
        </motion.div>

        {/* Results */}
        <div className="flex-1">
          {/* Active filter pills */}
          <div className="flex flex-wrap items-center gap-2 mb-4">
            {filters.category && (
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-gray-100 text-sm">
                Catégorie: {filters.category}
                <button className="text-gray-500 hover:text-gray-700" onClick={() => removeFilter('category')} aria-label="Retirer le filtre catégorie">
                  <XIcon className="w-4 h-4" />
                </button>
              </span>
            )}
            {(filters.priceMin || filters.priceMax) && (
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-gray-100 text-sm">
                Prix: {filters.priceMin || '0'} - {filters.priceMax || '∞'}
                <button className="text-gray-500 hover:text-gray-700" onClick={() => { removeFilter('priceMin'); removeFilter('priceMax'); }} aria-label="Retirer le filtre prix">
                  <XIcon className="w-4 h-4" />
                </button>
              </span>
            )}
            {filters.rating && (
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-gray-100 text-sm">
                Note ≥ {filters.rating}
                <button className="text-gray-500 hover:text-gray-700" onClick={() => removeFilter('rating')} aria-label="Retirer le filtre note">
                  <XIcon className="w-4 h-4" />
                </button>
              </span>
            )}
            {filters.popularity && (
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-gray-100 text-sm">
                Popularité: {filters.popularity}
                <button className="text-gray-500 hover:text-gray-700" onClick={() => removeFilter('popularity')} aria-label="Retirer le filtre popularité">
                  <XIcon className="w-4 h-4" />
                </button>
              </span>
            )}
          </div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">{loading ? 'Recherche en cours...' : `${books.length} livre(s) trouvé(s)`}</h2>
            <div className="flex items-center gap-2">
              <button onClick={() => setViewMode('grid')} className={`p-2 rounded ${viewMode==='grid' ? 'bg-primary-100 text-primary-600' : 'text-gray-400 hover:text-gray-600'}`}><Grid className="h-5 w-5"/></button>
              <button onClick={() => setViewMode('list')} className={`p-2 rounded ${viewMode==='list' ? 'bg-primary-100 text-primary-600' : 'text-gray-400 hover:text-gray-600'}`}><List className="h-5 w-5"/></button>
            </div>
          </div>

          {loading ? (
            <motion.div className={viewMode==='grid'?'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6':'space-y-4'} variants={containerVariants} initial="hidden" animate="visible">
              {[...Array(6)].map((_, i) => (
                <motion.div key={i} className="animate-pulse bg-gray-300 rounded-lg h-64"></motion.div>
              ))}
            </motion.div>
          ) : books.length === 0 ? (
            <div className="text-center text-gray-500 py-20 flex flex-col items-center gap-4">
              <SearchIcon className="h-12 w-12 animate-bounce text-gray-400"/>
              <p>Aucun livre trouvé pour votre recherche.</p>
            </div>
          ) : (
            <motion.div className={viewMode==='grid'?'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6':'space-y-4'} variants={containerVariants} initial="hidden" animate="visible">
              {books.map((book) => (
                <motion.div key={book.id} variants={itemVariants} whileHover={{ scale: 1.03, boxShadow: "0 20px 40px rgba(0,0,0,0.15)" }}>
                  <BookCard book={book} viewMode={viewMode}/>
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Search;

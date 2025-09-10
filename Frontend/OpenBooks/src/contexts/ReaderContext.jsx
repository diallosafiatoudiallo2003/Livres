import { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

const ReaderContext = createContext();

export { ReaderContext };

export const useReader = () => {
  const context = useContext(ReaderContext);
  if (!context) {
    throw new Error('useReader must be used within a ReaderProvider');
  }
  return context;
};

// Données de fallback pour le mode hors ligne
const fallbackBookmarks = [
  {
    id: 1,
    bookId: 1,
    page: 15,
    title: 'Chapitre 1 - Introduction',
    note: 'Point important à retenir',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
  },
  {
    id: 2,
    bookId: 1,
    page: 42,
    title: 'Chapitre 2 - Développement',
    note: 'Exemple intéressant',
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000)
  }
];

const fallbackAnnotations = [
  {
    id: 1,
    bookId: 1,
    page: 15,
    x: 100,
    y: 200,
    text: 'Très intéressant !',
    type: 'highlight',
    color: '#fbbf24',
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000)
  }
];

export const ReaderProvider = ({ children }) => {
  const [currentBook, setCurrentBook] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [zoom, setZoom] = useState(100);
  const [bookmarks, setBookmarks] = useState([]);
  const [annotations, setAnnotations] = useState([]);
  const [readingProgress, setReadingProgress] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [showSidebar, setShowSidebar] = useState(false);
  const [sidebarTab, setSidebarTab] = useState('bookmarks'); // 'bookmarks', 'annotations', 'toc'

  // Charger les données de lecture au montage
  useEffect(() => {
    if (currentBook) {
      fetchBookmarks();
      fetchAnnotations();
      fetchReadingProgress();
    }
  }, [currentBook]);

  // Sauvegarder la progression de lecture
  useEffect(() => {
    if (currentBook && currentPage > 0) {
      saveReadingProgress();
    }
  }, [currentBook, currentPage]);

  // Récupérer les marque-pages
  const fetchBookmarks = async () => {
    if (!currentBook) return;
    
    try {
      const response = await axios.get(`/books/${currentBook.id}/bookmarks`);
      setBookmarks(response.data.bookmarks || []);
      return response.data.bookmarks;
    } catch (error) {
      console.error('Erreur lors du chargement des marque-pages:', error);
      if (error.code === 'ERR_NETWORK') {
        console.log('Mode hors ligne - utilisation des marque-pages de fallback');
        setBookmarks(fallbackBookmarks.filter(b => b.bookId === currentBook.id));
        return fallbackBookmarks.filter(b => b.bookId === currentBook.id);
      } else {
        toast.error('Erreur lors du chargement des marque-pages');
      }
    }
  };

  // Récupérer les annotations
  const fetchAnnotations = async () => {
    if (!currentBook) return;
    
    try {
      const response = await axios.get(`/books/${currentBook.id}/annotations`);
      setAnnotations(response.data.annotations || []);
      return response.data.annotations;
    } catch (error) {
      console.error('Erreur lors du chargement des annotations:', error);
      if (error.code === 'ERR_NETWORK') {
        console.log('Mode hors ligne - utilisation des annotations de fallback');
        setAnnotations(fallbackAnnotations.filter(a => a.bookId === currentBook.id));
        return fallbackAnnotations.filter(a => a.bookId === currentBook.id);
      } else {
        toast.error('Erreur lors du chargement des annotations');
      }
    }
  };

  // Récupérer la progression de lecture
  const fetchReadingProgress = async () => {
    if (!currentBook) return;
    
    try {
      const response = await axios.get(`/books/${currentBook.id}/progress`);
      setReadingProgress(prev => ({
        ...prev,
        [currentBook.id]: response.data.progress || { page: 1, percentage: 0 }
      }));
      return response.data.progress;
    } catch (error) {
      console.error('Erreur lors du chargement de la progression:', error);
      if (error.code === 'ERR_NETWORK') {
        console.log('Mode hors ligne - progression par défaut');
        setReadingProgress(prev => ({
          ...prev,
          [currentBook.id]: { page: 1, percentage: 0 }
        }));
        return { page: 1, percentage: 0 };
      }
    }
  };

  // Sauvegarder la progression de lecture
  const saveReadingProgress = async () => {
    if (!currentBook || currentPage <= 0) return;
    
    const percentage = totalPages > 0 ? Math.round((currentPage / totalPages) * 100) : 0;
    const progress = { page: currentPage, percentage };
    
    try {
      await axios.post(`/books/${currentBook.id}/progress`, progress);
      setReadingProgress(prev => ({
        ...prev,
        [currentBook.id]: progress
      }));
    } catch (error) {
      console.error('Erreur lors de la sauvegarde de la progression:', error);
      // Sauvegarde locale en cas d'erreur
      setReadingProgress(prev => ({
        ...prev,
        [currentBook.id]: progress
      }));
    }
  };

  // Ouvrir un livre
  const openBook = async (book) => {
    setIsLoading(true);
    try {
      setCurrentBook(book);
      setCurrentPage(1);
      setZoom(100);
      setIsFullscreen(false);
      setShowSidebar(false);
      
      // Simuler le chargement des métadonnées du PDF
      await new Promise(resolve => setTimeout(resolve, 500));
      setTotalPages(book.pages || 100); // Pages par défaut
      
      toast.success(`Livre "${book.title}" ouvert`);
    } catch (error) {
      console.error('Erreur lors de l\'ouverture du livre:', error);
      toast.error('Erreur lors de l\'ouverture du livre');
    } finally {
      setIsLoading(false);
    }
  };

  // Fermer le livre
  const closeBook = () => {
    setCurrentBook(null);
    setCurrentPage(1);
    setTotalPages(0);
    setIsFullscreen(false);
    setZoom(100);
    setShowSidebar(false);
    setBookmarks([]);
    setAnnotations([]);
  };

  // Navigation par pages
  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const nextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(prev => prev + 1);
    }
  };

  const previousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(prev => prev - 1);
    }
  };

  // Gestion du zoom
  const zoomIn = () => {
    setZoom(prev => Math.min(prev + 25, 300));
  };

  const zoomOut = () => {
    setZoom(prev => Math.max(prev - 25, 50));
  };

  const resetZoom = () => {
    setZoom(100);
  };

  // Gestion du plein écran
  const toggleFullscreen = () => {
    setIsFullscreen(prev => !prev);
  };

  // Gestion de la sidebar
  const toggleSidebar = () => {
    setShowSidebar(prev => !prev);
  };

  const changeSidebarTab = (tab) => {
    setSidebarTab(tab);
    setShowSidebar(true);
  };

  // Gestion des marque-pages
  const addBookmark = async (page, title, note = '') => {
    if (!currentBook) return;
    
    const bookmark = {
      bookId: currentBook.id,
      page,
      title: title || `Page ${page}`,
      note,
      createdAt: new Date()
    };

    try {
      const response = await axios.post(`/books/${currentBook.id}/bookmarks`, bookmark);
      setBookmarks(prev => [response.data.bookmark, ...prev]);
      toast.success('Marque-page ajouté');
      return response.data.bookmark;
    } catch (error) {
      console.error('Erreur lors de l\'ajout du marque-page:', error);
      // Ajout local en cas d'erreur
      const localBookmark = { ...bookmark, id: Date.now() };
      setBookmarks(prev => [localBookmark, ...prev]);
      toast.success('Marque-page ajouté (mode hors ligne)');
      return localBookmark;
    }
  };

  const removeBookmark = async (bookmarkId) => {
    try {
      await axios.delete(`/bookmarks/${bookmarkId}`);
      setBookmarks(prev => prev.filter(b => b.id !== bookmarkId));
      toast.success('Marque-page supprimé');
    } catch (error) {
      console.error('Erreur lors de la suppression du marque-page:', error);
      // Suppression locale en cas d'erreur
      setBookmarks(prev => prev.filter(b => b.id !== bookmarkId));
      toast.success('Marque-page supprimé (mode hors ligne)');
    }
  };

  // Gestion des annotations
  const addAnnotation = async (page, x, y, text, type = 'highlight', color = '#fbbf24') => {
    if (!currentBook) return;
    
    const annotation = {
      bookId: currentBook.id,
      page,
      x,
      y,
      text,
      type,
      color,
      createdAt: new Date()
    };

    try {
      const response = await axios.post(`/books/${currentBook.id}/annotations`, annotation);
      setAnnotations(prev => [response.data.annotation, ...prev]);
      return response.data.annotation;
    } catch (error) {
      console.error('Erreur lors de l\'ajout de l\'annotation:', error);
      // Ajout local en cas d'erreur
      const localAnnotation = { ...annotation, id: Date.now() };
      setAnnotations(prev => [localAnnotation, ...prev]);
      return localAnnotation;
    }
  };

  const removeAnnotation = async (annotationId) => {
    try {
      await axios.delete(`/annotations/${annotationId}`);
      setAnnotations(prev => prev.filter(a => a.id !== annotationId));
    } catch (error) {
      console.error('Erreur lors de la suppression de l\'annotation:', error);
      // Suppression locale en cas d'erreur
      setAnnotations(prev => prev.filter(a => a.id !== annotationId));
    }
  };

  // Obtenir les annotations pour une page
  const getAnnotationsForPage = (page) => {
    return annotations.filter(annotation => annotation.page === page);
  };

  // Obtenir les marque-pages pour une page
  const getBookmarksForPage = (page) => {
    return bookmarks.filter(bookmark => bookmark.page === page);
  };

  // Calculer le pourcentage de progression
  const getProgressPercentage = () => {
    if (!currentBook || totalPages === 0) return 0;
    return Math.round((currentPage / totalPages) * 100);
  };

  // Formater le temps de lecture estimé
  const getEstimatedReadingTime = () => {
    if (!currentBook || totalPages === 0) return '0 min';
    const remainingPages = totalPages - currentPage;
    const estimatedMinutes = Math.round(remainingPages * 2); // 2 minutes par page
    return `${estimatedMinutes} min`;
  };

  const value = {
    // État
    currentBook,
    currentPage,
    totalPages,
    isFullscreen,
    zoom,
    bookmarks,
    annotations,
    readingProgress,
    isLoading,
    showSidebar,
    sidebarTab,
    
    // Actions
    openBook,
    closeBook,
    goToPage,
    nextPage,
    previousPage,
    zoomIn,
    zoomOut,
    resetZoom,
    toggleFullscreen,
    toggleSidebar,
    changeSidebarTab,
    addBookmark,
    removeBookmark,
    addAnnotation,
    removeAnnotation,
    getAnnotationsForPage,
    getBookmarksForPage,
    getProgressPercentage,
    getEstimatedReadingTime,
    saveReadingProgress
  };

  return (
    <ReaderContext.Provider value={value}>
      {children}
    </ReaderContext.Provider>
  );
};

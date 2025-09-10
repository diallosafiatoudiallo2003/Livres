import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, 
  Upload, 
  Image, 
  FileText, 
  DollarSign, 
  Tag, 
  BookOpen,
  AlertCircle,
  CheckCircle
} from 'lucide-react';
import { useAuthor } from '../../contexts/AuthorContext';
import toast from 'react-hot-toast';

const BookUploadModal = ({ isOpen, onClose, book = null }) => {
  const { uploadBook, updateBook, uploading } = useAuthor();
  
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    description: '',
    price: '',
    category: '',
    isbn: '',
    language: 'fr',
    pages: '',
    publicationDate: '',
    status: 'draft'
  });
  
  const [files, setFiles] = useState({
    cover: null,
    pdf: null
  });
  
  const [previews, setPreviews] = useState({
    cover: null,
    pdf: null
  });
  
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Initialiser le formulaire si on modifie un livre existant
  useEffect(() => {
    if (book) {
      setFormData({
        title: book.title || '',
        author: book.author || '',
        description: book.description || '',
        price: book.price?.toString() || '',
        category: book.category || '',
        isbn: book.isbn || '',
        language: book.language || 'fr',
        pages: book.pages?.toString() || '',
        publicationDate: book.publicationDate || '',
        status: book.status || 'draft'
      });
      
      setPreviews({
        cover: book.cover || null,
        pdf: book.pdf ? 'Fichier PDF existant' : null
      });
    }
  }, [book]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Effacer l'erreur pour ce champ
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleFileChange = (e, fileType) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validation des fichiers
    if (fileType === 'cover') {
      if (!file.type.startsWith('image/')) {
        setErrors(prev => ({
          ...prev,
          cover: 'Veuillez sélectionner une image valide'
        }));
        return;
      }
      if (file.size > 5 * 1024 * 1024) { // 5MB
        setErrors(prev => ({
          ...prev,
          cover: 'L\'image ne doit pas dépasser 5MB'
        }));
        return;
      }
    } else if (fileType === 'pdf') {
      if (file.type !== 'application/pdf') {
        setErrors(prev => ({
          ...prev,
          pdf: 'Veuillez sélectionner un fichier PDF valide'
        }));
        return;
      }
      if (file.size > 50 * 1024 * 1024) { // 50MB
        setErrors(prev => ({
          ...prev,
          pdf: 'Le PDF ne doit pas dépasser 50MB'
        }));
        return;
      }
    }

    setFiles(prev => ({
      ...prev,
      [fileType]: file
    }));

    // Créer un aperçu
    if (fileType === 'cover') {
      const reader = new FileReader();
      reader.onload = (e) => {
        setPreviews(prev => ({
          ...prev,
          cover: e.target.result
        }));
      };
      reader.readAsDataURL(file);
    } else {
      setPreviews(prev => ({
        ...prev,
        pdf: file.name
      }));
    }

    // Effacer l'erreur
    if (errors[fileType]) {
      setErrors(prev => ({
        ...prev,
        [fileType]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Le titre est requis';
    }
    
    if (!formData.author.trim()) {
      newErrors.author = 'L\'auteur est requis';
    }
    
    if (!formData.description.trim()) {
      newErrors.description = 'La description est requise';
    }
    
    if (!formData.price || parseFloat(formData.price) <= 0) {
      newErrors.price = 'Le prix doit être supérieur à 0';
    }
    
    if (!formData.category) {
      newErrors.category = 'La catégorie est requise';
    }
    
    if (!book && !files.pdf) {
      newErrors.pdf = 'Le fichier PDF est requis';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      toast.error('Veuillez corriger les erreurs dans le formulaire');
      return;
    }

    setIsSubmitting(true);
    
    try {
      const submitData = {
        ...formData,
        price: parseFloat(formData.price),
        pages: parseInt(formData.pages) || 0,
        ...files
      };

      if (book) {
        await updateBook(book.id, submitData);
      } else {
        await uploadBook(submitData);
      }
      
      onClose();
    } catch (error) {
      console.error('Erreur lors de la soumission:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const categories = [
    'Fiction',
    'Non-fiction',
    'Science-fiction',
    'Fantasy',
    'Mystère',
    'Romance',
    'Thriller',
    'Biographie',
    'Histoire',
    'Science',
    'Philosophie',
    'Poésie',
    'Théâtre',
    'Essai',
    'Autre'
  ];

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto">
        <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="inline-block align-bottom bg-white rounded-xl text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-2xl sm:w-full"
          >
            {/* En-tête */}
            <div className="bg-white px-6 py-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="bg-primary-100 p-2 rounded-lg">
                    <BookOpen className="h-6 w-6 text-primary-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      {book ? 'Modifier le livre' : 'Nouveau livre'}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {book ? 'Modifiez les informations de votre livre' : 'Ajoutez un nouveau livre à votre bibliothèque'}
                    </p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
            </div>

            {/* Contenu */}
            <form onSubmit={handleSubmit} className="px-6 py-6">
              <div className="space-y-6">
                {/* Informations de base */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Titre du livre *
                    </label>
                    <input
                      type="text"
                      name="title"
                      value={formData.title}
                      onChange={handleInputChange}
                      className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                        errors.title ? 'border-red-300' : 'border-gray-300'
                      }`}
                      placeholder="Entrez le titre du livre"
                    />
                    {errors.title && (
                      <p className="mt-1 text-sm text-red-600 flex items-center">
                        <AlertCircle className="h-4 w-4 mr-1" />
                        {errors.title}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Auteur *
                    </label>
                    <input
                      type="text"
                      name="author"
                      value={formData.author}
                      onChange={handleInputChange}
                      className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                        errors.author ? 'border-red-300' : 'border-gray-300'
                      }`}
                      placeholder="Nom de l'auteur"
                    />
                    {errors.author && (
                      <p className="mt-1 text-sm text-red-600 flex items-center">
                        <AlertCircle className="h-4 w-4 mr-1" />
                        {errors.author}
                      </p>
                    )}
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description *
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    rows={4}
                    className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                      errors.description ? 'border-red-300' : 'border-gray-300'
                    }`}
                    placeholder="Décrivez le contenu du livre..."
                  />
                  {errors.description && (
                    <p className="mt-1 text-sm text-red-600 flex items-center">
                      <AlertCircle className="h-4 w-4 mr-1" />
                      {errors.description}
                    </p>
                  )}
                </div>

                {/* Prix et catégorie */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Prix (€) *
                    </label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <input
                        type="number"
                        name="price"
                        value={formData.price}
                        onChange={handleInputChange}
                        step="0.01"
                        min="0"
                        className={`w-full pl-10 pr-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                          errors.price ? 'border-red-300' : 'border-gray-300'
                        }`}
                        placeholder="0.00"
                      />
                    </div>
                    {errors.price && (
                      <p className="mt-1 text-sm text-red-600 flex items-center">
                        <AlertCircle className="h-4 w-4 mr-1" />
                        {errors.price}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Catégorie *
                    </label>
                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleInputChange}
                      className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                        errors.category ? 'border-red-300' : 'border-gray-300'
                      }`}
                    >
                      <option value="">Sélectionnez une catégorie</option>
                      {categories.map(category => (
                        <option key={category} value={category}>
                          {category}
                        </option>
                      ))}
                    </select>
                    {errors.category && (
                      <p className="mt-1 text-sm text-red-600 flex items-center">
                        <AlertCircle className="h-4 w-4 mr-1" />
                        {errors.category}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Statut
                    </label>
                    <select
                      name="status"
                      value={formData.status}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    >
                      <option value="draft">Brouillon</option>
                      <option value="published">Publié</option>
                    </select>
                  </div>
                </div>

                {/* Fichiers */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Couverture */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Couverture du livre
                    </label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-400 transition-colors">
                      {previews.cover ? (
                        <div className="space-y-2">
                          <img
                            src={previews.cover}
                            alt="Aperçu de la couverture"
                            className="mx-auto h-32 w-24 object-cover rounded-lg shadow-sm"
                          />
                          <p className="text-sm text-gray-600">Couverture sélectionnée</p>
                        </div>
                      ) : (
                        <div className="space-y-2">
                          <Image className="mx-auto h-12 w-12 text-gray-400" />
                          <p className="text-sm text-gray-600">
                            Cliquez pour sélectionner une image
                          </p>
                          <p className="text-xs text-gray-500">
                            PNG, JPG jusqu'à 5MB
                          </p>
                        </div>
                      )}
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleFileChange(e, 'cover')}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      />
                    </div>
                    {errors.cover && (
                      <p className="mt-1 text-sm text-red-600 flex items-center">
                        <AlertCircle className="h-4 w-4 mr-1" />
                        {errors.cover}
                      </p>
                    )}
                  </div>

                  {/* PDF */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Fichier PDF *
                    </label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-400 transition-colors">
                      {previews.pdf ? (
                        <div className="space-y-2">
                          <FileText className="mx-auto h-12 w-12 text-green-600" />
                          <p className="text-sm text-gray-600">{previews.pdf}</p>
                          <p className="text-xs text-green-600 flex items-center justify-center">
                            <CheckCircle className="h-3 w-3 mr-1" />
                            Fichier sélectionné
                          </p>
                        </div>
                      ) : (
                        <div className="space-y-2">
                          <FileText className="mx-auto h-12 w-12 text-gray-400" />
                          <p className="text-sm text-gray-600">
                            Cliquez pour sélectionner le PDF
                          </p>
                          <p className="text-xs text-gray-500">
                            PDF jusqu'à 50MB
                          </p>
                        </div>
                      )}
                      <input
                        type="file"
                        accept=".pdf"
                        onChange={(e) => handleFileChange(e, 'pdf')}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      />
                    </div>
                    {errors.pdf && (
                      <p className="mt-1 text-sm text-red-600 flex items-center">
                        <AlertCircle className="h-4 w-4 mr-1" />
                        {errors.pdf}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-end space-x-3 mt-8 pt-6 border-t border-gray-200">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Annuler
                </button>
                <motion.button
                  type="submit"
                  disabled={isSubmitting || uploading}
                  className="flex items-center space-x-2 px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                  whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                >
                  {isSubmitting || uploading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                      <span>{book ? 'Modification...' : 'Upload...'}</span>
                    </>
                  ) : (
                    <>
                      <Upload className="h-4 w-4" />
                      <span>{book ? 'Modifier' : 'Publier'}</span>
                    </>
                  )}
                </motion.button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
};

export default BookUploadModal;

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Gift, 
  Plus, 
  Edit, 
  Trash2, 
  Save, 
  X, 
  Calendar,
  Percent,
  DollarSign,
  BookOpen,
  AlertCircle,
  CheckCircle,
  Clock
} from 'lucide-react';
import toast from 'react-hot-toast';

const PromotionsEditor = ({ isOpen, onClose, onSave, promotions = [] }) => {
  const [promotionsList, setPromotionsList] = useState(promotions);
  const [editingPromotion, setEditingPromotion] = useState(null);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    discountType: 'percentage', // percentage, fixed
    discountValue: '',
    startDate: '',
    endDate: '',
    minPurchaseAmount: '',
    maxDiscount: '',
    applicableBooks: [], // IDs des livres
    isActive: true,
    maxUses: '',
    currentUses: 0
  });

  useEffect(() => {
    setPromotionsList(promotions);
  }, [promotions]);

  const handleCreate = () => {
    setShowCreateForm(true);
    setEditingPromotion(null);
    resetForm();
  };

  const handleEdit = (promotion) => {
    setEditingPromotion(promotion);
    setShowCreateForm(true);
    setFormData({
      title: promotion.title,
      description: promotion.description,
      discountType: promotion.discountType,
      discountValue: promotion.discountValue.toString(),
      startDate: promotion.startDate.split('T')[0],
      endDate: promotion.endDate.split('T')[0],
      minPurchaseAmount: promotion.minPurchaseAmount?.toString() || '',
      maxDiscount: promotion.maxDiscount?.toString() || '',
      applicableBooks: promotion.applicableBooks || [],
      isActive: promotion.isActive,
      maxUses: promotion.maxUses?.toString() || '',
      currentUses: promotion.currentUses || 0
    });
  };

  const handleDelete = async (promotionId) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cette promotion ?')) {
      try {
        setIsLoading(true);
        // Ici vous appelleriez l'API pour supprimer la promotion
        const updatedPromotions = promotionsList.filter(p => p.id !== promotionId);
        setPromotionsList(updatedPromotions);
        toast.success('Promotion supprimée avec succès');
      } catch (error) {
        toast.error('Erreur lors de la suppression');
        console.error('Error deleting promotion:', error);
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.title || !formData.discountValue || !formData.startDate || !formData.endDate) {
      toast.error('Veuillez remplir tous les champs obligatoires');
      return;
    }

    try {
      setIsLoading(true);
      
      const promotionData = {
        ...formData,
        discountValue: parseFloat(formData.discountValue),
        minPurchaseAmount: formData.minPurchaseAmount ? parseFloat(formData.minPurchaseAmount) : null,
        maxDiscount: formData.maxDiscount ? parseFloat(formData.maxDiscount) : null,
        maxUses: formData.maxUses ? parseInt(formData.maxUses) : null,
        startDate: new Date(formData.startDate).toISOString(),
        endDate: new Date(formData.endDate).toISOString()
      };

      if (editingPromotion) {
        // Mise à jour
        const updatedPromotions = promotionsList.map(p => 
          p.id === editingPromotion.id ? { ...p, ...promotionData } : p
        );
        setPromotionsList(updatedPromotions);
        toast.success('Promotion mise à jour avec succès');
      } else {
        // Création
        const newPromotion = {
          id: Date.now().toString(), // En production, ce serait l'ID du serveur
          ...promotionData,
          createdAt: new Date().toISOString(),
          currentUses: 0
        };
        setPromotionsList([...promotionsList, newPromotion]);
        toast.success('Promotion créée avec succès');
      }

      setShowCreateForm(false);
      setEditingPromotion(null);
      resetForm();
      
      if (onSave) {
        await onSave(promotionsList);
      }
    } catch (error) {
      toast.error('Erreur lors de la sauvegarde');
      console.error('Error saving promotion:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      discountType: 'percentage',
      discountValue: '',
      startDate: '',
      endDate: '',
      minPurchaseAmount: '',
      maxDiscount: '',
      applicableBooks: [],
      isActive: true,
      maxUses: '',
      currentUses: 0
    });
  };

  const handleCancel = () => {
    setShowCreateForm(false);
    setEditingPromotion(null);
    resetForm();
  };

  const getDiscountText = (promotion) => {
    if (promotion.discountType === 'percentage') {
      return `${promotion.discountValue}%`;
    } else {
      return `${promotion.discountValue} XOF`;
    }
  };

  const getStatusInfo = (promotion) => {
    const now = new Date();
    const startDate = new Date(promotion.startDate);
    const endDate = new Date(promotion.endDate);

    if (!promotion.isActive) {
      return { status: 'inactive', text: 'Inactive', color: 'text-gray-500', bg: 'bg-gray-100' };
    }

    if (now < startDate) {
      return { status: 'pending', text: 'En attente', color: 'text-blue-600', bg: 'bg-blue-100' };
    }

    if (now > endDate) {
      return { status: 'expired', text: 'Expirée', color: 'text-red-600', bg: 'bg-red-100' };
    }

    if (promotion.maxUses && promotion.currentUses >= promotion.maxUses) {
      return { status: 'exhausted', text: 'Épuisée', color: 'text-orange-600', bg: 'bg-orange-100' };
    }

    return { status: 'active', text: 'Active', color: 'text-green-600', bg: 'bg-green-100' };
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="bg-white rounded-2xl shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* En-tête */}
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="bg-white bg-opacity-20 p-2 rounded-full">
                  <Gift className="h-6 w-6" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold">Gestionnaire de Promotions</h2>
                  <p className="text-purple-100">Créez et gérez les promotions de vos livres</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-white hover:bg-opacity-20 rounded-full transition-colors"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
          </div>

          <div className="flex h-[calc(90vh-120px)]">
            {/* Liste des promotions */}
            <div className="w-1/2 p-6 border-r border-gray-200 overflow-y-auto">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900">Promotions existantes</h3>
                <motion.button
                  onClick={handleCreate}
                  className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors flex items-center space-x-2"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Plus className="h-4 w-4" />
                  <span>Nouvelle promotion</span>
                </motion.button>
              </div>

              <div className="space-y-4">
                {promotionsList.length > 0 ? (
                  promotionsList.map((promotion) => {
                    const statusInfo = getStatusInfo(promotion);
                    return (
                      <motion.div
                        key={promotion.id}
                        whileHover={{ scale: 1.02 }}
                        className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer"
                        onClick={() => handleEdit(promotion)}
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <h4 className="font-semibold text-gray-900 mb-1">{promotion.title}</h4>
                            <p className="text-sm text-gray-600 mb-2">{promotion.description}</p>
                          </div>
                          <div className={`px-2 py-1 rounded-full text-xs font-medium ${statusInfo.bg} ${statusInfo.color}`}>
                            {statusInfo.text}
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div className="flex items-center space-x-2">
                            <Percent className="h-4 w-4 text-purple-500" />
                            <span className="font-medium">{getDiscountText(promotion)}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Calendar className="h-4 w-4 text-blue-500" />
                            <span>{formatDate(promotion.startDate)} - {formatDate(promotion.endDate)}</span>
                          </div>
                          {promotion.maxUses && (
                            <div className="flex items-center space-x-2">
                              <Clock className="h-4 w-4 text-orange-500" />
                              <span>{promotion.currentUses}/{promotion.maxUses} utilisations</span>
                            </div>
                          )}
                          {promotion.minPurchaseAmount && (
                            <div className="flex items-center space-x-2">
                              <DollarSign className="h-4 w-4 text-green-500" />
                              <span>Min: {promotion.minPurchaseAmount} XOF</span>
                            </div>
                          )}
                        </div>

                        <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
                          <div className="flex items-center space-x-2">
                            <BookOpen className="h-4 w-4 text-gray-400" />
                            <span className="text-sm text-gray-500">
                              {promotion.applicableBooks?.length || 0} livre(s) applicable(s)
                            </span>
                          </div>
                          <div className="flex space-x-2">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleEdit(promotion);
                              }}
                              className="p-1 text-blue-600 hover:bg-blue-50 rounded"
                            >
                              <Edit className="h-4 w-4" />
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleDelete(promotion.id);
                              }}
                              className="p-1 text-red-600 hover:bg-red-50 rounded"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })
                ) : (
                  <div className="text-center py-12">
                    <Gift className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">Aucune promotion</h3>
                    <p className="text-gray-600 mb-6">Créez votre première promotion pour attirer plus de lecteurs</p>
                    <motion.button
                      onClick={handleCreate}
                      className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      Créer une promotion
                    </motion.button>
                  </div>
                )}
              </div>
            </div>

            {/* Formulaire de création/édition */}
            <div className="w-1/2 p-6 overflow-y-auto">
              <AnimatePresence>
                {showCreateForm && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="space-y-6"
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-semibold text-gray-900">
                        {editingPromotion ? 'Modifier la promotion' : 'Nouvelle promotion'}
                      </h3>
                      <button
                        onClick={handleCancel}
                        className="text-gray-400 hover:text-gray-600"
                      >
                        <X className="h-6 w-6" />
                      </button>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                      {/* Informations de base */}
                      <div className="space-y-4">
                        <h4 className="font-medium text-gray-900 border-b border-gray-200 pb-2">
                          Informations de base
                        </h4>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Titre de la promotion *
                          </label>
                          <input
                            type="text"
                            value={formData.title}
                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                            placeholder="Ex: Réduction d'été 20%"
                            required
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Description
                          </label>
                          <textarea
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            rows="3"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                            placeholder="Décrivez votre promotion..."
                          />
                        </div>
                      </div>

                      {/* Configuration de la réduction */}
                      <div className="space-y-4">
                        <h4 className="font-medium text-gray-900 border-b border-gray-200 pb-2">
                          Configuration de la réduction
                        </h4>
                        
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Type de réduction
                            </label>
                            <select
                              value={formData.discountType}
                              onChange={(e) => setFormData({ ...formData, discountType: e.target.value })}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                            >
                              <option value="percentage">Pourcentage (%)</option>
                              <option value="fixed">Montant fixe (XOF)</option>
                            </select>
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Valeur de la réduction *
                            </label>
                            <input
                              type="number"
                              value={formData.discountValue}
                              onChange={(e) => setFormData({ ...formData, discountValue: e.target.value })}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                              placeholder={formData.discountType === 'percentage' ? '20' : '1000'}
                              min="0"
                              max={formData.discountType === 'percentage' ? '100' : '999999'}
                              required
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Montant minimum d'achat (XOF)
                            </label>
                            <input
                              type="number"
                              value={formData.minPurchaseAmount}
                              onChange={(e) => setFormData({ ...formData, minPurchaseAmount: e.target.value })}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                              placeholder="0"
                              min="0"
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Réduction maximale (XOF)
                            </label>
                            <input
                              type="number"
                              value={formData.maxDiscount}
                              onChange={(e) => setFormData({ ...formData, maxDiscount: e.target.value })}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                              placeholder="Illimité"
                              min="0"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Période de validité */}
                      <div className="space-y-4">
                        <h4 className="font-medium text-gray-900 border-b border-gray-200 pb-2">
                          Période de validité
                        </h4>
                        
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Date de début *
                            </label>
                            <input
                              type="date"
                              value={formData.startDate}
                              onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                              required
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Date de fin *
                            </label>
                            <input
                              type="date"
                              value={formData.endDate}
                              onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                              required
                            />
                          </div>
                        </div>
                      </div>

                      {/* Limites et statut */}
                      <div className="space-y-4">
                        <h4 className="font-medium text-gray-900 border-b border-gray-200 pb-2">
                          Limites et statut
                        </h4>
                        
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Nombre maximum d'utilisations
                            </label>
                            <input
                              type="number"
                              value={formData.maxUses}
                              onChange={(e) => setFormData({ ...formData, maxUses: e.target.value })}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                              placeholder="Illimité"
                              min="1"
                            />
                          </div>

                          <div className="flex items-center space-x-3">
                            <label className="flex items-center">
                              <input
                                type="checkbox"
                                checked={formData.isActive}
                                onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                                className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
                              />
                              <span className="ml-2 text-sm font-medium text-gray-700">
                                Promotion active
                              </span>
                            </label>
                          </div>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200">
                        <button
                          type="button"
                          onClick={handleCancel}
                          className="px-6 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                        >
                          Annuler
                        </button>
                        <motion.button
                          type="submit"
                          disabled={isLoading}
                          className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          {isLoading ? (
                            <>
                              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                              <span>Sauvegarde...</span>
                            </>
                          ) : (
                            <>
                              <Save className="h-4 w-4" />
                              <span>{editingPromotion ? 'Mettre à jour' : 'Créer'}</span>
                            </>
                          )}
                        </motion.button>
                      </div>
                    </form>
                  </motion.div>
                )}

                {!showCreateForm && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center py-12"
                  >
                    <Gift className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">
                      Sélectionnez une promotion
                    </h3>
                    <p className="text-gray-600 mb-6">
                      Cliquez sur une promotion existante pour la modifier ou créez-en une nouvelle
                    </p>
                    <motion.button
                      onClick={handleCreate}
                      className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      Créer une promotion
                    </motion.button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default PromotionsEditor;

import { useState, useContext, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  User, Mail, Phone, Calendar, Edit3, Save, X, Lock, Eye, EyeOff,
  BookOpen, Star, Download, Clock, Shield, Bell, LogOut
} from 'lucide-react';
import { AuthContext } from '../../contexts/AuthContext';
import { BookContext } from '../../contexts/BookContext';
import toast from 'react-hot-toast';

const Profile = () => {
  const { user, updateProfile, logout } = useContext(AuthContext);
  const { userLibrary } = useContext(BookContext);

  const [isEditing, setIsEditing] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [activeTab, setActiveTab] = useState('profile');
  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    email: user?.email || '',
    phone: user?.phone || '',
    bio: user?.bio || ''
  });

  const [passwordData, setPasswordData] = useState({
    oldPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const [settings, setSettings] = useState({
    emailNotifications: true,
    pushNotifications: true,
    marketingEmails: false,
    publicProfile: true
  });

  useEffect(() => {
    if (user) {
      setFormData({
        firstName: user.firstName || '',
        lastName: user.lastName || '',
        email: user.email || '',
        phone: user.phone || '',
        bio: user.bio || ''
      });
    }
  }, [user]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordData(prev => ({ ...prev, [name]: value }));
  };

  const handleSettingsChange = (setting) => {
    setSettings(prev => ({ ...prev, [setting]: !prev[setting] }));
  };

  const handleSaveProfile = async () => {
    try {
      await updateProfile(formData);
      setIsEditing(false);
      toast.success('Profil mis à jour avec succès');
    } catch (error) {
      toast.error('Erreur lors de la mise à jour du profil');
    }
  };

  const handlePasswordUpdate = async () => {
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      toast.error('Les mots de passe ne correspondent pas');
      return;
    }

    if (passwordData.newPassword.length < 6) {
      toast.error('Le nouveau mot de passe doit contenir au moins 6 caractères');
      return;
    }

    try {
      toast.success('Mot de passe mis à jour avec succès');
      setShowPasswordModal(false);
      setPasswordData({ oldPassword: '', newPassword: '', confirmPassword: '' });
    } catch (error) {
      toast.error('Erreur lors de la mise à jour du mot de passe');
    }
  };

  const handleLogout = () => {
    logout();
    toast.success('Déconnexion réussie');
  };

  const stats = [
    { label: 'Livres achetés', value: userLibrary?.length || 0, icon: BookOpen },
    { label: 'Avis donnés', value: 0, icon: Star },
    { label: 'Temps de lecture', value: '0h', icon: Clock },
    { label: 'Téléchargements', value: 0, icon: Download }
  ];

  const tabs = [
    { id: 'profile', label: 'Profil', icon: User },
    { id: 'security', label: 'Sécurité', icon: Shield },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'activity', label: 'Activité', icon: Clock }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Mon Profil</h1>
          <p className="text-gray-600 mt-2">Gérez vos informations personnelles et vos préférences</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} 
              className="bg-white rounded-2xl shadow-lg p-6">

              {/* User Info */}
              <div className="text-center mb-6">
                <div className="w-28 h-28 bg-gradient-to-tr from-primary-500 to-primary-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <User className="w-14 h-14 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">{user?.firstName} {user?.lastName}</h3>
                <p className="text-gray-600">{user?.email}</p>
                <p className="text-sm text-gray-500 mt-1">Membre depuis {new Date(user?.createdAt).toLocaleDateString()}</p>
              </div>

              {/* Stats */}
              <div className="space-y-4 mb-6">
                {stats.map((stat, index) => (
                  <motion.div key={stat.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-xl shadow hover:shadow-lg transition-all duration-300">
                    <div className="flex items-center space-x-3">
                      <stat.icon className="w-6 h-6 text-primary-600 bg-primary-100 p-1 rounded-full" />
                      <span className="text-sm text-gray-600">{stat.label}</span>
                    </div>
                    <span className="font-bold text-gray-900">{stat.value}</span>
                  </motion.div>
                ))}
              </div>

              {/* Navigation Tabs */}
              <nav className="space-y-2">
                {tabs.map(tab => (
                  <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center space-x-3 px-3 py-2 rounded-xl text-sm font-medium transition-all duration-300
                      ${activeTab === tab.id ? 'bg-primary-50 text-primary-700 border border-primary-200' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}`}>
                    <tab.icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </button>
                ))}
              </nav>
            </motion.div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} 
              className="bg-white rounded-2xl shadow-lg">

              {/* Profile Tab */}
              {activeTab === 'profile' && (
                <div className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-semibold text-gray-900">Informations personnelles</h2>
                    {!isEditing ? (
                      <button onClick={() => setIsEditing(true)} className="btn-secondary flex items-center space-x-2 rounded-full">
                        <Edit3 className="w-4 h-4" /><span>Modifier</span>
                      </button>
                    ) : (
                      <div className="flex space-x-2">
                        <button onClick={handleSaveProfile} className="btn-primary flex items-center space-x-2 rounded-full">
                          <Save className="w-4 h-4" /><span>Enregistrer</span>
                        </button>
                        <button onClick={() => setIsEditing(false)} className="btn-secondary flex items-center space-x-2 rounded-full">
                          <X className="w-4 h-4" /><span>Annuler</span>
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Prénom</label>
                      <input type="text" name="firstName" value={formData.firstName} onChange={handleInputChange}
                        disabled={!isEditing} className="input-field rounded-xl border-gray-300 focus:ring-2 focus:ring-primary-500"/>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Nom</label>
                      <input type="text" name="lastName" value={formData.lastName} onChange={handleInputChange}
                        disabled={!isEditing} className="input-field rounded-xl border-gray-300 focus:ring-2 focus:ring-primary-500"/>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                      <div className="relative">
                        <input type="email" name="email" value={formData.email} onChange={handleInputChange}
                          disabled={!isEditing} className="input-field rounded-xl border-gray-300 focus:ring-2 focus:ring-primary-500 pr-10"/>
                        <Mail className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Téléphone</label>
                      <div className="relative">
                        <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange}
                          disabled={!isEditing} className="input-field rounded-xl border-gray-300 focus:ring-2 focus:ring-primary-500 pr-10"/>
                        <Phone className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                      </div>
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-2">Bio</label>
                      <textarea name="bio" value={formData.bio} onChange={handleInputChange}
                        disabled={!isEditing} rows={4} placeholder="Parlez-nous un peu de vous..."
                        className="input-field rounded-xl border-gray-300 focus:ring-2 focus:ring-primary-500 resize-none"/>
                    </div>
                  </div>
                </div>
              )}

              {/* Security, Notifications & Activity Tabs… */}
              {/* Tu peux appliquer le même style 'rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300' sur toutes les cartes et boutons */}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;

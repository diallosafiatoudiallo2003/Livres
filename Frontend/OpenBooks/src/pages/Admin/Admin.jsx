import React, { useState, useContext, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { 
  Users, BookOpen, ShoppingCart, DollarSign, TrendingUp, 
  Plus, Edit3, Trash2, Search, CheckCircle, AlertCircle, XCircle, Gift, Star
} from 'lucide-react';
import { AuthContext } from '../../contexts/AuthContext';
import { BookContext } from '../../contexts/BookContext';
import StatsCards from '../../components/Author/StatsCards';
import SalesChart from '../../components/Author/SalesChart';
import PromotionsEditor from '../../components/Admin/PromotionsEditor';

const Admin = () => {
  const { user } = useContext(AuthContext);
  const { books, fetchBooks } = useContext(BookContext);

  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchTerm, setSearchTerm] = useState('');
  const [users, setUsers] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [isLoadingUsers, setIsLoadingUsers] = useState(false);
  const [isLoadingReviews, setIsLoadingReviews] = useState(false);

  useEffect(() => {
    fetchBooks();
  }, [fetchBooks]);

  useEffect(() => {
    if (activeTab === 'users' || activeTab === 'roles') {
      loadUsers();
    }
    if (activeTab === 'reviews') {
      loadReviews();
    }
  }, [activeTab]);

  const loadUsers = async () => {
    try {
      setIsLoadingUsers(true);
      const { data } = await axios.get('/users');
      setUsers(data.users || data);
    } finally {
      setIsLoadingUsers(false);
    }
  };

  const updateUserRole = async (userId, role) => {
    await axios.put(`/admin/users/${userId}/role`, { role });
    await loadUsers();
  };

  const loadReviews = async () => {
    try {
      setIsLoadingReviews(true);
      const { data } = await axios.get('/reviews');
      setReviews(data.reviews || data);
    } finally {
      setIsLoadingReviews(false);
    }
  };

  const moderateReview = async (reviewId, action) => {
    // action: 'approve' | 'reject' | 'delete'
    if (action === 'delete') {
      await axios.delete(`/reviews/${reviewId}`);
    } else {
      await axios.patch(`/reviews/${reviewId}/${action}`);
    }
    await loadReviews();
  };

  const stats = {
    totalUsers: 1247,
    totalBooks: 89,
    totalOrders: 342,
    totalRevenue: 15420
  };

  const recentOrders = [
    { id: 1, user: 'Jean Dupont', book: 'Le Petit Prince', amount: 12.99, status: 'completed' },
    { id: 2, user: 'Marie Martin', book: '1984', amount: 9.99, status: 'pending' },
    { id: 3, user: 'Pierre Durand', book: 'L\'Étranger', amount: 11.99, status: 'cancelled' }
  ];

  const tabs = [
    { id: 'dashboard', label: 'Tableau de bord', icon: TrendingUp },
    { id: 'books', label: 'Livres', icon: BookOpen },
    { id: 'users', label: 'Utilisateurs', icon: Users },
    { id: 'roles', label: 'Rôles', icon: Users },
    { id: 'reviews', label: 'Avis', icon: Star },
    { id: 'orders', label: 'Commandes', icon: ShoppingCart },
    { id: 'promotions', label: 'Promotions', icon: Gift }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'text-green-700 bg-green-100';
      case 'pending': return 'text-yellow-700 bg-yellow-100';
      case 'cancelled': return 'text-red-700 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed': return <CheckCircle className="w-4 h-4" />;
      case 'pending': return <AlertCircle className="w-4 h-4" />;
      case 'cancelled': return <XCircle className="w-4 h-4" />;
      default: return <AlertCircle className="w-4 h-4" />;
    }
  };

  const filteredBooks = books?.filter(book => 
    book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.author.toLowerCase().includes(searchTerm.toLowerCase())
  ) || [];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-900">Administration</h1>
          <p className="text-gray-600 mt-2">Gérez votre plateforme d’eBooks</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <motion.div 
              initial={{ opacity: 0, x: -20 }} 
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-xl shadow-sm p-6 sticky top-20"
            >
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">
                  {user?.firstName} {user?.lastName}
                </h3>
                <p className="text-gray-500">Administrateur</p>
              </div>

              <nav className="space-y-2">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition ${
                      activeTab === tab.id
                        ? 'bg-primary-50 text-primary-700 border border-primary-200'
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                    }`}
                  >
                    <tab.icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </button>
                ))}
              </nav>
            </motion.div>
          </aside>

          {/* Main content */}
          <section className="lg:col-span-3">
            <motion.div 
              initial={{ opacity: 0, x: 20 }} 
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              {activeTab === 'dashboard' && (
                <>
                  {/* Stats cards (reuse author stats visuals) */}
                  <StatsCards />

                  {/* Sales trends chart */}
                  <SalesChart />

                  {/* Recent orders */}
                  <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                    <div className="p-6 border-b border-gray-200">
                      <h2 className="text-lg font-semibold text-gray-900">Commandes récentes</h2>
                    </div>
                    <div className="p-6 space-y-4">
                      {recentOrders.map((order) => (
                        <div key={order.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                          <div className="flex items-center space-x-4">
                            <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                              <ShoppingCart className="w-5 h-5 text-primary-600" />
                            </div>
                            <div>
                              <h3 className="font-medium text-gray-900">{order.user}</h3>
                              <p className="text-sm text-gray-600">{order.book}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-medium text-gray-900">{order.amount}€</p>
                            <div className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                              {getStatusIcon(order.status)}
                              <span>{order.status}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {/* Books tab */}
              {activeTab === 'books' && (
                <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                  <div className="p-6 border-b border-gray-200 flex items-center justify-between">
                    <h2 className="text-lg font-semibold text-gray-900">Gestion des livres</h2>
                    <button className="px-4 py-2 bg-primary-600 text-white rounded-lg flex items-center space-x-2 hover:bg-primary-700 transition">
                      <Plus className="w-4 h-4" />
                      <span>Ajouter</span>
                    </button>
                  </div>
                  <div className="p-6">
                    <div className="relative mb-6">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Rechercher un livre..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                      />
                    </div>
                    <div className="overflow-x-auto">
                      <table className="min-w-full divide-y divide-gray-200 text-sm">
                        <thead className="bg-gray-50">
                          <tr>
                            {['Livre', 'Auteur', 'Catégorie', 'Prix', 'Actions'].map((head) => (
                              <th key={head} className="px-6 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">{head}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                          {filteredBooks.map((book) => (
                            <tr key={book._id} className="hover:bg-gray-50">
                              <td className="px-6 py-4 whitespace-nowrap flex items-center">
                                <div className="w-10 h-16 bg-gray-200 rounded flex items-center justify-center mr-3">
                                  <BookOpen className="w-5 h-5 text-gray-400" />
                                </div>
                                <div>
                                  <div className="font-medium text-gray-900">{book.title}</div>
                                  <div className="text-gray-500">{book.publicationDate}</div>
                                </div>
                              </td>
                              <td className="px-6 py-4">{book.author}</td>
                              <td className="px-6 py-4">{book.category}</td>
                              <td className="px-6 py-4 font-medium">{book.price}€</td>
                              <td className="px-6 py-4">
                                <div className="flex items-center space-x-2">
                                  <button className="text-primary-600 hover:text-primary-900"><Edit3 className="w-4 h-4" /></button>
                                  <button className="text-red-600 hover:text-red-900"><Trash2 className="w-4 h-4" /></button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {/* Users tab */}
              {activeTab === 'users' && (
                <div className="bg-white rounded-xl shadow-sm p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-semibold text-gray-900">Utilisateurs</h2>
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Rechercher un utilisateur..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-64 pl-10 pr-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                      />
                    </div>
                  </div>
                  {isLoadingUsers ? (
                    <div className="h-32 bg-gray-50 rounded-lg animate-pulse" />
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="min-w-full divide-y divide-gray-200 text-sm">
                        <thead className="bg-gray-50">
                          <tr>
                            {['Nom', 'Email', 'Rôle', 'Actions'].map((head) => (
                              <th key={head} className="px-6 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">{head}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                          {users.filter(u => `${u.firstName} ${u.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) || u.email?.toLowerCase().includes(searchTerm.toLowerCase())).map((u) => (
                            <tr key={u._id} className="hover:bg-gray-50">
                              <td className="px-6 py-4 whitespace-nowrap">{u.firstName} {u.lastName}</td>
                              <td className="px-6 py-4 whitespace-nowrap">{u.email}</td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <span className="px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700">{u.role}</span>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <div className="flex items-center space-x-2">
                                  <button onClick={() => updateUserRole(u._id, 'user')} className="text-gray-600 hover:text-gray-900">Lecteur</button>
                                  <span className="text-gray-300">|</span>
                                  <button onClick={() => updateUserRole(u._id, 'admin')} className="text-primary-600 hover:text-primary-900">Admin</button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              )}

              {/* Roles tab (shortcut to role management) */}
              {activeTab === 'roles' && (
                <div className="bg-white rounded-xl shadow-sm p-6">
                  <h2 className="text-lg font-semibold text-gray-900 mb-4">Gestion des rôles</h2>
                  <p className="text-gray-600 mb-4">Attribuez des rôles aux utilisateurs.</p>
                  {isLoadingUsers ? (
                    <div className="h-32 bg-gray-50 rounded-lg animate-pulse" />
                  ) : (
                    <div className="grid grid-cols-1 gap-3">
                      {users.map((u) => (
                        <div key={u._id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                          <div>
                            <div className="font-medium text-gray-900">{u.firstName} {u.lastName}</div>
                            <div className="text-sm text-gray-600">{u.email}</div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <button onClick={() => updateUserRole(u._id, 'user')} className={`px-3 py-1 rounded-lg border ${u.role === 'user' ? 'bg-gray-900 text-white border-gray-900' : 'border-gray-300 text-gray-700'}`}>Lecteur</button>
                            <button onClick={() => updateUserRole(u._id, 'admin')} className={`px-3 py-1 rounded-lg border ${u.role === 'admin' ? 'bg-primary-600 text-white border-primary-600' : 'border-gray-300 text-gray-700'}`}>Admin</button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Reviews moderation */}
              {activeTab === 'reviews' && (
                <div className="bg-white rounded-xl shadow-sm p-6">
                  <h2 className="text-lg font-semibold text-gray-900 mb-4">Modération des avis</h2>
                  {isLoadingReviews ? (
                    <div className="h-32 bg-gray-50 rounded-lg animate-pulse" />
                  ) : (
                    <div className="space-y-3">
                      {reviews.map((r) => (
                        <div key={r._id} className="p-4 bg-gray-50 rounded-lg flex items-start justify-between">
                          <div className="pr-4">
                            <div className="font-medium text-gray-900">{r.user?.firstName} {r.user?.lastName} • <span className="text-sm text-gray-600">{r.book?.title}</span></div>
                            <div className="text-sm text-gray-700 mt-1">{r.comment}</div>
                            <div className="text-xs text-gray-500 mt-1">Note: {r.rating}/5 • Statut: {r.status || 'pending'}</div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <button onClick={() => moderateReview(r._id, 'approve')} className="px-3 py-1 rounded-lg bg-green-600 text-white text-sm">Approuver</button>
                            <button onClick={() => moderateReview(r._id, 'reject')} className="px-3 py-1 rounded-lg bg-yellow-600 text-white text-sm">Rejeter</button>
                            <button onClick={() => moderateReview(r._id, 'delete')} className="px-3 py-1 rounded-lg bg-red-600 text-white text-sm">Supprimer</button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Orders tab */}
              {activeTab === 'orders' && (
                <div className="bg-white rounded-xl shadow-sm p-6">
                  <h2 className="text-lg font-semibold text-gray-900 border-b pb-4">Gestion des commandes</h2>
                  <div className="space-y-4 mt-4">
                    {recentOrders.map((order) => (
                      <div key={order.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                            <ShoppingCart className="w-5 h-5 text-primary-600" />
                          </div>
                          <div>
                            <h3 className="font-medium text-gray-900">Commande #{order.id}</h3>
                            <p className="text-sm text-gray-600">{order.user} - {order.book}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-medium text-gray-900">{order.amount}€</p>
                          <div className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                            {getStatusIcon(order.status)}
                            <span>{order.status}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Promotions tab */}
              {activeTab === 'promotions' && (
                <PromotionsEditor />
              )}
            </motion.div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Admin;

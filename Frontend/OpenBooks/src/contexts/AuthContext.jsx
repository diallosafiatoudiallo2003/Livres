import { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

const AuthContext = createContext();

export { AuthContext };

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState(localStorage.getItem('token'));

  // Configuration axios avec URL configurable
  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
  axios.defaults.baseURL = API_URL;
  axios.defaults.timeout = 10000; // 10 secondes de timeout
  
  if (token) {
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  }
  
  // Intercepteur pour gérer les erreurs globalement
  axios.interceptors.response.use(
    (response) => response,
    async (error) => {
      if (error.response?.status === 401 && token) {
        // Tentative de refresh du token
        const refreshToken = localStorage.getItem('refreshToken');
        if (refreshToken) {
          try {
            const response = await axios.post('/auth/refresh', { refreshToken });
            const { token: newToken, refreshToken: newRefreshToken } = response.data.data;
            
            setToken(newToken);
            localStorage.setItem('token', newToken);
            localStorage.setItem('refreshToken', newRefreshToken);
            axios.defaults.headers.common['Authorization'] = `Bearer ${newToken}`;
            
            // Retry la requête originale
            return axios.request(error.config);
          } catch (refreshError) {
            console.error('Erreur refresh token:', refreshError);
            logout();
          }
        } else {
          logout();
        }
      }
      return Promise.reject(error);
    }
  );

  useEffect(() => {
    if (token) {
      checkAuthStatus();
    } else {
      setLoading(false);
    }
  }, [token]);

  const checkAuthStatus = async () => {
    try {
      const response = await axios.get('/auth/me');
      setUser(response.data?.data?.user);
    } catch (error) {
      console.error('Erreur de vérification d\'authentification:', error);
      
      // Ne pas déconnecter automatiquement en cas d'erreur réseau
      if (error.code === 'ERR_NETWORK' || error.code === 'ECONNREFUSED') {
        console.log('Erreur réseau - mode hors ligne');
        // Garder l'utilisateur connecté en mode hors ligne
      } else if (error.response?.status === 401) {
        // Token invalide ou expiré
        console.log('Token invalide, déconnexion');
        logout();
      } else {
        // Autres erreurs serveur
        console.log('Erreur serveur, maintien de la session');
      }
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    try {
      const response = await axios.post('/auth/login', { email, password });
      
      // Si MFA requis côté serveur
      if (response.data?.data?.mfaRequired) {
        toast('Vérification MFA requise', { icon: '🔐' });
        return { 
          success: false, 
          mfaRequired: true, 
          email: response.data.data.email,
          mfaToken: response.data.data.mfaToken
        };
      }

      const { token: newToken, user: userData, refreshToken } = response.data?.data || {};

      setToken(newToken);
      setUser(userData);
      localStorage.setItem('token', newToken);
      if (refreshToken) {
        localStorage.setItem('refreshToken', refreshToken);
      }
      axios.defaults.headers.common['Authorization'] = `Bearer ${newToken}`;

      toast.success('Connexion réussie !');
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.message || 'Erreur de connexion';
      toast.error(message);
      return { success: false, error: message };
    }
  };

  // Vérifier le code MFA (OTP)
  const verifyMfa = async ({ code, email, mfaToken }) => {
    try {
      const payload = { code, email, mfaToken };
      const response = await axios.post('/auth/mfa/verify', payload);
      const { token: newToken, user: userData, refreshToken } = response.data?.data || {};

      setToken(newToken);
      setUser(userData);
      localStorage.setItem('token', newToken);
      if (refreshToken) {
        localStorage.setItem('refreshToken', refreshToken);
      }
      axios.defaults.headers.common['Authorization'] = `Bearer ${newToken}`;

      toast.success('MFA validé, bienvenue !');
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.message || 'Code MFA invalide';
      toast.error(message);
      return { success: false, error: message };
    }
  };

  // Renvoyer un code MFA
  const resendMfa = async ({ email, mfaToken }) => {
    try {
      await axios.post('/auth/mfa/resend', { email, mfaToken });
      toast.success('Nouveau code envoyé par email');
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.message || 'Impossible d\'envoyer le code';
      toast.error(message);
      return { success: false, error: message };
    }
  };

  const register = async (userData) => {
    try {
      const payload = {
        nom: userData.lastName,
        prenom: userData.firstName,
        email: userData.email,
        telephone: userData.phone,
        password: userData.password,
        role: userData.role || 'lecteur'
      };
      const response = await axios.post('/auth/register', payload);
      const { token: newToken, user: newUser } = response.data?.data || {};
      
      setToken(newToken);
      setUser(newUser);
      localStorage.setItem('token', newToken);
      axios.defaults.headers.common['Authorization'] = `Bearer ${newToken}`;
      
      toast.success('Inscription réussie !');
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.message || 'Erreur d\'inscription';
      toast.error(message);
      return { success: false, error: message };
    }
  };

  const logout = async () => {
    try {
      // Appeler l'endpoint de déconnexion si connecté
      if (token) {
        await axios.post('/auth/logout');
      }
    } catch (error) {
      console.error('Erreur lors de la déconnexion:', error);
    } finally {
      // Nettoyer l'état local dans tous les cas
      setUser(null);
      setToken(null);
      localStorage.removeItem('token');
      localStorage.removeItem('refreshToken');
      delete axios.defaults.headers.common['Authorization'];
      toast.success('Déconnexion réussie');
    }
  };

  const updateProfile = async (userData) => {
    try {
      const response = await axios.put('/users/profile', userData);
      setUser(response.data.user);
      toast.success('Profil mis à jour avec succès');
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.message || 'Erreur de mise à jour';
      toast.error(message);
      return { success: false, error: message };
    }
  };

  const value = {
    user,
    loading,
    login,
    register,
    logout,
    updateProfile,
    verifyMfa,
    resendMfa,
    isAuthenticated: !!user,
    isAdmin: user?.role === 'admin',
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// Constantes pour l'authentification

// Messages d'erreur standardisés
export const AUTH_ERRORS = {
  INVALID_CREDENTIALS: 'Email ou mot de passe incorrect',
  USER_NOT_FOUND: 'Utilisateur non trouvé',
  EMAIL_ALREADY_EXISTS: 'Un utilisateur avec cet email existe déjà',
  WEAK_PASSWORD: 'Le mot de passe doit contenir au moins 6 caractères',
  INVALID_EMAIL: 'Format d\'email invalide',
  REQUIRED_FIELD: 'Ce champ est requis',
  PASSWORD_MISMATCH: 'Les mots de passe ne correspondent pas',
  ACCOUNT_DISABLED: 'Votre compte a été désactivé',
  TOKEN_EXPIRED: 'Session expirée, veuillez vous reconnecter',
  NETWORK_ERROR: 'Erreur de connexion au serveur',
  MFA_REQUIRED: 'Vérification MFA requise',
  INVALID_MFA_CODE: 'Code MFA invalide ou expiré',
  TERMS_NOT_ACCEPTED: 'Vous devez accepter les conditions d\'utilisation'
};

// Messages de succès
export const AUTH_SUCCESS = {
  LOGIN_SUCCESS: 'Connexion réussie !',
  REGISTER_SUCCESS: 'Inscription réussie !',
  LOGOUT_SUCCESS: 'Déconnexion réussie',
  PROFILE_UPDATED: 'Profil mis à jour avec succès',
  PASSWORD_RESET_SENT: 'Email de réinitialisation envoyé',
  PASSWORD_RESET_SUCCESS: 'Mot de passe mis à jour avec succès',
  EMAIL_VERIFIED: 'Email vérifié avec succès',
  MFA_VERIFIED: 'MFA validé, bienvenue !',
  MFA_CODE_SENT: 'Nouveau code envoyé par email'
};

// Rôles utilisateur
export const USER_ROLES = {
  LECTEUR: 'lecteur',
  ADMIN: 'admin'
};

// Statuts d'authentification
export const AUTH_STATUS = {
  LOADING: 'loading',
  AUTHENTICATED: 'authenticated',
  UNAUTHENTICATED: 'unauthenticated',
  MFA_REQUIRED: 'mfa_required'
};

// Configuration des tokens
export const TOKEN_CONFIG = {
  ACCESS_TOKEN_KEY: 'token',
  REFRESH_TOKEN_KEY: 'refreshToken',
  TOKEN_HEADER: 'Authorization',
  TOKEN_PREFIX: 'Bearer ',
  DEFAULT_TIMEOUT: 10000 // 10 secondes
};

// Validation des champs
export const FIELD_VALIDATION = {
  EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PHONE_REGEX: /^[0-9+\-\s()]*$/,
  PASSWORD_MIN_LENGTH: 6,
  NAME_MIN_LENGTH: 1,
  NAME_MAX_LENGTH: 50,
  PHONE_MIN_LENGTH: 8,
  PHONE_MAX_LENGTH: 20,
  MFA_CODE_LENGTH: 6
};

// URLs par défaut
export const DEFAULT_URLS = {
  API_BASE: 'http://localhost:5000/api',
  FRONTEND_BASE: 'http://localhost:5173',
  LOGIN_REDIRECT: '/',
  LOGOUT_REDIRECT: '/login'
};

// Endpoints API
export const API_ENDPOINTS = {
  LOGIN: '/auth/login',
  REGISTER: '/auth/register',
  LOGOUT: '/auth/logout',
  ME: '/auth/me',
  REFRESH: '/auth/refresh',
  FORGOT_PASSWORD: '/auth/forgot-password',
  RESET_PASSWORD: '/auth/reset-password',
  VERIFY_EMAIL: '/auth/verify-email',
  MFA_VERIFY: '/auth/mfa/verify',
  MFA_RESEND: '/auth/mfa/resend',
  MFA_SETUP: '/auth/mfa/setup'
};

// Configuration MFA
export const MFA_CONFIG = {
  CODE_LENGTH: 6,
  CODE_EXPIRY: 10 * 60 * 1000, // 10 minutes
  RESEND_COOLDOWN: 30 * 1000 // 30 secondes
};

// Mapping des champs frontend/backend
export const FIELD_MAPPING = {
  firstName: 'prenom',
  lastName: 'nom',
  phone: 'telephone'
};

// Configuration de sécurité
export const SECURITY_CONFIG = {
  MAX_LOGIN_ATTEMPTS: 5,
  LOCKOUT_DURATION: 15 * 60 * 1000, // 15 minutes
  SESSION_TIMEOUT: 30 * 60 * 1000, // 30 minutes
  REMEMBER_ME_DURATION: 30 * 24 * 60 * 60 * 1000 // 30 jours
};

// Utilitaires pour la validation
export const validateEmail = (email) => {
  return FIELD_VALIDATION.EMAIL_REGEX.test(email);
};

export const validatePassword = (password) => {
  return password && password.length >= FIELD_VALIDATION.PASSWORD_MIN_LENGTH;
};

export const validatePhone = (phone) => {
  return phone && 
         phone.length >= FIELD_VALIDATION.PHONE_MIN_LENGTH && 
         phone.length <= FIELD_VALIDATION.PHONE_MAX_LENGTH &&
         FIELD_VALIDATION.PHONE_REGEX.test(phone);
};

export const validateName = (name) => {
  return name && 
         name.trim().length >= FIELD_VALIDATION.NAME_MIN_LENGTH && 
         name.trim().length <= FIELD_VALIDATION.NAME_MAX_LENGTH;
};

export const validateMfaCode = (code) => {
  return code && 
         code.length === FIELD_VALIDATION.MFA_CODE_LENGTH && 
         /^\d+$/.test(code);
};

// Utilitaire pour mapper les champs
export const mapFieldsToBackend = (frontendData) => {
  const backendData = { ...frontendData };
  
  Object.entries(FIELD_MAPPING).forEach(([frontendField, backendField]) => {
    if (backendData[frontendField] !== undefined) {
      backendData[backendField] = backendData[frontendField];
      delete backendData[frontendField];
    }
  });
  
  return backendData;
};

// Utilitaire pour mapper les champs du backend vers le frontend
export const mapFieldsFromBackend = (backendData) => {
  const frontendData = { ...backendData };
  
  Object.entries(FIELD_MAPPING).forEach(([frontendField, backendField]) => {
    if (frontendData[backendField] !== undefined) {
      frontendData[frontendField] = frontendData[backendField];
      delete frontendData[backendField];
    }
  });
  
  return frontendData;
};
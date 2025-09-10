import { AUTH_ERRORS } from './authConstants';

// Classe pour gérer les erreurs d'authentification
export class AuthError extends Error {
  constructor(message, code, statusCode = 400) {
    super(message);
    this.name = 'AuthError';
    this.code = code;
    this.statusCode = statusCode;
  }
}

// Mapping des codes d'erreur backend vers les messages frontend
const ERROR_CODE_MAPPING = {
  'INVALID_CREDENTIALS': AUTH_ERRORS.INVALID_CREDENTIALS,
  'USER_NOT_FOUND': AUTH_ERRORS.USER_NOT_FOUND,
  'EMAIL_ALREADY_EXISTS': AUTH_ERRORS.EMAIL_ALREADY_EXISTS,
  'WEAK_PASSWORD': AUTH_ERRORS.WEAK_PASSWORD,
  'INVALID_EMAIL': AUTH_ERRORS.INVALID_EMAIL,
  'ACCOUNT_DISABLED': AUTH_ERRORS.ACCOUNT_DISABLED,
  'TOKEN_EXPIRED': AUTH_ERRORS.TOKEN_EXPIRED,
  'MFA_REQUIRED': AUTH_ERRORS.MFA_REQUIRED,
  'INVALID_MFA_CODE': AUTH_ERRORS.INVALID_MFA_CODE,
  'TERMS_NOT_ACCEPTED': AUTH_ERRORS.TERMS_NOT_ACCEPTED
};

// Fonction pour normaliser les erreurs d'API
export const normalizeApiError = (error) => {
  // Erreur réseau
  if (!error.response) {
    return {
      message: AUTH_ERRORS.NETWORK_ERROR,
      code: 'NETWORK_ERROR',
      statusCode: 0
    };
  }

  const { status, data } = error.response;
  
  // Utiliser le message du serveur s'il existe
  let message = data?.message || AUTH_ERRORS.NETWORK_ERROR;
  let code = data?.code || 'UNKNOWN_ERROR';

  // Mapper certains codes d'erreur spécifiques
  if (ERROR_CODE_MAPPING[code]) {
    message = ERROR_CODE_MAPPING[code];
  }

  // Gestion spéciale pour certains statuts HTTP
  switch (status) {
    case 401:
      if (!data?.message) {
        message = AUTH_ERRORS.INVALID_CREDENTIALS;
        code = 'INVALID_CREDENTIALS';
      }
      break;
    case 403:
      if (!data?.message) {
        message = AUTH_ERRORS.ACCOUNT_DISABLED;
        code = 'ACCOUNT_DISABLED';
      }
      break;
    case 422:
      // Erreurs de validation
      if (data?.errors && Array.isArray(data.errors)) {
        message = data.errors.map(err => err.msg || err.message).join(', ');
        code = 'VALIDATION_ERROR';
      }
      break;
    case 429:
      message = 'Trop de tentatives. Veuillez réessayer plus tard.';
      code = 'RATE_LIMIT_EXCEEDED';
      break;
    case 500:
      message = 'Erreur serveur. Veuillez réessayer plus tard.';
      code = 'SERVER_ERROR';
      break;
  }

  return {
    message,
    code,
    statusCode: status,
    errors: data?.errors || []
  };
};

// Fonction pour créer une AuthError à partir d'une erreur d'API
export const createAuthError = (apiError) => {
  const normalized = normalizeApiError(apiError);
  return new AuthError(normalized.message, normalized.code, normalized.statusCode);
};

// Fonction pour vérifier si une erreur est liée à l'authentification
export const isAuthError = (error) => {
  return error instanceof AuthError || 
         (error.response && [401, 403].includes(error.response.status));
};

// Fonction pour vérifier si une erreur nécessite une reconnexion
export const requiresReauth = (error) => {
  if (!error.response) return false;
  
  const { status, data } = error.response;
  return status === 401 && 
         (data?.code === 'TOKEN_EXPIRED' || 
          data?.message?.includes('Token') || 
          data?.message?.includes('expired'));
};

// Fonction pour vérifier si une erreur est temporaire (réseau, serveur)
export const isTemporaryError = (error) => {
  if (!error.response) return true; // Erreur réseau
  
  const { status } = error.response;
  return [429, 500, 502, 503, 504].includes(status);
};

// Fonction pour extraire les erreurs de validation
export const extractValidationErrors = (error) => {
  const normalized = normalizeApiError(error);
  
  if (normalized.errors && Array.isArray(normalized.errors)) {
    const validationErrors = {};
    
    normalized.errors.forEach(err => {
      // Essayer de mapper le champ d'erreur
      const field = err.path || err.param || err.field;
      const message = err.msg || err.message || 'Erreur de validation';
      
      if (field) {
        validationErrors[field] = message;
      }
    });
    
    return validationErrors;
  }
  
  return {};
};

// Fonction pour formater un message d'erreur pour l'affichage
export const formatErrorMessage = (error) => {
  if (typeof error === 'string') {
    return error;
  }
  
  if (error instanceof AuthError) {
    return error.message;
  }
  
  const normalized = normalizeApiError(error);
  return normalized.message;
};

// Fonction pour logger les erreurs (en développement)
export const logAuthError = (error, context = '') => {
  if (process.env.NODE_ENV === 'development') {
    console.group(`🔐 Auth Error ${context ? `(${context})` : ''}`);
    console.error('Original error:', error);
    
    if (error.response) {
      console.log('Status:', error.response.status);
      console.log('Data:', error.response.data);
    }
    
    const normalized = normalizeApiError(error);
    console.log('Normalized:', normalized);
    console.groupEnd();
  }
};

// Hook personnalisé pour gérer les erreurs d'authentification
export const useAuthErrorHandler = () => {
  const handleError = (error, context = '') => {
    logAuthError(error, context);
    
    const normalized = normalizeApiError(error);
    
    // Retourner un objet standardisé pour l'UI
    return {
      message: normalized.message,
      code: normalized.code,
      statusCode: normalized.statusCode,
      validationErrors: extractValidationErrors(error),
      isTemporary: isTemporaryError(error),
      requiresReauth: requiresReauth(error)
    };
  };
  
  return { handleError };
};
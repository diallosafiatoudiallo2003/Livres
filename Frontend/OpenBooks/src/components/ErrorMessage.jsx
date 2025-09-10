import React from 'react';
import { AlertCircle, Wifi, WifiOff } from 'lucide-react';

const ErrorMessage = ({ 
  error, 
  hasDataError, 
  showIcon = true, 
  className = "",
  variant = "default" 
}) => {
  if (!error && !hasDataError) return null;

  const isOffline = error?.includes('Mode hors ligne') || error?.includes('hors ligne');
  
  const variants = {
    default: "bg-gray-50 border-gray-200 text-gray-600",
    subtle: "bg-blue-50 border-blue-200 text-blue-600",
    warning: "bg-amber-50 border-amber-200 text-amber-600"
  };

  const getIcon = () => {
    if (!showIcon) return null;
    
    if (isOffline) {
      return <WifiOff className="w-4 h-4 flex-shrink-0" />;
    }
    
    if (hasDataError) {
      return <AlertCircle className="w-4 h-4 flex-shrink-0" />;
    }
    
    return <Wifi className="w-4 h-4 flex-shrink-0" />;
  };

  const getMessage = () => {
    if (error) return error;
    if (hasDataError) return "Aucune donnée disponible pour le moment";
    return "Connexion en cours...";
  };

  return (
    <div className={`
      flex items-center gap-2 p-3 rounded-lg border text-sm
      ${variants[variant]}
      ${className}
    `}>
      {getIcon()}
      <span>{getMessage()}</span>
    </div>
  );
};

export default ErrorMessage;

import React from 'react';
import { Loader2 } from 'lucide-react';

const LoadingSpinner = ({ 
  size = "default", 
  text = "Chargement...", 
  showText = true,
  className = "",
  variant = "default"
}) => {
  const sizes = {
    small: "w-4 h-4",
    default: "w-6 h-6", 
    large: "w-8 h-8"
  };

  const variants = {
    default: "text-blue-600",
    subtle: "text-gray-400",
    primary: "text-indigo-600"
  };

  return (
    <div className={`flex items-center justify-center gap-2 ${className}`}>
      <Loader2 className={`animate-spin ${sizes[size]} ${variants[variant]}`} />
      {showText && (
        <span className={`text-sm ${variants[variant]}`}>
          {text}
        </span>
      )}
    </div>
  );
};

export default LoadingSpinner;

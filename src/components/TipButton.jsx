import React from 'react';
import { useApp } from '../context/AppContext';

const TipButton = ({ 
  children, 
  amount, 
  goalId, 
  variant = 'primary', 
  className = '', 
  onClick,
  ...props 
}) => {
  const { setTipModal } = useApp();

  const baseClasses = 'px-4 py-3 rounded-lg font-semibold transition-all duration-150 active:scale-95';
  
  const variants = {
    primary: 'bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white shadow-lg hover:shadow-xl',
    secondary: 'bg-white/20 hover:bg-white/30 text-white border border-white/30 hover:border-white/50'
  };

  const handleClick = () => {
    if (onClick) {
      onClick();
    } else if (amount) {
      setTipModal({ isOpen: true, selectedTier: null, amount, goalId });
    }
  };

  return (
    <button
      className={`${baseClasses} ${variants[variant]} ${className}`}
      onClick={handleClick}
      {...props}
    >
      {children}
    </button>
  );
};

export default TipButton;
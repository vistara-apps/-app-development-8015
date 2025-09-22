import { useState } from 'react';
import { Heart, Loader2 } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

export default function TipButton({ variant = "primary", amount, onTipSuccess, className = "" }) {
  const [isLoading, setIsLoading] = useState(false);
  const { createSession } = usePaymentContext();

  const handleTip = async () => {
    setIsLoading(true);
    try {
      await createSession(`$${amount}`);
      onTipSuccess?.(amount);
    } catch (error) {
      console.error('Tip failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const baseClasses = "px-4 py-2 rounded-lg font-semibold flex items-center space-x-2 transition-all duration-200 disabled:opacity-50";
  const variantClasses = {
    primary: "bg-white text-primary hover:bg-gray-50 shadow-lg hover:shadow-xl transform hover:scale-105",
    secondary: "bg-white/20 text-white border border-white/30 hover:bg-white/30 backdrop-blur-sm"
  };

  return (
    <button
      onClick={handleTip}
      disabled={isLoading}
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
    >
      {isLoading ? (
        <Loader2 className="w-4 h-4 animate-spin" />
      ) : (
        <Heart className="w-4 h-4" />
      )}
      <span>${amount}</span>
    </button>
  );
}
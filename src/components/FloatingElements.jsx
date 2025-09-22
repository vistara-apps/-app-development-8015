import React from 'react';
import { Gift, Heart, Star, Zap } from 'lucide-react';

const FloatingElements = () => {
  const elements = [
    { Icon: Gift, className: 'top-20 left-10 animate-float', delay: '0s' },
    { Icon: Heart, className: 'top-40 right-16 animate-float', delay: '1s' },
    { Icon: Star, className: 'top-60 left-20 animate-float', delay: '2s' },
    { Icon: Zap, className: 'top-80 right-8 animate-float', delay: '0.5s' },
    { Icon: Gift, className: 'top-96 left-32 animate-float', delay: '1.5s' },
  ];

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {elements.map(({ Icon, className, delay }, index) => (
        <div
          key={index}
          className={`absolute ${className} opacity-20`}
          style={{ animationDelay: delay }}
        >
          <Icon className="w-6 h-6 text-white" />
        </div>
      ))}
      
      {/* Gradient orbs */}
      <div className="absolute -top-32 -left-32 w-64 h-64 bg-blue-400/30 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute -bottom-32 -right-32 w-64 h-64 bg-purple-400/30 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1.5s' }} />
    </div>
  );
};

export default FloatingElements;
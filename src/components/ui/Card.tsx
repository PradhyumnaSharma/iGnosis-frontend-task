import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  isDark?: boolean;
}

export const Card: React.FC<CardProps> = ({ 
  children, 
  className = '', 
  isDark = false, 
  ...props 
}) => {
  return (
    <div 
      className={`rounded-xl border ${isDark ? 'border-slate-700 bg-slate-800/50 backdrop-blur-sm' : 'border-slate-200 bg-white/80 backdrop-blur-sm'} shadow-lg transition-all ${className}`} 
      {...props}
    >
      {children}
    </div>
  );
};
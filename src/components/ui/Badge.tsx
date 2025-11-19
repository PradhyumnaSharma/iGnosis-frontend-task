import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'secondary';
  className?: string;
  isDark?: boolean;
}

export const Badge: React.FC<BadgeProps> = ({ 
  children, 
  variant = 'default', 
  className = '', 
  isDark = false 
}) => {
  const variants = {
    default: isDark ? 'bg-violet-600 text-white' : 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white',
    success: isDark ? 'bg-emerald-900/50 text-emerald-300 border border-emerald-700' : 'bg-gradient-to-r from-emerald-100 to-green-100 text-emerald-800',
    warning: isDark ? 'bg-amber-900/50 text-amber-300 border border-amber-700' : 'bg-gradient-to-r from-amber-100 to-orange-100 text-amber-800',
    danger: isDark ? 'bg-red-900/50 text-red-300 border border-red-700' : 'bg-gradient-to-r from-red-100 to-rose-100 text-red-800',
    secondary: isDark ? 'bg-slate-800 text-slate-300 border border-slate-700' : 'bg-gradient-to-r from-slate-100 to-slate-200 text-slate-700',
  };
  
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-all ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
};
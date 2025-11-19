import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  isDark?: boolean;
}

export const Input: React.FC<InputProps> = ({ 
  className = '', 
  isDark = false, 
  ...props 
}) => {
  return (
    <input
      className={`flex h-10 w-full rounded-md border ${isDark ? 'border-slate-600 bg-slate-800/50 text-slate-100 placeholder:text-slate-400' : 'border-slate-300 bg-white text-slate-900 placeholder:text-slate-400'} px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-all ${className}`}
      {...props}
    />
  );
};
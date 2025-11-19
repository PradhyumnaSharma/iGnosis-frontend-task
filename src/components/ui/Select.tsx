import React from 'react';

interface SelectProps {
  value: string;
  onValueChange: (value: string) => void;
  children: React.ReactNode;
  placeholder?: string;
  isDark?: boolean;
}

export const Select: React.FC<SelectProps> = ({ 
  value, 
  onValueChange, 
  children, 
  placeholder, 
  isDark = false 
}) => {
  return (
    <select 
      value={value} 
      onChange={(e) => onValueChange(e.target.value)}
      className={`flex h-10 w-full rounded-md border ${isDark ? 'border-slate-600 bg-slate-800/50 text-slate-100' : 'border-slate-300 bg-white text-slate-900'} px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2 transition-all`}
    >
      <option value="">{placeholder}</option>
      {children}
    </select>
  );
};
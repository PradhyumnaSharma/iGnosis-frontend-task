import React from 'react';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';

interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  stock: number;
  image: string;
}

interface ProductCardProps {
  product: Product;
  onClick: () => void;
  isDark: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onClick, isDark }) => {
  const stockStatus = product.stock === 0 ? 'Out of Stock' : product.stock < 30 ? 'Low Stock' : 'In Stock';
  const stockVariant = product.stock === 0 ? 'danger' : product.stock < 30 ? 'warning' : 'success';
  
  return (
    <Card 
      className="group cursor-pointer transition-all duration-300 hover:shadow-2xl hover:scale-[1.03] overflow-hidden"
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onClick()}
      isDark={isDark}
    >
      <div className={`aspect-square ${isDark ? 'bg-gradient-to-br from-slate-800 via-slate-700 to-slate-800' : 'bg-gradient-to-br from-violet-50 via-indigo-50 to-purple-50'} flex items-center justify-center text-6xl relative overflow-hidden`}>
        <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 to-indigo-500/10 group-hover:from-violet-500/20 group-hover:to-indigo-500/20 transition-all duration-300"></div>
        <span className="relative z-10 group-hover:scale-110 transition-transform duration-300">{product.image}</span>
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className={`font-semibold text-lg ${isDark ? 'text-slate-100 group-hover:text-violet-300' : 'text-slate-900 group-hover:text-violet-700'} line-clamp-1 transition-colors`}>
            {product.name}
          </h3>
          <Badge variant="secondary" className="shrink-0" isDark={isDark}>{product.category}</Badge>
        </div>
        <p className={`text-2xl font-bold ${isDark ? 'text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-indigo-400' : 'text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-indigo-600'} mb-3`}>
          ${product.price}
        </p>
        <div className="flex items-center justify-between">
          <Badge variant={stockVariant as any} isDark={isDark}>{stockStatus}</Badge>
          <span className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{product.stock} units</span>
        </div>
      </div>
    </Card>
  );
};
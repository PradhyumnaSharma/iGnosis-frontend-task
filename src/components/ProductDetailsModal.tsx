import React from 'react';
import { X, ShoppingCart } from 'lucide-react';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';
import { Button } from './ui/Button';

interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  stock: number;
  description: string;
  image: string;
}

interface ProductDetailsModalProps {
  product: Product | null;
  onClose: () => void;
  isDark: boolean;
}

export const ProductDetailsModal: React.FC<ProductDetailsModalProps> = ({ product, onClose, isDark }) => {
  if (!product) return null;
  
  const stockStatus = product.stock === 0 ? 'Out of Stock' : product.stock < 30 ? 'Low Stock' : 'In Stock';
  const stockVariant = product.stock === 0 ? 'danger' : product.stock < 30 ? 'warning' : 'success';
  
  return (
    <div 
      className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in fade-in duration-200"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-title"
    >
      <Card 
        className="max-w-2xl w-full max-h-[90vh] overflow-auto animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
        isDark={isDark}
      >
        <div className="relative">
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-2 top-2 z-10"
            onClick={onClose}
            aria-label="Close dialog"
            isDark={isDark}
          >
            <X className="h-5 w-5" />
          </Button>
          <div className={`aspect-video ${isDark ? 'bg-gradient-to-br from-slate-800 via-slate-700 to-slate-800' : 'bg-gradient-to-br from-violet-50 via-indigo-50 to-purple-50'} flex items-center justify-center text-9xl relative overflow-hidden`}>
            <div className="absolute inset-0 bg-gradient-to-br from-violet-500/20 to-indigo-500/20"></div>
            <span className="relative z-10">{product.image}</span>
          </div>
        </div>
        <div className="p-6">
          <div className="flex items-start justify-between gap-4 mb-4">
            <h2 id="product-title" className={`text-3xl font-bold ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>{product.name}</h2>
            <Badge variant="secondary" className="text-sm" isDark={isDark}>{product.category}</Badge>
          </div>
          <p className={`text-4xl font-bold mb-4 ${isDark ? 'text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-indigo-400' : 'text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-indigo-600'}`}>
            ${product.price}
          </p>
          <p className={`${isDark ? 'text-slate-300' : 'text-slate-600'} mb-6`}>{product.description}</p>
          
          <div className={`space-y-4 border-t ${isDark ? 'border-slate-700' : 'border-slate-200'} pt-4`}>
            <div className="flex items-center justify-between">
              <span className={`${isDark ? 'text-slate-300' : 'text-slate-600'} font-medium`}>Stock Status:</span>
              <Badge variant={stockVariant as any} isDark={isDark}>{stockStatus}</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className={`${isDark ? 'text-slate-300' : 'text-slate-600'} font-medium`}>Available Units:</span>
              <span className={`font-semibold ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>{product.stock}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className={`${isDark ? 'text-slate-300' : 'text-slate-600'} font-medium`}>Product ID:</span>
              <span className={`font-mono ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>#{product.id}</span>
            </div>
          </div>
          
          <div className="flex gap-3 mt-6">
            <Button className="flex-1" disabled={product.stock === 0} isDark={isDark}>
              <ShoppingCart className="mr-2 h-4 w-4" />
              {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
            </Button>
            <Button variant="outline" className="flex-1" isDark={isDark}>
              View Analytics
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
};
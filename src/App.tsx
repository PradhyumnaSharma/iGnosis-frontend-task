import React, { useState, useEffect, useMemo } from 'react';
import { Search, Filter, TrendingUp, Package, AlertCircle, Loader2, ChevronLeft, ChevronRight, Moon, Sun } from 'lucide-react';
import { Button } from './components/ui/Button';
import { Input } from './components/ui/Input';
import { Select } from './components/ui/Select';
import { Card } from './components/ui/Card';
import { Badge } from './components/ui/Badge';
import { ProductCard } from './components/ProductCard';
import { ProductDetailsModal } from './components/ProductDetailsModal';
import { fetchProducts, fetchProductById } from './api/products';

const App: React.FC = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [isDark, setIsDark] = useState(false);
  
  const limit = 9;
  
  useEffect(() => {
    loadProducts();
  }, [searchQuery, selectedCategory, page]);
  
  const loadProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await fetchProducts(searchQuery, selectedCategory, page, limit);
      setProducts(result.data);
      setTotal(result.total);
    } catch (err) {
      setError('Failed to load products. Please try again.');
    } finally {
      setLoading(false);
    }
  };
  
  const handleProductClick = async (productId: number) => {
    try {
      setDetailsLoading(true);
      const product = await fetchProductById(productId);
      setSelectedProduct(product);
    } catch (err) {
      setError('Failed to load product details.');
    } finally {
      setDetailsLoading(false);
    }
  };
  
  const sortedProducts = useMemo(() => {
    const sorted = [...products];
    switch (sortBy) {
      case 'price-asc':
        return sorted.sort((a: any, b: any) => a.price - b.price);
      case 'price-desc':
        return sorted.sort((a: any, b: any) => b.price - a.price);
      case 'name':
        return sorted.sort((a: any, b: any) => a.name.localeCompare(b.name));
      case 'stock':
        return sorted.sort((a: any, b: any) => b.stock - a.stock);
      default:
        return sorted;
    }
  }, [products, sortBy]);
  
  const categories = ['Electronics', 'Accessories'];
  const totalPages = Math.ceil(total / limit);
  
  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDark ? 'bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900' : 'bg-gradient-to-br from-violet-50 via-white to-indigo-50'}`}>
      {/* Header */}
      <header className={`${isDark ? 'bg-slate-900/95 border-slate-700' : 'bg-white/95 border-slate-200'} border-b sticky top-0 z-40 backdrop-blur-md transition-colors duration-300`}>
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-gradient-to-br from-violet-600 to-indigo-600 rounded-xl shadow-lg shadow-violet-500/30">
                <Package className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className={`text-3xl font-bold ${isDark ? 'text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-indigo-400' : 'text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-indigo-600'}`}>
                  Listings Manager
                </h1>
                <p className={isDark ? 'text-slate-400' : 'text-slate-600'}>Manage your product inventory</p>
              </div>
            </div>
            
            {/* Theme Toggle */}
            <Button
              variant="outline"
              size="icon"
              onClick={() => setIsDark(!isDark)}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              isDark={isDark}
              className="relative overflow-hidden group"
            >
              <Sun className={`h-5 w-5 absolute transition-all duration-300 ${isDark ? 'rotate-90 scale-0' : 'rotate-0 scale-100'}`} />
              <Moon className={`h-5 w-5 absolute transition-all duration-300 ${isDark ? 'rotate-0 scale-100' : '-rotate-90 scale-0'}`} />
            </Button>
          </div>
          
          {/* Toolbar */}
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className={`absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 ${isDark ? 'text-slate-400' : 'text-slate-400'}`} />
              <Input
                type="search"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setPage(1);
                }}
                className="pl-10"
                aria-label="Search products"
                isDark={isDark}
              />
            </div>
            
            <div className="flex gap-3 flex-wrap md:flex-nowrap">
              <div className="relative flex-1 md:w-48">
                <Filter className={`absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 ${isDark ? 'text-slate-400' : 'text-slate-400'} pointer-events-none`} />
                <Select
                  value={selectedCategory}
                  onValueChange={(val) => {
                    setSelectedCategory(val);
                    setPage(1);
                  }}
                  placeholder="All Categories"
                  isDark={isDark}
                >
                  <option value="">All Categories</option>
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </Select>
              </div>
              
              <div className="relative flex-1 md:w-48">
                <TrendingUp className={`absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 ${isDark ? 'text-slate-400' : 'text-slate-400'} pointer-events-none`} />
                <Select
                  value={sortBy}
                  onValueChange={setSortBy}
                  placeholder="Sort by"
                  isDark={isDark}
                >
                  <option value="name">Name (A-Z)</option>
                  <option value="price-asc">Price (Low to High)</option>
                  <option value="price-desc">Price (High to Low)</option>
                  <option value="stock">Stock (High to Low)</option>
                </Select>
              </div>
            </div>
          </div>
        </div>
      </header>
      
      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Stats */}
        <div className="mb-6 flex items-center justify-between">
          <p className={isDark ? 'text-slate-400' : 'text-slate-600'}>
            Showing <span className={`font-semibold ${isDark ? 'text-slate-200' : 'text-slate-900'}`}>{products.length}</span> of{' '}
            <span className={`font-semibold ${isDark ? 'text-slate-200' : 'text-slate-900'}`}>{total}</span> products
          </p>
          {searchQuery && (
            <Badge variant="secondary" className="text-sm" isDark={isDark}>
              Search: "{searchQuery}"
            </Badge>
          )}
        </div>
        
        {/* Loading State */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className={`h-12 w-12 animate-spin ${isDark ? 'text-violet-400' : 'text-violet-600'} mb-4`} />
            <p className={`${isDark ? 'text-slate-300' : 'text-slate-600'} font-medium`}>Loading products...</p>
          </div>
        )}
        
        {/* Error State */}
        {error && !loading && (
          <Card className="p-8 text-center" isDark={isDark}>
            <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
            <h3 className={`text-xl font-semibold ${isDark ? 'text-slate-100' : 'text-slate-900'} mb-2`}>Error Loading Products</h3>
            <p className={`${isDark ? 'text-slate-400' : 'text-slate-600'} mb-4`}>{error}</p>
            <Button onClick={loadProducts} isDark={isDark}>Try Again</Button>
          </Card>
        )}
        
        {/* Empty State */}
        {!loading && !error && products.length === 0 && (
          <Card className="p-12 text-center" isDark={isDark}>
            <Package className={`h-16 w-16 ${isDark ? 'text-slate-600' : 'text-slate-300'} mx-auto mb-4`} />
            <h3 className={`text-2xl font-semibold ${isDark ? 'text-slate-100' : 'text-slate-900'} mb-2`}>No products found</h3>
            <p className={`${isDark ? 'text-slate-400' : 'text-slate-600'} mb-4`}>
              {searchQuery || selectedCategory
                ? 'Try adjusting your search or filters'
                : 'Start by adding products to your inventory'}
            </p>
            {(searchQuery || selectedCategory) && (
              <Button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('');
                  setPage(1);
                }}
                isDark={isDark}
              >
                Clear Filters
              </Button>
            )}
          </Card>
        )}
        
        {/* Products Grid */}
        {!loading && !error && products.length > 0 && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {sortedProducts.map((product: any) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onClick={() => handleProductClick(product.id)}
                  isDark={isDark}
                />
              ))}
            </div>
            
            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setPage(p => Math.max(1, p - 1))}
                  disabled={page === 1}
                  aria-label="Previous page"
                  isDark={isDark}
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                
                <div className="flex gap-1">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                    <Button
                      key={p}
                      variant={p === page ? 'default' : 'outline'}
                      size="icon"
                      onClick={() => setPage(p)}
                      aria-label={`Go to page ${p}`}
                      aria-current={p === page ? 'page' : undefined}
                      isDark={isDark}
                    >
                      {p}
                    </Button>
                  ))}
                </div>
                
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  aria-label="Next page"
                  isDark={isDark}
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            )}
          </>
        )}
      </main>
      
      {/* Product Details Modal */}
      {selectedProduct && (
        <ProductDetailsModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          isDark={isDark}
        />
      )}
      
      {/* Details Loading Overlay */}
      {detailsLoading && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <Loader2 className="h-12 w-12 animate-spin text-white" />
        </div>
      )}
    </div>
  );
};

export default App;
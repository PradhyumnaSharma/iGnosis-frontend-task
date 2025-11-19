const mockProducts = [
  { id: 1, name: "Wireless Headphones", price: 99.99, category: "Electronics", stock: 45, description: "High-quality wireless headphones with noise cancellation", image: "🎧" },
  { id: 2, name: "Laptop Stand", price: 49.99, category: "Accessories", stock: 120, description: "Ergonomic aluminum laptop stand", image: "💻" },
  { id: 3, name: "USB-C Hub", price: 34.99, category: "Electronics", stock: 0, description: "7-in-1 USB-C hub with multiple ports", image: "🔌" },
  { id: 4, name: "Mechanical Keyboard", price: 159.99, category: "Electronics", stock: 28, description: "RGB mechanical keyboard with Cherry MX switches", image: "⌨️" },
  { id: 5, name: "Desk Mat", price: 24.99, category: "Accessories", stock: 200, description: "Large premium desk mat", image: "📋" },
  { id: 6, name: "Monitor", price: 299.99, category: "Electronics", stock: 15, description: "27-inch 4K monitor", image: "🖥️" },
  { id: 7, name: "Webcam", price: 79.99, category: "Electronics", stock: 0, description: "1080p HD webcam", image: "📹" },
  { id: 8, name: "Mouse Pad", price: 12.99, category: "Accessories", stock: 300, description: "Smooth gaming mouse pad", image: "🖱️" },
  { id: 9, name: "Phone Stand", price: 19.99, category: "Accessories", stock: 150, description: "Adjustable phone holder", image: "📱" },
  { id: 10, name: "Cable Organizer", price: 9.99, category: "Accessories", stock: 500, description: "Cable management solution", image: "🔗" },
  { id: 11, name: "Bluetooth Speaker", price: 89.99, category: "Electronics", stock: 60, description: "Portable waterproof speaker", image: "🔊" },
  { id: 12, name: "Desk Lamp", price: 39.99, category: "Accessories", stock: 80, description: "LED desk lamp with touch control", image: "💡" },
];

export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  stock: number;
  description: string;
  image: string;
}

export interface ProductsResponse {
  data: Product[];
  total: number;
  page: number;
  limit: number;
}

// Fetch products with filters
export const fetchProducts = async (
  query = '', 
  category = '', 
  page = 1, 
  limit = 9
): Promise<ProductsResponse> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 800));
  
  let filtered = mockProducts.filter(p => {
    const matchesQuery = p.name.toLowerCase().includes(query.toLowerCase());
    const matchesCategory = !category || category === 'all' || p.category === category;
    return matchesQuery && matchesCategory;
  });
  
  const start = (page - 1) * limit;
  const end = start + limit;
  
  return {
    data: filtered.slice(start, end),
    total: filtered.length,
    page,
    limit
  };
};

// Fetch single product by ID
export const fetchProductById = async (id: number): Promise<Product | undefined> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  return mockProducts.find(p => p.id === parseInt(id.toString()));
};
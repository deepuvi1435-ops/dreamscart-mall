import { useState, useEffect } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import { SlidersHorizontal, ChevronDown, Check, Loader2 } from 'lucide-react';
import ProductCard from '../components/ProductCard';

const API_BASE_URL = import.meta.env.VITE_API_URL || '';

const ProductListing = () => {
  const { categoryId } = useParams();
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [priceRange, setPriceRange] = useState(1500);
  const [selectedSort, setSelectedSort] = useState('featured');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const categories = [
    { id: 'fashion', name: 'Fashion', icon: 'Shirt' },
    { id: 'electronics', name: 'Electronics', icon: 'Monitor' },
    { id: 'home-decor', name: 'Home Decor', icon: 'Sofa' },
  ];

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const res = await fetch(`${API_BASE_URL}/api/products`);
        const data = await res.json();
        if (data && data.length > 0) {
          setProducts(data);
        }
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);
  
  const category = categories.find(c => c.id === categoryId) || { name: query ? `Search: "${query}"` : 'All Products', id: 'all' };
  
  let filteredProducts = categoryId && categoryId !== 'all' 
    ? products.filter(p => p.category === categoryId) 
    : products;

  // Search filter
  if (query) {
    filteredProducts = filteredProducts.filter(p => 
      p.name.toLowerCase().includes(query.toLowerCase()) || 
      p.description.toLowerCase().includes(query.toLowerCase())
    );
  }

  // Price Filter
  filteredProducts = filteredProducts.filter(p => p.price <= priceRange);

  // Sorting
  if (selectedSort === 'price-low') {
    filteredProducts.sort((a,b) => a.price - b.price);
  } else if (selectedSort === 'price-high') {
    filteredProducts.sort((a,b) => b.price - a.price);
  } else if (selectedSort === 'rating') {
    filteredProducts.sort((a,b) => b.rating - a.rating);
  }

  return (
    <div className="min-h-full">
      <div className="mb-12 bg-surface-container-low rounded-[2rem] p-8 md:p-16 relative overflow-hidden">
        <div className="relative z-10">
          <span className="text-primary font-bold tracking-wider uppercase text-sm mb-4 block">Collection</span>
          <h1 className="text-5xl md:text-6xl font-display text-on-surface mb-6 font-extrabold tracking-tight line-clamp-2">{category.name}</h1>
          <p className="text-on-surface-variant font-body text-xl max-w-2xl">
            {query ? `Showing results for your search query. Use filters to refine.` : `Explore the finest selection of items curated for a modern lifestyle.`}
          </p>
        </div>
        <div className="absolute right-0 top-0 bottom-0 w-1/2 bg-gradient-to-l from-primary-container/[0.15] to-transparent pointer-events-none" />
      </div>
      
      <div className="flex flex-col lg:flex-row gap-12">
        {/* Mobile Filter Toggle */}
        <button 
          className="lg:hidden w-full btn-secondary py-4 bg-surface-container-high flex justify-center items-center gap-2"
          onClick={() => setIsFilterOpen(!isFilterOpen)}
        >
          <SlidersHorizontal className="h-5 w-5" />
          {isFilterOpen ? 'Hide Filters' : 'Show Filters'}
        </button>

        {/* Sidebar Filters */}
        <div className={`w-full lg:w-64 flex-shrink-0 space-y-10 lg:block ${isFilterOpen ? 'block' : 'hidden'}`}>
          <div className="hidden lg:flex items-center gap-2 text-xl font-bold border-b border-surface-container-high pb-4">
             <SlidersHorizontal className="h-5 w-5" />
             Filters
          </div>
          
          <div>
             <h3 className="font-bold text-on-surface mb-4">Price Range</h3>
             <input 
               type="range" 
               min="0" 
               max="1500" 
               value={priceRange} 
               onChange={(e) => setPriceRange(e.target.value)}
               className="w-full accent-primary" 
             />
             <div className="flex justify-between text-outline mt-2 font-medium">
               <span>$0</span>
               <span>${priceRange}</span>
             </div>
          </div>
          
          <div>
             <h3 className="font-bold text-on-surface mb-4">Categories</h3>
             <div className="space-y-3">
               {['All', ...categories.map(c => c.name)].map((name, i) => (
                 <label key={i} className="flex items-center gap-3 cursor-pointer group">
                   <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${i===0||(name===category.name && !query) ? 'bg-primary border-primary' : 'border-outline-variant group-hover:border-primary'}`}>
                      {(i===0 && category.id === 'all' && !query) || (name === category.name && !query) ? <Check className="w-3 h-3 text-white" /> : null}
                   </div>
                   <span className="text-on-surface-variant font-medium">{name}</span>
                 </label>
               ))}
             </div>
          </div>
          
          <div>
             <h3 className="font-bold text-on-surface mb-4">Rating</h3>
             <div className="space-y-3">
               {[5, 4, 3].map(star => (
                 <label key={star} className="flex items-center gap-3 cursor-pointer group">
                   <div className="w-5 h-5 rounded border border-outline-variant group-hover:border-primary transition-colors flex items-center justify-center" />
                   <span className="text-on-surface-variant font-medium flex items-center gap-1">
                      {star} <span className="text-accent">★</span> & up
                   </span>
                 </label>
               ))}
             </div>
          </div>
        </div>

        {/* Main Product Grid */}
        <div className="flex-1">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
            <span className="text-on-surface-variant font-medium">
               Showing {filteredProducts.length} results {query && `for "${query}"`}
            </span>
            <div className="flex items-center gap-3 relative bg-surface-container-low px-4 py-2 rounded-xl">
               <span className="text-outline font-medium text-sm">Sort by:</span>
               <select 
                 className="bg-transparent font-bold text-on-surface focus:outline-none appearance-none pr-6 cursor-pointer"
                 value={selectedSort}
                 onChange={(e) => setSelectedSort(e.target.value)}
               >
                 <option value="featured">Featured</option>
                 <option value="price-low">Price: Low to High</option>
                 <option value="price-high">Price: High to Low</option>
                 <option value="rating">Top Rated</option>
               </select>
               <ChevronDown className="w-4 h-4 text-on-surface absolute right-4 pointer-events-none" />
            </div>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-8">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="bg-surface-container-low rounded-2xl py-32 text-center border border-dashed border-outline-variant px-4">
              <h3 className="text-2xl text-on-surface font-bold mb-2">No matching products</h3>
              <p className="text-outline">Try adjusting your price filter, category, or search query.</p>
              <button 
                onClick={() => { setPriceRange(1500); window.location.href='/category/all'; }}
                className="mt-6 btn-secondary bg-surface-container-high"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductListing;

import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, ShieldCheck, Truck, RotateCcw, MessageSquare, Loader2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import toast from 'react-hot-toast';

const API_BASE_URL = import.meta.env.VITE_API_URL || '';

const ProductDetail = () => {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();
  
  const [selectedSize, setSelectedSize] = useState('M');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const res = await fetch(`${API_BASE_URL}/api/products/${productId}`);
        const data = await res.json();
        if (data && data.name) {
          setProduct(data);
        }
      } catch (error) {
        console.error('Error fetching product:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [productId]);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    toast.success(`${product.name} added to cart!`);
  };

  const handleWishlist = () => {
    toast('Added to Wishlist!', {
      icon: '❤️',
    });
  };

  if (!product) {
    return (
      <div className="py-24 text-center min-h-[60vh] flex flex-col justify-center items-center">
        <h2 className="text-3xl text-on-surface font-bold mb-6">Product Not Found</h2>
        <Link to="/" className="btn-primary inline-block">Return to Catalog</Link>
      </div>
    );
  }

  const sizes = ['S', 'M', 'L', 'XL'];

  return (
    <div className="space-y-16 pb-20">
      {/* Product Top Section */}
      <div className="bg-surface-container-lowest rounded-[2.5rem] shadow-ambient overflow-hidden">
        <div className="flex flex-col lg:flex-row min-h-[70vh]">
          {/* Image Section with Zoom */}
          <div className="lg:w-1/2 bg-surface-container-low p-8 md:p-16 flex items-center justify-center relative overflow-hidden group">
            <div className="w-full max-w-lg aspect-square rounded-2xl overflow-hidden relative shadow-ambient cursor-zoom-in">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.25] origin-center"
              />
            </div>
          </div>
          
          {/* Details Section */}
          <div className="lg:w-1/2 p-8 md:p-16 flex flex-col justify-center">
            <Link to={`/category/${product.category}`} className="text-primary font-bold tracking-widest uppercase text-xs mb-4 block hover:underline">
              {product.category}
            </Link>
            <h1 className="text-4xl md:text-5xl font-display text-on-surface mb-6 leading-[1.1]">
              {product.name}
            </h1>
            
            <div className="flex items-center space-x-6 mb-8">
              <span className="text-4xl font-display font-bold text-primary-dim">
                ${product.price.toFixed(2)}
              </span>
              <div className="h-8 w-px bg-outline-variant/30" />
              <div className="flex flex-col">
                 <div className="flex items-center space-x-1 text-accent mb-1">
                   <Star className="w-4 h-4 fill-current" />
                   <Star className="w-4 h-4 fill-current" />
                   <Star className="w-4 h-4 fill-current" />
                   <Star className="w-4 h-4 fill-current" />
                   <Star className="w-4 h-4 fill-current opacity-40" />
                 </div>
                 <a href="#reviews" className="text-sm font-medium text-outline hover:text-primary transition-colors">
                   {product.rating} (128 Reviews)
                 </a>
              </div>
            </div>
            
            <p className="text-on-surface-variant font-body text-lg leading-relaxed mb-10">
              {product.description}
            </p>
            
            <div className="w-full h-px bg-outline-variant/20 mb-10" />
            
            {/* Options */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-10">
              {product.category === 'fashion' && (
                <div>
                  <div className="flex justify-between mb-3">
                     <span className="font-bold text-on-surface">Size</span>
                     <span className="text-sm text-primary font-medium cursor-pointer">Size Guide</span>
                  </div>
                  <div className="flex gap-3">
                    {sizes.map(size => (
                      <button 
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`w-12 h-12 rounded-xl border flex items-center justify-center font-bold transition-all ${
                          selectedSize === size 
                            ? 'bg-primary border-primary text-white scale-105 shadow-md' 
                            : 'border-outline-variant/50 text-on-surface hover:border-primary'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              
              <div>
                <span className="font-bold text-on-surface mb-3 block">Quantity</span>
                <div className="flex items-center bg-surface-container-low rounded-xl w-fit p-1">
                   <button 
                     onClick={() => setQuantity(Math.max(1, quantity - 1))}
                     className="w-10 h-10 flex items-center justify-center text-outline hover:text-primary transition-colors"
                   >-</button>
                   <span className="w-12 text-center font-bold text-on-surface">{quantity}</span>
                   <button 
                     onClick={() => setQuantity(quantity + 1)}
                     className="w-10 h-10 flex items-center justify-center text-outline hover:text-primary transition-colors"
                   >+</button>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 mt-auto">
              <button 
                onClick={handleAddToCart}
                className="btn-primary flex-1 py-4 text-lg bg-primary-gradient shadow-ambient transform transition hover:-translate-y-1"
              >
                Add to Cart
              </button>
              <button 
                onClick={handleWishlist}
                className="btn-secondary py-4 px-8 text-lg flex items-center justify-center gap-2 bg-surface-container-high hover:bg-surface-container-highest"
              >
                Add to Wishlist
              </button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Service Guarantees */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         {[
           { icon: Truck, title: "Free Express Shipping", desc: "On orders over $150" },
           { icon: RotateCcw, title: "30-Day Returns", desc: "Hassle-free return policy" },
           { icon: ShieldCheck, title: "2 Year Warranty", desc: "Guaranteed quality" }
         ].map((perk, i) => (
           <div key={i} className="card p-6 flex items-center gap-4 border border-outline-variant/10">
              <div className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center shrink-0">
                <perk.icon className="w-6 h-6 text-primary" />
              </div>
              <div>
                 <h4 className="font-bold text-on-surface">{perk.title}</h4>
                 <p className="text-sm text-outline">{perk.desc}</p>
              </div>
           </div>
         ))}
      </div>

      {/* Reviews Section */}
      <div id="reviews" className="pt-10">
         <h2 className="text-3xl font-display text-on-surface mb-8 flex items-center gap-3">
           <MessageSquare className="w-8 h-8 text-primary" />
           Customer Reviews
         </h2>
         <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[1,2,3].map((r) => (
              <div key={r} className="card p-8 bg-surface-container-lowest border border-surface-container-high hover:shadow-ambient transition-shadow">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex gap-1 text-accent">
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                  </div>
                  <span className="text-sm text-outline font-medium">May 12, 2026</span>
                </div>
                <h4 className="font-bold text-on-surface mb-2 text-lg">Absolutely stunning quality!</h4>
                <p className="text-on-surface-variant font-body leading-relaxed mb-6">
                  "I was initially hesitant due to the price, but the craftsmanship is evident the moment you unbox it. The material feels premium and fits perfectly into my curation."
                </p>
                <div className="flex items-center gap-3">
                   <div className="w-10 h-10 rounded-full bg-surface-container font-bold text-primary flex items-center justify-center">E</div>
                   <div>
                     <span className="block font-bold text-on-surface text-sm">Elena R.</span>
                     <span className="block text-xs font-bold text-green-600">Verified Buyer</span>
                   </div>
                </div>
              </div>
            ))}
         </div>
      </div>
    </div>
  );
};

export default ProductDetail;

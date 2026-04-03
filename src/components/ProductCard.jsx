import { Link, useNavigate } from 'react-router-dom';
import { Star, ShoppingCart, Heart, Eye } from 'lucide-react';
import toast from 'react-hot-toast';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    toast.success(`${product.name} added to cart!`);
  };

  const handleQuickView = (e) => {
    e.preventDefault();
    e.stopPropagation();
    navigate(`/product/${product.id}`);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toast('Added to Wishlist!', {
      icon: <Heart className="fill-accent text-accent w-4 h-4" />
    });
  };

  return (
    <div className="group block relative h-full">
      <Link to={`/product/${product.id}`} className="card flex flex-col h-full transition-all duration-500 hover:shadow-ambient hover:-translate-y-2 overflow-hidden bg-surface-container-lowest border border-transparent hover:border-surface-container-high">
        
        <div className="aspect-[4/5] overflow-hidden bg-surface-container-low relative">
          
          {/* Discount Badge */}
          {product.price > 100 && (
            <div className="absolute top-4 left-4 z-20 bg-accent text-white text-xs font-extrabold uppercase px-3 py-1 rounded-full shadow-sm">
              20% OFF
            </div>
          )}

          {/* Wishlist Button */}
          <button 
            onClick={handleWishlist}
            className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-surface/80 backdrop-blur border border-outline-variant/20 flex items-center justify-center text-outline hover:text-accent hover:border-accent transition-colors shadow-sm"
          >
            <Heart className="w-5 h-5" />
          </button>

          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700 ease-in-out"
          />
          <div className="absolute inset-0 bg-primary-gradient opacity-0 group-hover:opacity-30 transition-opacity duration-500" />
          
          {/* Hover Actions */}
          <div className="absolute bottom-4 inset-x-0 flex justify-center gap-3 translate-y-16 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300 px-4 z-20">
            <button 
              className="flex-1 btn-secondary shadow-ambient flex items-center justify-center space-x-2 bg-surface rounded-full py-3 hover:bg-surface-container-low border border-outline-variant/10 text-primary group/inner" 
              onClick={handleAddToCart}
            >
              <ShoppingCart className="h-4 w-4 group-hover/inner:scale-110 transition-transform" />
              <span className="text-sm font-bold">Add to Cart</span>
            </button>
            <button 
              className="w-12 h-12 bg-primary text-on-primary rounded-full shadow-ambient flex items-center justify-center hover:bg-primary-dim transition-colors shrink-0" 
              onClick={handleQuickView}
              title="Quick View"
            >
              <Eye className="w-5 h-5" />
            </button>
          </div>

        </div>
        
        <div className="p-6 flex flex-col flex-1 space-y-4">
          <div>
            <span className="text-xs uppercase tracking-wider font-bold text-outline mb-2 block">
              {product.category}
            </span>
            <h3 className="text-lg font-bold text-on-surface mb-2 group-hover:text-primary transition-colors line-clamp-1">
              {product.name}
            </h3>
            <div className="flex items-center justify-between">
              <div className="flex flex-col">
                <p className="text-primary-dim font-bold text-2xl inline-block leading-none">
                  ${product.price.toFixed(2)}
                </p>
                {product.price > 100 && (
                  <p className="text-sm text-outline line-through mt-1">
                    ${(product.price * 1.25).toFixed(2)}
                  </p>
                )}
              </div>
              <div className="flex items-center space-x-1 bg-surface-container-high px-3 py-1 rounded-full">
                <Star className="h-4 w-4 fill-accent text-accent" />
                <span className="text-sm font-bold text-on-surface-variant">{product.rating}</span>
              </div>
            </div>
          </div>
          
          <button 
            onClick={handleAddToCart}
            className="w-full btn-primary flex items-center justify-center space-x-3 py-4 rounded-2xl bg-primary-gradient text-white font-bold text-base shadow-ambient hover:shadow-ambient-lg transition-all active:scale-95 group/btn overflow-hidden relative"
          >
            <div className="absolute inset-0 bg-white/10 translate-x-[-100%] group-hover/btn:translate-x-[100%] transition-transform duration-700 slant-glow" />
            <ShoppingCart className="h-5 w-5" />
            <span>Add to Cart</span>
          </button>
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;

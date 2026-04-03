import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Search, User, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { cartCount } = useCart();
  const { user, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if(searchQuery.trim()) {
      navigate(`/category/all?q=${encodeURIComponent(searchQuery)}`);
      setIsMenuOpen(false);
      setSearchQuery('');
    }
  };

  return (
    <nav className="glass-nav border-b border-surface-container-low transition-all bg-surface/90">
      <div className="max-w-7xl mx-auto px-4 md:px-6 h-20 flex items-center justify-between">
        <Link to="/" className="text-2xl font-display font-extrabold text-primary tracking-tight flex-shrink-0">
          Dreamscart<span className="text-on-surface">Mall</span>
        </Link>
        
        {/* Desktop Search & Nav */}
        <div className="hidden lg:flex items-center space-x-8 flex-1 justify-center px-8">
          <div className="bg-surface-container-low rounded-full px-6 py-2 space-x-6 flex border border-transparent hover:border-outline-variant/30 transition-colors">
            <Link to="/category/fashion" className="text-on-surface font-extrabold hover:text-primary transition-all hover:scale-105 active:scale-95">Fashion</Link>
            <Link to="/category/electronics" className="text-on-surface font-extrabold hover:text-primary transition-all hover:scale-105 active:scale-95">Electronics</Link>
            <Link to="/category/home-decor" className="text-on-surface font-extrabold hover:text-primary transition-all hover:scale-105 active:scale-95">Home Decor</Link>
          </div>
          
          <form onSubmit={handleSearch} className="relative flex-1 max-w-sm">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-outline" />
            </div>
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="block w-full pl-10 pr-3 py-2 border border-outline-variant/30 rounded-full leading-5 bg-surface-container-low text-on-surface placeholder-outline focus:outline-none focus:ring-2 focus:ring-primary focus:bg-surface sm:text-sm transition-all" 
              placeholder="Search products..." 
            />
          </form>
        </div>

        {/* Action Icons */}
        <div className="flex items-center space-x-2 md:space-x-4">
          {user ? (
            <div className="flex items-center gap-4 bg-surface-container-low py-1.5 pl-1.5 pr-4 rounded-full border border-outline-variant/10 shadow-sm">
               <div className="w-8 h-8 rounded-full bg-primary-gradient flex items-center justify-center text-white text-sm font-bold uppercase">
                 {user.name.charAt(0)}
               </div>
               <div className="hidden sm:flex flex-col">
                 <span className="text-xs font-bold text-outline leading-tight">Welcome</span>
                 <span className="text-sm font-bold text-on-surface leading-tight line-clamp-1">{user.name}</span>
               </div>
               <button 
                 onClick={logout}
                 className="ml-2 text-xs font-bold text-primary hover:text-primary-dim uppercase tracking-wider transition-colors"
               >
                 Logout
               </button>
            </div>
          ) : (
            <Link to="/login" className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-primary text-white font-bold hover:bg-primary-dim transition-all shadow-md hover:-translate-y-0.5 active:translate-y-0 active:shadow-inner">
              <User className="h-5 w-5" />
              <span className="hidden sm:inline">Sign In</span>
            </Link>
          )}

          <Link to="/cart" className="relative p-2 text-on-surface-variant hover:text-primary transition-colors flex items-center gap-2">
            <ShoppingCart className="h-6 w-6" />
            {cartCount > 0 && (
              <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-on-primary transform translate-x-1/4 -translate-y-1/4 bg-accent rounded-full">
                {cartCount}
              </span>
            )}
            <span className="hidden sm:inline font-medium ml-1">Cart</span>
          </Link>
          <button 
            className="lg:hidden p-2 text-on-surface-variant hover:text-primary transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Content (Animated Height) */}
      <div 
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out bg-surface-container-lowest shadow-ambient border-b border-surface-container-low ${isMenuOpen ? 'max-h-96' : 'max-h-0 border-transparent opacity-0'}`}
      >
        <div className="px-6 py-6 space-y-6">
          <form onSubmit={handleSearch} className="relative w-full">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-outline" />
            </div>
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="block w-full pl-10 pr-3 py-3 border border-outline-variant/30 rounded-xl leading-5 bg-surface-container-low text-on-surface placeholder-outline focus:outline-none focus:ring-2 focus:ring-primary sm:text-sm" 
              placeholder="Search products..." 
            />
          </form>
          <div className="flex flex-col space-y-2">
            <Link onClick={() => setIsMenuOpen(false)} to="/category/fashion" className="text-lg text-on-surface font-medium py-3 border-b border-surface-container-low flex justify-between items-center group">
              Fashion <span className="text-outline group-hover:text-primary">→</span>
            </Link>
            <Link onClick={() => setIsMenuOpen(false)} to="/category/electronics" className="text-lg text-on-surface font-medium py-3 border-b border-surface-container-low flex justify-between items-center group">
              Electronics <span className="text-outline group-hover:text-primary">→</span>
            </Link>
            <Link onClick={() => setIsMenuOpen(false)} to="/category/home-decor" className="text-lg text-on-surface font-medium py-3 border-b border-surface-container-low flex justify-between items-center group">
              Home Decor <span className="text-outline group-hover:text-primary">→</span>
            </Link>
          </div>
          {user ? (
            <div className="flex items-center py-4 space-x-3 text-on-surface font-medium">
               <div className="w-10 h-10 rounded-full bg-primary-gradient flex items-center justify-center text-white font-bold uppercase">
                 {user.name.charAt(0)}
               </div>
               <div className="flex flex-col">
                 <span className="text-sm font-bold text-on-surface">{user.name}</span>
                 <button onClick={() => { logout(); setIsMenuOpen(false); }} className="text-xs text-primary font-bold uppercase text-left">Logout</button>
               </div>
            </div>
          ) : (
            <Link onClick={() => setIsMenuOpen(false)} to="/login" className="flex items-center py-2 space-x-3 text-on-surface font-medium cursor-pointer">
              <div className="w-10 h-10 rounded-full bg-surface-container-low flex items-center justify-center">
                <User className="h-5 w-5 text-primary" />
              </div>
              <span>Sign In</span>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

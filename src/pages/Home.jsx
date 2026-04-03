import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Shirt, Monitor, Sofa, ArrowRight, Tag, Clock, ArrowRightCircle, Star, Loader2 } from 'lucide-react';
import ProductCard from '../components/ProductCard';

const API_BASE_URL = import.meta.env.VITE_API_URL || '';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const categories = [
    { id: 'fashion', name: 'Fashion', icon: 'Shirt' },
    { id: 'electronics', name: 'Electronics', icon: 'Monitor' },
    { id: 'home-decor', name: 'Home Decor', icon: 'Sofa' },
  ];

  useEffect(() => {
    const fetchProducts = async () => {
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

  const newArrivals = products.slice(0, 8);
  const trendingProducts = products.slice().reverse().slice(0, 6);
  
  // Countdown Logic (mock 24 hour timer)
  const [timeLeft, setTimeLeft] = useState({ hours: 12, minutes: 45, seconds: 30 });
  
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 0, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const logos = [
    { name: "Apple", src: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg" },
    { name: "Nike", src: "https://upload.wikimedia.org/wikipedia/commons/a/a6/Logo_NIKE.svg" },
    { name: "Samsung", src: "https://upload.wikimedia.org/wikipedia/commons/2/24/Samsung_Logo.svg" },
    { name: "IKEA", src: "https://upload.wikimedia.org/wikipedia/commons/c/c5/Ikea_logo.svg" },
    { name: "Zara", src: "https://upload.wikimedia.org/wikipedia/commons/f/fd/Zara_Logo.svg" },
    { name: "H&M", src: "https://upload.wikimedia.org/wikipedia/commons/5/53/H%26M-Logo.svg" },
  ];

  const testimonials = [
    {
      name: "Sarah Jenkins",
      photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&q=80",
      text: "The quality is simply unmatched! Shipping was express and the packaging was absolutely divine."
    },
    {
      name: "Michael Chen",
      photo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800&q=80",
      text: "Dreamscart Mall’s digital curator feels so personal. I found the perfect minimalism pieces for my new apartment."
    },
    {
      name: "Emma Watson",
      photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&q=80",
      text: "Excellent UX, easy checkout, and the aesthetic is stunning. Highly recommend the electronics collection."
    }
  ];

  const icons = {
    fashion: <Shirt className="w-8 h-8 text-primary" />,
    electronics: <Monitor className="w-8 h-8 text-primary" />,
    "home-decor": <Sofa className="w-8 h-8 text-primary" />
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <Loader2 className="w-12 h-12 text-primary animate-spin" />
        <p className="text-on-surface-variant font-medium animate-pulse">Curating your experience...</p>
      </div>
    );
  }

  return (
    <div className="space-y-32 mb-24 overflow-hidden">
      {/* Hero Banner Area */}
      <section className="relative rounded-[2.5rem] overflow-hidden min-h-[85vh] flex items-center shadow-ambient group border border-surface-container-low mt-4">
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/30 to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-transparent z-10 pointer-events-none" />
        <img 
          src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=2000&q=80" 
          alt="Hero" 
          className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-[10s]"
        />
        
        <div className="relative z-20 max-w-4xl px-8 md:px-20 space-y-10 py-20">
          <div className="space-y-4">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-bold text-sm tracking-widest uppercase backdrop-blur-sm border border-primary/20">
              Season Collection 2026
            </span>
            <h1 className="text-6xl md:text-8xl font-display font-extrabold text-on-surface leading-[1.1] tracking-tight">
              Elevate Your <br />
              <span className="text-primary italic">Curated Lifestyle.</span>
            </h1>
          </div>
          <p className="text-xl md:text-2xl text-on-surface-variant max-w-xl leading-relaxed font-medium">
            Discover breathtaking fashion, cutting-edge tech, and modern decors built for the aesthetics.
          </p>
          <div className="flex flex-wrap gap-6 items-center">
            <Link to="/category/fashion" className="bg-primary text-on-primary font-bold py-5 px-10 rounded-2xl hover:shadow-ambient-lg transition-all hover:scale-105 active:scale-95 inline-flex items-center gap-3 group/btn">
              Shop Now <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-2 transition-transform" />
            </Link>
            <div className="flex -space-x-4 opacity-80 group-hover:opacity-100 transition-opacity">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="w-12 h-12 rounded-full border-2 border-surface bg-gray-200 overflow-hidden">
                  <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="user" />
                </div>
              ))}
              <div className="pl-6 flex flex-col justify-center">
                <span className="text-sm font-bold text-on-surface">50k+ Happy Customers</span>
                <div className="flex text-accent">
                  {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-3 h-3 fill-current" />)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Logos Banner */}
      <section className="bg-surface-container-lowest py-10 rounded-2xl border border-surface-container-low shadow-sm overflow-hidden relative">
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-surface-container-lowest z-10 hidden md:block" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-surface-container-lowest z-10 hidden md:block" />
        
        <div className="flex gap-16 md:gap-32 w-[200%] animate-marquee opacity-60 grayscale hover:grayscale-0 transition-all duration-500 hover:opacity-100">
           {/* Duplicate list for seamless infinite effect */}
           {[...logos, ...logos].map((logo, i) => (
             <div key={i} className="flex-shrink-0 w-32 md:w-40 flex items-center justify-center">
               <img src={logo.src} alt={logo.name} className="max-h-10 md:max-h-12 w-full object-contain" />
             </div>
           ))}
        </div>
      </section>

      {/* Featured Categories Grid */}
      <section>
        <div className="flex items-end justify-between mb-12 px-2">
          <div>
            <h2 className="text-4xl text-on-surface flex items-center gap-3">
               Shop by Category
            </h2>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {categories.map((category) => (
            <Link 
              key={category.id} 
              to={`/category/${category.id}`} 
              className="group relative overflow-hidden rounded-[2rem] flex flex-col items-center justify-center text-center p-10 transition-all duration-500 hover:scale-[1.05] hover:shadow-2xl border border-surface-container-low bg-surface-container-lowest"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative z-10">
                <div className="w-24 h-24 rounded-2xl bg-surface-container-low flex items-center justify-center mx-auto mb-8 group-hover:bg-primary-container group-hover:rotate-3 transition-all duration-500">
                  {icons[category.id] || <Tag className="w-10 h-10 text-primary" />}
                </div>
                <h3 className="text-3xl font-bold text-on-surface mb-3 tracking-tight">{category.name}</h3>
                <p className="text-on-surface-variant font-medium opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500 scale-95 group-hover:scale-100">
                  Explore Collection
                </p>
                <div className="mt-6 flex justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                  <div className="h-1 w-12 bg-primary rounded-full" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Deals Section with Countdown */}
      <section className="bg-surface-container-lowest rounded-[2rem] p-8 md:p-16 shadow-ambient border border-surface-container-low relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-bl from-accent/20 via-transparent to-transparent pointer-events-none group-hover:scale-110 transition-transform duration-[5s]" />
        <div className="flex flex-col md:flex-row items-center justify-between gap-12 relative z-10">
          <div className="flex-1 max-w-xl">
             <div className="flex items-center gap-3 mb-6">
               <Tag className="w-6 h-6 text-accent" />
               <span className="text-accent font-bold tracking-wider uppercase text-sm">Flash Deal • 20% OFF</span>
             </div>
             <h2 className="text-5xl font-display text-on-surface mb-6 leading-tight">Up to 40% Off Selected Collections</h2>
             <p className="text-on-surface-variant text-lg mb-8 max-w-md leading-relaxed">
               Grab the latest noise cancelling headphones and premium fashion items before the offer ends. Exclusive for Dreamscart members.
             </p>
             <Link to="/category/electronics" className="btn-primary inline-flex items-center gap-3 px-8 py-4 bg-primary-gradient rounded-xl shadow-ambient">
               Claim Offer <ArrowRight className="w-5 h-5" />
             </Link>
          </div>
          
          <div className="bg-[#0f172a] p-10 md:p-14 rounded-[3rem] flex flex-col items-center flex-shrink-0 sm:min-w-[450px] shadow-2xl border border-white/5 relative overflow-hidden group/timer">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover/timer:opacity-100 transition-opacity duration-700" />
            <span className="text-primary font-extrabold tracking-[0.2em] uppercase text-xs mb-8 relative z-10">Offer Ends In</span>
            <div className="flex gap-6 relative z-10">
              <div className="flex flex-col items-center gap-3">
                <div className="w-20 h-24 bg-[#1a2238] rounded-2xl flex items-center justify-center text-4xl font-display font-black text-white shadow-xl border border-white/10 group-hover/timer:scale-110 transition-transform duration-500">
                  {String(timeLeft.hours).padStart(2, '0')}
                </div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-gray-500 uppercase">Hours</span>
              </div>
              <div className="text-4xl font-black text-primary pt-6 animate-pulse">:</div>
              <div className="flex flex-col items-center gap-3">
                <div className="w-20 h-24 bg-[#1a2238] rounded-2xl flex items-center justify-center text-4xl font-display font-black text-white shadow-xl border border-white/10 group-hover/timer:scale-110 transition-transform duration-500 delay-75">
                  {String(timeLeft.minutes).padStart(2, '0')}
                </div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-gray-500 uppercase">Mins</span>
              </div>
              <div className="text-4xl font-black text-primary pt-6 animate-pulse">:</div>
              <div className="flex flex-col items-center gap-3">
                <div className="w-20 h-24 bg-[#1a2238] rounded-2xl flex items-center justify-center text-4xl font-display font-black text-primary shadow-xl border border-primary/20 group-hover/timer:scale-110 transition-transform duration-500 delay-150">
                  {String(timeLeft.seconds).padStart(2, '0')}
                </div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-primary/60 uppercase">Secs</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* New Arrivals Grid (8 Products) */}
      <section>
        <div className="flex items-end justify-between mb-12 px-2">
          <div>
             <span className="text-primary font-bold tracking-wider uppercase text-sm mb-2 block">Latest</span>
             <h2 className="text-4xl text-on-surface flex items-center gap-3">
               New Arrivals
             </h2>
          </div>
          <Link to="/category/all" className="hidden sm:flex text-on-surface hover:text-primary font-bold items-center gap-2 transition-colors">
            View full collection <ArrowRightCircle className="w-5 h-5"/>
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {newArrivals.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Customer Testimonials Grid */}
      <section className="bg-surface-container-lowest rounded-[2rem] p-8 md:p-16 shadow-ambient border border-surface-container-low relative">
         <h2 className="text-4xl text-on-surface mb-12 text-center md:text-left">What Our Customers Say</h2>
         <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
            {testimonials.map((t, idx) => (
              <div key={idx} className="bg-surface-container-low p-8 rounded-2xl flex flex-col justify-between">
                <div>
                   <div className="flex gap-1 text-accent mb-6">
                      {[1,2,3,4,5].map(s => <Star key={s} className="w-5 h-5 fill-current" />)}
                   </div>
                   <p className="text-on-surface-variant font-body text-lg leading-relaxed italic mb-8 border-l-4 border-primary pl-4">
                     "{t.text}"
                   </p>
                </div>
                <div className="flex items-center gap-4 mt-auto">
                   <img src={t.photo} className="w-14 h-14 rounded-full object-cover shadow-sm border-2 border-white" />
                   <h4 className="font-bold text-on-surface text-lg">{t.name}</h4>
                </div>
              </div>
            ))}
         </div>
      </section>

      {/* Trending Products Carousel */}
      <section>
        <div className="flex items-end justify-between mb-10 px-2">
          <h2 className="text-4xl text-on-surface flex items-center gap-3">Trending Deals</h2>
        </div>
        
        {/* CSS Scroll Snap Carousel Container */}
        <div className="flex overflow-x-auto gap-6 pb-8 snap-x snap-mandatory no-scrollbar px-2 -mx-2">
          {trendingProducts.map(product => (
            <div key={product.id} className="min-w-[85vw] sm:min-w-[280px] md:min-w-[320px] snap-start shrink-0">
               <ProductCard product={product} />
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="bg-primary text-on-primary rounded-[2rem] p-10 md:p-16 relative overflow-hidden shadow-ambient">
         <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4" />
         <div className="max-w-2xl mx-auto text-center relative z-10">
            <h2 className="text-4xl md:text-5xl font-display font-extrabold mb-4">Join the List</h2>
            <p className="text-lg text-primary-container mb-8 font-medium">Subscribe for exclusive early-access to new drops, insider promotions, and styling tips.</p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto" onSubmit={(e) => e.preventDefault()}>
               <input 
                 type="email" 
                 placeholder="Enter your email address..."
                 className="flex-1 bg-surface-container-lowest/10 border border-white/20 text-white placeholder-white/50 px-6 py-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-white transition-all backdrop-blur-sm"
               />
               <button type="submit" className="bg-white text-primary font-bold px-8 py-4 rounded-xl hover:bg-surface-container-lowest transition-colors shadow-sm">
                 Subscribe
               </button>
            </form>
         </div>
      </section>
    </div>
  );
};

export default Home;

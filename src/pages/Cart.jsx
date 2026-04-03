import { Link } from 'react-router-dom';
import { Trash2, ArrowRight, ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useState } from 'react';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useCart();
  const [promoCode, setPromoCode] = useState('');
  
  const subtotal = cartTotal;
  const tax = subtotal * 0.08;
  const shipping = subtotal > 150 ? 0 : 15;
  const total = subtotal + tax + shipping;

  if(cart.length === 0) {
    return (
      <div className="max-w-3xl mx-auto py-24 text-center space-y-6">
         <h1 className="text-4xl font-display text-on-surface">Your Cart is Empty</h1>
         <p className="text-on-surface-variant text-lg">Looks like you haven't made your selections yet.</p>
         <Link to="/" className="btn-primary inline-flex mt-6 px-12">Start Shopping</Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto pb-20">
      <h1 className="text-4xl font-display text-on-surface mb-12">Shopping Cart</h1>
      
      <div className="flex flex-col lg:flex-row gap-12 items-start">
        {/* Cart Listing */}
        <div className="w-full lg:w-2/3 space-y-6">
          <div className="hidden sm:grid grid-cols-12 gap-4 pb-4 border-b border-surface-container-high text-sm font-bold text-outline uppercase tracking-wider">
             <div className="col-span-6">Product</div>
             <div className="col-span-3 text-center">Quantity</div>
             <div className="col-span-3 text-right">Total</div>
          </div>
          
          {cart.map(item => (
            <div key={item.id} className="relative bg-surface-container-lowest p-6 rounded-[2rem] border border-surface-container-low hover:border-surface-container-high shadow-sm transition-colors group">
              <div className="flex flex-col sm:grid sm:grid-cols-12 gap-6 items-center">
                
                <div className="col-span-6 flex items-center gap-6 w-full">
                  <div className="relative w-28 h-32 shrink-0 rounded-xl overflow-hidden bg-surface-container">
                     <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="text-left flex-1">
                    <Link to={`/category/${item.category}`} className="text-xs uppercase tracking-wider font-bold text-outline mb-1 block">
                      {item.category}
                    </Link>
                    <Link to={`/product/${item.id}`} className="text-xl font-bold text-on-surface mb-2 hover:text-primary transition-colors line-clamp-2">
                      {item.name}
                    </Link>
                    <div className="flex items-center gap-4 text-on-surface-variant text-sm font-medium">
                      <span>${item.price.toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                <div className="col-span-3 w-full sm:w-auto flex justify-between sm:justify-center items-center">
                  <span className="sm:hidden text-outline font-bold text-sm uppercase">Qty</span>
                  <div className="flex items-center space-x-2 bg-surface-container-low rounded-xl px-2 py-1">
                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-8 h-8 flex items-center justify-center text-outline hover:text-primary font-bold text-lg">-</button>
                    <span className="font-bold text-on-surface w-6 text-center">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-8 h-8 flex items-center justify-center text-outline hover:text-primary font-bold text-lg">+</button>
                  </div>
                </div>

                <div className="col-span-3 w-full sm:w-auto flex justify-between sm:flex-col items-center sm:items-end sm:justify-center">
                  <span className="sm:hidden text-outline font-bold text-sm uppercase">Total</span>
                  <p className="text-2xl font-display font-bold text-primary-dim">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>

              </div>
              
              <button 
                onClick={() => removeFromCart(item.id)}
                className="absolute -top-3 -right-3 md:top-1/2 md:-right-6 md:-translate-y-1/2 w-10 h-10 bg-surface border border-outline-variant/30 rounded-full flex items-center justify-center text-outline hover:text-error hover:border-error transition-all hover:scale-110 shadow-sm opacity-100 md:opacity-0 md:group-hover:opacity-100"
                title="Remove item"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        {/* Order Summary Panel */}
        <div className="w-full lg:w-1/3">
          <div className="bg-surface-container-lowest rounded-[2rem] p-8 shadow-ambient border border-surface-container-low sticky top-28">
            <h2 className="text-2xl font-display font-bold text-on-surface mb-8">Order Summary</h2>
            
            <div className="space-y-5 mb-8 text-lg font-body text-on-surface-variant">
              <div className="flex justify-between items-center">
                <span>Subtotal</span>
                <span className="font-medium text-on-surface">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Shipping</span>
                <span className={`font-medium ${shipping === 0 ? 'text-green-600' : 'text-on-surface'}`}>
                  {shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span>Tax</span>
                <span className="font-medium text-on-surface">${tax.toFixed(2)}</span>
              </div>
            </div>
            
            {/* Promo Code Input */}
            <div className="mb-8">
              <div className="flex flex-col sm:flex-row gap-2">
                <input 
                  type="text" 
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  placeholder="Promo Code"
                  className="flex-1 bg-surface-container-low border border-transparent focus:border-primary px-4 py-3 rounded-xl outline-none font-medium text-on-surface transition-colors"
                />
                <button className="btn-secondary whitespace-nowrap px-6 py-3 rounded-xl bg-surface-container-high">Apply</button>
              </div>
            </div>

            <div className="w-full h-[2px] rounded-full bg-gradient-to-r from-transparent via-surface-container-high to-transparent mb-8" />
            
            <div className="flex justify-between items-end mb-10">
              <span className="text-xl text-on-surface font-bold">Total</span>
              <span className="text-4xl font-display font-bold text-primary">${total.toFixed(2)}</span>
            </div>
            
            <button className="btn-primary w-full py-5 text-lg font-bold flex items-center justify-center gap-3 group relative overflow-hidden rounded-2xl bg-primary-gradient">
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 pointer-events-none" />
              <span>Checkout Securely</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <p className="text-center text-xs text-outline mt-4 font-medium flex items-center justify-center gap-2">
              Payment secured by strong encryption.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;

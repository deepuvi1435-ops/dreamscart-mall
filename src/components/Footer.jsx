import { CreditCard } from 'lucide-react';
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-[#0a1128] text-white pt-24 pb-12 mt-32 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <h2 className="text-3xl font-display font-extrabold text-primary tracking-tighter">
              Dreamscart<span className="text-white">Mall</span>
            </h2>
            <p className="text-gray-400 leading-relaxed font-medium">
              Elevating your lifestyle with curated high-end fashion, cutting-edge electronics, and timeless home decor.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors cursor-pointer border border-white/10">
                <FaFacebookF className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors cursor-pointer border border-white/10">
                <FaTwitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors cursor-pointer border border-white/10">
                <FaInstagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors cursor-pointer border border-white/10">
                <FaYoutube className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-8 text-white">Collections</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors font-medium">Modern Fashion</a></li>
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors font-medium">Tech Essentials</a></li>
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors font-medium">Aesthetic Decor</a></li>
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors font-medium">New Arrivals</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-8 text-white">Support</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors font-medium">Tracking Orders</a></li>
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors font-medium">Shipping Policy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors font-medium">Return Center</a></li>
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors font-medium">Contact Us</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-8 text-white">Secure Payments</h4>
            <p className="text-gray-400 mb-6 font-medium">We accept all major credit cards and secure payment methods for your peace of mind.</p>
            <div className="flex gap-3">
              <div className="w-12 h-8 rounded bg-white/5 flex items-center justify-center text-outline border border-white/10">
                <CreditCard className="w-5 h-5" />
              </div>
              <div className="w-12 h-8 rounded bg-white/5 flex items-center justify-center text-outline border border-white/10 font-bold text-[10px]">
                VISA
              </div>
              <div className="w-12 h-8 rounded bg-white/5 flex items-center justify-center text-outline border border-white/10 font-bold text-[10px]">
                AMEX
              </div>
            </div>
          </div>
        </div>
        
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-gray-500 text-xs font-medium">
          <p>© 2026 Dreamscart Mall. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
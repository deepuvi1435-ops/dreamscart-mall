import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, ArrowRight, Loader2, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const { register } = useAuth();
  const navigate = useNavigate();

  const { name, email, password, confirmPassword } = formData;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (password !== confirmPassword) {
      return toast.error('Passwords do not match');
    }
    
    setIsSubmitting(true);
    const success = await register(name, email, password);
    setIsSubmitting(false);
    
    if (success) {
      navigate('/');
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-20 mt-10">
      <div className="w-full max-w-lg">
        <div className="bg-surface-container-lowest rounded-[3rem] p-8 md:p-14 shadow-ambient border border-surface-container-low transition-all">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-display font-black text-on-surface mb-4 tracking-tight">Join the Mall</h1>
            <p className="text-on-surface-variant font-medium text-lg">Start your curation journey with Dreamscart.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-2">
              <label className="text-xs font-bold text-outline ml-4 uppercase tracking-[0.2em]">Full Name</label>
              <div className="relative group">
                <User className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-outline group-focus-within:text-primary transition-colors" />
                <input 
                  type="text" 
                  name="name"
                  value={name}
                  onChange={handleChange}
                  className="w-full bg-surface-container-low border border-transparent focus:border-primary px-16 py-5 rounded-[1.5rem] outline-none font-bold text-on-surface transition-all placeholder:font-medium"
                  placeholder="Elena Rossi"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-outline ml-4 uppercase tracking-[0.2em]">Email Address</label>
              <div className="relative group">
                <Mail className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-outline group-focus-within:text-primary transition-colors" />
                <input 
                  type="email" 
                  name="email"
                  value={email}
                  onChange={handleChange}
                  className="w-full bg-surface-container-low border border-transparent focus:border-primary px-16 py-5 rounded-[1.5rem] outline-none font-bold text-on-surface transition-all placeholder:font-medium"
                  placeholder="elena@dreamscart.com"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-outline ml-4 uppercase tracking-[0.2em]">Password</label>
                <div className="relative group">
                  <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-outline group-focus-within:text-primary transition-colors" />
                  <input 
                    type="password" 
                    name="password"
                    value={password}
                    onChange={handleChange}
                    className="w-full bg-surface-container-low border border-transparent focus:border-primary px-12 py-5 rounded-[1.5rem] outline-none font-bold text-on-surface transition-all placeholder:font-medium"
                    placeholder="••••••••"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-outline ml-4 uppercase tracking-[0.2em]">Confirm</label>
                <div className="relative group">
                  <ShieldCheck className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-outline group-focus-within:text-primary transition-colors" />
                  <input 
                    type="password" 
                    name="confirmPassword"
                    value={confirmPassword}
                    onChange={handleChange}
                    className="w-full bg-surface-container-low border border-transparent focus:border-primary px-12 py-5 rounded-[1.5rem] outline-none font-bold text-on-surface transition-all placeholder:font-medium"
                    placeholder="••••••••"
                    required
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center px-4 gap-3 text-sm text-on-surface-variant font-medium">
               <input type="checkbox" className="w-4 h-4 accent-primary rounded-lg" required />
               <span>I agree to the <a href="#" className="font-bold text-primary hover:underline">Terms & Privacy Policy</a></span>
            </div>

            <button 
              type="submit" 
              disabled={isSubmitting}
              className="btn-primary w-full py-5 text-lg font-bold flex items-center justify-center gap-3 bg-primary-gradient shadow-ambient transition-transform active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed group rounded-[1.5rem]"
            >
              {isSubmitting ? (
                <Loader2 className="w-6 h-6 animate-spin" />
              ) : (
                <>
                  Create Account
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          <div className="mt-12 text-center">
            <p className="text-on-surface-variant font-medium">
              Already a curator? {' '}
              <Link to="/login" className="text-primary font-bold hover:underline">Sign In</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;

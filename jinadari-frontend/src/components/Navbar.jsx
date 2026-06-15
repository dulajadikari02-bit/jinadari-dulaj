import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, ShoppingBag, Menu, X, User, Search } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import AuthDrawer from './AuthDrawer';
import axios from 'axios';

export default function Navbar() {
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const { wishlist } = useWishlist();
  const { cart, setIsCartOpen, fetchCart } = useCart();
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const isLoggedIn = !!localStorage.getItem('userToken');
  
  const [categories, setCategories] = useState([]); 

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axios.get('http://localhost:8081/api/categories');
        setCategories(response.data);
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    };
    fetchCategories();
  }, []);

  
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY < 10) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY) {
        setIsVisible(false); 
      } else {
        setIsVisible(true); 
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  
  useEffect(() => {
    const handleOpenAuth = () => {
      setIsAuthOpen(true); 
    };
    
    window.addEventListener('open-auth-drawer', handleOpenAuth);
    
    return () => {
      window.removeEventListener('open-auth-drawer', handleOpenAuth);
    };
  }, []);

  return (
    <>
      <nav className={`fixed top-0 z-50 w-full h-[85px] bg-[#27354c] text-white border-b border-white/10 py-4 transition-transform duration-300 ease-in-out ${
        isVisible ? 'translate-y-0' : '-translate-y-full'
      }`}>
        <div className="w-full h-full mx-auto px-6 lg:px-12 flex items-center justify-between">
          
          
          <div className="flex items-center space-x-12">
            <div className="text-left">
              <Link 
                to="/" 
                className="font-Syncopate text-2xl lg:text-3xl tracking-[0.15em] font-bold text-white uppercase cursor-pointer select-none transition-colors"
              >
                Jinadari
              </Link>
              <br /><p className="text-xs text-center text-white/70 font-syncopate">Make    It    Significant</p>
            </div>

            <div className="hidden md:flex space-x-8 text-xs font-medium tracking-[0.2em] uppercase text-white/90 mt-2">
               {categories.map((cat) => (
                 <Link 
                   key={cat.id} 
                   to={`/category/${cat.id}`} 
                   className="hover:text-[#D4AF37] transition-colors duration-200"
                 >
                   {cat.name}
                 </Link>
               ))}
            </div>
          </div>

          <button className="md:hidden text-white order-first mr-4" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          
          <div className="flex items-center space-x-4 lg:space-x-6 mt-2">
            
            <div className="relative hidden sm:block">
              <input 
                type="text" 
                placeholder="Search products..." 
                className="bg-white/10 text-white placeholder-white/50 text-xs tracking-wider pl-8 pr-4 py-2 rounded-none border border-white/20 focus:outline-none focus:border-[#D4AF37] w-48 lg:w-60 transition-all duration-300"
              />
              <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-white/50" />
            </div>

            <button 
              onClick={() => {
                const isAdmin = !!localStorage.getItem('adminToken');
                const isUser = !!localStorage.getItem('userToken'); 

                if (isAdmin || isUser) {
                  navigate('/user-dashboard'); 
                } else {
                  setIsAuthOpen(true); 
                }
              }} 
              className="p-2 text-white hover:text-[#D4AF37] transition-colors cursor-pointer"
            >
              <User size={20} />
            </button>

            <Link to="/wishlist" className="relative p-2 text-white hover:text-[#D4AF37] transition-colors">
              <Heart size={20} />
              {wishlist.length > 0 && (
                <span className="absolute top-0 right-0 w-4 h-4 bg-red-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center animate-pulse">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <button 
              onClick={() => {
               
                if(!isLoggedIn) {
                  setIsAuthOpen(true);
                } else {
                  setIsCartOpen(true);
                }
              }}
              className="relative p-2 text-white hover:text-[#D4AF37] transition-colors cursor-pointer"
            >
              <ShoppingBag size={20} />
              {cart.length > 0 && (
                <span className="absolute top-0 right-0 w-4 h-4 bg-[#D4AF37] text-[#1A2332] text-[9px] font-extrabold rounded-full flex items-center justify-center animate-pulse">
                  {cart.length}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute left-0 w-full top-[85px] bg-[#1A2332] text-white z-40 px-6 py-8 border-t border-white/10 animate-fadeIn shadow-2xl">
            <div className="flex flex-col space-y-6 text-sm font-medium tracking-widest uppercase">
              {categories.map((cat) => (
                <Link 
                  key={cat.id} 
                  to={`/category/${cat.id}`} 
                  onClick={() => setIsMobileMenuOpen(false)} 
                  className="pb-2 border-b border-white/10"
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </nav>

      <AuthDrawer isAuthOpen={isAuthOpen} setIsAuthOpen={setIsAuthOpen} />
    </>
  );
}
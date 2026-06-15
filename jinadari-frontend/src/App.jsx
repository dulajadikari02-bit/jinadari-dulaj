import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate, Outlet } from 'react-router-dom'; 
import { WishlistProvider } from './context/WishlistContext';
import Navbar from './components/Navbar';
import HeroSlider from './components/HeroSlider';
import ProductGrid from './components/ProductGrid';
import CategoryGrid from './components/CategoryGrid'; 
import CategoryPage from './pages/CategoryPage'; 
import InstagramFeed from './components/InstagramFeed';
import ProductDetailPage from './pages/ProductDetailPage';
import WishlistPage from './pages/WishlistPage';
import { CartProvider } from './context/CartContext';
import CartDrawer from './components/CartDrawer';
import ImageBanner from './components/ImageBanner';
import BrandFeatures from './components/BrandFeatures';
import Newsletter from './components/Newsletter';
import CustomerReviews from './components/CustomerReviews';
import { MapPin, Mail, Phone } from 'lucide-react';
import CheckoutPage from './pages/CheckoutPage';
import AdminDashboard from './pages/AdminDashboard';
import UserDashboard from './pages/UserDashboard';


const AdminProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('adminToken'); 
  const role = localStorage.getItem('userRole');

  if (!token || role !== 'ADMIN') {
    return <Navigate to="/" replace />;
  }
  return children;
};


const HomePage = () => (
  <>
    <HeroSlider />
    <ProductGrid />
    {/*<CategoryGrid />*/}
    <ImageBanner />
    <BrandFeatures />
    <Newsletter />
    <CustomerReviews />
  </>
);


const ClientLayout = () => {
  return (
    <>
      <Navbar />
      <CartDrawer />
      <main className="w-full">
        
        <Outlet /> 
      </main>

      {/* Footer  */}
      <footer className="w-full bottom-0 bg-[#27354c] text-white/70 pt-16 pb-8 px-6 lg:px-12 border-t border-white/10 font-sans select-none">
        <div className="max-w-[1440px] mx-auto">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 pb-16 border-b border-white/10">
            {/* Column 1 */}
            <div>
              <h3 className="text-white text-xs font-bold tracking-[0.2em] uppercase mb-6 pb-2 border-b border-white/5 inline-block">About Brand</h3>
              <ul className="space-y-3 text-xs tracking-wider">
                <li><Link to="/about-us" className="hover:text-[#D4AF37] transition-colors duration-300">About Us</Link></li>
                <li><Link to="/contact-us" className="hover:text-[#D4AF37] transition-colors duration-300">Contact Us</Link></li>
                <li><Link to="/blog" className="hover:text-[#D4AF37] transition-colors duration-300">Blog Posts</Link></li>
                <li><Link to="/csr" className="hover:text-[#D4AF37] transition-colors duration-300">CSR Projects</Link></li>
              </ul>
            </div>
            {/* Column 2 */}
            <div>
              <h3 className="text-white text-xs font-bold tracking-[0.2em] uppercase mb-6 pb-2 border-b border-white/5 inline-block">Online Info</h3>
              <ul className="space-y-3 text-xs tracking-wider">
                <li><Link to="/shipping-returns" className="hover:text-[#D4AF37] transition-colors duration-300">Shipping & Returns</Link></li>
                <li><Link to="/store-finder" className="hover:text-[#D4AF37] transition-colors duration-300">Store Finder</Link></li>
                <li><Link to="/terms-conditions" className="hover:text-[#D4AF37] transition-colors duration-300">Terms & Conditions</Link></li>
                <li><Link to="/privacy-policy" className="hover:text-[#D4AF37] transition-colors duration-300">Privacy Policy</Link></li>
              </ul>
            </div>
            {/* Column 3 */}
            <div>
              <h3 className="text-white text-xs font-bold tracking-[0.2em] uppercase mb-6 pb-2 border-b border-white/5 inline-block">Promotions</h3>
              <ul className="space-y-3 text-xs tracking-wider">
                <li><Link to="/promotions" className="hover:text-[#D4AF37] transition-colors duration-300">Arpico Promotion</Link></li>
                <li><Link to="/loyalty" className="hover:text-[#D4AF37] transition-colors duration-300">Loyalty Programs</Link></li>
                <li><Link to="/referral" className="hover:text-[#D4AF37] transition-colors duration-300">Referral Rendezvous</Link></li>
              </ul>
            </div>
            {/* Column 4 */}
            <div>
              <h3 className="text-white text-xs font-bold tracking-[0.2em] uppercase mb-6 pb-2 border-b border-white/5 inline-block">Customer Service</h3>
              <ul className="space-y-4 text-xs tracking-wider">
                <li className="flex items-start gap-3"><MapPin size={16} className="text-[#D4AF37] shrink-0 mt-0.5" /><span>39, Gamma Shoping Complex,<br />Kuliyapitiya.</span></li>
                <li className="flex items-center gap-3"><Mail size={16} className="text-[#D4AF37] shrink-0" /><a href="mailto:jinadarifashion@gmail.com" className="hover:text-[#D4AF37] transition-colors break-all">jinadarifashion@gmail.com</a></li>
                <li className="flex items-start gap-3"><Phone size={16} className="text-[#D4AF37] shrink-0 mt-0.5" /><div className="flex flex-col gap-1"><a href="tel:+94770099003" className="hover:text-[#D4AF37] transition-colors">+94 77 009 9003</a><a href="tel:+94766292920" className="hover:text-[#D4AF37] transition-colors">+94 76 629 2920</a></div></li>
              </ul>
            </div>
          </div>
          {/* Bottom Footer */}
          <div className="pt-10 flex flex-col items-center justify-center gap-4 text-center">
            <Link to="/" className="syncopate text-2xl text-white tracking-[0.25em] font-bold transition-colors">JINADARI</Link>
            <div className="text-[10px] text-white/30 tracking-widest uppercase mt-2">
              <p>© {new Date().getFullYear()} Jinadari Luxury Apparel. All Rights Reserved. Designed for EAD2.</p>
            </div>
          </div> 
        </div>
      </footer>
    </>
  );
};

function App() {
  return (
    <CartProvider>
      <WishlistProvider>
        <Router>
          <div className="w-full min-h-screen bg-[#d7deea] font-sans antialiased m-0 p-0 overflow-x-hidden">
            <Routes>
              
              
              <Route element={<ClientLayout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/category/:categorySlug" element={<CategoryPage />} />
                <Route path="/product/:productId" element={<ProductDetailPage />} />
                <Route path="/wishlist" element={<WishlistPage />} />
                <Route path="/checkout" element={<CheckoutPage />} />
                <Route path="/user-dashboard" element={<UserDashboard />} />
              </Route>

              
              <Route 
                path="/admin-dashboard" 
                element={
                  <AdminProtectedRoute>
                    <AdminDashboard />
                  </AdminProtectedRoute>
                } 
              />
              
              
            </Routes>
          </div>
        </Router>
      </WishlistProvider>
    </CartProvider>
  );
}

export default App;
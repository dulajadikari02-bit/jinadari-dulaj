import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag } from 'lucide-react'; 
import { useWishlist } from '../context/WishlistContext'; 
import { useCart } from '../context/CartContext';        

export default function ProductCard({ product }) {
  const [isHovered, setIsHovered] = useState(false);
  
  
  const [selectedColor, setSelectedColor] = useState(
    product.colors && product.colors.length > 0 ? product.colors[0] : null
  );

  // Global Contexts
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { addToCart, setIsCartOpen } = useCart();

  const isWishlisted = isInWishlist(product.id);
  const displayImage = product.imageMain;

  const handleQuickAdd = (e) => {
    e.preventDefault(); 
    e.stopPropagation();
    
    const defaultSize = product.sizes?.[0] || 'S';
    const finalColor = selectedColor ? selectedColor.name : (product.colors?.[0]?.name || 'Standard');
    
    addToCart(product, defaultSize, finalColor, 1);
    
  };

  
  const mintpayInstallment = typeof product.price === 'number' 
    ? (product.price / 3).toFixed(0) 
    : 0;

  return (
    <Link 
      to={`/product/${product.id}`} 
      className="group relative bg-white flex flex-col cursor-pointer text-none rounded-none"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Product Image Frame */}
      <div className="relative aspect-3/4 w-full overflow-hidden bg-zinc-50 rounded-none">
        
        {/* Badges */}
        {product.stock < 5 ? (
          <span className="absolute top-4 left-4 z-10 bg-rose-600 text-white text-[9px] font-semibold uppercase tracking-widest px-2.5 py-1 rounded-none">
            Low Stock
          </span>
        ) : product.badge && (
          <span className="absolute top-4 left-4 z-10 bg-[#1A2332] text-white text-[10px] font-semibold uppercase tracking-widest px-3 py-1 rounded-none">
            {product.badge}
          </span>
        )}

        {/* Wishlist Button */}
        <button 
  onClick={(e) => {
    e.preventDefault(); 
    e.stopPropagation(); 
    toggleWishlist(product); 
  }}
  className="absolute top-4 right-4 z-20 p-1.5 bg-transparent hover:scale-110 transition-transform duration-200 rounded-none border-none outline-hidden cursor-pointer"
>
  <Heart 
    size={20} 
    
    className={
      isWishlisted 
        ? "fill-red-500 text-red-500" 
        : "text-[#1A2332] hover:text-red-500 transition-colors"
    } 
    strokeWidth={1.5} 
  />
</button>
        {displayImage ? (
          <img 
            src={displayImage} 
            alt={product.name}
            className="w-full h-full object-cover object-top transition-all duration-700 ease-out group-hover:scale-[1.05]"
          />
        ) : (
          
          <div className="w-full h-full bg-zinc-50" />
        )}

        {/* Premium Quick Shop Button */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
          <button 
            onClick={handleQuickAdd}
            className="w-36 h-11 bg-white text-[#27354c] text-[11px] tracking-[0.15em] uppercase font-semibold flex items-center justify-center transition-all duration-300 hover:bg-[#27354c] hover:text-white shadow-md rounded-full group/btn cursor-pointer overflow-hidden relative"
          >
            <span className="inline-block transition-transform duration-300 group-hover/btn:translate-x-[-150%] font-sans">
              Quick Add +
            </span>
            <span className="absolute inset-0 flex items-center justify-center translate-x-[150%] group-hover/btn:translate-x-0 transition-transform duration-300">
              <ShoppingBag size={16} strokeWidth={2} />
            </span>
          </button>
        </div>

      </div>

      {/* Product Details Block */}
      <div className="pt-4 pb-2 flex flex-col items-start bg-white rounded-none w-full">
        <span className="text-[11px] text-gray-400 tracking-widest uppercase mb-1 font-medium">
          {product.category}
        </span>
        <h3 className="text-sm font-medium text-[#27354c] tracking-wide mb-1 group-hover:text-[#D4AF37] transition-colors duration-200 font-sans">
          {product.name}
        </h3>
        
        {/* Price Tag */}
        <p className="text-sm text-[#1A2332] font-semibold tracking-wider font-sans mb-1.5">
          {typeof product.price === 'number' ? `Rs. ${product.price.toLocaleString()}` : product.price}
        </p>

        {/* Mintpay Split Payment Section */}
        {mintpayInstallment > 0 && (
          <div className="flex items-center gap-1.5 text-[10px] text-gray-500 font-sans tracking-wide mb-3 bg-gray-50 px-2 py-1 w-full border border-gray-100/60">
            <span>or 3 interest-free payments of </span>
            <span className="font-bold text-[#1A2332]">Rs. {parseInt(mintpayInstallment).toLocaleString()}</span>
            <span>with</span>
            <span className="bg-[#00D6BE] text-white font-black text-[8px] px-1.5 py-0.5 rounded-xs tracking-tighter uppercase font-sans">
              mintpay
            </span>
          </div>
        )}

        {/* Mini Color Boxes */}
        {product.colors && product.colors.length > 0 && (
          <div className="flex items-center gap-2 mt-1" onClick={(e) => e.preventDefault()}>
            {product.colors.map((colorObj, index) => (
              <button
                key={index}
                onClick={(e) => {
                  e.stopPropagation(); 
                  setSelectedColor(colorObj);
                }}
                style={{ backgroundColor: colorObj.code }}
                className={`w-3.5 h-3.5 rounded-none border transition-all duration-200 cursor-pointer ${
                  selectedColor?.name === colorObj.name 
                    ? 'border-[#1A2332] scale-115 ring-1 ring-[#1A2332]/20' 
                    : 'border-gray-200 hover:border-gray-400'
                }`}
                title={colorObj.name}
              />
            ))}
          </div>
        )}
      </div>
    </Link>
  );
}
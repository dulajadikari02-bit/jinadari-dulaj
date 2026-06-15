import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Trash2, ShoppingBag } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext'; 

export default function WishlistPage() {

  const { wishlist, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  const handleAddToCart = (item) => {
   
    const productData = {
      id: item.productId,
      name: item.productName,
      price: item.price,
      image: item.imageUrl
    };
    addToCart(productData, 'S', 'Standard', 1);
  };

  return (
    <div className="w-full min-h-screen bg-white mt-24 px-6 lg:px-12 py-12 max-w-[1440px] mx-auto text-center">
      
      {/* Back to Shop */}
      <div className="text-left mb-8">
        <Link to="/" className="inline-flex items-center text-xs font-semibold tracking-wider text-[#1A2332]/60 hover:text-[#1A2332] uppercase transition-colors">
          <ArrowLeft size={14} className="mr-2" /> Back to Shop
        </Link>
      </div>

      <h1 className="font-serif text-3xl font-bold text-[#1A2332] tracking-widest uppercase mb-12 border-b border-gray-100 pb-6">
        My Wishlist
      </h1>

      {wishlist.length === 0 ? (
        <div className="py-20">
          <p className="text-sm tracking-widest text-gray-400 uppercase mb-6">Your wishlist is currently empty</p>
          <Link to="/" className="px-8 py-3 bg-[#1A2332] text-white text-xs font-semibold tracking-widest uppercase hover:bg-[#D4AF37] transition-colors rounded-md">
            Discover Products
          </Link>
        </div>
      ) : (
        /* Wishlist Items List */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto text-left">
          {wishlist.map((item) => (
            <div key={item.id} className="flex items-center border border-gray-100 p-4 rounded-md gap-4 hover:shadow-xs transition-shadow">
              <img src={item.imageUrl} alt={item.productName} className="w-20 h-24 object-cover object-center bg-gray-50 rounded-sm" />
              
              <div className="flex-1 min-w-0">
                <h3 className="text-xs font-medium text-gray-800 tracking-wide mb-1 truncate">{item.productName}</h3>
                <p className="text-xs font-semibold text-[#1A2332] mb-3">Rs. {item.price.toLocaleString()}</p>
                
                <div className="flex gap-2">
                  <button 
                    onClick={() => handleAddToCart(item)}
                    className="px-4 py-2 bg-[#1A2332] text-white text-[10px] font-semibold tracking-wider uppercase rounded-sm hover:bg-[#D4AF37] transition-colors flex items-center gap-1 cursor-pointer"
                  >
                    <ShoppingBag size={12} /> Add to Bag
                  </button>
                  <button 
                    onClick={() => removeFromWishlist(item.id)}
                    className="p-2 border border-gray-200 text-gray-400 hover:text-red-500 rounded-sm hover:border-red-100 transition-colors cursor-pointer"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
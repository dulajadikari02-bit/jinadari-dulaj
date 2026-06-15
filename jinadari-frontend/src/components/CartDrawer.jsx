import React from 'react';
import { X, ShoppingBag, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

export default function CartDrawer() {
  const { cart, removeFromCart, isCartOpen, setIsCartOpen, getCartTotal } = useCart();
  const navigate = useNavigate();

  const calculateTotal = () => {
    const total = getCartTotal();
    return `Rs. ${total.toLocaleString()}`;
  };

  const handleCheckoutClick = () => {
    setIsCartOpen(false);
    navigate('/checkout');
  };

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-xs transition-opacity animate-fadeIn" onClick={() => setIsCartOpen(false)} />

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white h-full flex flex-col shadow-2xl animate-slideLeft">
          
          {/* Header */}
          <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag size={18} className="text-[#1A2332]" />
              <h2 className="font-Syncopate text-md font-bold text-[#1A2332] tracking-wider uppercase">
                Shopping Bag ({cart.reduce((total, item) => total + item.quantity, 0)})
              </h2>
            </div>
            <button onClick={() => setIsCartOpen(false)} className="p-1.5 text-gray-400 hover:text-gray-700 rounded-full hover:bg-gray-100 transition-colors cursor-pointer">
              <X size={20} />
            </button>
          </div>

          {/* Content (Items List) */}
          <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center pb-20">
                <ShoppingBag size={40} className="text-gray-200 mb-3" />
                <p className="text-xs tracking-widest text-gray-400 uppercase">Your shopping bag is empty</p>
              </div>
            ) : (
              cart.map((item) => {
                
                const itemTotal = `Rs. ${(item.price * item.quantity).toLocaleString()}`;

                return (
                  <div key={item.id} className="flex items-center gap-4 border-b border-gray-50 pb-4 last:border-b-0">
                    
                    <img src={item.imageUrl} alt={item.productName} className="w-16 h-20 object-cover rounded-md bg-gray-50 border" />
                    
                    <div className="flex-1 min-w-0 text-left">
                      <h4 className="text-xs font-semibold text-gray-800 tracking-wide truncate mb-0.5">{item.productName}</h4>
                      
                      <p className="text-[10px] text-gray-400 uppercase tracking-wider mb-1">
                        Size: <span className="text-gray-700 font-bold mr-3">{item.size}</span>
                        Color: <span className="text-gray-700 font-bold">{item.color}</span>
                      </p>

                      <div className="flex items-center justify-between mt-2">
                        <p className="text-[11px] text-gray-500 font-medium">
                          Qty: <span className="text-[#1A2332] font-bold text-xs bg-gray-100 px-2 py-0.5 rounded-sm">{item.quantity}</span>
                        </p>
                        <p className="text-xs font-bold text-[#1A2332]">{itemTotal}</p>
                      </div>
                    </div>

                    
                    <button onClick={() => removeFromCart(item.id)} className="p-2 text-gray-300 hover:text-red-500 rounded-md transition-colors cursor-pointer">
                      <Trash2 size={14} />
                    </button>
                  </div>
                );
              })
            )}
          </div>

          {/* Footer */}
          {cart.length > 0 && (
            <div className="border-t border-gray-100 px-6 py-6 bg-gray-50/50 space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500 font-medium tracking-wider uppercase text-xs">Subtotal</span>
                <span className="font-Syncopate font-bold text-[#1A2332] text-md">{calculateTotal()}</span>
              </div>
              <div className="space-y-2.5 pt-2">
                <button 
                  onClick={handleCheckoutClick}
                  className="w-full bg-[#1A2332] text-white py-3.5 rounded-md text-xs font-semibold tracking-[0.2em] uppercase hover:bg-[#D4AF37] hover:text-[#1A2332] transition-colors duration-300 shadow-md cursor-pointer text-center block"
                >
                  Proceed To Checkout
                </button>
                <button className="w-full bg-white border border-gray-200 text-[#1A2332] py-3.5 rounded-md text-xs font-semibold tracking-[0.2em] uppercase hover:bg-[#27354c] hover:text-white transition-colors duration-300 cursor-pointer text-center block">
                  View Shopping Bag
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
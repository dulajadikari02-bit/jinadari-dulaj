import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { Link, useNavigate } from 'react-router-dom';
import { Truck, ArrowLeft, Loader2, Tag } from 'lucide-react';
import axios from 'axios';

export default function CheckoutPage() {
  const { cart, getCartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [isProcessing, setIsProcessing] = useState(false);
  
  const loggedInEmail = localStorage.getItem('userEmail') || '';

  const [formData, setFormData] = useState({
    firstName: '', lastName: '', 
    email: loggedInEmail, 
    phone: '', address: '', city: '', postalCode: ''
  });

  // 🚀 PROMO CODE STATES
  const [promoCodeInput, setPromoCodeInput] = useState('');
  const [appliedPromoCode, setAppliedPromoCode] = useState('');
  const [discountAmount, setDiscountAmount] = useState(0);
  const [promoMessage, setPromoMessage] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      if (loggedInEmail) {
        try {
          const res = await axios.get(`http://localhost:5002/api/auth/profile/${loggedInEmail}`);
          const user = res.data;
          setFormData(prev => ({
            ...prev,
            firstName: user.firstName || '',
            lastName: user.lastName || '',
            address: user.address || '', 
          }));
        } catch (error) {
          console.error("Could not fetch profile:", error);
        }
      }
    };
    fetchProfile();
  }, [loggedInEmail]);

  const subtotal = getCartTotal();
  const shipping = subtotal > 15000 ? 0 : 350; 
  
  const total = Math.max(0, subtotal + shipping - discountAmount);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // APPLY PROMO CODE LOGIC
  const handleApplyPromo = async () => {
    if (!promoCodeInput.trim()) return;
    try {
      
      const res = await axios.get(`http://localhost:5007/api/marketing/coupons/code/${promoCodeInput}`);
      const coupon = res.data;

      
      if (coupon.usedCount >= coupon.usageLimit) {
        setPromoMessage("❌ This coupon limit has been reached!");
        setDiscountAmount(0);
        setAppliedPromoCode('');
        return;
      }

      
      if (coupon.expiryDate && new Date(coupon.expiryDate) < new Date()) {
        setPromoMessage("❌ This coupon has expired!");
        setDiscountAmount(0);
        setAppliedPromoCode('');
        return;
      }

      
      let calculatedDiscount = 0;
      if (coupon.type === 'Percentage') {
        calculatedDiscount = (subtotal * coupon.value) / 100;
      } else {
        calculatedDiscount = coupon.value;
      }

      
      if (calculatedDiscount > subtotal) {
        calculatedDiscount = subtotal;
      }

      setDiscountAmount(calculatedDiscount);
      setAppliedPromoCode(coupon.code);
      setPromoMessage(`Promo applied! You saved Rs. ${calculatedDiscount.toLocaleString()}`);

    } catch (error) {
      setPromoMessage("Invalid or missing Promo Code.");
      setDiscountAmount(0);
      setAppliedPromoCode('');
    }
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setIsProcessing(true); 

    try {
      const orderPayload = {
        userId: loggedInEmail,
        totalAmount: total, 
        customerName: `${formData.firstName} ${formData.lastName}`,
        customerEmail: loggedInEmail,
        shippingAddress: `${formData.address}, ${formData.city}, ${formData.postalCode}`,
        contactNumber: formData.phone,
        
        orderItems: cart.map(item => ({
          productId: item.productId || item.id,
          productName: item.productName || item.name,
          size: item.size || item.selectedSize,
          color: item.color || item.selectedColor,
          quantity: item.quantity,
          price: item.price,
          imageUrl: item.imageUrl || item.image
        }))
      };

      
      const response = await axios.post('http://localhost:8082/api/orders/place-order', orderPayload);

      if (response.status === 200 || response.status === 201) {
        
        
        if (appliedPromoCode) {
          try {
            await axios.put(`http://localhost:5007/api/marketing/coupons/${appliedPromoCode}/use`);
          } catch (couponError) {
            console.error("Failed to update coupon usage:", couponError);
          }
        }

        await clearCart(); 
        alert(`Order Placed Successfully via ${paymentMethod.toUpperCase()}! Your Order ID is: #${response.data.id}`);
        navigate('/');
        window.location.reload(); 
      }
    } catch (error) {
      console.error("Error placing order:", error);
      alert("Something went wrong! Please try again.");
    } finally {
      setIsProcessing(false); 
    }
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-[#d7deea] pt-32 pb-20 px-6 text-center flex flex-col items-center justify-center">
        <h2 className="font-Syncopate text-2xl font-bold text-[#1A2332] mb-4">YOUR CART IS EMPTY</h2>
        <Link to="/" className="bg-[#1A2332] text-white text-xs font-semibold tracking-widest uppercase px-8 py-4 hover:bg-[#D4AF37] transition-colors duration-300">
          Return To Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#d7deea] pt-28 pb-20 px-4 md:px-8 lg:px-16 font-sans">
      <div className="max-w-[1440px] mx-auto">
        <Link to="/" className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#1A2332] uppercase mb-8 hover:text-[#D4AF37] transition-colors">
          <ArrowLeft size={14} /> Back to Cart
        </Link>

        <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-10">
            <div className="bg-white p-6 md:p-8 border border-gray-100 shadow-xs">
              <h2 className="font-Syncopate text-lg font-bold text-[#1A2332] uppercase tracking-wider mb-6">Customer Information</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input type="text" name="firstName" value={formData.firstName} required onChange={handleInputChange} placeholder="First Name *" className="w-full border border-gray-200 px-4 py-3 text-xs focus:outline-none focus:border-[#1A2332] uppercase text-[#1A2332]" />
                <input type="text" name="lastName" value={formData.lastName} required onChange={handleInputChange} placeholder="Last Name *" className="w-full border border-gray-200 px-4 py-3 text-xs focus:outline-none focus:border-[#1A2332] uppercase text-[#1A2332]" />
                <input type="email" name="email" value={formData.email} readOnly className="sm:col-span-2 w-full border border-gray-200 bg-gray-100 cursor-not-allowed px-4 py-3 text-xs focus:outline-none text-gray-500" />
                <input type="tel" name="phone" required onChange={handleInputChange} placeholder="Phone Number *" className="sm:col-span-2 w-full border border-gray-200 px-4 py-3 text-xs focus:outline-none focus:border-[#1A2332] text-[#1A2332]" />
                <input type="text" name="address" value={formData.address} required onChange={handleInputChange} placeholder="Delivery Address *" className="sm:col-span-2 w-full border border-gray-200 px-4 py-3 text-xs focus:outline-none focus:border-[#1A2332] uppercase text-[#1A2332]" />
                <input type="text" name="city" required onChange={handleInputChange} placeholder="City *" className="w-full border border-gray-200 px-4 py-3 text-xs focus:outline-none focus:border-[#1A2332] uppercase text-[#1A2332]" />
                <input type="text" name="postalCode" onChange={handleInputChange} placeholder="Postal Code" className="w-full border border-gray-200 px-4 py-3 text-xs focus:outline-none focus:border-[#1A2332] text-[#1A2332]" />
              </div>
            </div>

            <div className="bg-white p-6 md:p-8 border border-gray-100 shadow-xs">
              <h2 className="font-Syncopate text-lg font-bold text-[#1A2332] uppercase tracking-wider mb-6">Payment Method</h2>
              <div className="space-y-4">
                <label className={`flex items-center justify-between p-4 border cursor-pointer transition-all ${paymentMethod === 'cod' ? 'border-[#1A2332] bg-gray-50' : 'border-gray-200'}`}>
                  <div className="flex items-center gap-3">
                    <input type="radio" name="payment" checked={paymentMethod === 'cod'} onChange={() => setPaymentMethod('cod')} className="accent-[#1A2332]" />
                    <span className="text-xs font-bold uppercase tracking-wider text-[#1A2332]">Cash On Delivery</span>
                  </div>
                  <Truck size={18} className="text-gray-400" />
                </label>
              </div>
            </div>
          </div>

          
          <div className="lg:col-span-5 bg-white p-6 md:p-8 border border-gray-100 shadow-xs sticky top-24">
            <h2 className="font-Syncopate text-lg font-bold text-[#1A2332] uppercase tracking-wider mb-6 pb-2 border-b border-gray-100">
              Order Summary
            </h2>
            
            {/* Products List */}
            <div className="max-h-60 overflow-y-auto divide-y divide-gray-100 pr-2 mb-6">
              {cart.map((item, index) => (
                <div key={index} className="flex gap-4 py-4 items-center justify-between">
                  <div className="flex gap-3 items-center">
                    <img src={item.imageUrl || item.image} alt={item.name} className="w-12 h-16 object-cover bg-gray-50" />
                    <div>
                      <h4 className="text-xs font-bold text-[#1A2332] uppercase tracking-wide">{item.name || item.productName}</h4>
                      <p className="text-[10px] text-gray-400 uppercase mt-0.5">Size: {item.size} | Color: {item.color}</p>
                      <p className="text-xs text-gray-500 mt-1">Qty: {item.quantity}</p>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-[#1A2332]">
                    Rs. {(item.price * item.quantity).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>

            {/* PROMO CODE SECTION */}
            <div className="border-t border-gray-100 pt-5 pb-5">
              <label className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">
                <Tag size={12} /> Apply Promo Code
              </label>
              <div className="flex gap-2">
                <input 
                  type="text" 
                  value={promoCodeInput} 
                  onChange={e => setPromoCodeInput(e.target.value.toUpperCase())}
                  placeholder="ENTER CODE" 
                  className="w-full border border-gray-200 px-3 py-2 text-xs focus:outline-none focus:border-[#1A2332] font-mono text-[#1A2332]"
                />
                <button 
                  type="button" 
                  onClick={handleApplyPromo}
                  className="bg-[#1A2332] text-white px-5 text-[10px] font-bold tracking-widest uppercase hover:bg-[#D4AF37] transition-colors cursor-pointer"
                >
                  Apply
                </button>
              </div>
              {promoMessage && (
                <p className={`text-[10px] font-bold mt-2 tracking-wide ${promoMessage.includes('✅') ? 'text-green-600' : 'text-red-500'}`}>
                  {promoMessage}
                </p>
              )}
            </div>

            <div className="border-t border-gray-100 pt-5 space-y-3 mb-8">
              {/* Subtotal */}
              <div className="flex justify-between text-xs font-bold text-gray-500">
                <span>SUBTOTAL</span>
                <span>Rs. {subtotal.toLocaleString()}</span>
              </div>
              
              {/* Shipping */}
              <div className="flex justify-between text-xs font-bold text-gray-500">
                <span>SHIPPING FEE</span>
                {shipping === 0 ? (
                  <span className="text-green-500 tracking-wider uppercase">Free</span>
                ) : (
                  <span>Rs. {shipping.toLocaleString()}</span>
                )}
              </div>

              {/*  Discount Display */}
              {discountAmount > 0 && (
                <div className="flex justify-between text-xs font-bold text-green-600">
                  <span>DISCOUNT APPLIED</span>
                  <span>- Rs. {discountAmount.toLocaleString()}</span>
                </div>
              )}

              {/* Total */}
              <div className="flex justify-between text-sm font-black text-[#1A2332] pt-4 border-t border-gray-200 mt-2">
                <span>TOTAL TO PAY</span>
                <span className="text-xl">Rs. {total.toLocaleString()}</span>
              </div>
            </div>

            {/* Place Order Button */}
            <button 
              type="submit" 
              disabled={isProcessing} 
              className="w-full bg-[#eb0e0e] text-white text-xs font-bold tracking-[0.2em] uppercase py-4 hover:bg-[#1A2332] transition-colors duration-300 shadow-md rounded-md cursor-pointer flex justify-center items-center gap-2"
            >
              {isProcessing ? <><Loader2 size={16} className="animate-spin" /> Processing...</> : 'Place Order Now'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
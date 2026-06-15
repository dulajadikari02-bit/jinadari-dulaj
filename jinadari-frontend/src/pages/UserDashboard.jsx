import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Package, MapPin, User, LogOut, Loader2, Mail, Phone, Calendar, CheckCircle2 } from 'lucide-react';
import axios from 'axios';

export default function UserDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('profile'); 
  const [loading, setLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false); 

  const [userData, setUserData] = useState(null);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const myEmail = localStorage.getItem('userEmail');
    if (!myEmail) {
      navigate('/'); 
      return;
    }

    const fetchDatabaseData = async () => {
      try {
        
        const profileRes = await axios.get(`http://localhost:5002/api/auth/profile/${myEmail}`);
        setUserData(profileRes.data);

        const orderRes = await axios.get(`http://localhost:8082/api/orders/user/${myEmail}`);
        
        const ordersArray = Array.isArray(orderRes.data) ? orderRes.data : [];
        
        const sortedOrders = ordersArray.sort((a, b) => new Date(b.orderDate) - new Date(a.orderDate));
        setOrders(sortedOrders);

      } catch (error) {
        console.error("Error fetching database data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDatabaseData();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.clear();
    navigate('/');
    window.location.reload(); 
  };

 
  const handleUpdateAddress = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      await axios.put('http://localhost:5002/api/auth/profile/update-address', {
        email: userData.email,
        address: userData.address
      });
      alert('Address successfully updated! 🏡');
    } catch (error) {
      console.error(error);
      alert('Failed to update address. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-[#f8f9fa]">
      <Loader2 className="animate-spin text-[#1A2332]" size={40} />
    </div>
  );

  return (
    <div className="w-full min-h-screen bg-[#f8f9fa] mt-20 px-6 lg:px-12 py-12 font-sans">
      <div className="max-w-[1200px] mx-auto">
        <div className="mb-10">
          <h1 className="font-Syncopate text-2xl lg:text-3xl font-bold text-[#1A2332] tracking-widest uppercase">My Account</h1>
          <p className="text-sm text-gray-500 mt-2">Welcome back, {userData?.firstName}!</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-10 items-start">
          
         
          <div className="w-full lg:w-1/4 bg-white border border-gray-200 p-6 shadow-sm">
            <div className="flex flex-col space-y-2">
              <button onClick={() => setActiveTab('profile')} className={`flex items-center gap-3 px-4 py-3 text-xs font-bold tracking-widest uppercase transition-all text-left ${activeTab === 'profile' ? 'bg-[#1A2332] text-white' : 'text-gray-500 hover:bg-gray-50'}`}>
                <User size={16} /> Profile Details
              </button>
              <button onClick={() => setActiveTab('orders')} className={`flex items-center gap-3 px-4 py-3 text-xs font-bold tracking-widest uppercase transition-all text-left ${activeTab === 'orders' ? 'bg-[#1A2332] text-white' : 'text-gray-500 hover:bg-gray-50'}`}>
                <Package size={16} /> Order History
              </button>
              <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-3 text-xs font-bold tracking-widest uppercase text-red-500 hover:bg-red-50 mt-4 border-t border-gray-100">
                <LogOut size={16} /> Sign Out
              </button>
            </div>
          </div>

          
          <div className="w-full lg:w-3/4 bg-white border border-gray-200 p-8 shadow-sm min-h-[500px]">
            
            {activeTab === 'profile' && userData && (
              <div className="animate-fadeIn max-w-xl">
                <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-[#1A2332] border-b border-gray-100 pb-4 mb-6">Profile & Delivery Info</h2>
                
                <div className="space-y-6">
                  {/* Read Only Name */}
                  <div className="flex gap-4">
                    <div className="w-1/2">
                      <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 flex items-center gap-2"><User size={14} /> First Name</label>
                      <div className="w-full border border-gray-200 bg-gray-50 p-3.5 text-sm font-bold text-gray-500 cursor-not-allowed">
                        {userData.firstName}
                      </div>
                    </div>
                    <div className="w-1/2">
                      <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Last Name</label>
                      <div className="w-full border border-gray-200 bg-gray-50 p-3.5 text-sm font-bold text-gray-500 cursor-not-allowed">
                        {userData.lastName}
                      </div>
                    </div>
                  </div>

                  {/* Read Only Email */}
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 flex items-center gap-2"><Mail size={14} /> Registered Email</label>
                    <div className="w-full border border-gray-200 bg-gray-50 p-3.5 text-sm font-bold text-gray-500 flex items-center justify-between cursor-not-allowed">
                      {userData.email}
                      <span className="text-green-500 flex items-center gap-1 text-[10px] uppercase"><CheckCircle2 size={14} /> Verified</span>
                    </div>
                  </div>

                  <div className="border-t border-gray-100 pt-6 mt-4"></div>

                  {/* Editable Address Form */}
                  <form onSubmit={handleUpdateAddress}>
                    <label className="block text-[10px] font-bold text-[#1A2332] uppercase tracking-widest mb-2 flex items-center gap-2">
                      <MapPin size={14} /> Primary Shipping Address
                    </label>
                    <textarea 
                      required
                      value={userData.address || ''} 
                      onChange={(e) => setUserData({...userData, address: e.target.value})}
                      placeholder="Enter your full home address (e.g. 123, Main Street, Colombo 03)"
                      className="w-full border border-gray-300 p-4 text-sm text-[#1A2332] focus:border-[#D4AF37] outline-none min-h-[100px] transition-all"
                    />
                    
                    <button 
                      type="submit" 
                      disabled={isSaving}
                      className="mt-4 bg-[#1A2332] text-white px-8 py-3.5 text-xs font-bold uppercase tracking-[0.2em] hover:bg-[#D4AF37] hover:text-[#1A2332] transition-colors flex items-center gap-2"
                    >
                      {isSaving ? <><Loader2 size={14} className="animate-spin" /> Saving...</> : 'Save Address'}
                    </button>
                  </form>

                </div>
              </div>
            )}

            {activeTab === 'orders' && (
              <div className="animate-fadeIn">
                <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-[#1A2332] border-b border-gray-100 pb-4 mb-6">Recent Orders</h2>
                {orders.length > 0 ? (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm border-collapse">
                      <thead className="bg-gray-50 text-gray-500 text-[10px] uppercase tracking-widest">
                        <tr>
                          <th className="p-4 border-b border-gray-200">Order ID</th>
                          <th className="p-4 border-b border-gray-200">Date</th>
                          <th className="p-4 border-b border-gray-200">Status</th>
                          <th className="p-4 border-b border-gray-200 text-right">Total</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {orders.map((order) => (
                          <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                           
                            <td className="p-4 font-mono font-medium text-[#1A2332]">
                              #{String(order.id).padStart(4, '0')}
                            </td>
                            
                            
                            <td className="p-4 text-gray-500">
                              {order.orderDate ? new Date(order.orderDate).toLocaleDateString() : 'N/A'}
                            </td>
                            
                            <td className="p-4">
                              <span className="px-2 py-1 bg-gray-100 text-[10px] font-bold uppercase">
                                {order.status || 'PENDING'}
                              </span>
                            </td>
                            
                            
                            <td className="p-4 text-right font-bold text-[#1A2332]">
                              Rs. {order.totalAmount ? order.totalAmount.toLocaleString() : '0'}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <p className="text-center text-gray-500 text-sm py-10">No orders placed yet.</p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
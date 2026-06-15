import React, { useState } from 'react';
import { X, User, Lock, Mail, Loader2, KeyRound } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function AuthDrawer({ isAuthOpen, setIsAuthOpen }) {
  const [isLogin, setIsLogin] = useState(true); 
  const [showOtp, setShowOtp] = useState(false); 
  const [isProcessing, setIsProcessing] = useState(false);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [otp, setOtp] = useState(''); 
  const [message, setMessage] = useState({ text: '', type: '' }); 
  const navigate = useNavigate();

  if (!isAuthOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ text: '', type: '' });
    setIsProcessing(true);

    try {
      if (isLogin) {
        
        const response = await axios.post('http://localhost:5002/api/auth/login', { email, password });
        const { token, user } = response.data;

        localStorage.setItem('userToken', token);
        localStorage.setItem('adminToken', token);
        localStorage.setItem('userRole', user.role);
        localStorage.setItem('userName', user.firstName);
        localStorage.setItem('userEmail', email);

        setIsAuthOpen(false);

        if (user.role === 'ADMIN') {
          navigate('/admin-dashboard');
        } else {
          alert(`Welcome back, ${user.firstName}!`);
        }
        window.location.reload();

      } else if (!isLogin && !showOtp) {
        
        await axios.post('http://localhost:5004/api/notify/send-otp', { email });
        
        setShowOtp(true); 
        setMessage({ text: 'Verification code sent to your email!', type: 'success' });
      
      } else if (!isLogin && showOtp) {
        await axios.post('http://localhost:5004/api/notify/verify-otp', { email, otp });
        await axios.post('http://localhost:5002/api/auth/register', {
          firstName, lastName, email, password
        });

        await axios.post('http://localhost:5004/api/notify/welcome', { 
          to: email, 
          customerName: firstName 
        });

        setMessage({ text: 'Registration successful! Please login.', type: 'success' });
        
        setTimeout(() => {
          setIsLogin(true);
          setShowOtp(false);
          setPassword('');
          setOtp('');
          setMessage({ text: '', type: '' });
        }, 2000);
      }
      
    } catch (error) {
      setMessage({ 
        text: error.response?.data?.message || 'Something went wrong!', 
        type: 'error' 
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    setShowOtp(false); 
    setEmail(''); setPassword(''); setFirstName(''); setLastName(''); setOtp('');
    setMessage({ text: '', type: '' });
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-xs transition-opacity" onClick={() => setIsAuthOpen(false)} />

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white h-full flex flex-col shadow-2xl animated-slideLeft">
          
          {/* Header */}
          <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
            <h2 className="font-syncopate text-md font-bold text-[#1A2332] tracking-wider uppercase">
              {isLogin ? 'Account Login' : showOtp ? 'Verify Email' : 'Account Register'}
            </h2>
            <button onClick={() => setIsAuthOpen(false)} className="p-1.5 text-gray-400 hover:text-gray-700">
              <X size={20} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-6 py-8 text-left">
            {message.text && (
              <div className={`mb-4 p-3 text-xs font-bold text-center border ${message.type === 'error' ? 'bg-red-50 text-red-500 border-red-200' : 'bg-green-50 text-green-600 border-green-200'}`}>
                {message.text}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              
              {showOtp ? (
                <div className="animate-fadeIn">
                  <p className="text-xs text-gray-500 mb-4">We sent a 4-digit code to <b className="text-[#1A2332]">{email}</b>. Please enter it below.</p>
                  <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold block mb-1.5">Verification Code</label>
                  <div className="relative flex items-center border border-gray-200 bg-white focus-within:border-[#1A2332]">
                    <span className="pl-3 text-gray-400"><KeyRound size={14} /></span>
                    <input 
                      type="text" value={otp} onChange={(e) => setOtp(e.target.value)} required maxLength="4" placeholder="Enter 4-digit code"
                      className="w-full pl-2.5 pr-3 py-2.5 text-sm font-bold tracking-[0.3em] text-[#1A2332] outline-none"
                    />
                  </div>
                </div>
              ) : (
                
                <>
                  {!isLogin && (
                    <div className="flex gap-3">
                      <div className="w-1/2">
                        <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold block mb-1.5">First Name</label>
                        <input type="text" value={firstName} onChange={(e) => setFirstName(e.target.value)} required className="w-full border px-3 py-2.5 text-xs text-[#1A2332] outline-none focus:border-[#1A2332]" />
                      </div>
                      <div className="w-1/2">
                        <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold block mb-1.5">Last Name</label>
                        <input type="text" value={lastName} onChange={(e) => setLastName(e.target.value)} required className="w-full border px-3 py-2.5 text-xs text-[#1A2332] outline-none focus:border-[#1A2332]" />
                      </div>
                    </div>
                  )}

                  <div>
                    <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold block mb-1.5">Email Address</label>
                    <div className="relative flex items-center border border-gray-200 bg-white focus-within:border-[#1A2332]">
                      <span className="pl-3 text-gray-400"><Mail size={14} /></span>
                      <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="Enter email" className="w-full pl-2.5 pr-3 py-2.5 text-xs text-[#1A2332] outline-none" />
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold block mb-1.5">Password</label>
                    <div className="relative flex items-center border border-gray-200 bg-white focus-within:border-[#1A2332]">
                      <span className="pl-3 text-gray-400"><Lock size={14} /></span>
                      <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required placeholder={isLogin ? "Enter password" : "Create password"} className="w-full pl-2.5 pr-3 py-2.5 text-xs text-[#1A2332] outline-none" />
                    </div>
                  </div>
                </>
              )}

              {/* Button */}
              <button type="submit" disabled={isProcessing} className="w-full bg-[#1A2332] text-white py-3.5 text-xs font-semibold tracking-[0.2em] uppercase hover:bg-[#D4AF37] hover:text-[#1A2332] transition-all flex justify-center items-center gap-2">
                {isProcessing ? <Loader2 size={16} className="animate-spin" /> : (
                  isLogin ? 'Log In' : showOtp ? 'Verify & Register' : 'Send Code'
                )}
              </button>
            </form>

            <div className="mt-6 text-center">
              <button onClick={toggleMode} className="text-[11px] font-bold text-gray-500 hover:text-[#1A2332] underline underline-offset-2">
                {isLogin ? "Don't have an account? Register" : "Already have an account? Login"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
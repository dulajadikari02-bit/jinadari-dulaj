import React, { useState } from 'react';

export default function Newsletter() {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      alert(`Thank you for subscribing, ${email}!`);
      setEmail('');
    }
  };

  return (
    
    <section className="w-full bg-[#899ec2] py-16 px-6 lg:px-12 rounded-none border-t border-b border-gray-100">
      <div className="max-w-[1440px] mx-auto text-center">
        
        {/* Title Subtitle */}
        <h2 className="font-syncopate text-2xl md:text-3xl text-white font-bold tracking-widest uppercase mb-2">
          Keep In Alert
        </h2>
        <p className="font-syncopatetext-xs text-white tracking-wide uppercase mb-8">
          Subscribe to get updates on new arrivals, special offers and events.
        </p>

        {/* Simple Input Form */}
        <form onSubmit={handleSubscribe} className="max-w-md mx-auto flex items-center border border-gray-200 bg-white overflow-hidden rounded-none focus-within:border-[#1A2332] transition-colors duration-300">
          <input 
            type="email" 
            placeholder="ENTER YOUR EMAIL ADDRESS" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full px-4 py-3.5 text-xs font-sans tracking-wider text-[#1A2332] placeholder-gray-400 focus:outline-hidden bg-transparent uppercase"
          />
          <button 
            type="submit" 
            className="bg-[#27354c] text-white text-xs font-semibold tracking-[0.2em] uppercase px-6 py-3.5 hover:bg-[#D4AF37] hover:text-[#1A2332] transition-colors duration-300 rounded-none cursor-pointer"
          >
            Subscribe
          </button>
        </form>

      </div>
    </section>
  );
}
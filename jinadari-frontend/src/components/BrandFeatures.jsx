import React from 'react';
import { PhoneCall, Truck, RotateCcw } from 'lucide-react';

export default function BrandFeatures() {
  return (
    <section className="w-full bg-white py-16 px-6 lg:px-12 rounded-none select-none border-t border-gray-100">
      <div className="max-w-[1440px] mx-auto">
        
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-6 text-center pb-16 border-b border-gray-100">
          
          
          <div className="flex flex-col items-center group">
            <div className="w-12 h-12 rounded-none bg-[#1A2332]/5 flex items-center justify-center text-[#1A2332] mb-4 transition-all duration-300 ">
              
              <PhoneCall size={20} className="stroke-[1.5]" />
            </div>
            <h3 className="font-syncopate text-xs tracking-[0.2em] font-bold text-[#1A2332] uppercase mb-2">
              Support 24/7
            </h3>
            <p className="font-syncopate text-xs text-gray-400 tracking-wide">
              24/7 Dedicated Customer Support
            </p>
          </div>

          {/* Feature 2: Delivery */}
          <div className="flex flex-col items-center group">
            <div className="w-12 h-12 rounded-none bg-[#1A2332]/5 flex items-center justify-center text-[#1A2332] mb-4 transition-all duration-300">
              {/* 🚛 Truck/Lorry Icon */}
              <Truck size={22} className="stroke-[1.5]" />
            </div>
            <h3 className="font-syncopate text-xs tracking-[0.2em] font-bold text-[#1A2332] uppercase mb-2">
              Islandwide Delivery
            </h3>
            <p className="font-syncopate text-xs text-gray-400 tracking-wide">
              Fast & Secure Delivery anywhere in Sri Lanka
            </p>
          </div>

          
          <div className="flex flex-col items-center group">
            <div className="w-12 h-12 rounded-none bg-[#1A2332]/5 flex items-center justify-center text-[#1A2332] mb-4 transition-all duration-300 ">
              {/* 🔄 Counter-Clockwise Arrow Icon */}
              <RotateCcw size={20} className="stroke-[1.5]" />
            </div>
            <h3 className="font-syncopate text-xs tracking-[0.2em] font-bold text-[#1A2332] uppercase mb-2">
              Easy Return
            </h3>
            <p className="font-syncopate text-xs text-gray-400 tracking-wide">
              Simply return it within 30 days for an exchange.
            </p>
          </div>

        </div>

        
        <div className="pt-16 max-w-3xl mx-auto text-center">
          <h2 className="font-syncopate text-2xl md:text-3xl text-[#1A2332] font-bold tracking-widest uppercase mb-5">
            Jinadari 
          </h2>
          <p className="font-syncopate text-xs md:text-sm text-gray-500 tracking-wide leading-relaxed max-w-2xl mx-auto">
            Welcome to Jinadari, a top-tier fashion store in Sri Lanka. As a premier clothing brand, 
            we are committed to curating a diverse collection that captures the essence of luxury, offering you 
            the trendiest styles, enduring classics, and everything in between. Explore Jinadari's online clothing store 
            and shop your perfect look today!
          </p>
          
          <div className="w-12 h-[1px] bg-[#D4AF37] mx-auto mt-6"></div>
        </div>

      </div>
    </section>
  );
}
import React from 'react';
import { Link } from 'react-router-dom';

export default function ImageBanner() {
  return (
    
    <section className="relative w-full h-[350px] md:h-[500px] overflow-hidden bg-gray-900 rounded-none">
      
      
      <img 
        src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1600&auto=format&fit=crop" 
        alt="Jinadari Luxury Collection" 
        className="w-full h-full object-cover object-center"
      />

      {/* Image Overlay */}
      <div className="absolute inset-0 bg-black/30 backdrop-blur-[1px]" />

      {/* Content Area */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
        
        <span className="font-sans text-xs md:text-sm tracking-[0.4em] text-[#D4AF37] uppercase font-bold mb-4 animate-fadeIn">
          The Premium Experience
        </span>
        
        <h2 className="font-serif text-3xl md:text-5xl text-white font-bold tracking-wider uppercase max-w-2xl leading-tight mb-8">
          Crafted For Elegance, Styled For You
        </h2>
        
        

      </div>
    </section>
  );
}
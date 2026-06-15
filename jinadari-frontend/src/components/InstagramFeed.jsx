import React from 'react';
import { INSTAGRAM_POSTS } from '../data/mockData';

export default function InstagramFeed() {
  return (
    <section className="border-t border-border bg-white py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-10">
        <span className="text-xs font-semibold text-muted tracking-[0.3em] uppercase block mb-2">Follow Our Story</span>
        <h2 className="font-serif text-2xl lg:text-3xl text-primary font-light tracking-wide hover:text-accent cursor-pointer transition-colors">
          @Jinadari.Apparel
        </h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {INSTAGRAM_POSTS.map((post) => (
          <div key={post.id} className="relative aspect-square overflow-hidden group cursor-pointer bg-secondary">
            <img 
              src={post.image} 
              alt="Instagram Lookbook" 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            {/* Hover Black Glass Overlay */}
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              
              
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                width="24" 
                height="24" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="1.5" 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                className="text-white animate-fadeIn"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
              </svg>
              
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
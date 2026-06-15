import React from 'react';
import { Link } from 'react-router-dom';

const categories = [
  {
    id: 1,
    title: "Party & Luxury White",
    slug: "luxury-white",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80", 
    layout: "left-large" 
  },
  {
    id: 2,
    title: "Active Wear",
    slug: "active-wear",
    image: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&w=800&q=80", 
    layout: "right-top" 
  },
  {
    id: 3,
    title: "Resort & Casuals",
    slug: "casual-wear",
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=800&q=80", 
    layout: "right-bottom-1"
  },
  {
    id: 4,
    title: "Trending Tops",
    slug: "tops",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80", 
    layout: "right-bottom-2" 
  }
];

export default function CategoryGrid() {
  return (
    
    <section className="w-full max-w- mx-auto px-12 pb-24 pt-4 bg-white">
      {/* Premium Title */}
      <div className="text-center mb-12">
        
        <h2 className="syncopate text-3xl md:text-2xl text-[#27354c] border-b-2 border-gray-300 tracking-wide inline-block relative pb-4 uppercase">
          Shop By Category
          
        </h2>
      </div>

      {/* Main Layout Container */}
      <div className="flex flex-col md:flex-row gap-5 h-auto md:h-[650px] w-full">
        
        
        <div className="w-full md:w-1/2 h-450px md:h-167.25 ">
          {categories.filter(c => c.layout === 'left-large').map(cat => (
            <Link 
              key={cat.id}
              to={`/category/${cat.slug}`}
              className="relative group overflow-hidden bg-white/50 w-full h-full block border border-white/20 shadow-xs"
            >
              <img 
                src={cat.image} 
                alt={cat.title} 
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/25 group-hover:bg-black/40 transition-colors duration-300" />
              
              <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-12 text-left">
                <h3 className="font-syncopate text-2xl md:text-3xl  text-white tracking-wide uppercase">
                  {cat.title}
                </h3>
                
              </div>
            </Link>
          ))}
        </div>

        
        <div className="w-full md:w-1/2 flex flex-col gap-5 h-auto md:h-full">
          
          
          <div className="h-[250px] md:h-1/2">
            {categories.filter(c => c.layout === 'right-top').map(cat => (
              <Link 
                key={cat.id}
                to={`/category/${cat.slug}`}
                className="relative group overflow-hidden bg-white/50 w-full h-full block border border-white/20 shadow-xs"
              >
                <img 
                  src={cat.image} 
                  alt={cat.title} 
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/25 group-hover:bg-black/40 transition-colors duration-300" />
                
                <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8 text-left">
                  <h3 className="font-syncopate text-xl md:text-2xl  text-white tracking-wide uppercase">
                    {cat.title}
                  </h3>
                  
                </div>
              </Link>
            ))}
          </div>

         
          <div className="grid grid-cols-2 gap-5 h-[250px] md:h-1/2">
            {categories.filter(c => c.layout.startsWith('right-bottom')).map(cat => (
              <Link 
                key={cat.id}
                to={`/category/${cat.slug}`}
                className="relative group overflow-hidden bg-white/50 w-full h-full block border border-white/20 shadow-xs"
              >
                <img 
                  src={cat.image} 
                  alt={cat.title} 
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/25 group-hover:bg-black/40 transition-colors duration-300" />
                
                <div className="absolute inset-0 flex flex-col justify-end p-4 md:p-6 text-left">
                  <h3 className="font-syncopate text-sm md:text-lg  text-white tracking-wide uppercase line-clamp-2">
                    {cat.title}
                  </h3>
                  
                </div>
              </Link>
            ))}
          </div>

        </div>

      </div>
    </section>
    
  );
}
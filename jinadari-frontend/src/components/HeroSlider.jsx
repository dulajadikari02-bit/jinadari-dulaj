import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import axios from 'axios';

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [slides, setSlides] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBanners = async () => {
      try {
        const response = await axios.get('http://localhost:5007/api/marketing/content');
        
        if (response.data && response.data.length > 0) {
          setSlides(response.data);
        } else {
          
          setSlides([
            { id: 1, imageUrl: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2070", subtitle: "New Arrival", title: "THE SUMMER COLLECTION", btnText: "Shop Collection", btnLink: "/category/new-in" }
          ]);
        }
        setLoading(false);
      } catch (error) {
        console.error("Error fetching banners:", error);
        setLoading(false);
      }
    };
    fetchBanners();
  }, []);

  const nextSlide = () => setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  const prevSlide = () => setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));

  useEffect(() => {
    if (slides.length > 0) {
      const timer = setInterval(() => nextSlide(), 6000);
      return () => clearInterval(timer);
    }
  }, [current, slides]);

  if (loading || slides.length === 0) return <div className="w-screen h-screen bg-[#1A2332]"></div>;

  return (
    <div className="relative w-full h-[calc(100vh-85px)] mt-[85px] overflow-hidden bg-black m-0 p-0">
      <AnimatePresence > 
        <motion.div
          key={current}
          initial={{ opacity: 0}}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="absolute inset-0 w-full h-full"
        >
          
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent z-10" />
          
          <img 
            
            src={slides[current].imageUrl} 
            alt={slides[current].title}
            className="w-full h-full object-cover object-center"
          />

          {/* Luxury Text & Button Block (Left Aligned)*/}
          <div className="absolute inset-0 z-20 flex flex-col justify-center items-start text-left px-8 md:px-16 lg:px-32 max-w-4xl">
            
            {/* Subtitle */}
            <motion.p 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-[#0c131f] text-xs md:text-sm font-bold tracking-[0.4em] uppercase mb-4"
            >
              {slides[current].subtitle}
            </motion.p>
            
            {/* Main Title */}
            <motion.h1 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="text-white font-Syncopate text-4xl md:text-6xl lg:text-7xl font-bold tracking-widest uppercase mb-8 leading-tight drop-shadow-lg"
            >
              {slides[current].title}
            </motion.h1>

            {/* Premium Call to Action Button */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
            >
              <Link 
                to={slides[current].btnLink || '/'}
                className="px-10 py-4 border rounded-sm border-white text-white uppercase tracking-[0.2em] text-xs font-bold hover:bg-white hover:text-[#1A2332] transition-all duration-500 backdrop-blur-sm inline-block"
              >
                {slides[current].btnText || 'SHOP NOW'}
              </Link>
            </motion.div>

          </div>
        </motion.div>
      </AnimatePresence>

      {/* Slide Controls (Arrows)*/}
      <button onClick={prevSlide} className="absolute  rounded-lg right-20 bottom-12 z-30 p-3 text-white border border-white/20 bg-black/10 hover:bg-white hover:text-black transition-all hidden sm:block backdrop-blur-md">
        <ChevronLeft size={24} strokeWidth={1.5} />
      </button>
      <button onClick={nextSlide} className="absolute rounded-lg right-6 bottom-12 z-30 p-3 text-white border border-white/20 bg-black/10 hover:bg-white hover:text-black transition-all hidden sm:block backdrop-blur-md">
        <ChevronRight size={24} strokeWidth={1.5} />
      </button>

      {/* Slide Indicators*/}
      <div className="absolute bottom-16 left-8 md:left-16 lg:left-32 z-30 flex space-x-4">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`h-1 transition-all duration-500 ${
              current === index ? 'w-10 bg-[#0c131f]' : 'w-4 bg-white/40 hover:bg-white/70'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
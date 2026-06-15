import React, { useState, useEffect } from 'react';
import { Star, Quote } from 'lucide-react';
import axios from 'axios';

export default function CustomerReviews() {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const res = await axios.get('http://localhost:5007/api/marketing/reviews');
        
        
        const approvedReviews = res.data.filter(r => r.status === 'Approved');
        
        
        setReviews(approvedReviews.reverse());
      } catch (error) {
        console.error("Error fetching reviews:", error);
      }
    };

    fetchReviews();
  }, []);

 
  if (reviews.length === 0) {
    return null; 
  }

  return (
    <section className="w-full bg-white py-24 px-6 lg:px-12 rounded-none relative overflow-hidden">
      
      {/* Background Blur Effect */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-[#D4AF37]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-[1440px] mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="font-syncopate text-3xl md:text-2xl text-[#27354c] font-bold tracking-widest uppercase">
            Customer Voices
          </h2>
          <div className="w-16 h-[1.5px] bg-[#27354c] mx-auto mt-5"></div>
        </div>

        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {reviews.slice(0, 3).map((review) => (
            <div 
              key={review.id} 
              className="bg-white p-8 md:p-10 border border-gray-100 rounded-2xl flex flex-col justify-between shadow-[0_10px_30px_rgba(0,0,0,0.02)] transition-all duration-500 hover:shadow-[0_20px_40px_rgba(26,35,50,0.06)] hover:-translate-y-2 group relative"
            >
              
              {/* Quote Icon */}
              <div className="absolute top-6 right-8 text-gray-100 group-hover:text-[#D4AF37]/10 transition-colors duration-500">
                <Quote size={40} className="fill-current" />
              </div>

              <div>
                {/* 🚀 Stars Rating */}
                <div className="flex gap-1 mb-6 text-[#D4AF37]">
                  {[...Array(review.rating || 5)].map((_, i) => (
                    <Star key={i} size={14} className="fill-[#D4AF37] stroke-[1.5]" />
                  ))}
                </div>

                {/* 🚀 Comment */}
                <p className="font-serif text-sm text-gray-600 tracking-wide leading-relaxed mb-8 relative z-10 line-clamp-4">
                  "{review.comment}"
                </p>
              </div>

              {/* Customer Info */}
              <div className="flex items-center gap-4 border-t border-gray-100/80 pt-6 mt-auto">
                
                <img 
                  src={`https://ui-avatars.com/api/?name=${review.customerName}&background=1A2332&color=D4AF37&bold=true`} 
                  alt={review.customerName} 
                  className="w-11 h-11 rounded-full object-cover border-2 border-white shadow-xs group-hover:border-[#D4AF37] transition-all duration-500"
                />
                <div>
                  <h4 className="font-sans text-xs tracking-wider font-bold text-[#1A2332] uppercase transition-colors duration-300 group-hover:text-[#D4AF37]">
                    {review.customerName}
                  </h4>
                  <span className="text-[10px] text-gray-400 font-medium uppercase tracking-widest block mt-0.5">
                    Verified Buyer • {review.productName}
                  </span>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
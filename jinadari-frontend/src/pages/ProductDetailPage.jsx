import React, { useEffect, useState, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Heart, ShoppingBag, ArrowLeft, Plus, Minus, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import ProductCard from '../components/ProductCard'; 
import axios from 'axios'; 

export default function ProductDetailPage() {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);

  // Exact Crop Zoom States 
  const [isHovered, setIsHovered] = useState(false);
  const [lensPos, setLensPos] = useState({ left: 0, top: 0, width: 0, height: 0 });
  const [zoomTransform, setZoomTransform] = useState('');

  // Active Tab State (Description / Additional / Size Chart)
  const [activeTab, setActiveTab] = useState('description');

  // Advanced Sticky Bottom Bar States
  const [stickyStatus, setStickyStatus] = useState('hidden'); 

  
  const [rating, setRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [reviewSubmitted, setReviewSubmitted] = useState(false);
  
  const containerRef = useRef(null);
  const mainImageRef = useRef(null);

  const { addToCart } = useCart();
  const { wishlist, toggleWishlist } = useWishlist();

  const ZOOM_FACTOR = 2.5;

  const getColorCode = (colorName) => {
    const colorsMap = {
      'Black': '#000000', 'White': '#FFFFFF', 'Off-White': '#F8F6F0',
      'Luxury Black': '#1A1A1A', 'Rose Gold': '#B76E79', 'Red': '#FF0000', 'Blue': '#0000FF'
    };
    return colorsMap[colorName] || '#CCCCCC';
  };

  useEffect(() => {
    window.scrollTo(0, 0);
    
    const fetchProductData = async () => {
      try {
        setLoading(true);
        const response = await axios.get('http://localhost:8081/api/products');
        const data = response.data;
        const targetProduct = data.find(p => String(p.id) === String(productId));

        if (targetProduct) {
          const formattedProduct = {
            id: targetProduct.id,
            name: targetProduct.title,
            price: targetProduct.price,
            description: targetProduct.description,
            image: targetProduct.mainImage,
            hoverImage: targetProduct.subImages && targetProduct.subImages.length > 0 ? targetProduct.subImages[0] : targetProduct.mainImage,
            category: targetProduct.category ? targetProduct.category.name : "Uncategorized",
            sizes: targetProduct.availableSizes?.length > 0 ? targetProduct.availableSizes : ['S', 'M', 'L', 'XL'],
            colors: targetProduct.availableColors?.length > 0 ? targetProduct.availableColors : ['Standard'],
            stock: targetProduct.stock || targetProduct.quantity || 0
          };

          setProduct(formattedProduct);
          setSelectedSize(formattedProduct.sizes[0]);
          setSelectedColor(formattedProduct.colors[0]);

          const related = data
            .filter(p => String(p.id) !== String(productId) && p.category?.id === targetProduct.category?.id)
            .map(p => ({
              id: p.id, name: p.title, price: p.price, stock: p.stock, description: p.description,
              imageMain: p.mainImage, image: p.mainImage,
              hoverImage: p.subImages && p.subImages.length > 0 ? p.subImages[0] : p.mainImage,
              category: p.category ? p.category.name : "Uncategorized",
              sizes: p.availableSizes?.length > 0 ? p.availableSizes : ['S', 'M', 'L', 'XL'],
              colors: p.availableColors ? p.availableColors.map(colorName => ({
                name: colorName.trim(), code: getColorCode(colorName.trim()), image: p.mainImage
              })) : []
            })).slice(0, 4);
          setRelatedProducts(related);
        } else {
          setProduct(null);
        }
        setLoading(false);
      } catch (error) {
        console.error("Error fetching product details:", error);
        setLoading(false);
      }
    };
    fetchProductData();
  }, [productId]); 

  useEffect(() => {
    const handleScroll = () => {
      if (!mainImageRef.current) return;
      const rect = mainImageRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const isAtBottom = (scrollTop + windowHeight) >= (documentHeight - 60);

      if (isAtBottom) {
        setStickyStatus('slideOut');
      } else if (rect.bottom < 100) {
        setStickyStatus('visible');
      } else if (rect.bottom >= 100 && stickyStatus === 'visible') {
        setStickyStatus('slideOut');
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [stickyStatus, product]);

  const handleAddToCartClick = () => {
    addToCart(product, selectedSize, selectedColor, quantity);
  };


  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!reviewComment.trim()) return;

    try {
      const customerName = localStorage.getItem('userName') || 'Guest Customer';
      const payload = {
        customerName: customerName,
        productName: product.name,
        rating: rating,
        comment: reviewComment,
        status: 'Pending'
      };

      await axios.post('http://localhost:5007/api/marketing/reviews', payload);
      setReviewSubmitted(true);
      setReviewComment('');
      setRating(5);
    } catch (error) {
      console.error("Error submitting review:", error);
      alert("Failed to submit review. Please try again.");
    }
  };

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const { left, top, width, height } = containerRef.current.getBoundingClientRect();
    const mouseX = e.clientX - left;
    const mouseY = e.clientY - top;
    const lensWidth = width / ZOOM_FACTOR;
    const lensHeight = height / ZOOM_FACTOR;
    let lensLeft = mouseX - lensWidth / 2;
    let lensTop = mouseY - lensHeight / 2;
    if (lensLeft < 0) lensLeft = 0;
    if (lensTop < 0) lensTop = 0;
    if (lensLeft > width - lensWidth) lensLeft = width - lensWidth;
    if (lensTop > height - lensHeight) lensTop = height - lensHeight;

    setLensPos({ left: lensLeft, top: lensTop, width: lensWidth, height: lensHeight });
    const translateX = -(lensLeft * ZOOM_FACTOR);
    const translateY = -(lensTop * ZOOM_FACTOR);
    setZoomTransform(`translate(${translateX}px, ${translateY}px) scale(${ZOOM_FACTOR})`);
    setIsHovered(true);
  };

  if (loading) return <div className="h-screen flex justify-center items-center bg-white"><p className="text-sm tracking-widest text-gray-400 uppercase font-Syncopate animate-pulse">Loading Jinadari Premium...</p></div>;
  if (!product) return <div className="h-screen flex flex-col justify-center items-center bg-white"><p className="text-sm tracking-widest text-gray-500 uppercase mb-4 font-Syncopate">Product Not Found</p><Link to="/" className="text-xs font-bold text-[#1A2332] underline tracking-widest uppercase">Go Back Home</Link></div>;

  const isWishlisted = wishlist.includes(product.id);

  return (
    <div className="w-full min-h-screen bg-white mt-24 mx-auto relative pb-24 rounded-none">
      <style>{`
        @keyframes zoomCenterIn { from { transform: scale(0.95); opacity: 0; } to { transform: scale(1); opacity: 1; } }
        @keyframes slideInUp { from { transform: translateY(100%); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
        @keyframes slideOutDown { from { transform: translateY(0); opacity: 1; } to { transform: translateY(100%); opacity: 0; } }
        .animate-zoomIn { animation: zoomCenterIn 0.18s cubic-bezier(0.34, 1.56, 0.64, 1) forwards; }
        .sticky-bar-visible { animation: slideInUp 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards; display: block; }
        .sticky-bar-slideOut { animation: slideOutDown 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .sticky-bar-hidden { display: none; }
      `}</style>

      <div className="px-6 lg:px-12 py-6">
        {/* Back Button */}
        <div className="text-left mb-6">
          <Link to="/" className="inline-flex items-center text-xs font-semibold tracking-wider text-[#1A2332]/60 hover:text-[#1A2332] uppercase transition-colors">
            <ArrowLeft size={14} className="mr-2" /> Back to Collection
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Sub Images Column */}
          <div className="lg:col-span-1 order-2 lg:order-1 flex lg:flex-col gap-3">
            <div className="aspect-square w-20 lg:w-full overflow-hidden bg-gray-50 border border-gray-200 cursor-pointer hover:border-gray-400 transition-colors">
              <img src={product.image} alt="v1" className="w-full h-full object-cover" />
            </div>
            {product.hoverImage && (
              <div className="aspect-square w-20 lg:w-full overflow-hidden bg-gray-50 border border-gray-100 cursor-pointer opacity-50 hover:opacity-100 transition-opacity">
                <img src={product.hoverImage} alt="v2" className="w-full h-full object-cover" />
              </div>
            )}
          </div>

          {/* Main Photo Container */}
          <div className="lg:col-span-5 order-1 lg:order-2" ref={mainImageRef}>
            <div ref={containerRef} className="relative aspect-square w-full overflow-hidden bg-gray-50 border border-gray-100 cursor-zoom-in select-none shadow-xs" onMouseMove={handleMouseMove} onMouseLeave={() => setIsHovered(false)}>
              <img src={product.image} alt={product.name} className="w-full h-full object-cover object-center" />
              {isHovered && <div className="absolute border border-white bg-black/15 pointer-events-none shadow-md z-10" style={{ left: `${lensPos.left}px`, top: `${lensPos.top}px`, width: `${lensPos.width}px`, height: `${lensPos.height}px` }} />}
            </div>
          </div>

          {/* Product Details Sidebar */}
          <div className="lg:col-span-6 order-3 text-left flex flex-col justify-between h-full min-h-[400px] lg:h-full lg:max-h-[500px] relative">
            {isHovered && (
              <div className="absolute inset-0 z-30 bg-white overflow-hidden shadow-2xl border border-gray-100 pointer-events-none aspect-square w-full origin-center animate-zoomIn">
                <img src={product.image} alt="zoomed" className="w-full h-full object-cover origin-top-left" style={{ transform: zoomTransform }} />
              </div>
            )}

            <div>
              <span className="text-[10px] uppercase tracking-[0.3em] text-gray-400 mb-1 font-semibold block font-Syncopate">{product.category}</span>
              <h1 className="font-Syncopate text-xl lg:text-2xl font-bold text-[#1A2332] tracking-wide mb-2 leading-tight">{product.name}</h1>
              <p className="text-lg font-Syncopate font-bold text-black mb-4">Rs. {product.price.toLocaleString()}</p>
              <div className="border-t border-b border-gray-100 py-4 mb-4 text-gray-500 text-[11px] tracking-wide space-y-1.5">
                <p>{product.description || "Premium luxury fabric for extreme comfort."}</p>
              </div>

              <div className="mb-4">
                <span className="text-[10px] uppercase tracking-widest text-gray-400 font-bold block mb-1.5">Size:</span>
                <div className="flex gap-1.5">
                  {product.sizes.map((size) => (
                    <button key={size} onClick={() => setSelectedSize(size)} className={`w-8 h-8 text-[11px] font-bold border transition-all cursor-pointer ${selectedSize === size ? 'border-[#1A2332] bg-[#1A2332] text-white' : 'border-gray-200 text-[#1A2332] bg-white hover:border-gray-400'}`}>{size}</button>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <span className="text-[10px] uppercase tracking-widest text-gray-400 font-bold block mb-1.5">Colour:</span>
                <div className="flex gap-1.5">
                  {product.colors.map((color) => (
                    <button key={color} onClick={() => setSelectedColor(color)} className={`px-2.5 py-1 text-[11px] font-medium border transition-all cursor-pointer ${selectedColor === color ? 'border-[#1A2332] bg-[#1A2332]/5 text-[#1A2332] font-semibold' : 'border-gray-200 text-gray-500 bg-white hover:border-gray-400'}`}>{color}</button>
                  ))}
                </div>
              </div>
            </div>

            {product && product.stock !== undefined && (
              <div className="mt-2 mb-6">
                {product.stock > 10 ? (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm text-[11px] font-bold tracking-wider uppercase bg-green-50 text-green-600 border border-green-100"><span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>In Stock ({product.stock} Available)</span>
                ) : product.stock > 0 ? (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm text-[11px] font-bold tracking-wider uppercase bg-orange-50 text-orange-600 border border-orange-100"><span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse"></span>Hurry! Only {product.stock} items left</span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm text-[11px] font-bold tracking-wider uppercase bg-red-50 text-red-600 border border-red-100"><span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>Out of Stock</span>
                )}
              </div>
            )}

            <div className="flex items-center gap-3 w-full border-t border-gray-100 pt-4 ">
              <div className="flex items-center border border-gray-200 w-20 bg-[#f9e8e8] overflow-hidden shrink-0 rounded-sm">
                <button onClick={() => quantity > 1 && setQuantity(quantity - 1)} className="w-8 h-8 flex items-center justify-center rounded-2xl hover:bg-[#fadddd] text-gray-500 cursor-pointer "><Minus size={10} /></button>
                <span className="w-8 text-center text-xs font-bold text-[#1A2332] select-none">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="w-8 h-8 flex items-center justify-center rounded-2xl text-gray-500 hover:bg-[#fadddd] cursor-pointer"><Plus size={10} /></button>
              </div>
              <button onClick={handleAddToCartClick} disabled={product.stock <= 0} className={`flex-1 text-white h-8 text-[10px] font-semibold tracking-[0.15em] uppercase transition-all duration-300 flex items-center justify-center shadow-sm w-[300px] rounded-sm ${product.stock <= 0 ? 'bg-gray-300 text-gray-500 cursor-not-allowed opacity-50' : 'bg-[#eb0e0e] hover:bg-[#d50808]'}`}>
                <ShoppingBag size={16} className="mr-2" />{product.stock <= 0 ? 'Out of Stock' : 'Add to Cart'}
              </button>
              <button onClick={(e) => toggleWishlist(product)} className="h-8 w-8 border rounded-sm border-gray-200 text-[#1A2332] hover:bg-gray-50 flex items-center justify-center shrink-0 group/heart cursor-pointer">
                <Heart size={14} className={`transition-colors duration-300 ${isWishlisted ? 'fill-red-500 text-red-500' : 'text-[#1A2332] group-hover/heart:text-red-500'}`} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/*  DESCRIPTION, ADDITIONAL INFO & SIZE CHART TABS */}
      <div className="w-full bg-[#f8f9fa] border-t border-b border-gray-100 mt-20 px-6 lg:px-12 py-14 text-center">
        <div className="max-w-[1000px] mx-auto flex flex-col items-center">
          <div className="flex justify-center border-b border-gray-200/60 gap-8 mb-10 w-full">
            <button onClick={() => setActiveTab('description')} className={`pb-3 text-[11px] uppercase tracking-[0.2em] font-bold border-b-2 transition-colors cursor-pointer ${activeTab === 'description' ? 'border-[#1A2332] text-[#1A2332]' : 'border-transparent text-gray-400 hover:text-gray-600'}`}>Description</button>
            <button onClick={() => setActiveTab('additional')} className={`pb-3 text-[11px] uppercase tracking-[0.2em] font-bold border-b-2 transition-colors cursor-pointer ${activeTab === 'additional' ? 'border-[#1A2332] text-[#1A2332]' : 'border-transparent text-gray-400 hover:text-gray-600'}`}>Additional Info</button>
            <button onClick={() => setActiveTab('size-chart')} className={`pb-3 text-[11px] uppercase tracking-[0.2em] font-bold border-b-2 transition-colors cursor-pointer ${activeTab === 'size-chart' ? 'border-[#1A2332] text-[#D4AF37]' : 'border-transparent text-gray-400 hover:text-[#D4AF37]'}`}>Size Chart</button>
          </div>

          <div className="text-xs text-gray-600 leading-relaxed min-h-[250px] w-full">
            {activeTab === 'description' && (
              <div className="max-w-3xl mx-auto text-center md:text-left bg-white p-8 border border-gray-100 shadow-sm rounded-sm animate-fadeIn">
                <h3 className="mb-4 font-bold text-[#1A2332] text-[11px] uppercase tracking-widest border-b border-gray-50 pb-3">Product Narrative</h3>
                <p className="text-[13px] leading-loose text-gray-500">{product.description || "Crafted with premium materials for the ultimate luxury feel."}</p>
                <ul className="mt-8 space-y-3 text-gray-500 text-[12px] font-medium">
                  <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 bg-[#D4AF37] rounded-full"></span> Premium Quality Fabric</li>
                  <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 bg-[#D4AF37] rounded-full"></span> Expert Tailoring & Finish</li>
                </ul>
              </div>
            )}
            {activeTab === 'additional' && (
              <div className="max-w-2xl mx-auto text-left bg-white p-8 border border-gray-100 shadow-sm rounded-sm space-y-6 animate-fadeIn">
                <div className="flex justify-between border-b border-gray-50 pb-3"><span className="font-bold text-[#1A2332] uppercase tracking-wider text-[10px]">Available Sizes</span><span className="font-bold text-gray-500">{product.sizes.join(', ')}</span></div>
                <div className="flex justify-between border-b border-gray-50 pb-3"><span className="font-bold text-[#1A2332] uppercase tracking-wider text-[10px]">Available Colours</span><span className="font-bold text-gray-500">{product.colors.join(', ')}</span></div>
              </div>
            )}
            {activeTab === 'size-chart' && (
              <div className="max-w-3xl mx-auto bg-white border border-gray-100 shadow-sm rounded-sm overflow-hidden animate-fadeIn">
                <div className="bg-[#1A2332] text-white p-5 text-left border-b-4 border-[#D4AF37]"><h3 className="text-[12px] font-bold uppercase tracking-[0.2em] text-white">Standard Size Guide</h3></div>
                <table className="w-full text-left border-collapse">
                  <thead className="bg-gray-50 text-[#1A2332] text-[10px] uppercase tracking-widest border-b border-gray-200">
                    <tr><th className="p-4">Size</th><th className="p-4">UK Size</th><th className="p-4">Bust (in)</th><th className="p-4">Waist (in)</th><th className="p-4">Hips (in)</th></tr>
                  </thead>
                  <tbody className="text-gray-600 text-[12px] font-medium divide-y divide-gray-100">
                    <tr className="hover:bg-gray-50"><td className="p-4 font-bold text-[#1A2332]">S</td><td className="p-4">8</td><td className="p-4">32-34</td><td className="p-4">26-28</td><td className="p-4">36-38</td></tr>
                    <tr className="hover:bg-gray-50"><td className="p-4 font-bold text-[#1A2332]">M</td><td className="p-4">10</td><td className="p-4">34-36</td><td className="p-4">28-30</td><td className="p-4">38-40</td></tr>
                    <tr className="hover:bg-gray-50"><td className="p-4 font-bold text-[#1A2332]">L</td><td className="p-4">12</td><td className="p-4">36-38</td><td className="p-4">30-32</td><td className="p-4">40-42</td></tr>
                    <tr className="hover:bg-gray-50"><td className="p-4 font-bold text-[#1A2332]">XL</td><td className="p-4">14</td><td className="p-4">38-40</td><td className="p-4">32-34</td><td className="p-4">42-44</td></tr>
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>

      
      <div className="w-full bg-white border-b border-gray-100 py-16 px-6 lg:px-12 text-center">
        <div className="max-w-2xl mx-auto">
          <h3 className="font-Syncopate text-sm lg:text-lg uppercase tracking-widest text-[#1A2332] mb-2">Leave a Review</h3>
          <p className="text-xs text-gray-500 mb-8">Share your experience with other customers.</p>

          {reviewSubmitted ? (
            <div className="bg-green-50 text-green-600 p-6 border border-green-100 rounded-sm animate-fadeIn">
              <h4 className="font-bold text-sm uppercase tracking-widest mb-2">Thank you!</h4>
              <p className="text-xs">Your review has been submitted and is waiting for admin approval.</p>
            </div>
          ) : (
            <form onSubmit={handleReviewSubmit} className="text-left bg-gray-50 p-6 md:p-8 border border-gray-200 shadow-xs">
              <div className="mb-6 flex flex-col items-center">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">Rate this product</label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star 
                      key={star} 
                      size={28} 
                      onClick={() => setRating(star)}
                      className={`cursor-pointer transition-colors ${rating >= star ? 'fill-[#D4AF37] text-[#D4AF37]' : 'text-gray-300 hover:text-[#D4AF37]'}`} 
                    />
                  ))}
                </div>
              </div>
              <div className="mb-6">
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Your Feedback</label>
                <textarea 
                  required 
                  value={reviewComment} 
                  onChange={(e) => setReviewComment(e.target.value)} 
                  className="w-full border border-gray-200 p-4 text-xs outline-none focus:border-[#1A2332] h-32 resize-none" 
                  placeholder="Tell us what you think about the fabric, fit, and overall quality..."
                />
              </div>
              <button type="submit" className="w-full bg-[#1A2332] text-white py-4 text-xs font-bold uppercase tracking-[0.2em] hover:bg-[#D4AF37] transition-colors cursor-pointer">
                Submit Review
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="px-6 lg:px-12 py-16 text-center">
          <h3 className="font-Syncopate text-sm text-[20px] uppercase tracking-widest text-[#1A2332] border-b border-gray-100 pb-4 mb-10 max-w-xs mx-auto">You May Also Like</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-[1200px] mx-auto justify-center">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}

      {/* --- PREMIUM STICKY BOTTOM BAR --- */}
      <div className={`fixed bottom-0 inset-x-0 bg-white border-t border-gray-200 shadow-[0_-12px_40px_rgba(0,0,0,0.08)] z-40 py-5 px-6 lg:px-12 ${stickyStatus === 'visible' ? 'sticky-bar-visible' : stickyStatus === 'slideOut' ? 'sticky-bar-slideOut' : 'sticky-bar-hidden'}`}>
        <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-left min-w-0">
            <img src={product.image} alt="sticky-thumb" className="w-12 h-12 object-cover border border-gray-200 bg-gray-50 shadow-xs shrink-0" />
            <div className="hidden sm:block min-w-0">
              <h4 className="text-sm font-Syncopate font-bold text-[#1A2332] truncate tracking-wide">{product.name}</h4>
              <p className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold mt-0.5">Size: {selectedSize} | Color: {selectedColor}</p>
            </div>
          </div>
          <div className="flex items-center gap-6 shrink-0">
            <p className="text-sm md:text-base font-Syncopate font-bold text-black tracking-wider">Rs. {product.price.toLocaleString()}</p>
            <div className="flex items-center border border-gray-200 bg-[#f9e8e8] overflow-hidden h-9 shadow-2xs">
              <button onClick={() => quantity > 1 && setQuantity(quantity - 1)} className="w-8 h-full flex items-center justify-center text-gray-400 hover:text-[#1A2332] hover:bg-gray-50 cursor-pointer"><Minus size={11} /></button>
              <span className="w-8 text-center text-xs font-bold text-[#1A2332] select-none">{quantity}</span>
              <button onClick={() => setQuantity(quantity + 1)} className="w-8 h-full flex items-center justify-center text-gray-400 hover:text-[#1A2332] hover:bg-gray-50 cursor-pointer"><Plus size={11} /></button>
            </div>
            <button onClick={handleAddToCartClick} className="bg-[#eb0e0e] text-white h-9 px-6 text-[11px] font-bold tracking-[0.15em] uppercase hover:bg-[#ca0b0b] transition-all duration-300 flex items-center justify-center gap-2 shadow-md active:scale-98 cursor-pointer">
              <ShoppingBag size={13} /> Add To Bag
            </button>
          </div>
        </div>
      </div>

    </div>
  );
}
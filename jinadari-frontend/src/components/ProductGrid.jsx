import React, { useState, useEffect } from 'react';
import { ShoppingBag, X, Plus, Minus } from 'lucide-react';
import { useCart } from '../context/CartContext';
import ProductCard from './ProductCard';
import { Link } from 'react-router-dom';
import axios from 'axios';

export default function ProductGrid() {
  const { addToCart } = useCart();

  const [productsByCategory, setProductsByCategory] = useState({});
  const [loading, setLoading] = useState(true);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [activeSize, setActiveSize] = useState('');
  const [activeColor, setActiveColor] = useState('');
  const [quantity, setQuantity] = useState(1);

 
  const getColorCode = (colorName) => {
    const colorsMap = {
      'Black': '#000000', 'White': '#FFFFFF', 'Off-White': '#F8F6F0',
      'Luxury Black': '#1A1A1A', 'Rose Gold': '#B76E79', 'Red': '#FF0000', 'Blue': '#0000FF'
    };
    return colorsMap[colorName] || '#CCCCCC';
  };

  
  useEffect(() => {
    const fetchProductsAndCategories = async () => {
      try {
        const [productsRes, categoriesRes] = await Promise.all([
          axios.get('http://localhost:8081/api/products'),
          axios.get('http://localhost:8081/api/categories')
        ]);

        const productsData = productsRes.data;
        const categoriesData = categoriesRes.data;

        const formattedProducts = productsData.map(product => {
          const matchedCategory = categoriesData.find(c => String(c.id) === String(product.categoryId));
          const categoryName = matchedCategory ? matchedCategory.name : "Uncategorized";

          return {
            id: product.id,
            name: product.title,          
            price: product.price,
            stock: product.stock,
            description: product.description,
            imageMain: product.mainImage, 
            image: product.mainImage,     
            hoverImage: product.subImages && product.subImages.length > 0 ? product.subImages[0] : product.mainImage,
            
            category: categoryName,
            categoryId: product.categoryId, 
            
            sizes: product.availableSizes && product.availableSizes.length > 0 
              ? product.availableSizes 
              : ['S', 'M', 'L', 'XL'],
            
            colors: product.availableColors ? product.availableColors.map(colorName => ({
              name: colorName.trim(),
              code: getColorCode(colorName.trim()), 
              image: product.mainImage 
            })) : []
          };
        });

       
        const grouped = formattedProducts.reduce((acc, product) => {
          const category = product.category;
          if (!acc[category]) acc[category] = [];
          acc[category].push(product);
          return acc;
        }, {});

        setProductsByCategory(grouped);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching data from Microservices:", error);
        setLoading(false);
      }
    };

    fetchProductsAndCategories();
  }, []);

  const handleModalClose = (e) => {
    if (e) e.stopPropagation();
    setIsModalOpen(false);
    setSelectedProduct(null);
  };

  const handleConfirmAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (selectedProduct) {
      addToCart(selectedProduct, activeSize, activeColor, quantity);
      handleModalClose();
    }
  };

  if (loading) {
    return (
      <div className="w-full py-20 text-center font-Syncopate text-sm text-gray-400 tracking-widest uppercase">
        Loading Jinadari Collection...
      </div>
    );
  }

  return (
    <section className="bg-white py-16 px-6 lg:px-12 w-full rounded-none">
      {Object.entries(productsByCategory).map(([categoryName, products]) => {
        return (
          <div key={categoryName} className="mb-20 last:mb-0 mx-auto">
            
            {/* Category Header */}
            <div className="flex items-end justify-between border-b-2 border-gray-100 pb-4 mb-8">
              <h2 className="font-Syncopate text-xl lg:text-2xl text-[#27354c] tracking-wide uppercase">
                {categoryName}
              </h2>
              
              
              <Link 
                to={`/category/${products[0].categoryId}`} 
                className="inline-block text-center text-xs tracking-[0.2em] uppercase font-Syncopate opacity-50 font-medium hover:text-[#D4AF37] transition-colors duration-200 rounded-none cursor-pointer"
              >
                See More +
              </Link>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-8 lg:gap-x-6">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        );
      })}

      
      {isModalOpen && selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4" onClick={handleModalClose}>
          <div className="bg-white w-full max-w-md p-6 shadow-2xl relative text-left transform scale-100 transition-transform animate-fadeIn rounded-none border" onClick={(e) => e.stopPropagation()}>
            <button onClick={handleModalClose} className="absolute top-4 right-4 p-1.5 text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer rounded-none">
              <X size={18} />
            </button>

            <div className="flex gap-4 border-b border-gray-100 pb-4 mb-5">
              <img src={selectedProduct.image} alt={selectedProduct.name} className="w-16 h-20 object-cover bg-gray-50 border rounded-none" />
              <div className="flex flex-col justify-center">
                <h3 className="font-serif text-sm font-bold text-[#1A2332] tracking-wide mb-1 pr-6">{selectedProduct.name}</h3>
                <p className="text-xs font-semibold text-[#D4AF37]">Rs. {selectedProduct.price.toLocaleString()}</p>
              </div>
            </div>

            {/* Size Selection */}
            <div className="mb-4">
              <span className="text-[10px] uppercase tracking-widest text-gray-400 font-semibold block mb-2">Select Size:</span>
              <div className="flex gap-2">
                {selectedProduct.sizes.map((size) => (
                  <button key={size} onClick={() => setActiveSize(size)} className={`w-9 h-9 text-xs font-bold border transition-all cursor-pointer rounded-none ${activeSize === size ? 'border-[#1A2332] bg-[#1A2332] text-white' : 'border-gray-200 text-[#1A2332] bg-white'}`}>{size}</button>
                ))}
              </div>
            </div>

            {/* Color Selection */}
            <div className="mb-4">
              <span className="text-[10px] uppercase tracking-widest text-gray-400 font-semibold block mb-2">Select Colour:</span>
              <div className="flex gap-2">
                {selectedProduct.colors.map((color) => (
                  <button key={color.name} onClick={() => setActiveColor(color.name)} className={`px-3 py-1.5 text-xs font-medium border transition-all cursor-pointer rounded-none ${activeColor === color.name ? 'border-[#1A2332] bg-[#1A2332]/5 text-[#1A2332]' : 'border-gray-200 text-gray-500 bg-white'}`}>{color.name}</button>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <span className="text-[10px] uppercase tracking-widest text-gray-400 font-semibold block mb-2">Quantity:</span>
              <div className="flex items-center border border-gray-200 w-28 bg-white overflow-hidden rounded-none">
                <button onClick={() => quantity > 1 && setQuantity(quantity - 1)} className="w-8 h-8 flex items-center justify-center text-gray-500 hover:bg-gray-50 cursor-pointer"><Minus size={10} /></button>
                <span className="flex-1 text-center text-xs font-bold text-[#1A2332] select-none">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="w-8 h-8 flex items-center justify-center text-gray-500 hover:bg-gray-50 cursor-pointer"><Plus size={10} /></button>
              </div>
            </div>

            <button onClick={handleConfirmAddToCart} className="w-full bg-[#1A2332] text-white py-3.5 rounded-none text-xs font-semibold tracking-[0.2em] uppercase hover:bg-[#D4AF37] transition-colors duration-300 flex items-center justify-center gap-2 shadow-md cursor-pointer">
              <ShoppingBag size={14} /> Add To Shopping Bag
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
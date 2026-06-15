import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import ProductCard from '../components/ProductCard';

export default function CategoryPage() {
  const { categorySlug } = useParams(); 
  const [products, setProducts] = useState([]);
  const [categoryName, setCategoryName] = useState('Loading...');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  
  const getColorCode = (colorName) => {
    const colorsMap = {
      'Black': '#000000', 'White': '#FFFFFF', 'Off-White': '#F8F6F0',
      'Luxury Black': '#1A1A1A', 'Rose Gold': '#B76E79', 'Red': '#FF0000', 'Blue': '#0000FF'
    };
    return colorsMap[colorName] || '#CCCCCC';
  };

  useEffect(() => {
    const fetchCategoryProducts = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const response = await axios.get(`http://localhost:8081/api/products/category/${categorySlug}`);
        const data = response.data;
        
        
        const formattedProducts = data.map(product => {
          return {
            id: product.id,
            name: product.title,        
            price: product.price,
            stock: product.stock,
            description: product.description,
            imageMain: product.mainImage, 
            image: product.mainImage,     
            hoverImage: product.subImages && product.subImages.length > 0 ? product.subImages[0] : product.mainImage,
            
            
            category: product.category ? product.category.name : "Uncategorized", 
            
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
        
       
        setProducts(formattedProducts);
        
        if (data.length > 0 && data[0].category) {
          setCategoryName(data[0].category.name);
        } else {
          setCategoryName("Collection");
        }
        
        setLoading(false);
      } catch (err) {
        console.error("Error fetching category products:", err);
        setError("Cannot load products right now.");
        setCategoryName("Error");
        setLoading(false);
      }
    };

    fetchCategoryProducts();
    window.scrollTo(0, 0); 
  }, [categorySlug]); 

  if (loading) {
    return <div className="min-h-screen flex justify-center items-center font-bold tracking-widest text-gray-500 uppercase mt-24">Loading Collection...</div>;
  }

  if (error) {
    return <div className="min-h-screen flex justify-center items-center font-bold text-red-500 mt-24">{error}</div>;
  }

  return (
    <div className="w-full min-h-screen bg-white mt-24 px-6 lg:px-12 py-12 max-w-[1440px] mx-auto">
      <h1 className="font-Syncopate text-3xl text-[#1A2332] tracking-widest uppercase mb-12 border-b-2 border-gray-100 pb-6 text-left">
        {categoryName}
      </h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-8">
        {products.length > 0 ? (
          products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <p className="text-gray-500 tracking-widest uppercase text-sm col-span-full text-center py-10">
            No apparel found in this category yet.
          </p>
        )}
      </div>
    </div>
  );
}
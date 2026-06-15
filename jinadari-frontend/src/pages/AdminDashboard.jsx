import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { 
  LayoutDashboard, ShoppingBag, ClipboardList, Users, Ticket, Image, Star, LogOut,
  Package, AlertTriangle, ShoppingCart, DollarSign, Trash2, Check, Edit3, FolderHeart,
  Download, Filter, Mail, CheckCircle, Truck, TrendingUp, BarChart2, Send
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('dashboard');

 
  const PRODUCT_API = "http://localhost:8081/api/products";      
  const CATEGORY_API = "http://localhost:8081/api/categories";        
  const ORDER_API = "http://localhost:8082/api/orders";    
  const MEDIA_API = "http://localhost:5006/api/media";          
  const NOTIFICATION_API = "http://localhost:5004/api/notify";   
  const PAYMENT_API = "http://localhost:5003/api/payments";      
  const MARKETING_API = "http://localhost:5007/api/marketing"; 
  const AUTH_API = "http://localhost:5002/api/auth/users"; 

  
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]); 
  const [orders, setOrders] = useState([]);
  const [customers, setCustomers] = useState([]); 
  
  
  const [coupons, setCoupons] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [banners, setBanners] = useState([
    { imageUrl: '', subtitle: '', title: '', btnText: '', btnLink: '' },
    { imageUrl: '', subtitle: '', title: '', btnText: '', btnLink: '' },
    { imageUrl: '', subtitle: '', title: '', btnText: '', btnLink: '' },
    { imageUrl: '', subtitle: '', title: '', btnText: '', btnLink: '' }
  ]);

 
  const [newProduct, setNewProduct] = useState({ title: '', description: '', price: '', categoryId: '', stock: '', availableSizes: [], availableColors: '', status: 'Active' });
  const [newCategory, setNewCategory] = useState({ name: '', description: '' }); 
  const [newCoupon, setNewCoupon] = useState({ code: '', type: 'Percentage', value: '', expiryDate: '', usageLimit: '' });
  // 💡 PROMO MAIL STATE
  const [promoMail, setPromoMail] = useState({ subject: '', audience: 'all', content: '' });
  const [editingProductId, setEditingProductId] = useState(null); 

  
  const [productSearch, setProductSearch] = useState('');
  const [showOnlyLowStock, setShowOnlyLowStock] = useState(false);
  const [filterCategory, setFilterCategory] = useState('All');
  const [productSort, setProductSort] = useState('default'); 
  
  const [orderFilter, setOrderFilter] = useState('All');
  const [customerSort, setCustomerSort] = useState('default');

  const [mainImage, setMainImage] = useState(null);
  const [extraImages, setExtraImages] = useState([]);
  const [mainPreview, setMainPreview] = useState(null);
  const [extraPreviews, setExtraPreviews] = useState([]);
  const [loading, setLoading] = useState(false);

  
  const loadAllDatabaseData = async () => {
    try {
      const prodRes = await axios.get(PRODUCT_API);
      setProducts(prodRes.data);

      const catRes = await axios.get(CATEGORY_API);
      setCategories(catRes.data);

      const orderRes = await axios.get(ORDER_API).catch(() => ({ data: [] }));
      setOrders(orderRes.data);

      const authRes = await axios.get(AUTH_API).catch(() => ({ data: [] }));
      setCustomers(authRes.data);

      const couponRes = await axios.get(`${MARKETING_API}/coupons`).catch(() => ({ data: [] }));
      setCoupons(couponRes.data);

      const reviewRes = await axios.get(`${MARKETING_API}/reviews`).catch(() => ({ data: [] }));
      setReviews(reviewRes.data);
      
      const contentRes = await axios.get(`${MARKETING_API}/content`).catch(() => ({ data: [] }));
      if (contentRes.data && contentRes.data.length > 0) {
        const fetchedBanners = contentRes.data;
        const newBannersState = [
          { imageUrl: '', subtitle: '', title: '', btnText: '', btnLink: '' },
          { imageUrl: '', subtitle: '', title: '', btnText: '', btnLink: '' },
          { imageUrl: '', subtitle: '', title: '', btnText: '', btnLink: '' },
          { imageUrl: '', subtitle: '', title: '', btnText: '', btnLink: '' }
        ];
        fetchedBanners.forEach((b, i) => {
          if (i < 4) {
            newBannersState[i] = { imageUrl: b.imageUrl || '', subtitle: b.subtitle || '', title: b.title || '', btnText: b.btnText || '', btnLink: b.btnLink || '' };
          }
        });
        setBanners(newBannersState);
      }
    } catch (error) {
      console.error("Cluster synchronization failed:", error);
    }
  };

  useEffect(() => { loadAllDatabaseData(); }, []);

 
  const handleAddCategory = async (e) => {
    e.preventDefault();
    try {
      await axios.post(CATEGORY_API, newCategory);
      alert("Category Created Successfully!");
      setNewCategory({ name: '', description: '' });
      loadAllDatabaseData();
    } catch (error) { alert("Failed to create category. Maybe it already exists."); }
  };
  const handleDeleteCategory = async (id) => {
    if (window.confirm("Delete this category? This might affect linked apparel items.")) { await axios.delete(`${CATEGORY_API}/${id}`); loadAllDatabaseData(); }
  };

  
  const handleAddProduct = async (e) => {
    e.preventDefault();
    setLoading(true);
    if (!mainImage && !editingProductId) { alert("Please upload the Main Grid Image."); setLoading(false); return; }

    try {
      let finalMainImageUrl = mainPreview;
      let finalSubImageUrls = extraPreviews;
      const mediaFormData = new FormData();
      let uploadRequired = false;

      if (mainImage) { mediaFormData.append('files', mainImage); uploadRequired = true; }
      if (extraImages.length > 0) { extraImages.forEach(file => mediaFormData.append('files', file)); uploadRequired = true; }

      if (uploadRequired) {
        const mediaRes = await axios.post(`${MEDIA_API}/upload`, mediaFormData, { headers: { 'Content-Type': 'multipart/form-data' } });
        const uploadedUrls = mediaRes.data;
        if (mainImage) { finalMainImageUrl = uploadedUrls[0]; finalSubImageUrls = extraImages.length > 0 ? uploadedUrls.slice(1) : []; } 
        else if (extraImages.length > 0) { finalSubImageUrls = uploadedUrls; }
      }

      const productPayload = {
        title: newProduct.title, description: newProduct.description, price: Number(newProduct.price), stock: Number(newProduct.stock),
        mainImage: finalMainImageUrl, subImages: finalSubImageUrls, availableSizes: newProduct.availableSizes,
        availableColors: typeof newProduct.availableColors === 'string' ? newProduct.availableColors.split(',').map(c => c.trim()) : newProduct.availableColors,
        categoryId: Number(newProduct.categoryId)
      };

      if (editingProductId) productPayload.id = editingProductId;
      await axios.post(PRODUCT_API, productPayload);
      alert(editingProductId ? "Apparel updated!" : "Apparel deployed!");

      setNewProduct({ title: '', description: '', price: '', categoryId: categories[0]?.id || '', stock: '', availableSizes: [], availableColors: '', status: 'Active' });
      setMainImage(null); setMainPreview(null); setExtraImages([]); setExtraPreviews([]); setEditingProductId(null);
      setActiveTab('all-products'); loadAllDatabaseData();
    } catch (error) { alert("Error saving data."); } finally { setLoading(false); }
  };

  const handleEditProductClick = (product) => {
    setEditingProductId(product.id);
    setNewProduct({ title: product.title, description: product.description || '', price: product.price, categoryId: product.categoryId, stock: product.stock, availableSizes: product.availableSizes || [], availableColors: Array.isArray(product.availableColors) ? product.availableColors.join(', ') : '', status: 'Active' });
    setMainPreview(product.mainImage); setExtraPreviews(product.subImages || []);
    setActiveTab('add-product-form');
  };

  const handleDeleteProduct = async (id) => {
    if (window.confirm(`Wipe SKU ID: ${id}?`)) { await axios.delete(`${PRODUCT_API}/${id}`); loadAllDatabaseData(); }
  };

  
  const handleChangeOrderStatus = async (id, status) => {
    try {
      await axios.put(`${ORDER_API}/${id}/status?status=${status}`);
      if (status === 'Confirmed') {
        const orderInfo = orders.find(o => o.id === id);
        if (orderInfo) {
          await axios.post(`${NOTIFICATION_API}/order-confirmation`, { to: orderInfo.email, customerName: orderInfo.customerName, orderId: String(orderInfo.id), totalAmount: String(orderInfo.totalAmount) }).catch(err => console.error(err));
        }
      }
      loadAllDatabaseData();
    } catch (error) {}
  };

  const handleAddCoupon = async (e) => { e.preventDefault(); await axios.post(`${MARKETING_API}/coupons`, newCoupon); setNewCoupon({ code: '', type: 'Percentage', value: '', expiryDate: '', usageLimit: '' }); loadAllDatabaseData(); };
  const handleDeleteCoupon = async (id) => { await axios.delete(`${MARKETING_API}/coupons/${id}`); loadAllDatabaseData(); };
  const handleApproveReview = async (id) => { await axios.put(`${MARKETING_API}/reviews/${id}/approve`); loadAllDatabaseData(); };

  
  const handleBannerChange = (index, field, value) => { const updatedBanners = [...banners]; updatedBanners[index][field] = value; setBanners(updatedBanners); };
  const handleBannerFileChange = (index, file) => { if (file) { const updatedBanners = [...banners]; updatedBanners[index].imageFile = file; updatedBanners[index].imageUrl = URL.createObjectURL(file); setBanners(updatedBanners); } };
  const handleRemoveBannerImage = (index) => { const updatedBanners = [...banners]; updatedBanners[index].imageUrl = ''; delete updatedBanners[index].imageFile; setBanners(updatedBanners); };

  const handleUpdateContent = async (e) => { 
    e.preventDefault(); setLoading(true); 
    try {
      const preparedBanners = [];
      for (let i = 0; i < banners.length; i++) {
        let slide = { ...banners[i] };
        if (slide.imageFile) {
          const mediaFormData = new FormData();
          mediaFormData.append('files', slide.imageFile);
          const mediaRes = await axios.post(`${MEDIA_API}/upload`, mediaFormData, { headers: { 'Content-Type': 'multipart/form-data' } });
          slide.imageUrl = mediaRes.data[0]; 
        }
        delete slide.imageFile; 
        if (slide.imageUrl || slide.title) preparedBanners.push(slide);
      }
      await axios.post(`${MARKETING_API}/content/bulk`, preparedBanners); 
      setBanners(preparedBanners); alert("Hero Banners updated successfully!"); 
    } catch (error) { alert("Failed to update banners."); } finally { setLoading(false); }
  };
  
  const handleSizeToggle = (size) => {
    const updatedSizes = newProduct.availableSizes.includes(size) ? newProduct.availableSizes.filter(s => s !== size) : [...newProduct.availableSizes, size];
    setNewProduct({ ...newProduct, availableSizes: updatedSizes });
  };

  const downloadReport = () => { alert("Generating PDF/Excel Sales Report..."); };

  
  let filteredProducts = products.filter(p => {
    const matchesSearch = (p.title || "").toLowerCase().includes(productSearch.toLowerCase()) || String(p.id).includes(productSearch);
    const matchesCategory = filterCategory === 'All' || String(p.categoryId) === String(filterCategory);
    return matchesSearch && (showOnlyLowStock ? p.stock < 10 : true) && matchesCategory;
  });

  if (productSort === 'a-z') { filteredProducts.sort((a, b) => a.title.localeCompare(b.title)); }
  else if (productSort === 'z-a') { filteredProducts.sort((a, b) => b.title.localeCompare(a.title)); }

  const totalSalesRevenue = orders.reduce((sum, o) => sum + o.totalAmount, 0);
  const confirmedOrdersCount = orders.filter(o => o.status === 'Confirmed').length;
  const deliveredOrdersCount = orders.filter(o => o.status === 'Delivered').length;

  
  const activeOrdersList = orders.filter(o => o.status !== 'Delivered').filter(o => orderFilter === 'All' ? true : o.status === orderFilter);
  const deliveredOrdersList = orders.filter(o => o.status === 'Delivered');

  
  const safeCustomers = Array.isArray(customers) ? customers : []; 
  
  let customerData = safeCustomers.map(user => {
    
    const userOrders = orders.filter(o => o.email === user.email);
    
    const fullName = `${user.firstName || ''} ${user.lastName || ''}`.trim();

    return {
      email: user.email,
      name: fullName || user.name || 'Unknown User', 
      phone: user.phone || 'N/A',
      invoices: userOrders.length, 
      spent: userOrders.reduce((s, o) => s + (Number(o.totalAmount) || 0), 0) 
    };
  });

  
  if (customerSort === 'highest-value') customerData.sort((a, b) => b.spent - a.spent);
  if (customerSort === 'highest-invoices') customerData.sort((a, b) => b.invoices - a.invoices);

 
  const chartData = categories.map(cat => ({
    name: cat.name,
    Sales: products.filter(p => p.categoryId === cat.id).length * Math.floor(Math.random() * 50 + 10) 
  }));

  const navigate = useNavigate();
  const handleLogout = () => { localStorage.removeItem('adminToken'); navigate('/'); };

  return (
    <div className="h-screen w-full bg-[#0A0E14] text-gray-200 flex font-sans antialiased overflow-hidden select-none">
      
      {/* SIDEBAR */}
      <aside className="w-72 bg-[#0F141C] border-r border-zinc-800/50 flex flex-col justify-between h-full shrink-0">
        <div>
          <div className="px-6 py-6 border-b border-zinc-800/40">
            <h1 className="font-syncopate text-base font-bold tracking-[0.25em] text-white">JINADARI</h1>
            <p className="text-[9px] tracking-[0.15em] text-[#D4AF37] uppercase font-bold mt-1">Admin Dashboard</p>
          </div>
          <nav className="p-4 space-y-1 text-left overflow-y-auto h-[calc(100vh-140px)] custom-scrollbar">
            <button onClick={() => setActiveTab('dashboard')} className={`w-full flex items-center gap-2.5 px-3 py-2.5 text-xs font-medium transition-all uppercase border-l-2 ${activeTab === 'dashboard' ? 'bg-zinc-800/20 text-[#D4AF37] border-[#D4AF37]' : 'text-zinc-400 hover:text-white hover:bg-zinc-800/10 border-transparent'}`}><LayoutDashboard size={15} /><span>Overview</span></button>
            
            <div className="pt-2 text-[10px] font-bold tracking-widest text-zinc-500 uppercase px-3">Catalog Management</div>
            <button onClick={() => setActiveTab('category-manager')} className={`w-full flex items-center gap-2.5 px-3 py-2.5 text-xs font-medium transition-all uppercase ${activeTab === 'category-manager' ? 'text-[#D4AF37] bg-zinc-800/20' : 'text-zinc-400 hover:text-white'}`}><FolderHeart size={15} /><span>Category Editor</span></button>
            <button onClick={() => setActiveTab('all-products')} className={`w-full text-left pl-6 pr-3 py-2 text-xs transition-all uppercase font-medium ${activeTab === 'all-products' ? 'text-[#D4AF37]' : 'text-zinc-400 hover:text-white'}`}>├ All Products</button>
            <button onClick={() => { setEditingProductId(null); setNewProduct({ title: '', description: '', price: '', categoryId: categories[0]?.id || '', stock: '', availableSizes: [], availableColors: '', status: 'Active' }); setActiveTab('add-product-form'); }} className={`w-full text-left pl-6 pr-3 py-2 text-xs transition-all uppercase font-medium ${activeTab === 'add-product-form' ? 'text-[#D4AF37]' : 'text-zinc-400 hover:text-white'}`}>├ Add Product</button>
            
            <div className="pt-2 text-[10px] font-bold tracking-widest text-zinc-500 uppercase px-3">Operations Hub</div>
            <button onClick={() => setActiveTab('orders')} className={`w-full flex items-center gap-2.5 px-3 py-2.5 text-xs font-medium transition-all uppercase ${activeTab === 'orders' ? 'text-[#D4AF37] bg-zinc-800/20' : 'text-zinc-400 hover:text-white'}`}><ClipboardList size={15} /><span>Orders</span></button>
            <button onClick={() => setActiveTab('delivered-orders')} className={`w-full flex items-center gap-2.5 px-3 py-2.5 text-xs font-medium transition-all uppercase ${activeTab === 'delivered-orders' ? 'text-[#D4AF37] bg-zinc-800/20' : 'text-zinc-400 hover:text-white'}`}><Truck size={15} /><span>Delivered Orders</span></button>
            <button onClick={() => setActiveTab('customers')} className={`w-full flex items-center gap-2.5 px-3 py-2.5 text-xs font-medium transition-all uppercase ${activeTab === 'customers' ? 'text-[#D4AF37] bg-zinc-800/20' : 'text-zinc-400 hover:text-white'}`}><Users size={15} /><span>Customer Registry</span></button>
            
            <div className="pt-2 text-[10px] font-bold tracking-widest text-zinc-500 uppercase px-3">Marketing Services</div>
            <button onClick={() => setActiveTab('promo-mails')} className={`w-full flex items-center gap-2.5 px-3 py-2.5 text-xs font-medium transition-all uppercase ${activeTab === 'promo-mails' ? 'text-[#D4AF37] bg-zinc-800/20' : 'text-zinc-400 hover:text-white'}`}><Mail size={15} /><span>Promotional Mails</span></button>
            <button onClick={() => setActiveTab('coupons')} className={`w-full flex items-center gap-2.5 px-3 py-2.5 text-xs font-medium transition-all uppercase ${activeTab === 'coupons' ? 'text-[#D4AF37] bg-zinc-800/20' : 'text-zinc-400 hover:text-white'}`}><Ticket size={15} /><span>Promo Coupons</span></button>
            <button onClick={() => setActiveTab('content')} className={`w-full flex items-center gap-2.5 px-3 py-2.5 text-xs font-medium transition-all uppercase ${activeTab === 'content' ? 'text-[#D4AF37] bg-zinc-800/20' : 'text-zinc-400 hover:text-white'}`}><Image size={15} /><span>Content Editor</span></button>
            <button onClick={() => setActiveTab('reviews')} className={`w-full flex items-center gap-2.5 px-3 py-2.5 text-xs font-medium transition-all uppercase ${activeTab === 'reviews' ? 'text-[#D4AF37] bg-zinc-800/20' : 'text-zinc-400 hover:text-white'}`}><Star size={15} /><span>Customer Reviews</span></button>
            
            {/* LOGOUT */}
            <div className="pt-6 pb-2 px-3 mt-auto">
              <button onClick={handleLogout} className="w-full flex items-center justify-center gap-2.5 px-3 py-2.5 text-xs font-extrabold transition-all uppercase text-rose-500 bg-rose-500/10 hover:bg-rose-500 hover:text-white border border-rose-500/20 cursor-pointer">
                <LogOut size={15} /><span>Disconnect</span>
              </button>
            </div>
          </nav>
        </div>
        <div className="p-4 border-t border-zinc-800/40 bg-[#0C1017] text-left"><p className="text-[8px] tracking-widest text-zinc-600 uppercase">SECURED CLUSTER NODE NETWORK</p></div>
      </aside>

      {/* CORE DISPLAY */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        <div className="flex justify-between items-center px-8 py-5 border-b border-zinc-800/40 shrink-0 bg-[#0F141C]">
          <h2 className="text-xs uppercase tracking-[0.2em] text-zinc-500 font-bold">Admin Panel / <span className="text-[#D4AF37] uppercase">{activeTab.replace('-', ' ')}</span></h2>
          <div className="text-xs text-zinc-400 font-medium flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            Terminal Operator: <span className="text-white font-bold tracking-wider">DULAJ</span>
          </div>
        </div>

        <div className="flex-1 p-8 overflow-y-auto text-left custom-scrollbar">
          
          {/* 1. DASHBOARD OVERVIEW */}
          {activeTab === 'dashboard' && (
            <div className="space-y-8 animate-fadeIn">
              <div className="flex justify-between items-center">
                <h3 className="text-sm font-bold uppercase tracking-wider text-white flex items-center gap-2"><BarChart2 size={18} className="text-[#D4AF37]"/> System Analytics</h3>
                <button onClick={downloadReport} className="flex items-center gap-2 bg-[#D4AF37] text-[#0A0E14] px-4 py-2 text-xs font-bold uppercase hover:bg-white transition-colors rounded-sm shadow-lg"><Download size={14} /> Sales Report</button>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
                <div className="bg-gradient-to-br from-[#0F141C] to-[#151b24] p-5 border border-zinc-800/50 rounded-lg shadow-lg flex items-center justify-between"><div><p className="text-[9px] font-bold text-zinc-400 uppercase tracking-wider">Total Sales</p><h3 className="text-base font-black text-white mt-1">Rs. {totalSalesRevenue.toLocaleString()}</h3></div><div className="p-2.5 bg-emerald-500/10 text-emerald-500 rounded-md"><DollarSign size={20} /></div></div>
                <div className="bg-gradient-to-br from-[#0F141C] to-[#151b24] p-5 border border-zinc-800/50 rounded-lg shadow-lg flex items-center justify-between"><div><p className="text-[9px] font-bold text-zinc-400 uppercase tracking-wider">Total Invoices</p><h3 className="text-base font-black text-white mt-1">{orders.length}</h3></div><div className="p-2.5 bg-blue-500/10 text-blue-400 rounded-md"><ShoppingCart size={20} /></div></div>
                <div className="bg-gradient-to-br from-[#0F141C] to-[#151b24] p-5 border border-zinc-800/50 rounded-lg shadow-lg flex items-center justify-between"><div><p className="text-[9px] font-bold text-zinc-400 uppercase tracking-wider">Confirmed</p><h3 className="text-base font-black text-white mt-1">{confirmedOrdersCount}</h3></div><div className="p-2.5 bg-purple-500/10 text-purple-400 rounded-md"><CheckCircle size={20} /></div></div>
                <div className="bg-gradient-to-br from-[#0F141C] to-[#151b24] p-5 border border-zinc-800/50 rounded-lg shadow-lg flex items-center justify-between"><div><p className="text-[9px] font-bold text-zinc-400 uppercase tracking-wider">Delivered</p><h3 className="text-base font-black text-[#D4AF37] mt-1">{deliveredOrdersCount}</h3></div><div className="p-2.5 bg-[#D4AF37]/10 text-[#D4AF37] rounded-md"><Truck size={20} /></div></div>
                <div className="bg-gradient-to-br from-[#0F141C] to-[#151b24] p-5 border border-zinc-800/50 rounded-lg shadow-lg flex items-center justify-between"><div><p className="text-[9px] font-bold text-zinc-400 uppercase tracking-wider">Inventory</p><h3 className="text-base font-black text-white mt-1">{products.length}</h3></div><div className="p-2.5 bg-amber-500/10 text-amber-500 rounded-md"><Package size={20} /></div></div>
                <div className="bg-gradient-to-br from-[#1A1115] to-[#24141a] p-5 border border-rose-900/50 rounded-lg shadow-lg flex items-center justify-between"><div><p className="text-[9px] font-bold text-rose-400 uppercase tracking-wider">Low Stock</p><h3 className="text-base font-black text-rose-500 mt-1">{products.filter(p => p.stock < 10).length}</h3></div><div className="p-2.5 bg-rose-500/10 text-rose-500 rounded-md"><AlertTriangle size={20} /></div></div>
              </div>

              {/* Chart Section */}
              <div className="bg-[#0F141C] p-6 border border-zinc-800/50 rounded-lg shadow-lg mt-6">
                <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-6 flex items-center gap-2"><TrendingUp size={16}/> Category Sales Distribution</h3>
                <div className="h-72 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                      <XAxis dataKey="name" stroke="#a1a1aa" fontSize={11} tickLine={false} axisLine={false} />
                      <YAxis stroke="#a1a1aa" fontSize={11} tickLine={false} axisLine={false} />
                      <Tooltip cursor={{ fill: '#27272a', opacity: 0.4 }} contentStyle={{ backgroundColor: '#0A0E14', borderColor: '#3f3f46', fontSize: '12px', fontWeight: 'bold' }} />
                      <Bar dataKey="Sales" fill="#D4AF37" radius={[4, 4, 0, 0]} barSize={40} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}

          {/* 2. CATEGORY MANAGER */}
          {activeTab === 'category-manager' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fadeIn">
              <div className="bg-[#0F141C] p-5 border border-zinc-800/40 h-fit rounded-md">
                <h4 className="text-xs font-bold text-white uppercase mb-4">Create New Category</h4>
                <form onSubmit={handleAddCategory} className="space-y-3 text-xs">
                  <div><label className="block text-zinc-500 mb-1">Category Name</label><input type="text" required value={newCategory.name} onChange={e => setNewCategory({...newCategory, name: e.target.value})} className="w-full bg-[#0A0E14] border border-zinc-800 p-2 text-white outline-none rounded-sm" placeholder="e.g. Bridal Wear" /></div>
                  <div><label className="block text-zinc-500 mb-1">Description</label><textarea required value={newCategory.description} onChange={e => setNewCategory({...newCategory, description: e.target.value})} className="w-full bg-[#0A0E14] border border-zinc-800 p-2 text-white outline-none h-20 rounded-sm" placeholder="Details about category..." /></div>
                  <button type="submit" className="w-full bg-[#D4AF37] text-black font-bold py-2 uppercase tracking-wider mt-2 rounded-sm hover:bg-white transition-colors">Add Category to DB</button>
                </form>
              </div>
              <div className="md:col-span-2 bg-[#0F141C] border border-zinc-800/40 rounded-md overflow-hidden">
                <table className="w-full text-left text-xs">
                  <thead className="bg-zinc-900/80 text-zinc-400 uppercase font-bold border-b border-zinc-800"><tr><th className="p-4">ID</th><th className="p-4">Category Name</th><th className="p-4">Description</th><th className="p-4 text-center">Action</th></tr></thead>
                  <tbody className="divide-y divide-zinc-800 text-zinc-300">
                    {categories.map(c => (
                      <tr key={c.id} className="hover:bg-zinc-800/20 transition-colors">
                        <td className="p-4 font-mono font-bold text-zinc-500">{c.id}</td>
                        <td className="p-4 text-[#D4AF37] font-bold">{c.name}</td>
                        <td className="p-4 text-zinc-400">{c.description}</td>
                        <td className="p-4 text-center"><button onClick={() => handleDeleteCategory(c.id)} className="text-rose-400 hover:text-rose-600 transition-colors"><Trash2 size={15} /></button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/*3. PRODUCTS INVENTORY TABLE (WITH ADVANCED FILTERS) */}
          {activeTab === 'all-products' && (
            <div className="space-y-4 animate-fadeIn">
              {/* Filter Bar */}
              <div className="bg-[#0F141C] p-4 border border-zinc-800/40 flex flex-wrap items-center gap-4 rounded-md">
                <div className="flex items-center gap-2 bg-[#0A0E14] border border-zinc-800 px-3 py-2 flex-1 min-w-[200px] rounded-sm">
                  <Filter size={14} className="text-zinc-500" />
                  <input type="text" placeholder="Search product name or ID..." value={productSearch} onChange={e => setProductSearch(e.target.value)} className="bg-transparent border-none text-xs text-white outline-none w-full" />
                </div>
                <select value={filterCategory} onChange={e => setFilterCategory(e.target.value)} className="bg-[#0A0E14] border border-zinc-800 text-xs text-zinc-300 px-3 py-2 outline-none rounded-sm cursor-pointer">
                  <option value="All">All Categories</option>
                  {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
                <select value={productSort} onChange={e => setProductSort(e.target.value)} className="bg-[#0A0E14] border border-zinc-800 text-xs text-zinc-300 px-3 py-2 outline-none rounded-sm cursor-pointer">
                  <option value="default">Sort by: Default</option>
                  <option value="a-z">Alphabetical (A-Z)</option>
                  <option value="z-a">Alphabetical (Z-A)</option>
                </select>
                <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400 cursor-pointer bg-rose-500/10 border border-rose-500/20 px-3 py-2 rounded-sm hover:bg-rose-500/20 transition-colors">
                  <input type="checkbox" checked={showOnlyLowStock} onChange={e => setShowOnlyLowStock(e.target.checked)} className="accent-rose-500 cursor-pointer" /> Low Stock Only
                </label>
              </div>

              <div className="bg-[#0F141C] border border-zinc-800/40 rounded-md overflow-hidden">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-zinc-900/80 text-zinc-400 text-[10px] uppercase font-bold border-b border-zinc-800/40">
                      <th className="p-4 w-16 text-center">Image</th><th className="p-4">ID</th><th className="p-4">Apparel Description</th><th className="p-4">Category</th><th className="p-4 text-right">Price</th><th className="p-4 text-center">Stock</th><th className="p-4 text-center">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800/50 text-zinc-300">
                    {filteredProducts.map(p => (
                      <tr key={p.id} className="hover:bg-zinc-800/20 transition-colors">
                        <td className="p-4 text-center"><div className="inline-flex items-center justify-center w-10 h-12 bg-[#0A0E14] border border-zinc-800 overflow-hidden rounded-sm">{p.mainImage ? ( <img src={p.mainImage} alt={p.title} className="w-full h-full object-cover" /> ) : ( <span className="text-zinc-600 text-[9px] uppercase font-bold">No Img</span> )}</div></td>
                        <td className="p-4 font-mono font-bold text-zinc-500">#{p.id}</td>
                        <td className="p-4"><div className="font-semibold text-white text-sm">{p.title}</div></td>
                        <td className="p-4 text-zinc-400"><span className="px-2 py-1 bg-zinc-900 border border-zinc-800 rounded-sm">{categories.find(c => String(c.id) === String(p.categoryId))?.name || `ID: ${p.categoryId}`}</span></td>
                        <td className="p-4 text-right font-bold text-white">Rs. {p.price?.toLocaleString()}</td>
                        <td className="p-4 text-center"><span className={`px-2 py-1 font-mono text-[10px] font-bold rounded-sm border ${p.stock < 10 ? 'bg-rose-500/10 text-rose-400 border-rose-500/30' : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'}`}>{p.stock} pcs</span></td>
                        <td className="p-4 text-center"><div className="flex items-center justify-center gap-3"><button onClick={() => handleEditProductClick(p)} className="text-zinc-400 hover:text-[#D4AF37] transition-colors"><Edit3 size={16} /></button><button onClick={() => handleDeleteProduct(p.id)} className="text-zinc-500 hover:text-rose-500 transition-colors"><Trash2 size={16} /></button></div></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {filteredProducts.length === 0 && <div className="p-8 text-center text-zinc-500 text-xs font-bold uppercase tracking-wider">No products found matching filters.</div>}
              </div>
            </div>
          )}

          {/* 4. ADD / EDIT PRODUCT FORM */}
          {activeTab === 'add-product-form' && (
            <div className="max-w-3xl bg-[#0F141C] p-8 border border-zinc-800/40 rounded-md animate-fadeIn shadow-lg">
              <h3 className="text-sm font-bold uppercase tracking-widest text-[#D4AF37] mb-6 border-b border-zinc-800/60 pb-3 flex items-center gap-2">
                <Package size={18} /> {editingProductId ? `Update Product: ID ${editingProductId}` : 'Add New Product'}
              </h3>
              {loading && <div className="text-xs text-[#D4AF37] mb-4 font-bold animate-pulse bg-[#D4AF37]/10 p-3 rounded-sm border border-[#D4AF37]/30">Syncing Media & Database... Please wait.</div>}
              
              <form onSubmit={handleAddProduct} className="space-y-5 text-xs">
                <div><label className="block uppercase tracking-wider text-zinc-400 font-bold mb-1.5 text-[10px]">Apparel Title</label><input type="text" required value={newProduct.title} onChange={e => setNewProduct({...newProduct, title: e.target.value})} className="w-full bg-[#0A0E14] border border-zinc-800 p-3 rounded-sm text-white outline-none focus:border-[#D4AF37] transition-colors" placeholder="Linen Luxury Shirt" /></div>
                <div><label className="block uppercase tracking-wider text-zinc-400 font-bold mb-1.5 text-[10px]">Description</label><textarea required value={newProduct.description} onChange={e => setNewProduct({...newProduct, description: e.target.value})} className="w-full bg-[#0A0E14] border border-zinc-800 p-3 rounded-sm text-white outline-none h-24 focus:border-[#D4AF37] transition-colors" placeholder="Product details..." /></div>
                <div className="grid grid-cols-2 gap-5">
                  <div>
                    <label className="block uppercase tracking-wider text-zinc-400 font-bold mb-1.5 text-[10px]">Category</label>
                    <select value={newProduct.categoryId} onChange={e => setNewProduct({...newProduct, categoryId: e.target.value})} className="w-full bg-[#0A0E14] border border-zinc-800 p-3 rounded-sm text-white outline-none focus:border-[#D4AF37] transition-colors cursor-pointer">
                      {categories.map(cat => ( <option key={cat.id} value={cat.id}>{cat.name}</option> ))}
                    </select>
                  </div>
                  <div><label className="block uppercase tracking-wider text-zinc-400 font-bold mb-1.5 text-[10px]">Price (LKR)</label><input type="number" required value={newProduct.price} onChange={e => setNewProduct({...newProduct, price: e.target.value})} className="w-full bg-[#0A0E14] border border-zinc-800 p-3 rounded-sm text-white outline-none focus:border-[#D4AF37] transition-colors" /></div>
                </div>
                <div className="grid grid-cols-2 gap-5">
                  <div><label className="block uppercase tracking-wider text-zinc-400 font-bold mb-1.5 text-[10px]">Stock Quantity</label><input type="number" required value={newProduct.stock} onChange={e => setNewProduct({...newProduct, stock: e.target.value})} className="w-full bg-[#0A0E14] border border-zinc-800 p-3 rounded-sm text-white outline-none focus:border-[#D4AF37] transition-colors" /></div>
                  <div><label className="block uppercase tracking-wider text-zinc-400 font-bold mb-1.5 text-[10px]">Colors (Comma Separated)</label><input type="text" required value={newProduct.availableColors} onChange={e => setNewProduct({...newProduct, availableColors: e.target.value})} className="w-full bg-[#0A0E14] border border-zinc-800 p-3 rounded-sm text-white outline-none focus:border-[#D4AF37] transition-colors" placeholder="Black, Crimson Red" /></div>
                </div>
                <div>
                  <label className="block uppercase tracking-wider text-zinc-400 font-bold mb-2 text-[10px]">Sizes Configuration</label>
                  <div className="flex gap-2">
                    {['S', 'M', 'L', 'XL'].map(sz => (<button key={sz} type="button" onClick={() => handleSizeToggle(sz)} className={`w-12 h-10 border text-xs font-bold rounded-sm transition-all cursor-pointer ${newProduct.availableSizes.includes(sz) ? 'bg-[#D4AF37] border-[#D4AF37] text-black shadow-md' : 'border-zinc-700 bg-zinc-900 text-zinc-400 hover:border-zinc-500'}`}>{sz}</button>))}
                  </div>
                </div>

                {/* MEDIA REGION */}
                <div className="border-t border-zinc-800 pt-6 mt-6 text-left">
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-[#D4AF37] mb-4">Product Media Engine</label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-[#0A0E14] p-4 border border-zinc-800 rounded-sm">
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-3">1. Main Catalog Image</span>
                      {!mainPreview ? (
                        <div className="relative h-32 border border-dashed border-zinc-700 hover:border-[#D4AF37] bg-zinc-900/50 flex flex-col items-center justify-center cursor-pointer transition-colors rounded-sm">
                          <input type="file" accept="image/*" className="absolute inset-0 opacity-0 cursor-pointer" onChange={(e) => { const file = e.target.files[0]; if(file) { setMainImage(file); setMainPreview(URL.createObjectURL(file)); } }} />
                          <span className="text-3xl font-bold text-zinc-600">+</span>
                        </div>
                      ) : (
                        <div className="relative h-32 bg-zinc-900 border border-zinc-800 flex items-center justify-center p-2 rounded-sm group">
                          <img src={mainPreview} alt="Main" className="h-full object-contain" />
                          <button type="button" className="absolute top-2 right-2 bg-rose-600 text-white text-xs px-2 py-1 font-bold rounded-sm opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer shadow-md" onClick={() => { setMainImage(null); setMainPreview(null); }}>REMOVE</button>
                        </div>
                      )}
                    </div>

                    <div className="bg-[#0A0E14] p-4 border border-zinc-800 rounded-sm">
                      <div className="flex justify-between mb-3"><span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">2. Sub Images</span><span className="text-[10px] font-bold text-[#D4AF37]">{extraImages.length} / 3 Max</span></div>
                      <div className="relative h-12 border border-dashed border-zinc-700 hover:border-[#D4AF37] bg-zinc-900/50 flex items-center justify-center cursor-pointer mb-3 transition-colors rounded-sm">
                        <input type="file" accept="image/*" multiple disabled={extraImages.length >= 3} className="absolute inset-0 opacity-0 cursor-pointer" onChange={(e) => { const files = Array.from(e.target.files); if (extraImages.length + files.length > 3) { alert("Max 3 sub images allowed."); return; } setExtraImages([...extraImages, ...files]); setExtraPreviews([...extraPreviews, ...files.map(file => URL.createObjectURL(file))]); }} />
                        <span className="text-xl text-zinc-600">+</span>
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        {extraPreviews.map((preview, index) => (
                          <div key={index} className="relative h-16 border border-zinc-800 bg-zinc-900 flex items-center justify-center p-1 rounded-sm group">
                            <img src={preview} alt="Extra" className="h-full w-full object-cover rounded-sm" />
                            <button type="button" className="absolute -top-1 -right-1 bg-rose-600 text-white text-[9px] px-1.5 py-0.5 font-bold rounded-sm opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer" onClick={() => { setExtraImages(extraImages.filter((_, i) => i !== index)); setExtraPreviews(extraPreviews.filter((_, i) => i !== index)); }}>X</button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="pt-4">
                  <button type="submit" disabled={loading} className="w-full bg-[#D4AF37] text-black font-extrabold py-4 rounded-sm uppercase tracking-widest disabled:opacity-50 hover:bg-white transition-colors shadow-lg cursor-pointer">
                    {editingProductId ? "Update Product Record" : "Save to Database"}
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* 5. ORDERS (EXCLUDING DELIVERED) */}
          {activeTab === 'orders' && (
            <div className="space-y-4 animate-fadeIn">
              {/* Order Filters */}
              <div className="flex gap-2 mb-4">
                {['All', 'Pending', 'Confirmed'].map(status => (
                  <button key={status} onClick={() => setOrderFilter(status)} className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-sm transition-all cursor-pointer ${orderFilter === status ? 'bg-[#D4AF37] text-black shadow-md' : 'bg-[#0F141C] text-zinc-500 border border-zinc-800 hover:text-white'}`}>
                    {status} Orders
                  </button>
                ))}
              </div>

              <div className="bg-[#0F141C] border border-zinc-800/40 overflow-hidden rounded-md">
                <table className="w-full text-left text-xs">
                  <thead className="bg-zinc-900/80 text-zinc-400 uppercase font-bold border-b border-zinc-800">
                    <tr><th className="p-4">Invoice</th><th className="p-4">Customer</th><th className="p-4 text-right">Total</th><th className="p-4 text-center">Status</th></tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800 text-zinc-300">
                    {activeOrdersList.map(o => (
                      <tr key={o.id} className="hover:bg-zinc-800/20 transition-colors">
                        <td className="p-4 font-mono text-white font-bold">#{o.id}</td>
                        <td className="p-4"><div className="font-semibold text-white text-sm">{o.customerName}</div><div className="text-[10px] text-zinc-500">{o.email}</div></td>
                        <td className="p-4 text-right font-bold text-[#D4AF37]">Rs. {o.totalAmount?.toLocaleString()}</td>
                        <td className="p-4 text-center">
                          <select value={o.status} onChange={(e) => handleChangeOrderStatus(o.id, e.target.value)} className={`bg-zinc-900 text-xs border p-1.5 rounded-sm font-bold cursor-pointer outline-none ${o.status === 'Confirmed' ? 'text-blue-400 border-blue-800/50' : 'text-amber-400 border-amber-800/50'}`}>
                            <option value="Pending">Pending</option>
                            <option value="Confirmed">Confirmed</option>
                            <option value="Delivered">Mark Delivered</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                    {activeOrdersList.length === 0 && <tr><td colSpan="4" className="p-8 text-center text-zinc-500 font-bold uppercase tracking-widest">No active orders found.</td></tr>}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 6. DELIVERED ORDERS (NEW TAB) */}
          {activeTab === 'delivered-orders' && (
            <div className="space-y-4 animate-fadeIn">
              <div className="bg-[#0F141C] border border-zinc-800/40 overflow-hidden rounded-md">
                <table className="w-full text-left text-xs">
                  <thead className="bg-zinc-900/80 text-zinc-400 uppercase font-bold border-b border-zinc-800">
                    <tr><th className="p-4">Invoice</th><th className="p-4">Customer</th><th className="p-4 text-right">Total</th><th className="p-4 text-center">Status</th></tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800 text-zinc-300">
                    {deliveredOrdersList.map(o => (
                      <tr key={o.id} className="hover:bg-zinc-800/20 transition-colors opacity-80">
                        <td className="p-4 font-mono text-white font-bold">#{o.id}</td>
                        <td className="p-4"><div className="font-semibold text-white text-sm">{o.customerName}</div><div className="text-[10px] text-zinc-500">{o.email}</div></td>
                        <td className="p-4 text-right font-bold text-zinc-300">Rs. {o.totalAmount?.toLocaleString()}</td>
                        <td className="p-4 text-center">
                          <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold uppercase tracking-wider rounded-sm text-[10px]">Delivered</span>
                        </td>
                      </tr>
                    ))}
                    {deliveredOrdersList.length === 0 && <tr><td colSpan="4" className="p-8 text-center text-zinc-500 font-bold uppercase tracking-widest">No delivered orders yet.</td></tr>}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 7. CUSTOMERS REGISTRY (WITH FILTERS) */}
          {activeTab === 'customers' && (
            <div className="space-y-4 animate-fadeIn">
              <div className="flex justify-end mb-4">
                 <select value={customerSort} onChange={e => setCustomerSort(e.target.value)} className="bg-[#0F141C] border border-zinc-800 text-xs text-[#D4AF37] font-bold uppercase tracking-wider px-4 py-2 outline-none rounded-sm cursor-pointer shadow-md">
                  <option value="default">Sort: Standard</option>
                  <option value="highest-value">Highest Value Contributed</option>
                  <option value="highest-invoices">Most Invoices</option>
                </select>
              </div>

              <div className="bg-[#0F141C] border border-zinc-800/40 overflow-hidden rounded-md">
                <table className="w-full text-left text-xs">
                  <thead className="bg-zinc-900/80 text-zinc-400 uppercase font-bold border-b border-zinc-800">
                    <tr><th className="p-4">Customer Name</th><th className="p-4">Email Address</th><th className="p-4 text-center">Invoices</th><th className="p-4 text-right">Total Value</th></tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800 text-zinc-300">
                    {customerData.map(c => (
                      <tr key={c.email} className="hover:bg-zinc-800/20 transition-colors">
                        <td className="p-4 font-bold text-white text-sm">{c.name}</td>
                        <td className="p-4 font-mono text-zinc-400">{c.email}</td>
                        <td className="p-4 text-center font-black text-blue-400">{c.invoices}</td>
                        <td className="p-4 text-right font-black text-[#D4AF37]">Rs. {c.spent.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 💌 8. PROMOTIONAL MAILS */}
          {activeTab === 'promo-mails' && (
            <div className="max-w-3xl bg-[#0F141C] p-8 border border-zinc-800/40 rounded-md animate-fadeIn shadow-lg">
              <h3 className="text-sm font-bold uppercase tracking-widest text-[#D4AF37] mb-6 border-b border-zinc-800/60 pb-3 flex items-center gap-2">
                <Mail size={18} /> Marketing Campaign Engine (Port 5004)
              </h3>
              <form 
                onSubmit={async (e) => { 
                  e.preventDefault(); 
                  try {
                    setLoading(true);
                   
                    await axios.post(`${NOTIFICATION_API}/promo-mail`, promoMail);
                    alert("Promotional campaign dispatched successfully!");
                    setPromoMail({ subject: '', audience: 'all', content: '' }); // Form එක හිස් කරනවා
                  } catch (error) {
                    alert("Failed to dispatch campaign.");
                  } finally {
                    setLoading(false);
                  }
                }} 
                className="space-y-5 text-xs"
              >
                <div>
                  <label className="block uppercase tracking-wider text-zinc-400 font-bold mb-1.5 text-[10px]">Email Subject Line</label>
                  <input type="text" required value={promoMail.subject} onChange={e => setPromoMail({...promoMail, subject: e.target.value})} className="w-full bg-[#0A0E14] border border-zinc-800 p-3 rounded-sm text-white outline-none focus:border-[#D4AF37]" placeholder="Huge Sale: Get 50% Off Today!" />
                </div>
                <div>
                  <label className="block uppercase tracking-wider text-zinc-400 font-bold mb-1.5 text-[10px]">Target Audience</label>
                  <select value={promoMail.audience} onChange={e => setPromoMail({...promoMail, audience: e.target.value})} className="w-full bg-[#0A0E14] border border-zinc-800 p-3 rounded-sm text-white outline-none focus:border-[#D4AF37] cursor-pointer">
                    <option value="all">All Registered Customers</option>
                    <option value="high-value">VIP Customers (Highest Value)</option>
                    <option value="inactive">Inactive Customers (&gt;3 Months)</option>
                  </select>
                </div>
                <div>
                  <label className="block uppercase tracking-wider text-zinc-400 font-bold mb-1.5 text-[10px]">HTML Email Content</label>
                  <textarea required value={promoMail.content} onChange={e => setPromoMail({...promoMail, content: e.target.value})} className="w-full bg-[#0A0E14] border border-zinc-800 p-3 rounded-sm text-white outline-none h-40 focus:border-[#D4AF37]" placeholder="Type your promotional message here... HTML tags allowed." />
                </div>
                <div className="pt-4">
                  <button type="submit" disabled={loading} className="w-full bg-[#D4AF37] text-black font-extrabold py-4 rounded-sm uppercase tracking-widest hover:bg-white transition-colors shadow-lg cursor-pointer flex justify-center items-center gap-2">
                    <Send size={16} /> {loading ? 'Sending...' : 'Dispatch Campaign'}
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* 9. PROMO COUPONS */}
          {activeTab === 'coupons' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fadeIn">
              <div className="bg-[#0F141C] p-5 border border-zinc-800/40 h-fit rounded-md">
                <h4 className="text-xs font-bold text-white uppercase mb-4">Forge New Code</h4>
                <form onSubmit={handleAddCoupon} className="space-y-3 text-xs">
                  <div><label className="block text-zinc-500 mb-1">Coupon Code</label><input type="text" required value={newCoupon.code} onChange={e => setNewCoupon({...newCoupon, code: e.target.value.toUpperCase()})} className="w-full bg-[#0A0E14] border border-zinc-800 p-2 text-white outline-none rounded-sm" placeholder="COUTURE20" /></div>
                  <div><label className="block text-zinc-500 mb-1">Discount Type</label><select value={newCoupon.type} onChange={e => setNewCoupon({...newCoupon, type: e.target.value})} className="w-full bg-[#0A0E14] border border-zinc-800 p-2 text-white outline-none rounded-sm cursor-pointer"><option value="Percentage">Percentage (%)</option><option value="Fixed">Fixed Amount (LKR)</option></select></div>
                  <div><label className="block text-zinc-500 mb-1">Value</label><input type="number" required value={newCoupon.value} onChange={e => setNewCoupon({...newCoupon, value: Number(e.target.value)})} className="w-full bg-[#0A0E14] border border-zinc-800 p-2 text-white outline-none rounded-sm" /></div>
                  <div><label className="block text-zinc-500 mb-1">Expiry</label><input type="date" required value={newCoupon.expiryDate} onChange={e => setNewCoupon({...newCoupon, expiryDate: e.target.value})} className="w-full bg-[#0A0E14] border border-zinc-800 p-2 text-white outline-none rounded-sm" /></div>
                  <div><label className="block text-zinc-500 mb-1">Usage Limit</label><input type="number" required value={newCoupon.usageLimit} onChange={e => setNewCoupon({...newCoupon, usageLimit: Number(e.target.value)})} className="w-full bg-[#0A0E14] border border-zinc-800 p-2 text-white outline-none rounded-sm" /></div>
                  <button type="submit" className="w-full bg-[#D4AF37] text-black font-bold py-2 uppercase tracking-wider mt-2 rounded-sm hover:bg-white transition-colors">Write Code to DB</button>
                </form>
              </div>
              <div className="md:col-span-2 bg-[#0F141C] border border-zinc-800/40 overflow-hidden rounded-md">
                <table className="w-full text-left text-xs">
                  <thead className="bg-zinc-900/80 text-zinc-400 uppercase font-bold border-b border-zinc-800"><tr><th className="p-4">Promo Code</th><th className="p-4">Type</th><th className="p-4 text-right">Value</th><th className="p-4">Expiry</th><th className="p-4 text-center">Used / Limit</th><th className="p-4 text-center">Action</th></tr></thead>
                  <tbody className="divide-y divide-zinc-800 text-zinc-300">
                    {coupons.map(c => (
                      <tr key={c.id || c.code} className="hover:bg-zinc-800/20 transition-colors">
                        <td className="p-4 font-mono font-bold text-white">{c.code}</td>
                        <td className="p-4 text-zinc-400">{c.type}</td>
                        <td className="p-4 text-right font-bold text-emerald-400">{c.type === 'Percentage' ? `${c.value}%` : `Rs. ${c.value}`}</td>
                        <td className="p-4 text-zinc-500">{c.expiryDate}</td>
                        <td className="p-4 text-center font-mono">{c.usedCount} / {c.usageLimit}</td>
                        <td className="p-4 text-center"><button onClick={() => handleDeleteCoupon(c.id)} className="text-rose-400 hover:text-rose-600 transition-colors"><Trash2 size={15} /></button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 10. WEBSITE CONTENT EDITOR */}
          {activeTab === 'content' && (
            <div className="max-w-4xl bg-[#0F141C] p-6 lg:p-8 border border-zinc-800/40 rounded-md animate-fadeIn shadow-lg">
              <div className="flex justify-between items-center mb-6 border-b border-zinc-800/40 pb-4">
                <h4 className="text-sm font-bold uppercase tracking-widest text-[#D4AF37]">Manage Hero Sliders</h4>
              </div>
              <form onSubmit={handleUpdateContent} className="space-y-8">
                {banners.map((slide, index) => (
                  <div key={index} className="bg-[#151a23] border border-zinc-800 p-5 relative rounded-sm">
                    <div className="absolute top-0 right-0 bg-[#D4AF37] text-black text-[10px] font-bold px-3 py-1 uppercase tracking-widest rounded-bl-sm">Slide {index + 1}</div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4 text-xs">
                      <div className="col-span-full">
                        <label className="block text-zinc-400 font-bold mb-2 uppercase tracking-wider text-[10px]">Slide Background Image</label>
                        {!slide.imageUrl ? (
                          <div className="relative h-40 border border-zinc-800 bg-[#0A0E14] flex flex-col items-center justify-center cursor-pointer hover:border-[#D4AF37] transition-colors rounded-sm">
                            <input type="file" accept="image/*" className="absolute inset-0 opacity-0 cursor-pointer" onChange={(e) => handleBannerFileChange(index, e.target.files[0])} />
                            <span className="text-4xl font-bold text-zinc-600">+</span><span className="text-[9px] text-zinc-500 mt-2 uppercase tracking-widest font-bold">Click to Upload Image</span>
                          </div>
                        ) : (
                          <div className="relative h-40 bg-zinc-900 border border-zinc-800 flex items-center justify-center p-1 group rounded-sm">
                            <img src={slide.imageUrl} alt={`Slide ${index + 1}`} className="h-full w-full object-cover opacity-80 group-hover:opacity-100 transition-opacity rounded-sm" />
                            <button type="button" className="absolute top-2 right-2 bg-rose-600 text-white text-[10px] px-2 py-1 font-bold uppercase tracking-wider shadow-md rounded-sm cursor-pointer" onClick={() => handleRemoveBannerImage(index)}>Remove Image</button>
                          </div>
                        )}
                      </div>
                      <div><label className="block text-zinc-400 font-bold mb-1 uppercase tracking-wider text-[10px]">Mini Subtitle</label><input type="text" value={slide.subtitle || ''} onChange={(e) => handleBannerChange(index, 'subtitle', e.target.value)} placeholder="e.g. SUMMER COLLECTION" className="w-full bg-[#0A0E14] border border-zinc-800 p-3 rounded-sm text-white outline-none focus:border-[#D4AF37] transition-colors" /></div>
                      <div><label className="block text-zinc-400 font-bold mb-1 uppercase tracking-wider text-[10px]">Main Large Title</label><input type="text" value={slide.title || ''} onChange={(e) => handleBannerChange(index, 'title', e.target.value)} placeholder="e.g. ELEGANCE DEFINED" className="w-full bg-[#0A0E14] border border-zinc-800 p-3 rounded-sm text-white outline-none focus:border-[#D4AF37] transition-colors" /></div>
                      <div><label className="block text-zinc-400 font-bold mb-1 uppercase tracking-wider text-[10px]">Button Text</label><input type="text" value={slide.btnText || ''} onChange={(e) => handleBannerChange(index, 'btnText', e.target.value)} placeholder="e.g. SHOP NOW" className="w-full bg-[#0A0E14] border border-zinc-800 p-3 rounded-sm text-white outline-none focus:border-[#D4AF37] transition-colors" /></div>
                      <div><label className="block text-zinc-400 font-bold mb-1 uppercase tracking-wider text-[10px]">Button Link</label><input type="text" value={slide.btnLink || ''} onChange={(e) => handleBannerChange(index, 'btnLink', e.target.value)} placeholder="e.g. /category/dresses" className="w-full bg-[#0A0E14] border border-zinc-800 p-3 rounded-sm text-white font-mono outline-none focus:border-[#D4AF37] transition-colors" /></div>
                    </div>
                  </div>
                ))}
                <button type="submit" className="w-full bg-[#D4AF37] text-black font-extrabold py-4 uppercase tracking-[0.2em] mt-4 rounded-sm hover:bg-white transition-colors cursor-pointer shadow-lg">Publish All Slides to Website</button>
              </form>
            </div>
          )}

          {/* 11. CUSTOMER REVIEWS */}
          {activeTab === 'reviews' && (
            <div className="bg-[#0F141C] border border-zinc-800/40 overflow-hidden rounded-md animate-fadeIn">
              <table className="w-full text-left text-xs">
                <thead className="bg-zinc-900/80 text-zinc-400 uppercase font-bold border-b border-zinc-800"><tr><th className="p-4">Customer</th><th className="p-4">Apparel Object</th><th className="p-4 text-center">Score</th><th className="p-4">Review Content</th><th className="p-4 text-center">Status</th><th className="p-4 text-center">Action</th></tr></thead>
                <tbody className="divide-y divide-zinc-800 text-zinc-300">
                  {reviews.map(r => (
                    <tr key={r.id} className="hover:bg-zinc-800/20 transition-colors">
                      <td className="p-4 font-semibold text-white">{r.customerName}</td>
                      <td className="p-4 text-zinc-400">{r.productName}</td>
                      <td className="p-4 text-center text-[#D4AF37] font-mono font-bold">{r.rating} / 5</td>
                      <td className="p-4 text-zinc-400 italic">"{r.comment}"</td>
                      <td className="p-4 text-center"><span className={`text-[10px] font-bold px-2 py-1 rounded-sm border ${r.status === 'Approved' ? 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' : 'text-amber-500 bg-amber-500/10 border-amber-500/20 animate-pulse'}`}>{r.status}</span></td>
                      <td className="p-4 text-center">
                        {r.status === 'Pending' && (<button onClick={() => handleApproveReview(r.id)} className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] px-3 py-1 font-bold flex items-center gap-1 uppercase hover:bg-emerald-500 hover:text-white transition-colors cursor-pointer mx-auto rounded-sm"><Check size={11} /> Approve</button>)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
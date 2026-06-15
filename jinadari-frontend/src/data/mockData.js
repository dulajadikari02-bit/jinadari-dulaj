import hero1 from '../assets/hero1.jpg';
import hero2 from '../assets/hero2.jpg';
import hero3 from '../assets/hero1.jpg';




export const BANNER_SLIDES = [
  {
    id: 1,
    image: hero1,
    cta: "Shop New Arrivals"
  },
  {
    id: 2,
    image: hero2,
    cta: "Explore Collection"
  },
  {
    id: 3,
    image: hero3,
    cta: "Discover More"
  }
    
];

export const MOCK_PRODUCTS = [
  {
    id: "JIN-001",
    name: "Classic Silk Blazer",
    category: "Outerwear",
    price: 18500, // LKR (රුපියල්)
    badge: "New In",
    images: [
      "https://images.unsplash.com/photo-1548624149-f9b1859aa7d0?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=600&auto=format&fit=crop"
    ],
    sizes: ["XS", "S", "M", "L"]
  },
  {
    id: "JIN-002",
    name: "Linen Tailored Trousers",
    category: "Bottoms",
    price: 12500,
    badge: "",
    images: [
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=600&auto=format&fit=crop"
    ],
    sizes: ["S", "M", "L"]
  },
  {
    id: "JIN-003",
    name: "Monochrome Knit Maxi Dress",
    category: "Dresses",
    price: 21000,
    badge: "Limited",
    images: [
      "https://images.unsplash.com/photo-1495385794356-15371f348c31?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=600&auto=format&fit=crop"
    ],
    sizes: ["XS", "S", "M"]
  },
  {
    id: "JIN-004",
    name: "Asymmetric Drape Top",
    category: "Tops",
    price: 9500,
    badge: "Sale",
    images: [
      "https://images.unsplash.com/photo-1534126511673-b6899657816a?q=80&w=600&auto=format&fit=crop"
    ],
    sizes: ["S", "M", "L", "XL"]
  }
];

// හෝම් පේජ් එකේ මැදට එන Category Grid එක සඳහා
export const MOCK_CATEGORIES = [
  {
    id: 1,
    name: "Luxury Linen",
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=600&auto=format&fit=crop",
    link: "#"
  },
  {
    id: 2,
    name: "Premium Dresses",
    image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=600&auto=format&fit=crop",
    link: "#"
  },
  {
    id: 3,
    name: "Sleek Blouses",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=600&auto=format&fit=crop",
    link: "#"
  }
];

// ඉන්ස්ටග්‍රෑම් පෝස්ට් පෙන්වන කොටස සඳහා
export const INSTAGRAM_POSTS = [
  { id: 1, image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=400&auto=format&fit=crop" },
  { id: 2, image: "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?q=80&w=400&auto=format&fit=crop" },
  { id: 3, image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=400&auto=format&fit=crop" },
  { id: 4, image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=400&auto=format&fit=crop" }
];

export const CATEGORY_PRODUCTS = {
  "New In": [
    { id: 101, name: "Luxury Silk Wrap Dress", price: "LKR 6,500", image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=600" },
    { id: 102, name: "Linen Summer Midi Dress", price: "LKR 5,800", image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=600" },
    { id: 103, name: "Premium Floral Skirt", price: "LKR 4,200", image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=600" },
    { id: 104, name: "Classic Satin Top", price: "LKR 3,900", image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=600" },
  ],
  "Dresses": [
    { id: 201, name: "Elegant Evening Gown", price: "LKR 8,900", image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=600", sizes: ["S", "M", "L", "XL"] },
    { id: 202, name: "Casual Pleated Dress", price: "LKR 5,500", image: "https://images.unsplash.com/photo-1612336307429-8a898d10e223?q=80&w=600", sizes: ["S", "M", "L"] },
    { id: 203, name: "Boho Maxi Dress", price: "LKR 6,200", image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=600", sizes: ["S", "M", "L"] },
    { id: 204, name: "Cocktail Party Dress", price: "LKR 7,500", image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=600", sizes: ["S", "M", "L", "XL"] },
    { id: 205, name: "Luxury Velvet Mini Dress", price: "LKR 6,900", image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=600", sizes: ["S", "M", "L"] },
    { id: 206, name: "Summer Sunflower Sundress", price: "LKR 4,900", image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=600", sizes: ["S", "M", "L"] },
    { id: 207, name: "Classic Black Bodycon", price: "LKR 5,800", image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=600", sizes: ["S", "M", "L"] },
    { id: 208, name: "Pastel Silk Slip Dress", price: "LKR 7,200", image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=600", sizes: ["S", "M", "L"] },
  ],
  "Skirts": [
    { id: 301, name: "A-Line Cotton Skirt", price: "LKR 4,500", image: "https://images.unsplash.com/photo-1509551388413-e18d0ac5d495?q=80&w=600" },
    { id: 302, name: "High Waisted Pleated Skirt", price: "LKR 4,800", image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=600" },
    { id: 303, name: "Satin Midi Skirt", price: "LKR 5,200", image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=600" },
    { id: 304, name: "Mini Denim Skirt", price: "LKR 3,800", image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=600" },
  ],
  "Tops": [
    { id: 401, name: "Lace Detail Blouse", price: "LKR 3,600", image: "https://images.unsplash.com/photo-1534126416832-a88fdf2911c2?q=80&w=600" },
    { id: 402, name: "Cropped Ribbed Top", price: "LKR 2,900", image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?q=80&w=600" },
    { id: 403, name: "Off-Shoulder Linen Top", price: "LKR 4,100", image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=600" },
    { id: 404, name: "Oversized Casual Shirt", price: "LKR 4,400", image: "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?q=80&w=600" },
  ],
  "Two piece": [
    { id: 501, name: "Linen Blazer & Shorts Set", price: "LKR 8,500", image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=600" },
    { id: 502, name: "Co-ord Summer Knit Set", price: "LKR 7,900", image: "https://images.unsplash.com/photo-1582533561751-ef6f6ab93a2e?q=80&w=600" },
    { id: 503, name: "Floral Crop Top & Skirt Set", price: "LKR 7,200", image: "https://images.unsplash.com/photo-1609357605129-26f69add5d6e?q=80&w=600" },
    { id: 504, name: "Elegant Satin Lounge Set", price: "LKR 9,200", image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=600" },
  ],
  "Others": [
    { id: 601, name: "Classic Leather Handbag", price: "LKR 12,000", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=600" },
    { id: 602, name: "Elegant Gold Necklace", price: "LKR 8,500", image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=600" },
    { id: 603, name: "Stylish Sunglasses", price: "LKR 4,200", image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=600" },
    { id: 604, name: "Designer Scarf", price: "LKR 3,800", image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=600" },
  ]
};
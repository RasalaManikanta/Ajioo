// AURA Products Database

const PRODUCTS = [
  {
    id: "p1",
    title: "Tailored Premium Wool Blazer",
    brand: "VALENTINO",
    price: 499,
    originalPrice: 799,
    discount: 37,
    rating: 4.8,
    ratingCount: 142,
    primaryImage: "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=500&auto=format&fit=crop&q=80",
    hoverImage: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=500&auto=format&fit=crop&q=80",
    category: "Men",
    colors: ["#000000", "#1C2D42", "#8B8E93"],
    sizes: ["S", "M", "L", "XL"],
    inStock: true,
    featured: true,
    tags: ["New", "Premium"],
    specs: {
      "Material": "100% Virgin Wool",
      "Fit": "Slim tailored fit",
      "Style": "Double-breasted lapel",
      "Care Instructions": "Dry clean only"
    },
    description: "Experience absolute luxury with Valentino's signature tailored blazer. Structured shoulders, sharp lines, and premium wool fabric create an impeccable profile suitable for elite corporate environments or high-society galas."
  },
  {
    id: "p2",
    title: "Silk Plissé Midi Dress",
    brand: "GIVENCHY",
    price: 650,
    originalPrice: 950,
    discount: 31,
    rating: 4.9,
    ratingCount: 88,
    primaryImage: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=500&auto=format&fit=crop&q=80",
    hoverImage: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&auto=format&fit=crop&q=80",
    category: "Women",
    colors: ["#FF3F6C", "#000000", "#FFFFFF"],
    sizes: ["XS", "S", "M", "L"],
    inStock: true,
    featured: true,
    tags: ["Trending"],
    specs: {
      "Material": "100% Silk Plissé",
      "Length": "Midi length",
      "Closure": "Concealed back zip",
      "Care Instructions": "Dry clean only"
    },
    description: "Flowing with natural grace, the Givenchy Silk Plissé Midi Dress features micro-pleated tiers and a cinched waist. A statement premium design that shines brightly at cocktail hours and summer functions alike."
  },
  {
    id: "p3",
    title: "Classic Retro Sneakers",
    brand: "BALENCIAGA",
    price: 320,
    originalPrice: 400,
    discount: 20,
    rating: 4.7,
    ratingCount: 215,
    primaryImage: "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=500&auto=format&fit=crop&q=80",
    hoverImage: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=500&auto=format&fit=crop&q=80",
    category: "Sneakers",
    colors: ["#FFFFFF", "#000000", "#FF3F6C"],
    sizes: ["8", "9", "10", "11"],
    inStock: true,
    featured: true,
    tags: ["Best Seller"],
    specs: {
      "Sole": "100% Vulcanized Rubber",
      "Upper": "Premium Calfskin & Mesh",
      "Arch Support": "Orthotic padding active",
      "Origin": "Made in Italy"
    },
    description: "Balenciaga redefines street footwear with these chunky retro sneakers. Built with breathable mesh overlays and high-tier calfskin panels, they deliver supreme cushioning and immediate trendsetter style."
  },
  {
    id: "p4",
    title: "Matte Calfskin Luxury Handbag",
    brand: "PRADA",
    price: 850,
    originalPrice: 1200,
    discount: 29,
    rating: 5.0,
    ratingCount: 64,
    primaryImage: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500&auto=format&fit=crop&q=80",
    hoverImage: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&auto=format&fit=crop&q=80",
    category: "Accessories",
    colors: ["#000000", "#D2B48C", "#E0D5C1"],
    sizes: ["One Size"],
    inStock: true,
    featured: true,
    tags: ["Exclusive"],
    specs: {
      "Hardware": "Gold-toned polished brass",
      "Lining": "Suede luxury lining",
      "Strap": "Detachable leather shoulder strap",
      "Dimensions": "25cm x 18cm x 10cm"
    },
    description: "PRADA's timeless structured bag in smooth matte calfskin leather. Embellished with the metallic triangle emblem, it houses multiple organizational compartments to blend high fashion utility with everyday charm."
  },
  {
    id: "p5",
    title: "Double-Breasted Cashmere Trench Coat",
    brand: "BURBERRY",
    price: 799,
    originalPrice: 1199,
    discount: 33,
    rating: 4.9,
    ratingCount: 92,
    primaryImage: "https://images.unsplash.com/photo-1618886614638-80e3c103d31a?w=500&auto=format&fit=crop&q=80",
    hoverImage: "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=500&auto=format&fit=crop&q=80",
    category: "Men",
    colors: ["#D2B48C", "#000000"],
    sizes: ["M", "L", "XL"],
    inStock: true,
    featured: false,
    tags: ["Classic"],
    specs: {
      "Material": "80% Cashmere, 20% Wool",
      "Lining": "Vintage Burberry Plaid",
      "Water Resistance": "Showerproof finishing",
      "Pockets": "Two exterior button pockets"
    },
    description: "The ultimate cold-weather statement, Burberry's cashmere blend trench coat provides exquisite thermal warmth without adding heavy weight. Features a traditional belt closure and vintage plaid inner lining."
  },
  {
    id: "p6",
    title: "Boho Chic Embroidered Maxi Dress",
    brand: "CHLOÉ",
    price: 450,
    originalPrice: 650,
    discount: 30,
    rating: 4.6,
    ratingCount: 75,
    primaryImage: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=500&auto=format&fit=crop&q=80",
    hoverImage: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=500&auto=format&fit=crop&q=80",
    category: "Women",
    colors: ["#E0D5C1", "#E6C280"],
    sizes: ["S", "M", "L"],
    inStock: true,
    featured: false,
    tags: [],
    specs: {
      "Material": "100% Organic Linen",
      "Details": "Hand-stitched sleeve embroidery",
      "Silhouette": "A-line flowing skirt",
      "Care": "Hand wash cold"
    },
    description: "Capturing a relaxed Mediterranean spirit, this Chloé Maxi Dress showcases detailed floral patterns embroidered manually along the sleeves and collar. Airy, lightweight linen keeps you cool and elegant."
  },
  {
    id: "p7",
    title: "Kids Organic Cotton Set",
    brand: "STELLA KIDS",
    price: 99,
    originalPrice: 150,
    discount: 34,
    rating: 4.5,
    ratingCount: 42,
    primaryImage: "https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=500&auto=format&fit=crop&q=80",
    hoverImage: "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=500&auto=format&fit=crop&q=80",
    category: "Kids",
    colors: ["#87CEEB", "#FFB6C1", "#F5F5DC"],
    sizes: ["2Y", "4Y", "6Y", "8Y"],
    inStock: true,
    featured: false,
    tags: ["Organic"],
    specs: {
      "Material": "100% GOTS Organic Cotton",
      "Fit": "Elasticated comforts",
      "Safety": "Hypoallergenic dyes",
      "Count": "2-piece matching bundle"
    },
    description: "Soft on sensitive skin, the Stella Kids two-piece set is crafted from certified organic cotton yarns. Free from chemicals, this adorable design ensures maximum flexibility for all-day playtime."
  },
  {
    id: "p8",
    title: "Gold Chronograph Chrono-Watch",
    brand: "ROLEX MOCK",
    price: 999,
    originalPrice: 1500,
    discount: 33,
    rating: 5.0,
    ratingCount: 19,
    primaryImage: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&auto=format&fit=crop&q=80",
    hoverImage: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&auto=format&fit=crop&q=80",
    category: "Accessories",
    colors: ["#FFD700", "#C0C0C0"],
    sizes: ["One Size"],
    inStock: true,
    featured: true,
    tags: ["Investment"],
    specs: {
      "Casing": "18k Yellow Gold plated steel",
      "Movement": "Swiss Automatic mechanical",
      "Glass": "Scratch-resistant Sapphire",
      "Water Resistance": "Up to 50 meters"
    },
    description: "An asset of timeless style, this Gold Chronograph watch features a polished tachymeter bezel and deep black dial accents. Elevates any suit or casual polo with a brilliant golden aura."
  },
  {
    id: "p9",
    title: "Royal Georgette Designer Anarkali",
    brand: "SABYASACHI MOCK",
    price: 750,
    originalPrice: 1100,
    discount: 31,
    rating: 4.9,
    ratingCount: 37,
    primaryImage: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=500&auto=format&fit=crop&q=80",
    hoverImage: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=500&auto=format&fit=crop&q=80",
    category: "Ethnic",
    colors: ["#800020", "#D4AF37", "#008080"],
    sizes: ["M", "L", "XL"],
    inStock: true,
    featured: true,
    tags: ["Festive"],
    specs: {
      "Fabric": "Pure Georgette & Zari threads",
      "Work": "Hand-applied Zardozi borders",
      "Set Includes": "Anarkali, Churidar, Dupatta",
      "Care": "Dry clean recommended"
    },
    description: "Channel regal luxury in this Georgette Anarkali dress, adorned with authentic gold-dipped embroidery. Crafted carefully to flow majestically, creating a breathtaking statement at weddings or traditional festivities."
  },
  {
    id: "p10",
    title: "Handcrafted Ceramic Vase Set",
    brand: "STUDIO ARTISAN",
    price: 180,
    originalPrice: 250,
    discount: 28,
    rating: 4.4,
    ratingCount: 56,
    primaryImage: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=500&auto=format&fit=crop&q=80",
    hoverImage: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=500&auto=format&fit=crop&q=80",
    category: "Home Decor",
    colors: ["#FFFFFF", "#D2B48C", "#708090"],
    sizes: ["Set of 3"],
    inStock: true,
    featured: false,
    tags: ["Crafted"],
    specs: {
      "Material": "Organic Terracotta clay",
      "Glaze": "Matte chalk glaze finishing",
      "Heights": "15cm, 22cm, 30cm",
      "Eco-Friendly": "100% natural pigments used"
    },
    description: "Minimalist sculptural beauty designed to bring raw texture to modern tables. Hand-thrown by local artisans, these vases showcase micro-variations that make each individual set entirely unique."
  },
  {
    id: "p11",
    title: "Oversized Velvet Sweatshirt",
    brand: "AMIRI MOCK",
    price: 280,
    originalPrice: 400,
    discount: 30,
    rating: 4.6,
    ratingCount: 119,
    primaryImage: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=500&auto=format&fit=crop&q=80",
    hoverImage: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=500&auto=format&fit=crop&q=80",
    category: "Men",
    colors: ["#000000", "#4B0082", "#2E8B57"],
    sizes: ["S", "M", "L", "XL"],
    inStock: true,
    featured: false,
    tags: ["Streetwear"],
    specs: {
      "Material": "Velvet loopback blend",
      "Shoulders": "Dropped shoulders relaxed look",
      "Hem": "Ribbed cuffs and waistband",
      "Care": "Machine wash delicate"
    },
    description: "Amiri blends luxury with relaxed streetwear. This sweatshirt is crafted from rich velvet loops to provide a soft reflective shine and cozy draping, finished with signature metal logo details."
  },
  {
    id: "p12",
    title: "Air Vapor Cushion Sneakers",
    brand: "NIKE LUX",
    price: 240,
    originalPrice: 300,
    discount: 20,
    rating: 4.8,
    ratingCount: 308,
    primaryImage: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&auto=format&fit=crop&q=80",
    hoverImage: "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=500&auto=format&fit=crop&q=80",
    category: "Sneakers",
    colors: ["#FF3F6C", "#000000", "#FFFFFF"],
    sizes: ["7", "8", "9", "10", "11"],
    inStock: true,
    featured: false,
    tags: ["High Performance"],
    specs: {
      "Sole Type": "VaporMax air cushion technology",
      "Upper": "Flyknit circular weaving",
      "Weight": "240g lightweight spec",
      "Traction": "Deep waffle pattern grip"
    },
    description: "Nike's premium performance sneaker featuring advanced VaporMax air pockets that run along the entire foot length. Provides supreme energy return with an ultralight breathable Flyknit upper."
  }
];

// Helper functions for product fetching
function getProductById(id) {
  return PRODUCTS.find(p => p.id === id);
}

function getFeaturedProducts() {
  return PRODUCTS.filter(p => p.featured);
}

function getProductsByCategory(cat) {
  return PRODUCTS.filter(p => p.category.toLowerCase() === cat.toLowerCase());
}

function filterAndSortProducts(category = "all", filters = {}, sortBy = "newest") {
  let list = [...PRODUCTS];
  
  // Category filter
  if (category !== "all") {
    list = list.filter(p => p.category.toLowerCase() === category.toLowerCase());
  }
  
  // Brand filter
  if (filters.brand && filters.brand.length > 0) {
    list = list.filter(p => filters.brand.includes(p.brand.toUpperCase()));
  }
  
  // Price range filter
  if (filters.priceMin !== undefined && filters.priceMax !== undefined) {
    list = list.filter(p => p.price >= filters.priceMin && p.price <= filters.priceMax);
  }
  
  // Rating filter
  if (filters.rating) {
    list = list.filter(p => p.rating >= parseFloat(filters.rating));
  }
  
  // Discount filter
  if (filters.discount) {
    list = list.filter(p => p.discount >= parseFloat(filters.discount));
  }

  // Color filter
  if (filters.color) {
    list = list.filter(p => p.colors.includes(filters.color));
  }
  
  // Size filter
  if (filters.size) {
    list = list.filter(p => p.sizes.includes(filters.size));
  }
  
  // Sorting
  if (sortBy === "popularity") {
    list.sort((a, b) => b.ratingCount - a.ratingCount);
  } else if (sortBy === "price-asc") {
    list.sort((a, b) => a.price - b.price);
  } else if (sortBy === "price-desc") {
    list.sort((a, b) => b.price - a.price);
  } else if (sortBy === "discount") {
    list.sort((a, b) => b.discount - a.discount);
  } else if (sortBy === "rating") {
    list.sort((a, b) => b.rating - a.rating);
  }
  
  return list;
}

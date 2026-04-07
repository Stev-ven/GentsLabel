export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  images: string[];
  category: string;
  subcategory: string;
  tags: string[];
  description: string;
  features: string[];
  materials: string[];
  sizes?: string[];
  colors?: string[];
  care?: string[];
}

// All products data with detailed information
export const allProducts: Product[] = [
  // Clothing
  { 
    id: 'clothing-1', 
    name: 'Polo Plain shirts - Long sleeves', 
    price: 140, 
    originalPrice: 160,
    category: 'Clothing', 
    subcategory: 'Shirts',
    images: [
      '/images/products/clothing/polo_collections.jpeg',
      '/images/products/clothing/polo_2_pieces_2.jpeg',
      '/images/products/clothing/polo_2_pieces.jpeg',
     
    ],
    tags: ["shirts", "official", "premium", "formal", "business"],
    description: "Impeccably tailored polo shirts crafted from premium blend. Perfect for business meetings and formal occasions.",
    features: [
      "Premium ",
      "Slim fit tailoring",
      "Functional buttonholes",
      "Long Sleeve"
    ],
    materials: ["Cotton"],
    sizes: ["S", "M", "L", "XL", "XXL", "XXXL"],
    colors: ["White", "Blue", "Yellow", "Green", "Gray", "purple", "etc"],
    care: ["Dry clean only", "Steam to remove wrinkles", "Store on hangers"]
  },
  { 
    id: 'clothing-2', 
    name: 'Bathing Ape Plain T-Shirt (Green)', 
    price: 140, 
    originalPrice: 150,
    category: 'Clothing', 
    subcategory: 'Shirts',
    images: [
      '/images/products/clothing/abathing_ape_green.jpeg',
      '/images/products/clothing/abathing_ape_green.jpeg',
      '/images/products/clothing/abathing_ape_green.jpeg',
      
    ],
    tags: ["t-shirt", "green", "casual", "cotton"],
    description: "Classic plain t-shirt made from premium cotton. Essential for any gentleman's wardrobe.",
    features: [
      "100% premium cotton",
      "French seams",
      "Mother-of-pearl buttons",
      "Spread collar",
      "Barrel cuffs"
    ],
    materials: ["Cotton"],
    sizes: ["L", "XL", "XXL", ],
    colors: ["White"],
    care: ["Machine wash cold", "Iron on medium heat", "Hang to dry"]
  },
  { 
    id: 'clothing-4', 
    name: 'Bathing Ape Plain T-Shirt (Gray)', 
    price: 140, 
    originalPrice: 150,
    category: 'Clothing', 
    subcategory: 'Shirts',
    images: [
      '/images/products/clothing/abathing_ape_gray.jpeg',
      '/images/products/clothing/abathing_ape_gray.jpeg',
      '/images/products/clothing/abathing_ape_gray.jpeg',
      
    ],
    tags: ["shirt", "gray", "dress", "formal", "cotton"],
    description: "Classic plain t-shirt made from premium cotton. Essential for any gentleman's wardrobe.",
    features: [
      "100% premium cotton",
      "French seams",
      "Mother-of-pearl buttons",
      "Spread collar",
      "Barrel cuffs"
    ],
    materials: ["Cotton"],
    sizes: ["L", "XL", "XXL"],
    colors: ["White"],
    care: ["Machine wash cold", "Iron on medium heat", "Hang to dry"]
  },
  { 
    id: 'clothing-3', 
    name: 'Bathing Ape Plain T-Shirt (Brown)', 
    price: 140, 
    originalPrice: 150,
    category: 'Clothing', 
    subcategory: 'Shirts',
    images: [
      '/images/products/clothing/abathing_ape_brown.jpeg',
      '/images/products/clothing/abathing_ape_brown.jpeg',
      '/images/products/clothing/abathing_ape_brown.jpeg',
      
    ],
    tags: ["shirt", "white", "dress", "formal", "cotton"],
    description: "Classic plain t-shirt made from premium cotton. Essential for any gentleman's wardrobe.",
    features: [
      "100% premium cotton",
      "French seams",
      "Mother-of-pearl buttons",
      "Spread collar",
      "Barrel cuffs"
    ],
    materials: ["Cotton"],
    sizes: ["L", "XL", "XXL"],
    colors: ["White"],
    care: ["Machine wash cold", "Iron on medium heat", "Hang to dry"]
  },

  // Accessories
  { 
    id: 'accessories-1', 
    name: 'Swiss Automatic Watch', 
    price: 899, 
    originalPrice: 1200,
    category: 'Accessories', 
    subcategory: 'Watches',
    images: [
      '/images/products/accessories/product-1-1.jpg',
      '/images/products/accessories/product-1-2.jpg',
      '/images/products/accessories/product-1-3.jpg',
      '/images/products/accessories/product-1-4.jpg'
    ],
    tags: ["watch", "swiss", "automatic", "luxury", "timepiece"],
    description: "Precision Swiss automatic watch with sapphire crystal and leather strap. A timeless piece for the discerning gentleman.",
    features: [
      "Swiss automatic movement",
      "Sapphire crystal glass",
      "Genuine leather strap",
      "Water resistant 100m",
      "Date display"
    ],
    materials: ["Stainless Steel", "Leather", "Sapphire Crystal"],
    colors: ["Silver", "Black"],
    care: ["Avoid magnetic fields", "Service every 3-5 years", "Keep away from extreme temperatures"]
  },
  { 
    id: 'accessories-2', 
    name: 'Leather Wallet', 
    price: 199, 
    originalPrice: 249,
    category: 'Accessories', 
    subcategory: 'Wallets',
    images: [
      '/images/products/accessories/product-2-1.jpg',
      '/images/products/accessories/product-2-2.jpg',
      '/images/products/accessories/product-2-3.jpg',
      '/images/products/accessories/product-2-4.jpg'
    ],
    tags: ["wallet", "leather", "premium", "bifold", "cards"],
    description: "Handcrafted leather wallet with multiple card slots and bill compartments. Made from premium Italian leather.",
    features: [
      "Premium Italian leather",
      "8 card slots",
      "2 bill compartments",
      "ID window",
      "RFID blocking"
    ],
    materials: ["Italian Leather"],
    colors: ["Black", "Brown"],
    care: ["Clean with leather conditioner", "Avoid water exposure", "Store in dust bag"]
  },

  // Grooming
  { 
    id: 'grooming-1', 
    name: 'Premium Beard Oil', 
    price: 89, 
    originalPrice: 120,
    category: 'Grooming', 
    subcategory: 'Beard Care',
    images: [
      '/images/products/grooming/product-1-1.jpg',
      '/images/products/grooming/product-1-2.jpg',
      '/images/products/grooming/product-1-3.jpg',
      '/images/products/grooming/product-1-4.jpg'
    ],
    tags: ["beard", "oil", "grooming", "natural", "moisturizing"],
    description: "Premium beard oil blend with natural oils to nourish and condition your beard. Leaves beard soft and manageable.",
    features: [
      "Natural oil blend",
      "Moisturizes skin",
      "Reduces itchiness",
      "Pleasant scent",
      "Non-greasy formula"
    ],
    materials: ["Jojoba Oil", "Argan Oil", "Vitamin E"],
    care: ["Store in cool, dry place", "Use within 12 months", "Avoid direct sunlight"]
  },
  { 
    id: 'grooming-2', 
    name: 'Signature Cologne', 
    price: 149, 
    originalPrice: 199,
    category: 'Grooming', 
    subcategory: 'Fragrances',
    images: [
      '/images/products/grooming/product-2-1.jpg',
      '/images/products/grooming/product-2-2.jpg',
      '/images/products/grooming/product-2-3.jpg',
      '/images/products/grooming/product-2-4.jpg'
    ],
    tags: ["cologne", "fragrance", "signature", "scent", "luxury"],
    description: "Sophisticated cologne with notes of bergamot, cedar, and musk. Perfect for the modern gentleman.",
    features: [
      "Long-lasting fragrance",
      "Premium ingredients",
      "Elegant bottle design",
      "Perfect for day or night",
      "Sophisticated scent profile"
    ],
    materials: ["Alcohol", "Fragrance", "Water"],
    care: ["Store away from heat", "Keep cap tightly closed", "Avoid direct sunlight"]
  },

  // Footwear
  { 
    id: 'footwear-1', 
    name: 'Nike Airforce 1 - Low (White)', 
    price: 299, 
    originalPrice: 350, 
    category: 'Footwear', 
    subcategory: 'Sneakers',
    images: [
      '/images/products/footwear/NikeAirforce1.1.jpeg',
      '/images/products/footwear/NikeAirforce1.2.jpeg',
      '/images/products/footwear/NikeAirforce1.3.jpeg',
      '/images/products/footwear/NikeAirforce1.1.jpeg',
    ],
    tags: ["sneakers", "white", "premium", "casual", "comfortable"],
    description: "The Nike Air Force 1 (AF1) is an iconic, durable sneaker designed by Bruce Kilgore in 1982, famously recognized for being the first basketball shoe to utilize Nike Air technology. Known for its thick midsole, chunky silhouette, and breathable leather upper with perforated toe boxes, the AF1 is a staple in street fashion, often featuring a white-on-white design, lace-up closures with a metal AF1 tab, and a rubber outsole with pivot circles for traction.",
    features: [
      "Premium leather and textile upper",
      "Cushioned midsole for comfort",
      "Stylish",
      "Breathable mesh lining",
      "Classic low-top"
    ],
    materials: ["Leather", "Fabric or mesh", "Polyurethane foam midsole "],
    sizes: ["39", "40", "41", "42", "43", "44", "45", "46"],
    colors: ["White"],
    care: ["Clean with damp cloth", "Air dry only", "Use sneaker protector spray", "Store in dust bag"]
  },
  { 
    id: 'footwear-3', 
    name: 'Nike Dunk Low', 
    price: 399, 
    originalPrice: 420, 
    category: 'Footwear', 
    subcategory: 'Sneakers',
    images: [
      '/images/products/footwear/nike_dunk_low_2.png',
      '/images/products/footwear/nike_dunk_low.png',
    ],
    tags: ["sneakers", "white & black", "premium", "casual", "comfortable"],
    description: "The Nike Dunk Low is a versatile 1980s basketball icon turned streetwear staple. Known for its low-cut padded collar and classic leather overlays, it offers a retro aesthetic with modern comfort features like foam midsoles.",
    features: [
      "Premium leather and textile upper",
      "Cushioned midsole for comfort",
      "Stylish",
      "Breathable mesh lining",
      "Classic low-top"
    ],
    materials: ["Leather", "Fabric or mesh", "Polyurethane foam midsole "],
    sizes: ["39", "40", "41", "42", "43", "44", "45", "46"],
    colors: ["White", "Black"],
    care: ["Clean with damp cloth", "Air dry only", "Use sneaker protector spray", "Store in dust bag"]
  },
  { 
    id: 'footwear-4', 
    name: 'Air Jordan', 
    price: 380, 
    originalPrice: 400, 
    category: 'Footwear', 
    subcategory: 'Sneakers',
    images: [
      '/images/products/footwear/Nike_jordan_4_reto.png',
      '/images/products/footwear/nike_jordan_4.png',
      '/images/products/footwear/jordan_4.png',
    ],
    tags: ["sneakers", "white", "premium", "casual", "comfortable"],
    description: "The Air Jordan 4, originally released in 1989, is a iconic basketball sneaker designed by Tinker Hatfield. It is renowned for its blend of performance technology and street-style aesthetic, often featuring a mid-top silhouette with distinct mesh panels and plastic supportive wings.",
    features: [
      "Premium leather and textile upper",
      "Cushioned midsole for comfort",
      "Stylish",
      "Breathable mesh lining",
      "Classic low-top"
    ],
    materials: ["Leather", "Fabric or mesh", "Polyurethane foam midsole "],
    sizes: ["39", "40", "41", "42", "43", "44", "45", "46"],
    colors: ["White", "Green"],
    care: ["Clean with damp cloth", "Air dry only", "Use sneaker protector spray", "Store in dust bag"]
  },
  { 
    id: 'footwear-2', 
    name: 'Nike Airforce 1 - Low (Black)', 
    price: 299, 
    originalPrice: 350, 
    category: 'Footwear', 
    subcategory: 'Sneakers',
    images: [
      '/images/products/footwear/airforce_1.png',
      '/images/products/footwear/airforce_1.png',
      '/images/products/footwear/airforce_1.png',
    ],
    tags: ["sneakers", "black", "premium", "casual", "comfortable"],
    description: "The Nike Air Force 1 (AF1) is an iconic, durable sneaker designed by Bruce Kilgore in 1982, famously recognized for being the first basketball shoe to utilize Nike Air technology. Known for its thick midsole, chunky silhouette, and breathable leather upper with perforated toe boxes, the AF1 is a staple in street fashion, often featuring a white-on-white design, lace-up closures with a metal AF1 tab, and a rubber outsole with pivot circles for traction.",
    features: [
      "Premium leather and textile upper",
      "Cushioned midsole for comfort",
      "Stylish",
      "Breathable mesh lining",
      "Classic low-top"
    ],
    materials: ["Leather", "Fabric or mesh", "Polyurethane foam midsole "],
    sizes: ["39", "40", "41", "42", "43", "44", "45", "46"],
    colors: ["Black"],
    care: ["Clean with damp cloth", "Air dry only", "Use sneaker protector spray", "Store in dust bag"]
  }
];

// Helper function to get product by ID
export function getProductById(id: string): Product | undefined {
  return allProducts.find(product => product.id === id);
}

// Helper function to get products by category
export function getProductsByCategory(category: string): Product[] {
  return allProducts.filter(product => product.category.toLowerCase() === category.toLowerCase());
}
export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  image: string;
  description: string;
  specs: Record<string, string>;
  rating: number;
  reviews: number;
  wheelSize?: string; // e.g., "18x8.5 +35"
  tireSize?: string; // e.g., "225/40R18"
}

export const tires: Product[] = [
  // 18x8.5 +35 Fitment
  {
    id: "tire-18x8.5-1",
    name: "UltraGrip Performance+ 18\"",
    brand: "Goodyear",
    category: "All-Season",
    price: 189.99,
    image: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=400&h=400&fit=crop&q=80",
    description: "Premium all-season tire with enhanced wet traction and long tread life. Perfect for mild drop fitment.",
    wheelSize: "18x8.5 +35",
    tireSize: "225/40R18",
    specs: {
      "Wheel Size": "18x8.5 +35",
      "Tire Size": "225/40R18",
      "Load Index": "92W",
      "Speed Rating": "W (168 mph)",
      "Tread Depth": "10/32\"",
      "Warranty": "60,000 miles"
    },
    rating: 4.5,
    reviews: 1243
  },
  {
    id: "tire-18x8.5-2",
    name: "Turanza QuietTrack 18\"",
    brand: "Bridgestone",
    category: "Touring",
    price: 199.99,
    image: "https://images.unsplash.com/photo-1606577924006-27d39b132ae2?w=400&h=400&fit=crop&q=80",
    description: "Premium touring tire offering exceptional comfort and quiet ride. Ideal for daily driving.",
    wheelSize: "18x8.5 +35",
    tireSize: "225/40R18",
    specs: {
      "Wheel Size": "18x8.5 +35",
      "Tire Size": "225/40R18",
      "Load Index": "92W",
      "Speed Rating": "W (168 mph)",
      "Tread Depth": "10.5/32\"",
      "Warranty": "70,000 miles"
    },
    rating: 4.6,
    reviews: 756
  },
  {
    id: "tire-18x8.5-3",
    name: "Defender T+H 18\"",
    brand: "Michelin",
    category: "All-Season",
    price: 169.99,
    image: "https://images.unsplash.com/photo-1595147389795-37094173bfd8?w=400&h=400&fit=crop&q=80",
    description: "Long-lasting all-season tire with fuel efficiency technology. Excellent value and durability.",
    wheelSize: "18x8.5 +35",
    tireSize: "225/40R18",
    specs: {
      "Wheel Size": "18x8.5 +35",
      "Tire Size": "225/40R18",
      "Load Index": "92H",
      "Speed Rating": "H (130 mph)",
      "Tread Depth": "10/32\"",
      "Warranty": "80,000 miles"
    },
    rating: 4.6,
    reviews: 2134
  },

  // 18x9 +35/+12 Fitment
  {
    id: "tire-18x9-1",
    name: "Pilot Sport 4S 18\"",
    brand: "Michelin",
    category: "Performance",
    price: 249.99,
    image: "https://images.unsplash.com/photo-1611859266238-4b98091d9d9b?w=400&h=400&fit=crop&q=80",
    description: "Ultra-high performance tire for sports cars and enthusiasts. Exceptional grip and handling.",
    wheelSize: "18x9 +35",
    tireSize: "245/40R18",
    specs: {
      "Wheel Size": "18x9 +35",
      "Tire Size": "245/40R18",
      "Load Index": "97Y",
      "Speed Rating": "Y (186 mph)",
      "Tread Depth": "9/32\"",
      "Warranty": "30,000 miles"
    },
    rating: 4.8,
    reviews: 3421
  },
  {
    id: "tire-18x9-2",
    name: "Potenza S-04 Pole Position 18\"",
    brand: "Bridgestone",
    category: "Performance",
    price: 239.99,
    image: "https://images.unsplash.com/photo-1563428915920-e0d297d56b2e?w=400&h=400&fit=crop&q=80",
    description: "Track-ready performance tire with incredible dry grip. Perfect for spirited driving.",
    wheelSize: "18x9 +12",
    tireSize: "245/40R18",
    specs: {
      "Wheel Size": "18x9 +12",
      "Tire Size": "245/40R18",
      "Load Index": "97Y",
      "Speed Rating": "Y (186 mph)",
      "Tread Depth": "9/32\"",
      "Warranty": "25,000 miles"
    },
    rating: 4.7,
    reviews: 892
  },

  // 18x9.5 +22 Fitment (Aggressive)
  {
    id: "tire-18x9.5-1",
    name: "Direzza DZ102 18\"",
    brand: "Dunlop",
    category: "Performance",
    price: 229.99,
    image: "https://images.unsplash.com/photo-1609951651556-5334e2706168?w=400&h=400&fit=crop&q=80",
    description: "High-performance summer tire designed for aggressive fitments. Excellent cornering stability.",
    wheelSize: "18x9.5 +22",
    tireSize: "255/35R18",
    specs: {
      "Wheel Size": "18x9.5 +22",
      "Tire Size": "255/35R18",
      "Load Index": "94W",
      "Speed Rating": "W (168 mph)",
      "Tread Depth": "9/32\"",
      "Warranty": "35,000 miles"
    },
    rating: 4.5,
    reviews: 1567
  },
  {
    id: "tire-18x9.5-2",
    name: "Hankook Ventus V12 evo2 18\"",
    brand: "Hankook",
    category: "Performance",
    price: 199.99,
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop&q=80",
    description: "Max performance summer tire with responsive handling. Great value for aggressive setups.",
    wheelSize: "18x9.5 +22",
    tireSize: "255/35R18",
    specs: {
      "Wheel Size": "18x9.5 +22",
      "Tire Size": "255/35R18",
      "Load Index": "94Y",
      "Speed Rating": "Y (186 mph)",
      "Tread Depth": "9/32\"",
      "Warranty": "30,000 miles"
    },
    rating: 4.4,
    reviews: 2341
  },
  {
    id: "tire-18x9.5-3",
    name: "Azenis RT660 18\"",
    brand: "Falken",
    category: "Performance",
    price: 269.99,
    image: "https://images.unsplash.com/photo-1612367426461-3e85aaedff61?w=400&h=400&fit=crop&q=80",
    description: "Competition-level performance for street and track. DOT approved for autocross and time attack.",
    wheelSize: "18x9.5 +22",
    tireSize: "255/35R18",
    specs: {
      "Wheel Size": "18x9.5 +22",
      "Tire Size": "255/35R18",
      "Load Index": "94W",
      "Speed Rating": "W (168 mph)",
      "Tread Depth": "8/32\"",
      "Warranty": "N/A (Competition)"
    },
    rating: 4.9,
    reviews: 678
  },

  // 18x10.5 +12 Fitment (Bagged/Extreme)
  {
    id: "tire-18x10.5-1",
    name: "Nitto NT555 G2 18\"",
    brand: "Nitto",
    category: "Performance",
    price: 289.99,
    image: "https://images.unsplash.com/photo-1617886903355-9354bc609ce4?w=400&h=400&fit=crop&q=80",
    description: "Ultra-wide performance tire for extreme fitments. Perfect for bagged cars and show builds.",
    wheelSize: "18x10.5 +12",
    tireSize: "275/35R18",
    specs: {
      "Wheel Size": "18x10.5 +12",
      "Tire Size": "275/35R18",
      "Load Index": "99W",
      "Speed Rating": "W (168 mph)",
      "Tread Depth": "10/32\"",
      "Warranty": "40,000 miles"
    },
    rating: 4.6,
    reviews: 1234
  },
  {
    id: "tire-18x10.5-2",
    name: "Toyo Proxes R888R 18\"",
    brand: "Toyo",
    category: "Performance",
    price: 319.99,
    image: "https://images.unsplash.com/photo-1625047509168-a7026f36de04?w=400&h=400&fit=crop&q=80",
    description: "DOT competition tire for extreme performance. Track-focused with street legality.",
    wheelSize: "18x10.5 +12",
    tireSize: "275/35R18",
    specs: {
      "Wheel Size": "18x10.5 +12",
      "Tire Size": "275/35R18",
      "Load Index": "99W",
      "Speed Rating": "W (168 mph)",
      "Tread Depth": "7/32\"",
      "Warranty": "N/A (Competition)"
    },
    rating: 4.8,
    reviews: 445
  },

  // Winter Tires
  {
    id: "tire-winter-1",
    name: "Blizzak WS90 18\"",
    brand: "Bridgestone",
    category: "Winter",
    price: 179.99,
    image: "https://images.unsplash.com/photo-1589883661923-6476cb0ae9f2?w=400&h=400&fit=crop&q=80",
    description: "Advanced winter tire with superior ice and snow performance. Industry-leading winter traction.",
    wheelSize: "18x8.5 +35",
    tireSize: "225/40R18",
    specs: {
      "Wheel Size": "18x8.5 +35",
      "Tire Size": "225/40R18",
      "Load Index": "92H",
      "Speed Rating": "H (130 mph)",
      "Tread Depth": "12/32\"",
      "Warranty": "N/A (Winter tire)"
    },
    rating: 4.8,
    reviews: 1456
  },
  {
    id: "tire-winter-2",
    name: "X-Ice Snow 18\"",
    brand: "Michelin",
    category: "Winter",
    price: 195.99,
    image: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=400&h=400&fit=crop&q=80",
    description: "Premium winter tire with exceptional longevity. Confident handling in harsh winter conditions.",
    wheelSize: "18x8.5 +35",
    tireSize: "225/40R18",
    specs: {
      "Wheel Size": "18x8.5 +35",
      "Tire Size": "225/40R18",
      "Load Index": "92H",
      "Speed Rating": "H (130 mph)",
      "Tread Depth": "11/32\"",
      "Warranty": "N/A (Winter tire)"
    },
    rating: 4.7,
    reviews: 987
  },
];

export const electronics: Product[] = [
  {
    id: "headphones-1",
    name: "QuietComfort 45",
    brand: "Bose",
    category: "Headphones",
    price: 329.00,
    image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=400&h=400&fit=crop",
    description: "Premium noise-cancelling wireless headphones with exceptional sound quality",
    specs: {
      "Type": "Over-ear",
      "Battery Life": "24 hours",
      "Connectivity": "Bluetooth 5.1",
      "Weight": "240g"
    },
    rating: 4.7,
    reviews: 3421
  },
  {
    id: "laptop-1",
    name: "MacBook Air M2",
    brand: "Apple",
    category: "Laptops",
    price: 1199.00,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=400&fit=crop",
    description: "Powerful and efficient laptop with M2 chip and stunning Retina display",
    specs: {
      "Processor": "Apple M2",
      "RAM": "8GB",
      "Storage": "256GB SSD",
      "Display": "13.6\" Liquid Retina"
    },
    rating: 4.8,
    reviews: 5678
  }
];

export const allProducts: Product[] = [...tires, ...electronics];

export function searchProducts(query: string, category?: string): Product[] {
  const lowerQuery = query.toLowerCase();

  return allProducts.filter(product => {
    const matchesQuery =
      product.name.toLowerCase().includes(lowerQuery) ||
      product.brand.toLowerCase().includes(lowerQuery) ||
      product.description.toLowerCase().includes(lowerQuery) ||
      product.category.toLowerCase().includes(lowerQuery);

    const matchesCategory = !category || product.category.toLowerCase() === category.toLowerCase();

    return matchesQuery && matchesCategory;
  });
}

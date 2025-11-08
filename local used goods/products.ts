export interface Product {
  id: string;
  name: string;
  seller: string;
  category: string;
  price: number;
  originalPrice?: number;
  description: string;
  details: string;
  images: string[];
  sizes: {
    size: string;
    price: number;
  }[];
  inStock: boolean;
  rating: number;
  reviewCount: number;
  featured?: boolean;
  tags: string[];
}

import heroArt from "@/assets/hero-art.jpg";
import print1 from "@/assets/print-1.jpg";
import print2 from "@/assets/print-2.jpg";
import print3 from "@/assets/print-3.jpg";
import print4 from "@/assets/print-4.jpg";
import print5 from "@/assets/print-5.jpg";
import print6 from "@/assets/print-6.jpg";

export const products: Product[] = [
  {
    id: "1",
    name: "Vintage Leather Armchair",
    seller: "Sarah M.",
    category: "Furniture",
    price: 89,
    originalPrice: 120,
    description: "Beautiful vintage leather armchair in excellent condition. Perfect for any living room or study.",
    details: "Genuine leather with minor wear that adds character. Very comfortable and sturdy. Smoke-free home. Available for pickup in downtown area.",
    images: [heroArt, print3, print1],
    sizes: [
      { size: "As-is", price: 89 },
      { size: "With cushions", price: 149 },
      { size: "Full set", price: 249 }
    ],
    inStock: true,
    rating: 4.8,
    reviewCount: 24,
    featured: true,
    tags: ["vintage", "leather", "comfortable", "furniture"]
  },
  {
    id: "2",
    name: "iPhone 12 Pro",
    seller: "Mike T.",
    category: "Electronics",
    price: 95,
    description: "Unlocked iPhone 12 Pro in great condition. Includes charger and case.",
    details: "Battery health at 87%. No cracks or major scratches. Always kept in a case with screen protector. Comes with original box and accessories.",
    images: [print1, print4, heroArt],
    sizes: [
      { size: "64GB", price: 95 },
      { size: "128GB", price: 165 },
      { size: "256GB", price: 295 }
    ],
    inStock: true,
    rating: 4.6,
    reviewCount: 18,
    featured: true,
    tags: ["smartphone", "apple", "unlocked", "accessories"]
  },
  {
    id: "3",
    name: "Designer Jeans Collection",
    seller: "Emma L.",
    category: "Clothing",
    price: 75,
    description: "Bundle of 3 designer jeans in excellent condition. Levi's, Gap, and Zara brands.",
    details: "All size 8/29. Barely worn, no stains or tears. Perfect for someone building their wardrobe on a budget. All from a pet-free, smoke-free home.",
    images: [print2, print5, print6],
    sizes: [
      { size: "Size 6", price: 75 },
      { size: "Size 8", price: 125 },
      { size: "Size 10", price: 195 }
    ],
    inStock: true,
    rating: 4.9,
    reviewCount: 31,
    featured: true,
    tags: ["designer", "jeans", "bundle", "womens"]
  },
  {
    id: "4",
    name: "Gaming Setup Bundle",
    seller: "Alex K.",
    category: "Electronics",
    price: 110,
    description: "Complete gaming setup with mechanical keyboard, mouse, and headset.",
    details: "Barely used gaming peripherals from smoke-free home. RGB keyboard, wireless gaming mouse, and premium headset. Perfect for students or gaming enthusiasts.",
    images: [print3, heroArt, print1],
    sizes: [
      { size: "Basic Set", price: 110 },
      { size: "With extras", price: 180 },
      { size: "Full bundle", price: 320 }
    ],
    inStock: true,
    rating: 4.7,
    reviewCount: 15,
    tags: ["gaming", "computer", "peripherals", "rgb"]
  },
  {
    id: "5",
    name: "Textbook Collection",
    seller: "Jessica R.",
    category: "Books",
    price: 85,
    originalPrice: 110,
    description: "College textbooks for business and marketing courses in excellent condition.",
    details: "Barely used textbooks from completed business degree. No highlighting or damage. Perfect for current students looking to save money on expensive textbooks.",
    images: [print4, print2, print3],
    sizes: [
      { size: "3 books", price: 85 },
      { size: "5 books", price: 145 },
      { size: "Complete set", price: 225 }
    ],
    inStock: true,
    rating: 4.5,
    reviewCount: 22,
    tags: ["textbooks", "college", "business", "education"]
  },
  {
    id: "6",
    name: "Exercise Equipment Set",
    seller: "Mark D.",
    category: "Sports",
    price: 65,
    description: "Home workout equipment including dumbbells, resistance bands, and yoga mat.",
    details: "Lightly used fitness equipment from home gym. Perfect for anyone starting their fitness journey or upgrading their current setup.",
    images: [print5, print1, print4],
    sizes: [
      { size: "Basic set", price: 65 },
      { size: "Standard set", price: 105 },
      { size: "Complete gym", price: 155 }
    ],
    inStock: true,
    rating: 4.4,
    reviewCount: 28,
    featured: true,
    tags: ["fitness", "workout", "dumbbells", "exercise"]
  },
  {
    id: "7",
    name: "Kitchen Appliance Bundle",
    seller: "Lisa P.",
    category: "Home & Garden",
    price: 90,
    description: "Kitchen essentials including blender, toaster, and coffee maker in great condition.",
    details: "Moving sale - all appliances work perfectly and come from a clean, non-smoking home. Great starter set for new apartment or college dorm.",
    images: [print6, print4, print2],
    sizes: [
      { size: "3 appliances", price: 90 },
      { size: "5 appliances", price: 150 },
      { size: "Full bundle", price: 240 }
    ],
    inStock: true,
    rating: 4.8,
    reviewCount: 19,
    tags: ["kitchen", "appliances", "home", "cooking"]
  },
  {
    id: "8",
    name: "Outdoor Camping Gear",
    seller: "Tom W.",
    category: "Sports",
    price: 125,
    description: "Complete camping set with tent, sleeping bag, and portable stove for outdoor adventures.",
    details: "Used only a few times for weekend trips. Everything in excellent condition and ready for your next adventure. Perfect for beginners or experienced campers.",
    images: [print1, heroArt, print5],
    sizes: [
      { size: "2-person setup", price: 125 },
      { size: "4-person setup", price: 205 },
      { size: "Family bundle", price: 365 }
    ],
    inStock: true,
    rating: 4.6,
    reviewCount: 12,
    tags: ["camping", "outdoor", "adventure", "hiking"]
  }
];

export const categories = [
  "All",
  "Electronics",
  "Furniture", 
  "Clothing",
  "Books",
  "Sports",
  "Home & Garden"
];

export const priceRanges = [
  { label: "Under $50", min: 0, max: 49 },
  { label: "$50 - $99", min: 50, max: 99 },
  { label: "$100 - $199", min: 100, max: 199 },
  { label: "$200+", min: 200, max: 1000 }
];
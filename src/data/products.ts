export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  category: string;
  badge?: string;
  deal?: boolean;
}

export const categories = [
  "Electronics",
  "Fashion",
  "Home & Kitchen",
  "Books",
  "Beauty",
  "Sports",
  "Toys",
  "Automotive",
];

import phoneImg from "@/assets/phone.jpg";
import headphonesImg from "@/assets/headphones.jpg";
import jeansImg from "@/assets/jeans.jpg";
import mixerImg from "@/assets/mixer.jpg";
import smartwatchImg from "@/assets/smartwatch.jpg";
import shakerImg from "@/assets/shaker.jpg";
import hairoilImg from "@/assets/hairoil.jpg";
import paperImg from "@/assets/paper.jpg";

export const products: Product[] = [
  {
    id: "1",
    name: "Samsung Galaxy M34 5G (Midnight Blue, 6GB RAM, 128GB Storage)",
    price: 16999,
    originalPrice: 24999,
    rating: 4.3,
    reviews: 12453,
    image: phoneImg,
    category: "Electronics",
    badge: "Best Seller",
    deal: true,
  },
  {
    id: "2",
    name: "boAt Rockerz 450 Bluetooth On Ear Headphones",
    price: 1299,
    originalPrice: 2990,
    rating: 4.1,
    reviews: 98765,
    image: headphonesImg,
    category: "Electronics",
    deal: true,
  },
  {
    id: "3",
    name: "Levi's Men's Slim Fit Jeans",
    price: 1499,
    originalPrice: 2799,
    rating: 4.2,
    reviews: 5643,
    image: jeansImg,
    category: "Fashion",
  },
  {
    id: "4",
    name: "Prestige Iris Plus 750 Watt Mixer Grinder",
    price: 3199,
    originalPrice: 5995,
    rating: 4.4,
    reviews: 8934,
    image: mixerImg,
    category: "Home & Kitchen",
    badge: "Amazon's Choice",
  },
  {
    id: "5",
    name: "Fire-Boltt Phoenix Smart Watch",
    price: 1599,
    originalPrice: 6999,
    rating: 3.9,
    reviews: 23456,
    image: smartwatchImg,
    category: "Electronics",
    deal: true,
  },
  {
    id: "6",
    name: "Boldfit Gym Shaker Bottle 700ml",
    price: 199,
    originalPrice: 599,
    rating: 4.3,
    reviews: 4521,
    image: shakerImg,
    category: "Sports",
  },
  {
    id: "7",
    name: "Mamaearth Onion Hair Oil for Hair Growth",
    price: 449,
    originalPrice: 599,
    rating: 4.2,
    reviews: 67890,
    image: hairoilImg,
    category: "Beauty",
    badge: "Best Seller",
  },
  {
    id: "8",
    name: "Amazon Basics Multipurpose A4 Copy Printer Paper - 500 Sheets",
    price: 269,
    rating: 4.4,
    reviews: 12389,
    image: paperImg,
    category: "Books",
  },
];

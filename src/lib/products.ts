export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  brand: string;
  storage: string;
  color: string;
  description: string;
  features: string[];
}

export const products: Product[] = [
  {
    id: "1",
    name: "iPhone 15 Pro",
    price: 999,
    image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=400&fit=crop",
    brand: "Apple",
    storage: "128GB",
    color: "Natural Titanium",
    description: "The most advanced iPhone yet with titanium design and A17 Pro chip.",
    features: ["A17 Pro chip", "Pro camera system", "Titanium design", "USB-C"]
  },
  {
    id: "2",
    name: "Samsung Galaxy S24 Ultra",
    price: 1199,
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400&h=400&fit=crop",
    brand: "Samsung",
    storage: "256GB",
    color: "Titanium Black",
    description: "Ultimate productivity with S Pen and AI-powered features.",
    features: ["S Pen included", "200MP camera", "AI features", "5000mAh battery"]
  },
  {
    id: "3",
    name: "Google Pixel 8 Pro",
    price: 899,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=400&fit=crop",
    brand: "Google",
    storage: "128GB",
    color: "Bay Blue",
    description: "Pure Android experience with advanced AI photography.",
    features: ["Magic Eraser", "Pure Android", "AI photography", "7 years updates"]
  },
  {
    id: "4",
    name: "OnePlus 12",
    price: 799,
    image: "https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=400&h=400&fit=crop",
    brand: "OnePlus",
    storage: "256GB",
    color: "Flowy Emerald",
    description: "Fast charging and flagship performance at great value.",
    features: ["100W fast charging", "Snapdragon 8 Gen 3", "Hasselblad camera", "OxygenOS"]
  },
  {
    id: "5",
    name: "iPhone 15",
    price: 799,
    image: "https://images.unsplash.com/photo-1556656793-08538906a9f8?w=400&h=400&fit=crop",
    brand: "Apple",
    storage: "128GB",
    color: "Pink",
    description: "All-new design with Dynamic Island and USB-C.",
    features: ["Dynamic Island", "A16 Bionic", "48MP camera", "USB-C"]
  },
  {
    id: "6",
    name: "Samsung Galaxy S24",
    price: 799,
    image: "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=400&h=400&fit=crop",
    brand: "Samsung",
    storage: "128GB",
    color: "Marble Gray",
    description: "Compact flagship with Galaxy AI features.",
    features: ["Galaxy AI", "50MP camera", "Compact design", "One UI 6.1"]
  }
];
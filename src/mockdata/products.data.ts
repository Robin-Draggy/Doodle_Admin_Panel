export interface Product {
  _id: string;
  title: string;
  description: string;
  brand: string;
  category: string;
  price: number;
  discountPrice?: number;
  stock: number;
  soldCount: number;
  lowStockThreshold: number;
  status: "published" | "draft" | "out-of-stock";
  isFeatured: boolean;
  tags: string[];
  specifications: {
    key: string;
    value: string;
  }[];
  images: {
    url: string;
    public_id: string;
  }[];
  ratings: {
    average: number;
    count: number;
  };
  slug: string;
  sku: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export const sampleProducts: Product[] = [
  {
    "_id": "6a3fa4979d712db886d15aba",
    "title": "Xiaomi 14 Ultra",
    "description": "Xiaomi's latest flagship phone with advanced AI camera and exceptional performance.",
    "brand": "Xiaomi",
    "category": "Electronics",
    "price": 80000,
    "discountPrice": 70000,
    "stock": 300,
    "soldCount": 0,
    "lowStockThreshold": 5,
    "status": "published",
    "isFeatured": true,
    "tags": ["xiaomi", "android", "flagship", "smartphone"],
    "specifications": [
      { "key": "Display", "value": "6.7-inch OLED" },
      { "key": "Chip", "value": "Samsung bio" },
      { "key": "Storage", "value": "256GB" },
      { "key": "Battery", "value": "4700mAh" }
    ],
    "images": [
      { "url": "https://res.cloudinary.com/dbgy0486p/image/upload/v1782555799/doodle/products/vawlktm78h3el8hfihy7.webp", "public_id": "doodle/products/vawlktm78h3el8hfihy7" }
    ],
    "ratings": { "average": 4.8, "count": 124 },
    "slug": "xiaomi-14-ultra-ac17",
    "sku": "PRD-5AFEB37A",
    "createdAt": "2026-06-27T10:23:19.967Z",
    "updatedAt": "2026-06-28T21:57:59.691Z",
    "__v": 0
  },
  {
    "_id": "6a3fa4979d712db886d15abb",
    "title": "Samsung Galaxy S24 Ultra",
    "description": "Premium Android smartphone with S Pen and advanced camera system.",
    "brand": "Samsung",
    "category": "Electronics",
    "price": 120000,
    "discountPrice": 110000,
    "stock": 150,
    "soldCount": 45,
    "lowStockThreshold": 10,
    "status": "published",
    "isFeatured": true,
    "tags": ["samsung", "android", "flagship", "spen"],
    "specifications": [
      { "key": "Display", "value": "6.8-inch AMOLED" },
      { "key": "Chip", "value": "Snapdragon 8 Gen 3" },
      { "key": "Storage", "value": "512GB" },
      { "key": "Battery", "value": "5000mAh" }
    ],
    "images": [
      { "url": "https://res.cloudinary.com/dbgy0486p/image/upload/v1782555799/doodle/products/samsung-s24.webp", "public_id": "doodle/products/samsung-s24" }
    ],
    "ratings": { "average": 4.9, "count": 89 },
    "slug": "samsung-galaxy-s24-ultra",
    "sku": "PRD-5AFEB37B",
    "createdAt": "2026-06-27T10:23:19.967Z",
    "updatedAt": "2026-06-28T21:57:59.691Z",
    "__v": 0
  },
  {
    "_id": "6a3fa4979d712db886d15abc",
    "title": "Apple iPhone 15 Pro Max",
    "description": "Apple's most advanced iPhone with titanium design and A17 Pro chip.",
    "brand": "Apple",
    "category": "Electronics",
    "price": 140000,
    "discountPrice": 130000,
    "stock": 200,
    "soldCount": 78,
    "lowStockThreshold": 8,
    "status": "published",
    "isFeatured": true,
    "tags": ["apple", "ios", "flagship", "iphone"],
    "specifications": [
      { "key": "Display", "value": "6.7-inch OLED" },
      { "key": "Chip", "value": "A17 Pro" },
      { "key": "Storage", "value": "256GB" },
      { "key": "Battery", "value": "4422mAh" }
    ],
    "images": [
      { "url": "https://res.cloudinary.com/dbgy0486p/image/upload/v1782555799/doodle/products/iphone-15-pro.webp", "public_id": "doodle/products/iphone-15-pro" }
    ],
    "ratings": { "average": 4.9, "count": 156 },
    "slug": "apple-iphone-15-pro-max",
    "sku": "PRD-5AFEB37C",
    "createdAt": "2026-06-27T10:23:19.967Z",
    "updatedAt": "2026-06-28T21:57:59.691Z",
    "__v": 0
  },
  {
    "_id": "6a3fa4979d712db886d15abd",
    "title": "Sony WH-1000XM5 Headphones",
    "description": "Industry-leading noise cancellation headphones with exceptional sound quality.",
    "brand": "Sony",
    "category": "Audio",
    "price": 35000,
    "discountPrice": 32000,
    "stock": 80,
    "soldCount": 23,
    "lowStockThreshold": 5,
    "status": "published",
    "isFeatured": false,
    "tags": ["sony", "headphones", "audio", "wireless"],
    "specifications": [
      { "key": "Type", "value": "Over-ear" },
      { "key": "Connectivity", "value": "Bluetooth 5.2" },
      { "key": "Battery Life", "value": "30 hours" },
      { "key": "Noise Cancellation", "value": "Yes" }
    ],
    "images": [
      { "url": "https://res.cloudinary.com/dbgy0486p/image/upload/v1782555799/doodle/products/sony-wh1000xm5.webp", "public_id": "doodle/products/sony-wh1000xm5" }
    ],
    "ratings": { "average": 4.7, "count": 67 },
    "slug": "sony-wh-1000xm5-headphones",
    "sku": "PRD-5AFEB37D",
    "createdAt": "2026-06-27T10:23:19.967Z",
    "updatedAt": "2026-06-28T21:57:59.691Z",
    "__v": 0
  },
  {
    "_id": "6a3fa4979d712db886d15abe",
    "title": "MacBook Air M3",
    "description": "Ultra-thin and lightweight laptop with Apple's M3 chip and all-day battery life.",
    "brand": "Apple",
    "category": "Computers",
    "price": 95000,
    "discountPrice": 90000,
    "stock": 60,
    "soldCount": 12,
    "lowStockThreshold": 3,
    "status": "published",
    "isFeatured": true,
    "tags": ["apple", "laptop", "m3", "macbook"],
    "specifications": [
      { "key": "Processor", "value": "M3" },
      { "key": "RAM", "value": "8GB" },
      { "key": "Storage", "value": "256GB SSD" },
      { "key": "Display", "value": "13.6-inch" }
    ],
    "images": [
      { "url": "https://res.cloudinary.com/dbgy0486p/image/upload/v1782555799/doodle/products/macbook-air-m3.webp", "public_id": "doodle/products/macbook-air-m3" }
    ],
    "ratings": { "average": 4.8, "count": 45 },
    "slug": "macbook-air-m3",
    "sku": "PRD-5AFEB37E",
    "createdAt": "2026-06-27T10:23:19.967Z",
    "updatedAt": "2026-06-28T21:57:59.691Z",
    "__v": 0
  },
  {
    "_id": "6a3fa4979d712db886d15abf",
    "title": "Dell XPS 16",
    "description": "Powerful Windows laptop with stunning 4K display and Intel Core Ultra processor.",
    "brand": "Dell",
    "category": "Computers",
    "price": 85000,
    "discountPrice": 80000,
    "stock": 40,
    "soldCount": 8,
    "lowStockThreshold": 3,
    "status": "published",
    "isFeatured": false,
    "tags": ["dell", "laptop", "windows", "xps"],
    "specifications": [
      { "key": "Processor", "value": "Intel Core Ultra 7" },
      { "key": "RAM", "value": "16GB" },
      { "key": "Storage", "value": "512GB SSD" },
      { "key": "Display", "value": "16-inch 4K" }
    ],
    "images": [
      { "url": "https://res.cloudinary.com/dbgy0486p/image/upload/v1782555799/doodle/products/dell-xps-16.webp", "public_id": "doodle/products/dell-xps-16" }
    ],
    "ratings": { "average": 4.5, "count": 28 },
    "slug": "dell-xps-16",
    "sku": "PRD-5AFEB37F",
    "createdAt": "2026-06-27T10:23:19.967Z",
    "updatedAt": "2026-06-28T21:57:59.691Z",
    "__v": 0
  },
  {
    "_id": "6a3fa4979d712db886d15abg",
    "title": "Nike Air Max 270",
    "description": "Stylish and comfortable running shoes with visible air cushioning.",
    "brand": "Nike",
    "category": "Footwear",
    "price": 12000,
    "discountPrice": 10000,
    "stock": 120,
    "soldCount": 34,
    "lowStockThreshold": 10,
    "status": "published",
    "isFeatured": false,
    "tags": ["nike", "shoes", "running", "airmax"],
    "specifications": [
      { "key": "Type", "value": "Running" },
      { "key": "Material", "value": "Synthetic" },
      { "key": "Color", "value": "Black/White" },
      { "key": "Size Range", "value": "6-13" }
    ],
    "images": [
      { "url": "https://res.cloudinary.com/dbgy0486p/image/upload/v1782555799/doodle/products/nike-airmax-270.webp", "public_id": "doodle/products/nike-airmax-270" }
    ],
    "ratings": { "average": 4.6, "count": 89 },
    "slug": "nike-air-max-270",
    "sku": "PRD-5AFEB37G",
    "createdAt": "2026-06-27T10:23:19.967Z",
    "updatedAt": "2026-06-28T21:57:59.691Z",
    "__v": 0
  },
  {
    "_id": "6a3fa4979d712db886d15abh",
    "title": "Adidas Ultraboost Light",
    "description": "Energy-returning running shoes with responsive Boost foam technology.",
    "brand": "Adidas",
    "category": "Footwear",
    "price": 14000,
    "discountPrice": 12000,
    "stock": 90,
    "soldCount": 21,
    "lowStockThreshold": 8,
    "status": "published",
    "isFeatured": false,
    "tags": ["adidas", "shoes", "running", "ultraboost"],
    "specifications": [
      { "key": "Type", "value": "Running" },
      { "key": "Material", "value": "Mesh" },
      { "key": "Color", "value": "White" },
      { "key": "Size Range", "value": "6-12" }
    ],
    "images": [
      { "url": "https://res.cloudinary.com/dbgy0486p/image/upload/v1782555799/doodle/products/adidas-ultraboost.webp", "public_id": "doodle/products/adidas-ultraboost" }
    ],
    "ratings": { "average": 4.7, "count": 56 },
    "slug": "adidas-ultraboost-light",
    "sku": "PRD-5AFEB37H",
    "createdAt": "2026-06-27T10:23:19.967Z",
    "updatedAt": "2026-06-28T21:57:59.691Z",
    "__v": 0
  },
  {
    "_id": "6a3fa4979d712db886d15abi",
    "title": "LG 65-inch OLED TV",
    "description": "Premium OLED television with perfect blacks and AI-powered picture processing.",
    "brand": "LG",
    "category": "Televisions",
    "price": 180000,
    "discountPrice": 160000,
    "stock": 25,
    "soldCount": 5,
    "lowStockThreshold": 3,
    "status": "published",
    "isFeatured": true,
    "tags": ["lg", "tv", "oled", "4k"],
    "specifications": [
      { "key": "Size", "value": "65-inch" },
      { "key": "Resolution", "value": "4K" },
      { "key": "Panel Type", "value": "OLED" },
      { "key": "Refresh Rate", "value": "120Hz" }
    ],
    "images": [
      { "url": "https://res.cloudinary.com/dbgy0486p/image/upload/v1782555799/doodle/products/lg-oled-tv.webp", "public_id": "doodle/products/lg-oled-tv" }
    ],
    "ratings": { "average": 4.9, "count": 34 },
    "slug": "lg-65-inch-oled-tv",
    "sku": "PRD-5AFEB37I",
    "createdAt": "2026-06-27T10:23:19.967Z",
    "updatedAt": "2026-06-28T21:57:59.691Z",
    "__v": 0
  },
  {
    "_id": "6a3fa4979d712db886d15abj",
    "title": "Samsung QLED 4K TV",
    "description": "Brilliant 4K QLED TV with Quantum HDR and AI upscaling technology.",
    "brand": "Samsung",
    "category": "Televisions",
    "price": 95000,
    "discountPrice": 85000,
    "stock": 35,
    "soldCount": 7,
    "lowStockThreshold": 3,
    "status": "published",
    "isFeatured": false,
    "tags": ["samsung", "tv", "qled", "4k"],
    "specifications": [
      { "key": "Size", "value": "55-inch" },
      { "key": "Resolution", "value": "4K" },
      { "key": "Panel Type", "value": "QLED" },
      { "key": "Refresh Rate", "value": "120Hz" }
    ],
    "images": [
      { "url": "https://res.cloudinary.com/dbgy0486p/image/upload/v1782555799/doodle/products/samsung-qled-tv.webp", "public_id": "doodle/products/samsung-qled-tv" }
    ],
    "ratings": { "average": 4.7, "count": 42 },
    "slug": "samsung-qled-4k-tv",
    "sku": "PRD-5AFEB37J",
    "createdAt": "2026-06-27T10:23:19.967Z",
    "updatedAt": "2026-06-28T21:57:59.691Z",
    "__v": 0
  },
  {
    "_id": "6a3fa4979d712db886d15abk",
    "title": "Fitbit Versa 4",
    "description": "Advanced fitness tracker with GPS, heart rate monitoring, and stress management.",
    "brand": "Fitbit",
    "category": "Wearables",
    "price": 15000,
    "discountPrice": 13000,
    "stock": 100,
    "soldCount": 28,
    "lowStockThreshold": 6,
    "status": "published",
    "isFeatured": false,
    "tags": ["fitbit", "fitness", "wearable", "tracker"],
    "specifications": [
      { "key": "Display", "value": "1.58-inch AMOLED" },
      { "key": "Battery Life", "value": "6 days" },
      { "key": "Water Resistant", "value": "Yes" },
      { "key": "GPS", "value": "Built-in" }
    ],
    "images": [
      { "url": "https://res.cloudinary.com/dbgy0486p/image/upload/v1782555799/doodle/products/fitbit-versa-4.webp", "public_id": "doodle/products/fitbit-versa-4" }
    ],
    "ratings": { "average": 4.4, "count": 73 },
    "slug": "fitbit-versa-4",
    "sku": "PRD-5AFEB37K",
    "createdAt": "2026-06-27T10:23:19.967Z",
    "updatedAt": "2026-06-28T21:57:59.691Z",
    "__v": 0
  },
  {
    "_id": "6a3fa4979d712db886d15abl",
    "title": "Canon EOS R10",
    "description": "Compact and lightweight mirrorless camera with exceptional autofocus capabilities.",
    "brand": "Canon",
    "category": "Cameras",
    "price": 85000,
    "discountPrice": 80000,
    "stock": 30,
    "soldCount": 6,
    "lowStockThreshold": 3,
    "status": "published",
    "isFeatured": false,
    "tags": ["canon", "camera", "mirrorless", "photography"],
    "specifications": [
      { "key": "Resolution", "value": "24.2 MP" },
      { "key": "Sensor", "value": "APS-C" },
      { "key": "Video", "value": "4K" },
      { "key": "Connectivity", "value": "WiFi, Bluetooth" }
    ],
    "images": [
      { "url": "https://res.cloudinary.com/dbgy0486p/image/upload/v1782555799/doodle/products/canon-eos-r10.webp", "public_id": "doodle/products/canon-eos-r10" }
    ],
    "ratings": { "average": 4.6, "count": 34 },
    "slug": "canon-eos-r10",
    "sku": "PRD-5AFEB37L",
    "createdAt": "2026-06-27T10:23:19.967Z",
    "updatedAt": "2026-06-28T21:57:59.691Z",
    "__v": 0
  },
  {
    "_id": "6a3fa4979d712db886d15abm",
    "title": "Nikon Z5",
    "description": "Full-frame mirrorless camera with 24.3MP sensor and 4K video recording.",
    "brand": "Nikon",
    "category": "Cameras",
    "price": 95000,
    "discountPrice": 88000,
    "stock": 20,
    "soldCount": 4,
    "lowStockThreshold": 2,
    "status": "published",
    "isFeatured": false,
    "tags": ["nikon", "camera", "mirrorless", "full-frame"],
    "specifications": [
      { "key": "Resolution", "value": "24.3 MP" },
      { "key": "Sensor", "value": "Full-frame" },
      { "key": "Video", "value": "4K" },
      { "key": "Connectivity", "value": "WiFi, Bluetooth" }
    ],
    "images": [
      { "url": "https://res.cloudinary.com/dbgy0486p/image/upload/v1782555799/doodle/products/nikon-z5.webp", "public_id": "doodle/products/nikon-z5" }
    ],
    "ratings": { "average": 4.5, "count": 28 },
    "slug": "nikon-z5",
    "sku": "PRD-5AFEB37M",
    "createdAt": "2026-06-27T10:23:19.967Z",
    "updatedAt": "2026-06-28T21:57:59.691Z",
    "__v": 0
  },
  {
    "_id": "6a3fa4979d712db886d15abn",
    "title": "Dyson V15 Vacuum",
    "description": "Powerful cordless vacuum with laser illumination and advanced filtration system.",
    "brand": "Dyson",
    "category": "Appliances",
    "price": 65000,
    "discountPrice": 60000,
    "stock": 50,
    "soldCount": 15,
    "lowStockThreshold": 5,
    "status": "published",
    "isFeatured": false,
    "tags": ["dyson", "vacuum", "cordless", "appliance"],
    "specifications": [
      { "key": "Type", "value": "Cordless" },
      { "key": "Battery Life", "value": "60 mins" },
      { "key": "Capacity", "value": "0.5L" },
      { "key": "Weight", "value": "2.9kg" }
    ],
    "images": [
      { "url": "https://res.cloudinary.com/dbgy0486p/image/upload/v1782555799/doodle/products/dyson-v15.webp", "public_id": "doodle/products/dyson-v15" }
    ],
    "ratings": { "average": 4.8, "count": 67 },
    "slug": "dyson-v15-vacuum",
    "sku": "PRD-5AFEB37N",
    "createdAt": "2026-06-27T10:23:19.967Z",
    "updatedAt": "2026-06-28T21:57:59.691Z",
    "__v": 0
  },
  {
    "_id": "6a3fa4979d712db886d15abo",
    "title": "iRobot Roomba J7+",
    "description": "Smart robot vacuum with automatic dirt disposal and precision obstacle avoidance.",
    "brand": "iRobot",
    "category": "Appliances",
    "price": 45000,
    "discountPrice": 40000,
    "stock": 40,
    "soldCount": 12,
    "lowStockThreshold": 4,
    "status": "published",
    "isFeatured": false,
    "tags": ["irobot", "vacuum", "robot", "smart"],
    "specifications": [
      { "key": "Type", "value": "Robot" },
      { "key": "Battery Life", "value": "120 mins" },
      { "key": "Capacity", "value": "0.4L" },
      { "key": "Connectivity", "value": "WiFi" }
    ],
    "images": [
      { "url": "https://res.cloudinary.com/dbgy0486p/image/upload/v1782555799/doodle/products/roomba-j7.webp", "public_id": "doodle/products/roomba-j7" }
    ],
    "ratings": { "average": 4.3, "count": 89 },
    "slug": "irobot-roomba-j7-plus",
    "sku": "PRD-5AFEB37O",
    "createdAt": "2026-06-27T10:23:19.967Z",
    "updatedAt": "2026-06-28T21:57:59.691Z",
    "__v": 0
  },
  {
    "_id": "6a3fa4979d712db886d15abp",
    "title": "Bose QuietComfort Ultra",
    "description": "Premium noise cancelling headphones with immersive audio and comfortable design.",
    "brand": "Bose",
    "category": "Audio",
    "price": 38000,
    "discountPrice": 35000,
    "stock": 70,
    "soldCount": 19,
    "lowStockThreshold": 5,
    "status": "published",
    "isFeatured": false,
    "tags": ["bose", "headphones", "audio", "noise-cancelling"],
    "specifications": [
      { "key": "Type", "value": "Over-ear" },
      { "key": "Connectivity", "value": "Bluetooth 5.3" },
      { "key": "Battery Life", "value": "24 hours" },
      { "key": "Noise Cancellation", "value": "Yes" }
    ],
    "images": [
      { "url": "https://res.cloudinary.com/dbgy0486p/image/upload/v1782555799/doodle/products/bose-qc-ultra.webp", "public_id": "doodle/products/bose-qc-ultra" }
    ],
    "ratings": { "average": 4.9, "count": 56 },
    "slug": "bose-quietcomfort-ultra",
    "sku": "PRD-5AFEB37P",
    "createdAt": "2026-06-27T10:23:19.967Z",
    "updatedAt": "2026-06-28T21:57:59.691Z",
    "__v": 0
  },
  {
    "_id": "6a3fa4979d712db886d15abq",
    "title": "JBL Flip 6 Speaker",
    "description": "Portable waterproof Bluetooth speaker with powerful sound and rugged design.",
    "brand": "JBL",
    "category": "Audio",
    "price": 8500,
    "discountPrice": 7500,
    "stock": 150,
    "soldCount": 45,
    "lowStockThreshold": 10,
    "status": "published",
    "isFeatured": false,
    "tags": ["jbl", "speaker", "bluetooth", "waterproof"],
    "specifications": [
      { "key": "Type", "value": "Portable" },
      { "key": "Connectivity", "value": "Bluetooth 5.1" },
      { "key": "Battery Life", "value": "12 hours" },
      { "key": "Water Resistance", "value": "IP67" }
    ],
    "images": [
      { "url": "https://res.cloudinary.com/dbgy0486p/image/upload/v1782555799/doodle/products/jbl-flip-6.webp", "public_id": "doodle/products/jbl-flip-6" }
    ],
    "ratings": { "average": 4.6, "count": 112 },
    "slug": "jbl-flip-6-speaker",
    "sku": "PRD-5AFEB37Q",
    "createdAt": "2026-06-27T10:23:19.967Z",
    "updatedAt": "2026-06-28T21:57:59.691Z",
    "__v": 0
  },
  {
    "_id": "6a3fa4979d712db886d15abr",
    "title": "Apple Watch Ultra 2",
    "description": "Advanced smartwatch with precision GPS, diving capabilities, and fitness tracking.",
    "brand": "Apple",
    "category": "Wearables",
    "price": 90000,
    "discountPrice": 85000,
    "stock": 60,
    "soldCount": 18,
    "lowStockThreshold": 5,
    "status": "published",
    "isFeatured": true,
    "tags": ["apple", "watch", "wearable", "fitness"],
    "specifications": [
      { "key": "Display", "value": "2-inch OLED" },
      { "key": "Battery Life", "value": "36 hours" },
      { "key": "Water Resistant", "value": "100m" },
      { "key": "GPS", "value": "Precision" }
    ],
    "images": [
      { "url": "https://res.cloudinary.com/dbgy0486p/image/upload/v1782555799/doodle/products/apple-watch-ultra2.webp", "public_id": "doodle/products/apple-watch-ultra2" }
    ],
    "ratings": { "average": 4.8, "count": 67 },
    "slug": "apple-watch-ultra-2",
    "sku": "PRD-5AFEB37R",
    "createdAt": "2026-06-27T10:23:19.967Z",
    "updatedAt": "2026-06-28T21:57:59.691Z",
    "__v": 0
  },
  {
    "_id": "6a3fa4979d712db886d15abs",
    "title": "Samsung Galaxy Watch 6",
    "description": "Feature-packed smartwatch with advanced health monitoring and stylish design.",
    "brand": "Samsung",
    "category": "Wearables",
    "price": 40000,
    "discountPrice": 36000,
    "stock": 80,
    "soldCount": 25,
    "lowStockThreshold": 5,
    "status": "published",
    "isFeatured": false,
    "tags": ["samsung", "watch", "wearable", "health"],
    "specifications": [
      { "key": "Display", "value": "1.5-inch AMOLED" },
      { "key": "Battery Life", "value": "40 hours" },
      { "key": "Water Resistant", "value": "50m" },
      { "key": "GPS", "value": "Built-in" }
    ],
    "images": [
      { "url": "https://res.cloudinary.com/dbgy0486p/image/upload/v1782555799/doodle/products/samsung-watch6.webp", "public_id": "doodle/products/samsung-watch6" }
    ],
    "ratings": { "average": 4.5, "count": 78 },
    "slug": "samsung-galaxy-watch-6",
    "sku": "PRD-5AFEB37S",
    "createdAt": "2026-06-27T10:23:19.967Z",
    "updatedAt": "2026-06-28T21:57:59.691Z",
    "__v": 0
  },
  {
    "_id": "6a3fa4979d712db886d15abt",
    "title": "Levi's 501 Jeans",
    "description": "Classic denim jeans with iconic straight-leg fit and authentic styling.",
    "brand": "Levi's",
    "category": "Clothing",
    "price": 6000,
    "discountPrice": 5000,
    "stock": 200,
    "soldCount": 67,
    "lowStockThreshold": 15,
    "status": "published",
    "isFeatured": false,
    "tags": ["levis", "jeans", "denim", "clothing"],
    "specifications": [
      { "key": "Type", "value": "Straight-leg" },
      { "key": "Material", "value": "Cotton" },
      { "key": "Color", "value": "Blue" },
      { "key": "Size Range", "value": "28-38" }
    ],
    "images": [
      { "url": "https://res.cloudinary.com/dbgy0486p/image/upload/v1782555799/doodle/products/levis-501.webp", "public_id": "doodle/products/levis-501" }
    ],
    "ratings": { "average": 4.4, "count": 134 },
    "slug": "levis-501-jeans",
    "sku": "PRD-5AFEB37T",
    "createdAt": "2026-06-27T10:23:19.967Z",
    "updatedAt": "2026-06-28T21:57:59.691Z",
    "__v": 0
  },
  {
    "_id": "6a3fa4979d712db886d15abu",
    "title": "Jack Wolfskin Jacket",
    "description": "Waterproof and breathable outdoor jacket for all weather conditions.",
    "brand": "Jack Wolfskin",
    "category": "Clothing",
    "price": 15000,
    "discountPrice": 13000,
    "stock": 70,
    "soldCount": 14,
    "lowStockThreshold": 5,
    "status": "published",
    "isFeatured": false,
    "tags": ["jack-wolfskin", "jacket", "outdoor", "waterproof"],
    "specifications": [
      { "key": "Type", "value": "Outdoor" },
      { "key": "Material", "value": "Synthetic" },
      { "key": "Waterproof", "value": "Yes" },
      { "key": "Size Range", "value": "S-XXL" }
    ],
    "images": [
      { "url": "https://res.cloudinary.com/dbgy0486p/image/upload/v1782555799/doodle/products/jack-wolfskin-jacket.webp", "public_id": "doodle/products/jack-wolfskin-jacket" }
    ],
    "ratings": { "average": 4.3, "count": 45 },
    "slug": "jack-wolfskin-jacket",
    "sku": "PRD-5AFEB37U",
    "createdAt": "2026-06-27T10:23:19.967Z",
    "updatedAt": "2026-06-28T21:57:59.691Z",
    "__v": 0
  },
  {
    "_id": "6a3fa4979d712db886d15abv",
    "title": "Rolex Submariner",
    "description": "Iconic luxury diver's watch with ceramic bezel and self-winding movement.",
    "brand": "Rolex",
    "category": "Watches",
    "price": 850000,
    "discountPrice": 800000,
    "stock": 5,
    "soldCount": 0,
    "lowStockThreshold": 1,
    "status": "published",
    "isFeatured": true,
    "tags": ["rolex", "watch", "luxury", "diver"],
    "specifications": [
      { "key": "Type", "value": "Automatic" },
      { "key": "Material", "value": "Stainless Steel" },
      { "key": "Water Resistant", "value": "300m" },
      { "key": "Movement", "value": "Calibre 3235" }
    ],
    "images": [
      { "url": "https://res.cloudinary.com/dbgy0486p/image/upload/v1782555799/doodle/products/rolex-submariner.webp", "public_id": "doodle/products/rolex-submariner" }
    ],
    "ratings": { "average": 4.9, "count": 23 },
    "slug": "rolex-submariner",
    "sku": "PRD-5AFEB37V",
    "createdAt": "2026-06-27T10:23:19.967Z",
    "updatedAt": "2026-06-28T21:57:59.691Z",
    "__v": 0
  },
  {
    "_id": "6a3fa4979d712db886d15abw",
    "title": "Omega Speedmaster",
    "description": "Professional chronograph watch with legendary space heritage.",
    "brand": "Omega",
    "category": "Watches",
    "price": 450000,
    "discountPrice": 420000,
    "stock": 8,
    "soldCount": 2,
    "lowStockThreshold": 2,
    "status": "published",
    "isFeatured": true,
    "tags": ["omega", "watch", "luxury", "chronograph"],
    "specifications": [
      { "key": "Type", "value": "Automatic" },
      { "key": "Material", "value": "Stainless Steel" },
      { "key": "Water Resistant", "value": "50m" },
      { "key": "Movement", "value": "Calibre 3861" }
    ],
    "images": [
      { "url": "https://res.cloudinary.com/dbgy0486p/image/upload/v1782555799/doodle/products/omega-speedmaster.webp", "public_id": "doodle/products/omega-speedmaster" }
    ],
    "ratings": { "average": 4.8, "count": 34 },
    "slug": "omega-speedmaster",
    "sku": "PRD-5AFEB37W",
    "createdAt": "2026-06-27T10:23:19.967Z",
    "updatedAt": "2026-06-28T21:57:59.691Z",
    "__v": 0
  },
  {
    "_id": "6a3fa4979d712db886d15abx",
    "title": "KitchenAid Stand Mixer",
    "description": "Professional stand mixer with 10-speed control and durable construction.",
    "brand": "KitchenAid",
    "category": "Kitchen",
    "price": 35000,
    "discountPrice": 32000,
    "stock": 45,
    "soldCount": 8,
    "lowStockThreshold": 3,
    "status": "published",
    "isFeatured": false,
    "tags": ["kitchenaid", "mixer", "kitchen", "appliance"],
    "specifications": [
      { "key": "Power", "value": "325W" },
      { "key": "Capacity", "value": "4.8L" },
      { "key": "Color", "value": "Silver" },
      { "key": "Speed Settings", "value": "10" }
    ],
    "images": [
      { "url": "https://res.cloudinary.com/dbgy0486p/image/upload/v1782555799/doodle/products/kitchenaid-mixer.webp", "public_id": "doodle/products/kitchenaid-mixer" }
    ],
    "ratings": { "average": 4.7, "count": 56 },
    "slug": "kitchenaid-stand-mixer",
    "sku": "PRD-5AFEB37X",
    "createdAt": "2026-06-27T10:23:19.967Z",
    "updatedAt": "2026-06-28T21:57:59.691Z",
    "__v": 0
  },
  {
    "_id": "6a3fa4979d712db886d15aby",
    "title": "Breville Espresso Machine",
    "description": "Premium espresso machine with built-in grinder and precise temperature control.",
    "brand": "Breville",
    "category": "Kitchen",
    "price": 55000,
    "discountPrice": 50000,
    "stock": 25,
    "soldCount": 6,
    "lowStockThreshold": 3,
    "status": "published",
    "isFeatured": false,
    "tags": ["breville", "espresso", "coffee", "kitchen"],
    "specifications": [
      { "key": "Power", "value": "1600W" },
      { "key": "Capacity", "value": "2L" },
      { "key": "Pressure", "value": "15-bar" },
      { "key": "Color", "value": "Stainless Steel" }
    ],
    "images": [
      { "url": "https://res.cloudinary.com/dbgy0486p/image/upload/v1782555799/doodle/products/breville-espresso.webp", "public_id": "doodle/products/breville-espresso" }
    ],
    "ratings": { "average": 4.6, "count": 67 },
    "slug": "breville-espresso-machine",
    "sku": "PRD-5AFEB37Y",
    "createdAt": "2026-06-27T10:23:19.967Z",
    "updatedAt": "2026-06-28T21:57:59.691Z",
    "__v": 0
  },
  {
    "_id": "6a3fa4979d712db886d15abz",
    "title": "Nespresso Vertuo Machine",
    "description": "Coffee maker that brews both coffee and espresso with barcode technology.",
    "brand": "Nespresso",
    "category": "Kitchen",
    "price": 25000,
    "discountPrice": 22000,
    "stock": 60,
    "soldCount": 15,
    "lowStockThreshold": 5,
    "status": "published",
    "isFeatured": false,
    "tags": ["nespresso", "coffee", "kitchen", "pod"],
    "specifications": [
      { "key": "Power", "value": "1200W" },
      { "key": "Capacity", "value": "1.2L" },
      { "key": "Pressure", "value": "19-bar" },
      { "key": "Color", "value": "Black" }
    ],
    "images": [
      { "url": "https://res.cloudinary.com/dbgy0486p/image/upload/v1782555799/doodle/products/nespresso-vertuo.webp", "public_id": "doodle/products/nespresso-vertuo" }
    ],
    "ratings": { "average": 4.5, "count": 89 },
    "slug": "nespresso-vertuo-machine",
    "sku": "PRD-5AFEB37Z",
    "createdAt": "2026-06-27T10:23:19.967Z",
    "updatedAt": "2026-06-28T21:57:59.691Z",
    "__v": 0
  },
  {
    "_id": "6a3fa4979d712db886d15ac0",
    "title": "Philips Air Fryer",
    "description": "Healthy air fryer with Rapid Air technology and digital display.",
    "brand": "Philips",
    "category": "Kitchen",
    "price": 18000,
    "discountPrice": 16000,
    "stock": 100,
    "soldCount": 28,
    "lowStockThreshold": 8,
    "status": "published",
    "isFeatured": false,
    "tags": ["philips", "air-fryer", "kitchen", "health"],
    "specifications": [
      { "key": "Power", "value": "1500W" },
      { "key": "Capacity", "value": "4.1L" },
      { "key": "Color", "value": "Black" },
      { "key": "Digital Display", "value": "Yes" }
    ],
    "images": [
      { "url": "https://res.cloudinary.com/dbgy0486p/image/upload/v1782555799/doodle/products/philips-air-fryer.webp", "public_id": "doodle/products/philips-air-fryer" }
    ],
    "ratings": { "average": 4.4, "count": 112 },
    "slug": "philips-air-fryer",
    "sku": "PRD-5AFEB38A",
    "createdAt": "2026-06-27T10:23:19.967Z",
    "updatedAt": "2026-06-28T21:57:59.691Z",
    "__v": 0
  },
  {
    "_id": "6a3fa4979d712db886d15ac1",
    "title": "Samsung Galaxy Buds 3",
    "description": "Wireless earbuds with active noise cancellation and immersive sound.",
    "brand": "Samsung",
    "category": "Audio",
    "price": 18000,
    "discountPrice": 15000,
    "stock": 120,
    "soldCount": 34,
    "lowStockThreshold": 8,
    "status": "published",
    "isFeatured": false,
    "tags": ["samsung", "earbuds", "wireless", "audio"],
    "specifications": [
      { "key": "Type", "value": "In-ear" },
      { "key": "Connectivity", "value": "Bluetooth 5.3" },
      { "key": "Battery Life", "value": "8 hours" },
      { "key": "Noise Cancellation", "value": "Active" }
    ],
    "images": [
      { "url": "https://res.cloudinary.com/dbgy0486p/image/upload/v1782555799/doodle/products/samsung-buds3.webp", "public_id": "doodle/products/samsung-buds3" }
    ],
    "ratings": { "average": 4.6, "count": 78 },
    "slug": "samsung-galaxy-buds-3",
    "sku": "PRD-5AFEB38B",
    "createdAt": "2026-06-27T10:23:19.967Z",
    "updatedAt": "2026-06-28T21:57:59.691Z",
    "__v": 0
  },
  {
    "_id": "6a3fa4979d712db886d15ac2",
    "title": "GoPro Hero 12 Black",
    "description": "Action camera with 5.3K video stabilization and waterproof design.",
    "brand": "GoPro",
    "category": "Cameras",
    "price": 40000,
    "discountPrice": 37000,
    "stock": 45,
    "soldCount": 10,
    "lowStockThreshold": 3,
    "status": "published",
    "isFeatured": false,
    "tags": ["gopro", "action-camera", "video", "waterproof"],
    "specifications": [
      { "key": "Resolution", "value": "5.3K" },
      { "key": "Waterproof", "value": "Yes" },
      { "key": "Stabilization", "value": "HyperSmooth 6.0" },
      { "key": "Battery Life", "value": "90 mins" }
    ],
    "images": [
      { "url": "https://res.cloudinary.com/dbgy0486p/image/upload/v1782555799/doodle/products/gopro-hero12.webp", "public_id": "doodle/products/gopro-hero12" }
    ],
    "ratings": { "average": 4.7, "count": 45 },
    "slug": "gopro-hero-12-black",
    "sku": "PRD-5AFEB38C",
    "createdAt": "2026-06-27T10:23:19.967Z",
    "updatedAt": "2026-06-28T21:57:59.691Z",
    "__v": 0
  },
  {
    "_id": "6a3fa4979d712db886d15ac3",
    "title": "DJI Mini 4 Pro",
    "description": "Compact drone with 4K video and obstacle avoidance technology.",
    "brand": "DJI",
    "category": "Drones",
    "price": 70000,
    "discountPrice": 65000,
    "stock": 20,
    "soldCount": 4,
    "lowStockThreshold": 2,
    "status": "published",
    "isFeatured": true,
    "tags": ["dji", "drone", "4k", "mini"],
    "specifications": [
      { "key": "Resolution", "value": "4K" },
      { "key": "Flight Time", "value": "34 minutes" },
      { "key": "Weight", "value": "249g" },
      { "key": "Obstacle Avoidance", "value": "Yes" }
    ],
    "images": [
      { "url": "https://res.cloudinary.com/dbgy0486p/image/upload/v1782555799/doodle/products/dji-mini4.webp", "public_id": "doodle/products/dji-mini4" }
    ],
    "ratings": { "average": 4.9, "count": 34 },
    "slug": "dji-mini-4-pro",
    "sku": "PRD-5AFEB38D",
    "createdAt": "2026-06-27T10:23:19.967Z",
    "updatedAt": "2026-06-28T21:57:59.691Z",
    "__v": 0
  },
  {
    "_id": "6a3fa4979d712db886d15ac4",
    "title": "Hydro Flask Water Bottle",
    "description": "Insulated water bottle that keeps drinks cold for 24 hours or hot for 12 hours.",
    "brand": "Hydro Flask",
    "category": "Accessories",
    "price": 2500,
    "discountPrice": 2200,
    "stock": 300,
    "soldCount": 89,
    "lowStockThreshold": 20,
    "status": "published",
    "isFeatured": false,
    "tags": ["hydro-flask", "bottle", "insulated", "accessory"],
    "specifications": [
      { "key": "Type", "value": "Water Bottle" },
      { "key": "Material", "value": "Stainless Steel" },
      { "key": "Capacity", "value": "1L" },
      { "key": "Insulated", "value": "Yes" }
    ],
    "images": [
      { "url": "https://res.cloudinary.com/dbgy0486p/image/upload/v1782555799/doodle/products/hydro-flask.webp", "public_id": "doodle/products/hydro-flask" }
    ],
    "ratings": { "average": 4.5, "count": 156 },
    "slug": "hydro-flask-water-bottle",
    "sku": "PRD-5AFEB38E",
    "createdAt": "2026-06-27T10:23:19.967Z",
    "updatedAt": "2026-06-28T21:57:59.691Z",
    "__v": 0
  }
];
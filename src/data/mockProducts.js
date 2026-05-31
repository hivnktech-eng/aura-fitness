// Default premium catalog data
export const defaultProducts = [
  {
    id: "prod-1",
    name: "AURA Seamless Precision Tee",
    category: "apparel",
    gender: "men",
    price: 2499,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=800&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Engineered with ultra-lightweight, sweat-wicking knit fabric, the AURA Seamless Precision Tee offers zero distractions for corporate elites and high-intensity athletes. Flatlock seams prevent chafing, while targeted ventilation panels keep you cool in high-heat zones.",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Onyx Black", value: "#000000" },
      { name: "Chalk White", value: "#F5F5F5" },
      { name: "Slate Grey", value: "#4A4A4A" }
    ],
    specs: [
      "100% Recycled Polyester",
      "Anti-odor silver ion technology",
      "Reflective AURA branding on chest",
      "Breathable mesh panels under arms"
    ],
    reviews: [
      { id: "rev-1", user: "Vikram Malhotra", rating: 5, comment: "Superb fit! The material feels premium and stays completely dry even during long runs.", date: "2026-05-10" },
      { id: "rev-2", user: "Rohan Sen", rating: 4, comment: "Great lightweight top. Wish the branding was slightly darker, but looks very sleek.", date: "2026-05-18" }
    ],
    featured: true,
    inStock: true
  },
  {
    id: "prod-2",
    name: "AURA AeroAdapt Compression Tights",
    category: "apparel",
    gender: "women",
    price: 3499,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1539185441755-769473a23570?q=80&w=800&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1539185441755-769473a23570?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1506152983158-b4a74a01c721?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Designed for high-impact training, the AeroAdapt Tights deliver targeted muscle support with an ultra-soft second-skin feel. A high-rise waistband keeps you secure during squats, while a hidden card pocket offers hands-free efficiency.",
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Onyx Black", value: "#000000" },
      { name: "Slate Grey", value: "#4A4A4A" }
    ],
    specs: [
      "78% Nylon, 22% Spandex blend",
      "Squat-proof thick premium weave",
      "Internal waistband credit card pocket",
      "Signature moisture-wicking finish"
    ],
    reviews: [
      { id: "rev-3", user: "Ananya Iyer", rating: 5, comment: "Hands down the best squat-proof tights I own. Worth every rupee.", date: "2026-05-15" }
    ],
    featured: true,
    inStock: true
  },
  {
    id: "prod-3",
    name: "AURA Hydro-Shield Duffle Bag",
    category: "gear",
    gender: "unisex",
    price: 4999,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=800&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=800&auto=format&fit=crop"
    ],
    description: "The ultimate corporate-to-gym crossover bag. Featuring structured TPU-coated waterproof shell, a dedicated ventilated shoe compartment, padded 16\" laptop sleeve, and versatile backpack-shoulder conversion straps.",
    sizes: ["One Size"],
    colors: [
      { name: "Matte Black", value: "#111111" }
    ],
    specs: [
      "Waterproof TPU-coated ripstop fabric",
      "Dedicated shoe compartment with breathers",
      "16\" padded laptop compartment",
      "Capacity: 42 Litres"
    ],
    reviews: [
      { id: "rev-4", user: "Kabir Mehta", rating: 5, comment: "I carry my work laptop and gym clothes in it daily. Elegant design fits right in corporate boardrooms.", date: "2026-05-20" }
    ],
    featured: true,
    inStock: true
  },
  {
    id: "prod-4",
    name: "AURA Pinnacle Elite Runner Jacket",
    category: "apparel",
    gender: "men",
    price: 5999,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?q=80&w=800&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Ultralight, windproof and water-repellent, the Pinnacle Elite Runner Jacket is built for cold dawn runs and unpredictable weather. Features zippered pockets, adjustable drop-tail hem, and 360-degree reflectivity.",
    sizes: ["M", "L", "XL"],
    colors: [
      { name: "Onyx Black", value: "#000000" },
      { name: "Chalk White", value: "#F5F5F5" }
    ],
    specs: [
      "100% windproof shell with DWR coating",
      "Ventilated back yoke for thermoregulation",
      "Elastic packable wristbands",
      "Reflective striping down the spine"
    ],
    reviews: [],
    featured: false,
    inStock: true
  },
  {
    id: "prod-5",
    name: "AURA HydroMax Matte Bottle",
    category: "accessories",
    gender: "unisex",
    price: 1999,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?q=80&w=800&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1602143407151-7111542de6e8?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Double-walled vacuum insulated bottle in a sleek matte finish. Keeps liquids icy cold for up to 24 hours or piping hot for 12 hours. Sweat-free exterior with a leak-proof magnetic cap.",
    sizes: ["750ml", "1000ml"],
    colors: [
      { name: "Carbon Black", value: "#000000" },
      { name: "Frost White", value: "#FFFFFF" }
    ],
    specs: [
      "Premium 18/8 food-grade stainless steel",
      "BPA-free and toxin-free",
      "Double-walled vacuum insulation",
      "Durable powder-coated matte exterior"
    ],
    reviews: [
      { id: "rev-5", user: "Meera Nair", rating: 4, comment: "Keeps ice solid all day. Love the matte feel in the hand.", date: "2026-05-22" }
    ],
    featured: false,
    inStock: true
  },
  {
    id: "prod-6",
    name: "AURA Swift Run Sports Bra",
    category: "apparel",
    gender: "women",
    price: 2199,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=800&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=800&auto=format&fit=crop"
    ],
    description: "High-support sports bra designed specifically for runners and high-impact training. Features molded cups, wide padded shoulder straps, and a secure hook-and-eye back closure.",
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Onyx Black", value: "#000000" },
      { name: "Chalk White", value: "#F5F5F5" }
    ],
    specs: [
      "Encapsulated cups for maximum bounce control",
      "Mesh overlay for breathability",
      "Adjustable back straps for custom fit",
      "Premium moisture-wicking fabric"
    ],
    reviews: [],
    featured: true,
    inStock: true
  }
];

export const defaultOrders = [
  {
    id: "ORD-9482",
    customerName: "Vikram Malhotra",
    customerEmail: "vikram@corporatelife.com",
    date: "2026-05-26",
    status: "Shipped",
    trackingNo: "TRK-AURA-829103",
    items: [
      { id: "prod-1", name: "AURA Seamless Precision Tee", price: 2499, quantity: 1, size: "L", color: "Onyx Black" }
    ],
    total: 2499,
    shippingAddress: "9th Floor, Tech Park, Sector 62, Noida, UP, 201301",
    paymentMethod: "UPI (GPay)",
    phone: "+91 98765 43210"
  },
  {
    id: "ORD-9281",
    customerName: "Ananya Iyer",
    customerEmail: "ananya.iyer@gmail.com",
    date: "2026-05-27",
    status: "Processing",
    trackingNo: "TRK-AURA-120894",
    items: [
      { id: "prod-2", name: "AURA AeroAdapt Compression Tights", price: 3499, quantity: 1, size: "S", color: "Slate Grey" },
      { id: "prod-5", name: "AURA HydroMax Matte Bottle", price: 1999, quantity: 1, size: "750ml", color: "Carbon Black" }
    ],
    total: 5498,
    shippingAddress: "Flat 402, Oakwood Apartments, Jayanagar, Bengaluru, 560011",
    paymentMethod: "Credit Card",
    phone: "+91 99000 88776"
  }
];

export const defaultCustomers = [
  { id: "cust-1", name: "Vikram Malhotra", email: "vikram@corporatelife.com", ordersCount: 1, totalSpent: 2499, phone: "+91 98765 43210" },
  { id: "cust-2", name: "Ananya Iyer", email: "ananya.iyer@gmail.com", ordersCount: 1, totalSpent: 5498, phone: "+91 99000 88776" },
  { id: "cust-3", name: "Rohan Sen", email: "rohan.sen@hotmail.com", ordersCount: 0, totalSpent: 0, phone: "+91 98300 12345" }
];

// LocalStorage helpers to simulate database operations
export const getStoredProducts = () => {
  const data = localStorage.getItem("aura_products");
  if (!data) {
    localStorage.setItem("aura_products", JSON.stringify(defaultProducts));
    return defaultProducts;
  }
  return JSON.parse(data);
};

export const saveStoredProducts = (products) => {
  localStorage.setItem("aura_products", JSON.stringify(products));
};

export const getStoredOrders = () => {
  const data = localStorage.getItem("aura_orders");
  if (!data) {
    localStorage.setItem("aura_orders", JSON.stringify(defaultOrders));
    return defaultOrders;
  }
  return JSON.parse(data);
};

export const saveStoredOrders = (orders) => {
  localStorage.setItem("aura_orders", JSON.stringify(orders));
};

export const getStoredCustomers = () => {
  const data = localStorage.getItem("aura_customers");
  if (!data) {
    localStorage.setItem("aura_customers", JSON.stringify(defaultCustomers));
    return defaultCustomers;
  }
  return JSON.parse(data);
};

export const saveStoredCustomers = (customers) => {
  localStorage.setItem("aura_customers", JSON.stringify(customers));
};

export const getStoredCurrentUser = () => {
  const user = localStorage.getItem("aura_current_user");
  return user ? JSON.parse(user) : null;
};

export const saveStoredCurrentUser = (user) => {
  if (user) {
    localStorage.setItem("aura_current_user", JSON.stringify(user));
  } else {
    localStorage.removeItem("aura_current_user");
  }
};

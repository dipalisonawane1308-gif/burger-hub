// Complete BurgerHub Data Model & Preset Catalog

export const STORES = [
  {
    id: 'baner',
    name: 'Burger Hub — Baner',
    area: 'Baner High Street',
    distance: '0.8 KM',
    address: 'Shop 104, Westend Galleria, Baner Road, Pune',
    phone: '+91 98230 11223',
    isOpen: true,
    timing: 'Open Now • 11:00 AM - 11:30 PM',
    tables: ['T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'T8', 'T9', 'T10', 'T11', 'T12', 'T13', 'T14', 'T15', 'T16']
  },
  {
    id: 'aundh',
    name: 'Burger Hub — Aundh',
    area: 'DP Road',
    distance: '2.4 KM',
    address: 'Bungalow 4, Harmony Complex, DP Road, Aundh, Pune',
    phone: '+91 98230 44556',
    isOpen: true,
    timing: 'Open Now • 11:00 AM - 11:00 PM',
    tables: ['T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'T8']
  },
  {
    id: 'kothrud',
    name: 'Burger Hub — Kothrud',
    area: 'Paud Road',
    distance: '4.1 KM',
    address: 'City Pride Square, Paud Road, Kothrud, Pune',
    phone: '+91 98230 77889',
    isOpen: true,
    timing: 'Open Now • 11:00 AM - 11:00 PM',
    tables: ['T1', 'T2', 'T3', 'T4', 'T5']
  },
  {
    id: 'hinjewadi',
    name: 'Burger Hub — Hinjewadi',
    area: 'Phase 1 IT Park',
    distance: '6.2 KM',
    address: 'Techzone Plaza, Hinjewadi Phase 1, Pune',
    phone: '+91 98230 99001',
    isOpen: true,
    timing: 'Open Now • 11:00 AM - 11:00 PM',
    tables: ['T1', 'T2', 'T3', 'T4', 'T5', 'T6']
  },
  {
    id: 'viman-nagar',
    name: 'Burger Hub — Viman Nagar',
    area: 'Phoenix Mall Road',
    distance: '8.5 KM',
    address: 'Row House 3, Clover Park, Viman Nagar, Pune',
    phone: '+91 98230 33445',
    isOpen: true,
    timing: 'Open Now • 11:00 AM - Midnight',
    tables: ['T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'T8', 'T9', 'T10']
  }
];

export const CATEGORIES = [
  { id: 'all', name: 'All', icon: '✨' },
  { id: 'classic', name: 'Classic Burgers', icon: '🍔' },
  { id: 'chicken', name: 'Chicken Burgers', icon: '🍗' },
  { id: 'veg', name: 'Veg Burgers', icon: '🥬' },
  { id: 'cheese', name: 'Cheese Burgers', icon: '🧀' },
  { id: 'spicy', name: 'Spicy Burgers', icon: '🌶️' },
  { id: 'premium', name: 'Premium Burgers', icon: '👑' },
  { id: 'combos', name: 'Combos', icon: '🎁' },
  { id: 'fries', name: 'Fries', icon: '🍟' },
  { id: 'sides', name: 'Sides', icon: '🧅' },
  { id: 'drinks', name: 'Drinks', icon: '🥤' },
  { id: 'desserts', name: 'Desserts', icon: '🍰' }
];

export const MENU_PRODUCTS = [
  // 1. Classic Cheese Burger
  {
    id: 'classic-cheese',
    name: 'Classic Cheese Burger',
    category: 'cheese',
    price: 249,
    originalPrice: 289,
    rating: 4.8,
    reviews: 342,
    badge: 'BESTSELLER',
    badgeType: 'bestseller',
    image: '/images/burger.jpg',
    description: 'Crispy patty, fresh lettuce, tomato, cheese, and signature sauce on a toasted bun.',
    veg: true,
    spicy: false,
    ingredients: ['Crispy patty', 'Fresh lettuce', 'Tomato', 'Cheese', 'Signature sauce'],
    defaultOptions: {
      size: 'Regular',
      bun: 'Classic Bun',
      patty: 'Veg Patty',
      pattyQty: 'Single',
      cheese: 'Classic Cheese',
      toppings: ['Lettuce', 'Tomato'],
      removedIngredients: [],
      sauce: 'Signature',
      sauceQty: 'Regular',
      spiceLevel: 'Medium'
    }
  },
  // 2. Chicken Crunch Burger
  {
    id: 'chicken-crunch',
    name: 'Chicken Crunch Burger',
    category: 'chicken',
    price: 299,
    originalPrice: 349,
    rating: 4.8,
    reviews: 412,
    badge: 'SPICY',
    badgeType: 'spicy',
    image: 'https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?auto=format&fit=crop&w=800&q=80',
    description: 'Crispy golden buttermilk fried chicken, sharp cheddar, crunchy jalapeños, and creamy chipotle aioli.',
    veg: false,
    spicy: true,
    ingredients: ['Crispy chicken', 'Cheddar cheese', 'Jalapeno', 'Chipotle sauce', 'Lettuce'],
    defaultOptions: {
      size: 'Regular',
      bun: 'Sesame Bun',
      patty: 'Crispy Chicken',
      pattyQty: 'Single',
      cheese: 'Cheddar',
      toppings: ['Lettuce', 'Jalapeno'],
      removedIngredients: [],
      sauce: 'Spicy Chipotle',
      sauceQty: 'Regular',
      spiceLevel: 'Spicy'
    }
  },
  // 3. Double Cheese Burger
  {
    id: 'double-cheese',
    name: 'Double Cheese Smash Burger',
    category: 'cheese',
    price: 349,
    originalPrice: 399,
    rating: 4.9,
    reviews: 512,
    badge: 'PREMIUM',
    badgeType: 'premium',
    image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=800&q=80',
    description: 'Two sizzling smashed patties, double aged cheddar melt, crispy caramelized onions, and smoky BBQ drizzle.',
    veg: false,
    spicy: false,
    ingredients: ['Two patties', 'Double cheese', 'Crispy onions', 'Smoky BBQ sauce'],
    defaultOptions: {
      size: 'Double',
      bun: 'Brioche Bun',
      patty: 'Grilled Chicken',
      pattyQty: 'Double',
      cheese: 'Double Cheese',
      toppings: ['Lettuce', 'Tomato'],
      removedIngredients: [],
      sauce: 'BBQ',
      sauceQty: 'Regular',
      spiceLevel: 'Medium'
    }
  },
  // 4. Paneer Royal Melt Burger
  {
    id: 'paneer-royal',
    name: 'Paneer Royal Melt',
    category: 'veg',
    price: 269,
    originalPrice: 310,
    rating: 4.7,
    reviews: 195,
    badge: 'VEG',
    badgeType: 'veg',
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80',
    description: 'Thick marinated tandoori spiced cottage cheese steak grilled to perfection, mint mayo, and double cheese melt.',
    veg: true,
    spicy: false,
    ingredients: ['Paneer patty', 'Classic cheese', 'Onion', 'Mint mayo', 'Lettuce'],
    defaultOptions: {
      size: 'Regular',
      bun: 'Classic Bun',
      patty: 'Paneer Patty',
      pattyQty: 'Single',
      cheese: 'Classic Cheese',
      toppings: ['Lettuce', 'Onion'],
      removedIngredients: [],
      sauce: 'Mayo',
      sauceQty: 'Regular',
      spiceLevel: 'Medium'
    }
  },
  // 5. Ghost Pepper Inferno Burger
  {
    id: 'ghost-pepper',
    name: 'Ghost Pepper Inferno',
    category: 'spicy',
    price: 299,
    originalPrice: 349,
    rating: 4.6,
    reviews: 160,
    badge: 'EXTRA SPICY',
    badgeType: 'spicy',
    image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=800&q=80',
    description: 'Extremely spicy smoked patty slathered in ghost pepper peri-peri sauce, fire roasted jalapeños, and pepper jack cheese.',
    veg: false,
    spicy: true,
    ingredients: ['Spicy patty', 'Ghost pepper sauce', 'Jalapeno', 'Cheese', 'Crispy onion'],
    defaultOptions: {
      size: 'Regular',
      bun: 'Sesame Bun',
      patty: 'Crispy Chicken',
      pattyQty: 'Single',
      cheese: 'Cheddar',
      toppings: ['Jalapeno', 'Lettuce'],
      removedIngredients: [],
      sauce: 'Peri Peri',
      sauceQty: 'Extra',
      spiceLevel: 'Extra Spicy'
    }
  },
  // 6. Truffle & Bacon Royale
  {
    id: 'truffle-bacon',
    name: 'Truffle & Bacon Royale',
    category: 'premium',
    price: 449,
    originalPrice: 499,
    rating: 4.9,
    reviews: 220,
    badge: 'PREMIUM',
    badgeType: 'premium',
    image: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=800&q=80',
    description: 'Artisanal brioche bun, double premium grilled patties, crispy bacon strips, sautéed garlic butter mushrooms, and black truffle fondue.',
    veg: false,
    spicy: false,
    ingredients: ['Brioche bun', 'Premium patty', 'Bacon', 'Sautéed mushrooms', 'Truffle cheese'],
    defaultOptions: {
      size: 'Double',
      bun: 'Brioche Bun',
      patty: 'Premium Chicken',
      pattyQty: 'Double',
      cheese: 'Double Cheese',
      toppings: ['Mushroom', 'Lettuce'],
      removedIngredients: [],
      sauce: 'Signature',
      sauceQty: 'Regular',
      spiceLevel: 'Mild'
    }
  },
  // 7. Burger Combo (Section 22)
  {
    id: 'burger-combo',
    name: 'Classic Burger Combo',
    category: 'combos',
    price: 349,
    originalPrice: 418,
    rating: 4.9,
    reviews: 450,
    badge: 'SAVE ₹69',
    badgeType: 'bestseller',
    image: 'https://images.unsplash.com/photo-1619881589947-8a623a8e945c?auto=format&fit=crop&w=800&q=80',
    description: 'Classic Burger + Regular Golden Fries + Chilled Cold Drink. Save ₹69 on this timeless crowd favorite!',
    isCombo: true,
    veg: true,
    comboDetails: {
      burger: 'Classic Cheese Burger',
      side: 'Regular Fries',
      drink: 'Coke'
    }
  },
  // 8. Family Burger Box (Section 24)
  {
    id: 'family-burger-box',
    name: 'Family Burger Box Feast',
    category: 'combos',
    price: 1499,
    originalPrice: 1850,
    rating: 4.9,
    reviews: 210,
    badge: 'FEEDS 4-5',
    badgeType: 'premium',
    image: 'https://images.unsplash.com/photo-1561758033-d89a9ad46330?auto=format&fit=crop&w=800&q=80',
    description: '4 Burgers + 2 Large Fries + 4 Drinks + 8 Nuggets + Dip Platter. Perfect feast for friends & family!',
    isCombo: true,
    veg: false,
    comboDetails: {
      burger: '4 Custom Burgers',
      side: '2 Large Fries + 8 Nuggets',
      drink: '4 Chilled Drinks'
    }
  },
  // 9. Regular Fries (Section 19)
  {
    id: 'regular-fries',
    name: 'Regular Golden Fries',
    category: 'fries',
    price: 99,
    rating: 4.7,
    reviews: 290,
    badge: 'POPULAR',
    badgeType: 'veg',
    image: 'https://images.unsplash.com/photo-1576107232684-1279f3908594?auto=format&fit=crop&w=800&q=80',
    description: 'Golden, crispy, skin-on potatoes seasoned with sea salt.',
    veg: true
  },
  // 10. Peri Peri Fries (Section 19)
  {
    id: 'peri-peri-fries',
    name: 'Peri Peri Seasoned Fries',
    category: 'fries',
    price: 129,
    rating: 4.9,
    reviews: 580,
    badge: 'SPICY',
    badgeType: 'spicy',
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=80',
    description: 'Crunchy fries tossed in hot and tangy African bird’s eye chili peri peri seasoning.',
    veg: true,
    spicy: true
  },
  // 11. Cheese Fries (Section 19)
  {
    id: 'cheese-fries',
    name: 'Loaded Cheese Fries',
    category: 'fries',
    price: 159,
    rating: 4.8,
    reviews: 320,
    badge: 'CHEESY',
    badgeType: 'bestseller',
    image: 'https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=800&q=80',
    description: 'Fries smothered in warm liquid cheddar cheese sauce, jalapeño slices and scallions.',
    veg: true
  },
  // 12. Onion Rings (Section 19)
  {
    id: 'onion-rings',
    name: 'Crispy Onion Rings',
    category: 'sides',
    price: 149,
    rating: 4.6,
    reviews: 180,
    image: 'https://images.unsplash.com/photo-1639024471285-0afc8236a287?auto=format&fit=crop&w=800&q=80',
    description: 'Thick-cut fresh sweet onions drenched in crispy seasoned batter. Served with dip.',
    veg: true
  },
  // 13. Chicken Nuggets (Section 19)
  {
    id: 'chicken-nuggets',
    name: 'Chicken Nuggets (6 Pcs)',
    category: 'sides',
    price: 199,
    rating: 4.8,
    reviews: 260,
    badge: 'CRUNCHY',
    badgeType: 'bestseller',
    image: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=800&q=80',
    description: 'Tender 100% white chicken breast meat coated in crispy golden panko crumb.',
    veg: false
  },
  // 14. Drinks (Section 20)
  {
    id: 'coke',
    name: 'Coca-Cola (Can 330ml)',
    category: 'drinks',
    price: 60,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=800&q=80',
    description: 'Ice-cold refreshing Coca Cola.',
    veg: true
  },
  {
    id: 'pepsi',
    name: 'Pepsi Chill (Can 330ml)',
    category: 'drinks',
    price: 60,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?auto=format&fit=crop&w=800&q=80',
    description: 'Crisp, chilled Pepsi cola on crushed ice.',
    veg: true
  },
  {
    id: 'sprite',
    name: 'Sprite Lemon-Lime (Can 330ml)',
    category: 'drinks',
    price: 60,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1625772299848-391b6a87d7b3?auto=format&fit=crop&w=800&q=80',
    description: 'Clear, sparkling lemon-lime refreshing soda.',
    veg: true
  },
  {
    id: 'iced-tea',
    name: 'Peach Passion Iced Tea',
    category: 'drinks',
    price: 89,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=800&q=80',
    description: 'Slow-brewed black tea infused with natural peach nectar and fresh garden mint.',
    veg: true
  },
  {
    id: 'lemonade',
    name: 'Fresh Mint Lemonade',
    category: 'drinks',
    price: 79,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80',
    description: 'Freshly squeezed lemons with cooling mint leaves and sparkling soda.',
    veg: true
  },
  {
    id: 'milkshake',
    name: 'Belgian Chocolate Milkshake',
    category: 'drinks',
    price: 149,
    rating: 4.9,
    reviews: 210,
    badge: 'THICK',
    badgeType: 'premium',
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=800&q=80',
    description: 'Thick handcrafted shake made with real Belgian dark chocolate and rich gelato.',
    veg: true
  },
  // 15. Desserts (Section 21)
  {
    id: 'brownie',
    name: 'Hot Chocolate Fudge Brownie',
    category: 'desserts',
    price: 129,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80',
    description: 'Rich, dense, fudgy chocolate brownie loaded with molten chocolate chunks.',
    veg: true
  },
  {
    id: 'lava-cake',
    name: 'Molten Choco Lava Cake',
    category: 'desserts',
    price: 149,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?auto=format&fit=crop&w=800&q=80',
    description: 'Warm chocolate cake with an irresistible flowing warm liquid chocolate center.',
    veg: true
  },
  {
    id: 'ice-cream',
    name: 'Madagascar Vanilla Soft Serve',
    category: 'desserts',
    price: 99,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=800&q=80',
    description: 'Velvety smooth real dairy soft serve infused with pure bourbon vanilla beans.',
    veg: true
  }
];

// Customization Master Options (Sections 6 - 16)
export const CUSTOMIZATION_DATA = {
  sizes: [
    { id: 'regular', name: 'Regular', price: 249, desc: 'Single Patty & Standard Bun' },
    { id: 'double', name: 'Double', price: 349, desc: 'Double Patty & Extra Cheese' },
    { id: 'triple', name: 'Triple', price: 449, desc: 'Triple Patty Beast Mode' }
  ],
  buns: [
    { id: 'classic', name: 'Classic Bun', price: 0, tag: 'Included', color: '#e0a96d' },
    { id: 'sesame', name: 'Sesame Bun', price: 20, tag: '+₹20', color: '#d4a373' },
    { id: 'brioche', name: 'Brioche Bun', price: 50, tag: '+₹50', color: '#cb7a2c' },
    { id: 'wheat', name: 'Whole Wheat', price: 30, tag: '+₹30', color: '#8d5b31' },
    { id: 'pretzel', name: 'Pretzel Bun', price: 60, tag: '+₹60', color: '#6a381f' }
  ],
  patties: [
    { id: 'veg', name: 'Veg Patty', price: 0, tag: 'Included', type: 'veg', color: '#606c38' },
    { id: 'paneer', name: 'Paneer Patty', price: 50, tag: '+₹50', type: 'veg', color: '#fefae0' },
    { id: 'crispy-chicken', name: 'Crispy Chicken', price: 70, tag: '+₹70', type: 'non-veg', color: '#bc6c25' },
    { id: 'grilled-chicken', name: 'Grilled Chicken', price: 80, tag: '+₹80', type: 'non-veg', color: '#582f0e' },
    { id: 'premium-chicken', name: 'Premium Chicken', price: 100, tag: '+₹100', type: 'non-veg', color: '#3d1308' }
  ],
  pattyQuantities: [
    { id: 'single', name: 'Single', price: 249 },
    { id: 'double', name: 'Double', price: 349 },
    { id: 'triple', name: 'Triple', price: 449 }
  ],
  cheeses: [
    { id: 'none', name: 'No Cheese', price: 0, tag: 'Free', color: 'transparent' },
    { id: 'classic', name: 'Classic Cheese', price: 30, tag: '+₹30', color: '#ffbe0b' },
    { id: 'cheddar', name: 'Cheddar', price: 50, tag: '+₹50', color: '#fb5607' },
    { id: 'mozzarella', name: 'Mozzarella', price: 50, tag: '+₹50', color: '#fff3b0' },
    { id: 'double', name: 'Double Cheese', price: 80, tag: '+₹80', color: '#ffaa00' }
  ],
  toppings: [
    { id: 'lettuce', name: 'Lettuce', price: 0, defaultSelected: true, removable: true, color: '#52b788' },
    { id: 'tomato', name: 'Tomato', price: 0, defaultSelected: true, removable: true, color: '#e63946' },
    { id: 'onion', name: 'Onion', price: 0, defaultSelected: true, removable: true, color: '#9d4edd' },
    { id: 'pickles', name: 'Pickles', price: 0, defaultSelected: true, removable: true, color: '#38b000' },
    { id: 'jalapeno', name: 'Jalapeno', price: 0, defaultSelected: false, removable: true, color: '#2d6a4f' },
    { id: 'capsicum', name: 'Capsicum', price: 0, defaultSelected: false, removable: true, color: '#40916c' },
    { id: 'mushroom', name: 'Mushroom', price: 20, defaultSelected: false, removable: true, tag: '+₹20', color: '#7f5539' }
  ],
  premiumToppings: [
    { id: 'crispy-onion', name: 'Crispy Onion', price: 30, tag: '+₹30' },
    { id: 'caramelized-onion', name: 'Caramelized Onion', price: 40, tag: '+₹40' },
    { id: 'fried-egg', name: 'Fried Egg', price: 40, tag: '+₹40' },
    { id: 'bacon', name: 'Bacon', price: 80, tag: '+₹80' },
    { id: 'extra-chicken', name: 'Extra Chicken', price: 100, tag: '+₹100' }
  ],
  sauces: [
    { id: 'signature', name: 'Signature', price: 0, color: '#f77f00' },
    { id: 'mayo', name: 'Mayo', price: 0, color: '#f8f9fa' },
    { id: 'garlic-mayo', name: 'Garlic Mayo', price: 0, color: '#ede0d4' },
    { id: 'bbq', name: 'BBQ', price: 0, color: '#4a0e17' },
    { id: 'peri-peri', name: 'Peri Peri', price: 0, color: '#d90429' },
    { id: 'chipotle', name: 'Spicy Chipotle', price: 0, color: '#ca6702' },
    { id: 'mustard', name: 'Mustard', price: 0, color: '#ffd166' },
    { id: 'cheese-sauce', name: 'Cheese Sauce', price: 0, color: '#ffb703' }
  ],
  sauceQuantities: [
    { id: 'regular', name: 'Regular', price: 0, tag: 'Standard' },
    { id: 'extra', name: 'Extra Sauce', price: 20, tag: '+₹20' },
    { id: 'double', name: 'Double Sauce', price: 40, tag: '+₹40' }
  ],
  spiceLevels: [
    { id: 'mild', name: 'Mild', icon: '🟢', desc: 'Gentle & flavorful' },
    { id: 'medium', name: 'Medium', icon: '🟡', desc: 'Balanced kick' },
    { id: 'spicy', name: 'Spicy', icon: '🌶️', desc: 'Hot & bold' },
    { id: 'extra-spicy', name: 'Extra Spicy', icon: '🔥', desc: 'Extreme ghost pepper' }
  ]
};

// Sides and Drinks for Upsell (Section 19, 20)
export const UPSELL_ITEMS = [
  { id: 'peri-peri-fries', name: 'Peri Peri Fries', price: 129, category: 'side', icon: '🍟', image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=80' },
  { id: 'regular-fries', name: 'Regular Fries', price: 99, category: 'side', icon: '🍟', image: 'https://images.unsplash.com/photo-1576107232684-1279f3908594?auto=format&fit=crop&w=800&q=80' },
  { id: 'cheese-fries', name: 'Cheese Fries', price: 159, category: 'side', icon: '🧀', image: 'https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=800&q=80' },
  { id: 'onion-rings', name: 'Onion Rings', price: 149, category: 'side', icon: '🧅', image: 'https://images.unsplash.com/photo-1639024471285-0afc8236a287?auto=format&fit=crop&w=800&q=80' },
  { id: 'chicken-nuggets', name: 'Chicken Nuggets', price: 199, category: 'side', icon: '🍗', image: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=800&q=80' },
  { id: 'coke', name: 'Coke (Can)', price: 60, category: 'drink', icon: '🥤', image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=800&q=80' },
  { id: 'pepsi', name: 'Pepsi', price: 60, category: 'drink', icon: '🥤', image: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?auto=format&fit=crop&w=800&q=80' },
  { id: 'sprite', name: 'Sprite', price: 60, category: 'drink', icon: '🥤', image: 'https://images.unsplash.com/photo-1625772299848-391b6a87d7b3?auto=format&fit=crop&w=800&q=80' },
  { id: 'iced-tea', name: 'Iced Tea', price: 89, category: 'drink', icon: '🧋', image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=800&q=80' },
  { id: 'milkshake', name: 'Milkshake', price: 149, category: 'drink', icon: '🥛', image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=800&q=80' },
  { id: 'brownie', name: 'Brownie', price: 129, category: 'dessert', icon: '🍫', image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80' },
  { id: 'lava-cake', name: 'Lava Cake', price: 149, category: 'dessert', icon: '🍰', image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?auto=format&fit=crop&w=800&q=80' },
  { id: 'ice-cream', name: 'Ice Cream', price: 99, category: 'dessert', icon: '🍦', image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=800&q=80' }
];

// Coupons (Section 33, 80)
export const COUPONS = [
  { code: 'BURGER50', title: 'Flat ₹50 OFF', discount: 50, minOrder: 299, type: 'flat', desc: '₹50 OFF on min order ₹299' },
  { code: 'BOGO', title: 'Buy 1 Get 1', discount: 249, minOrder: 349, type: 'bogo', desc: 'Buy 1 burger, get 1 classic free' },
  { code: 'COMBO20', title: '20% OFF Combos', discount: 20, minOrder: 300, maxDiscount: 100, type: 'percent', desc: '20% OFF on Combos up to ₹100' },
  { code: 'WELCOME100', title: '₹100 OFF First Order', discount: 100, minOrder: 499, type: 'flat', desc: '₹100 OFF on orders above ₹499' }
];

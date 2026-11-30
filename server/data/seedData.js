import { Product } from '../models/Product.js';
import { CustomizationOption } from '../models/CustomizationOption.js';
import { Store } from '../models/Store.js';
import { Inventory } from '../models/Inventory.js';
import { Recipe } from '../models/Recipe.js';
import { Batch } from '../models/Batch.js';
import { Wastage } from '../models/Wastage.js';
import { Supplier, PurchaseOrder } from '../models/Supplier.js';
import { Coupon } from '../models/Coupon.js';
import { Customer } from '../models/Customer.js';
import { Review, SupportTicket } from '../models/Review.js';
import { Order } from '../models/Order.js';

export const seedDatabase = async () => {
  try {
    const productCount = await Product.countDocuments();
    if (productCount > 0) {
      console.log('Database already has seeded data. Skipping initial seed.');
      return;
    }

    console.log('🌱 Seeding Burger Hub initial master database...');

    // 1. PRODUCTS
    await Product.insertMany([
      {
        name: 'Classic Cheese Burger',
        slug: 'classic-cheese-burger',
        category: 'Cheese Burgers',
        price: 249,
        originalPrice: 289,
        description: 'Crispy patty, fresh lettuce, juicy tomato, melted American cheese slice, and our secret signature sauce on a freshly toasted bun.',
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
        rating: 4.8,
        reviewCount: 342,
        veg: true,
        bestseller: true,
        cheesy: true,
        ingredients: ['Crispy patty', 'Fresh lettuce', 'Tomato', 'Cheese', 'Signature sauce'],
        defaultCustomization: {
          bun: 'Classic Bun',
          patty: 'Veg Patty',
          cheese: 'Classic Cheese',
          sauce: 'Signature',
          spiceLevel: 'Medium'
        }
      },
      {
        name: 'Double Chicken Smash Burger',
        slug: 'double-chicken-smash',
        category: 'Chicken Burgers',
        price: 349,
        originalPrice: 399,
        description: 'Two sizzling grilled chicken patties layered with aged cheddar cheese, caramelized onions, crisp pickles, and smoky chipotle aioli on a buttered brioche bun.',
        image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=800&q=80',
        rating: 4.9,
        reviewCount: 512,
        veg: false,
        spicy: true,
        bestseller: true,
        premium: true,
        ingredients: ['Brioche bun', 'Double chicken patty', 'Aged cheddar', 'Caramelized onion', 'Chipotle sauce', 'Pickles'],
        defaultCustomization: {
          bun: 'Brioche Bun',
          patty: 'Grilled Chicken',
          cheese: 'Cheddar',
          sauce: 'Spicy Chipotle',
          spiceLevel: 'Spicy'
        }
      },
      {
        name: 'Crispy Fried Chicken Burger',
        slug: 'crispy-fried-chicken',
        category: 'Chicken Burgers',
        price: 279,
        description: 'Buttermilk soaked golden crispy fried chicken breast, cool creamy coleslaw, spicy mayo, and crunchy pickles.',
        image: 'https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?auto=format&fit=crop&w=800&q=80',
        rating: 4.8,
        reviewCount: 280,
        veg: false,
        spicy: true,
        bestseller: true,
        ingredients: ['Crispy chicken', 'Garlic mayo', 'Lettuce', 'Pickles', 'Sesame bun']
      },
      {
        name: 'Paneer Royal Melt Burger',
        slug: 'paneer-royal-melt',
        category: 'Veg Burgers',
        price: 269,
        description: 'Thick marinated tandoori spiced cottage cheese steak grilled to perfection, mint garlic yogurt, onion rings, and double cheese melt.',
        image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80',
        rating: 4.7,
        reviewCount: 195,
        veg: true,
        bestseller: false,
        cheesy: true,
        ingredients: ['Paneer patty', 'Classic cheese', 'Onion rings', 'Mint mayo', 'Lettuce']
      },
      {
        name: 'Ghost Pepper Inferno Burger',
        slug: 'ghost-pepper-inferno',
        category: 'Spicy Burgers',
        price: 299,
        description: 'Extremely spicy smoked patty slathered in ghost pepper peri-peri sauce, fire roasted jalapenos, crispy onion straws, and pepper jack cheese.',
        image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=800&q=80',
        rating: 4.6,
        reviewCount: 160,
        veg: false,
        spicy: true,
        newArrival: true,
        ingredients: ['Spicy patty', 'Ghost pepper sauce', 'Jalapeno', 'Pepper cheese', 'Crispy onion']
      },
      {
        name: 'Truffle & Smoked Bacon Royale',
        slug: 'truffle-bacon-royale',
        category: 'Premium Burgers',
        price: 449,
        description: 'Artisanal brioche bun, double premium grilled patties, crispy bacon strips, sautéed garlic butter mushrooms, and black truffle cheese fondue.',
        image: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=800&q=80',
        rating: 4.9,
        reviewCount: 220,
        veg: false,
        premium: true,
        bestseller: false,
        ingredients: ['Brioche bun', 'Premium patty', 'Bacon', 'Sautéed mushrooms', 'Truffle cheese']
      },
      {
        name: 'Quad Cheesy Monster Burger',
        slug: 'quad-cheesy-monster',
        category: 'Cheese Burgers',
        price: 399,
        description: 'Four decadent cheese layers: Cheddar, Mozzarella, American slice, and an overflowing hot cheese lava injection.',
        image: 'https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?auto=format&fit=crop&w=800&q=80',
        rating: 4.8,
        reviewCount: 310,
        veg: true,
        cheesy: true,
        ingredients: ['Double patty', 'Cheddar', 'Mozzarella', 'Cheese sauce', 'Lettuce']
      },
      // COMBOS
      {
        name: 'Classic Burger Combo',
        slug: 'classic-burger-combo',
        category: 'Combos',
        price: 349,
        originalPrice: 418,
        description: 'Classic Burger + Regular Golden Fries + Chilled Cold Drink. Save ₹69 on this timeless crowd favorite!',
        image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=800&q=80',
        rating: 4.9,
        reviewCount: 420,
        bestseller: true,
        comboDetails: {
          burger: 'Classic Cheese Burger',
          side: 'Regular Fries',
          drink: 'Coke',
          savingsText: 'SAVE ₹69'
        }
      },
      {
        name: 'Family Burger Box Feast',
        slug: 'family-burger-box',
        category: 'Combos',
        price: 1499,
        originalPrice: 1850,
        description: '4 Signature Burgers + 2 Large Peri Peri Fries + 4 Chilled Drinks + 8 Golden Crispy Chicken Nuggets + Dip Platter. Feeds 4-5 hungry foodies.',
        image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80',
        rating: 4.9,
        reviewCount: 180,
        bestseller: true,
        premium: true,
        comboDetails: {
          burger: '4 Burgers of choice',
          side: '2 Large Fries + 8 Nuggets',
          drink: '4 Soft Drinks',
          savingsText: 'SAVE ₹351'
        }
      },
      // SIDES
      {
        name: 'Regular Golden Salted Fries',
        category: 'Fries',
        price: 99,
        description: 'Skinny cut potatoes fried to golden crunch, dusted with sea salt.',
        image: 'https://images.unsplash.com/photo-1576107232684-1279f3908594?auto=format&fit=crop&w=800&q=80',
        rating: 4.7,
        veg: true,
        customizable: false
      },
      {
        name: 'Peri Peri Seasoned Fries',
        category: 'Fries',
        price: 129,
        description: 'Crispy fries tossed in hot & tangy African bird’s eye chili peri peri seasoning.',
        image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=80',
        rating: 4.9,
        veg: true,
        spicy: true,
        bestseller: true,
        customizable: false
      },
      {
        name: 'Loaded Melted Cheese Fries',
        category: 'Fries',
        price: 159,
        description: 'Crunchy fries blanketed in rich cheddar cheese sauce, jalapeno slices, and scallions.',
        image: 'https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=800&q=80',
        rating: 4.8,
        veg: true,
        cheesy: true,
        customizable: false
      },
      {
        name: 'Golden Beer-Battered Onion Rings',
        category: 'Sides',
        price: 149,
        description: 'Thick-cut fresh sweet onions drenched in crispy seasoned batter. Served with ranch.',
        image: 'https://images.unsplash.com/photo-1639024471285-0afc8236a287?auto=format&fit=crop&w=800&q=80',
        rating: 4.6,
        veg: true,
        customizable: false
      },
      {
        name: 'Crispy Tender Chicken Nuggets (6 Pcs)',
        category: 'Sides',
        price: 199,
        description: 'Juicy 100% white chicken breast meat coated in crispy panko crumb.',
        image: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=800&q=80',
        rating: 4.8,
        veg: false,
        bestseller: true,
        customizable: false
      },
      // DRINKS
      {
        name: 'Coca Cola Chilled Can (330ml)',
        category: 'Drinks',
        price: 60,
        description: 'Ice-cold refreshing Coca Cola.',
        image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=800&q=80',
        rating: 4.9,
        veg: true,
        customizable: false
      },
      {
        name: 'Pepsi Chill (330ml)',
        category: 'Drinks',
        price: 60,
        description: 'Classic crisp Pepsi.',
        image: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?auto=format&fit=crop&w=800&q=80',
        rating: 4.8,
        veg: true,
        customizable: false
      },
      {
        name: 'Sprite Lemon Lime (330ml)',
        category: 'Drinks',
        price: 60,
        description: 'Crisp, refreshing lemon lime soda.',
        image: 'https://images.unsplash.com/photo-1625772299848-391b6a87d7b3?auto=format&fit=crop&w=800&q=80',
        rating: 4.8,
        veg: true,
        customizable: false
      },
      {
        name: 'Peach Passion Iced Tea',
        category: 'Drinks',
        price: 89,
        description: 'Slow-brewed black tea infused with natural peach nectar and fresh mint.',
        image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=800&q=80',
        rating: 4.7,
        veg: true,
        customizable: false
      },
      {
        name: 'Belgian Chocolate Fudge Milkshake',
        category: 'Drinks',
        price: 149,
        description: 'Thick, creamy handcrafted milkshake blended with pure dark Belgian cocoa and vanilla gelato.',
        image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=800&q=80',
        rating: 4.9,
        veg: true,
        bestseller: true,
        customizable: false
      },
      // DESSERTS
      {
        name: 'Sizzling Hot Chocolate Brownie',
        category: 'Desserts',
        price: 129,
        description: 'Rich, dense, fudgy chocolate brownie packed with melted chocolate chunks.',
        image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80',
        rating: 4.9,
        veg: true,
        customizable: false
      },
      {
        name: 'Molten Choco Lava Cake',
        category: 'Desserts',
        price: 149,
        description: 'Warm chocolate cake with an irresistible flowing warm liquid chocolate center.',
        image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80',
        rating: 4.8,
        veg: true,
        customizable: false
      },
      {
        name: 'Madagascar Vanilla Soft Ice Cream',
        category: 'Desserts',
        price: 99,
        description: 'Velvety smooth real dairy soft serve infused with pure Madagascar bourbon vanilla.',
        image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=800&q=80',
        rating: 4.7,
        veg: true,
        customizable: false
      }
    ]);

    // 2. CUSTOMIZATION OPTIONS
    await CustomizationOption.insertMany([
      // Sizes
      { category: 'size', name: 'Regular', price: 249, included: true, description: 'Single Patty & Standard Bun' },
      { category: 'size', name: 'Double', price: 349, included: false, description: 'Double Patty & Extra Cheese' },
      { category: 'size', name: 'Triple', price: 449, included: false, description: 'Triple Patty Beast Mode' },

      // Buns
      { category: 'bun', name: 'Classic Bun', price: 0, included: true, color: '#e0a96d', description: 'Fresh toasted golden bakery bun' },
      { category: 'bun', name: 'Sesame Bun', price: 20, included: false, color: '#d4a373', description: 'Topped with toasted white sesame' },
      { category: 'bun', name: 'Brioche Bun', price: 50, included: false, color: '#cb7a2c', description: 'Ultra-soft, sweet French butter brioche' },
      { category: 'bun', name: 'Whole Wheat Bun', price: 30, included: false, color: '#8d5b31', description: 'Healthy multigrain stone ground wheat' },
      { category: 'bun', name: 'Pretzel Bun', price: 60, included: false, color: '#6a381f', description: 'Dense, chewy German Bavarian pretzel' },

      // Patties
      { category: 'patty', name: 'Veg Patty', price: 0, included: true, color: '#606c38', description: 'Potato, peas & herb spiced patty' },
      { category: 'patty', name: 'Paneer Patty', price: 50, included: false, color: '#fefae0', description: 'Marinated roasted cottage cheese steak' },
      { category: 'patty', name: 'Crispy Chicken', price: 70, included: false, color: '#bc6c25', description: 'Panko crumbed golden fried chicken' },
      { category: 'patty', name: 'Grilled Chicken', price: 80, included: false, color: '#582f0e', description: 'Flame grilled juicy herb chicken breast' },
      { category: 'patty', name: 'Premium Chicken', price: 100, included: false, color: '#3d1308', description: 'Triple spiced gourmet chicken blend' },

      // Cheeses
      { category: 'cheese', name: 'No Cheese', price: 0, included: false, color: 'transparent', description: 'Hold the cheese' },
      { category: 'cheese', name: 'Classic Cheese', price: 30, included: true, color: '#ffbe0b', description: 'Melted American cheddar slice' },
      { category: 'cheese', name: 'Aged Cheddar', price: 50, included: false, color: '#fb5607', description: 'Sharp English sharp aged cheddar' },
      { category: 'cheese', name: 'Mozzarella', price: 50, included: false, color: '#fff3b0', description: 'Gooey Italian stringy mozzarella' },
      { category: 'cheese', name: 'Double Cheese', price: 80, included: false, color: '#ffaa00', description: 'Double slice cheddar + mozzarella' },

      // Free Veggie Toppings
      { category: 'topping', name: 'Lettuce', price: 0, included: true, color: '#52b788', description: 'Crisp iceberg lettuce' },
      { category: 'topping', name: 'Tomato', price: 0, included: true, color: '#e63946', description: 'Fresh vine-ripened red tomato' },
      { category: 'topping', name: 'Onion', price: 0, included: true, color: '#9d4edd', description: 'Crisp sliced red onions' },
      { category: 'topping', name: 'Pickles', price: 0, included: true, color: '#38b000', description: 'Tangy fermented dill pickles' },
      { category: 'topping', name: 'Jalapeno', price: 0, included: false, color: '#2d6a4f', description: 'Spicy pickled green jalapenos' },
      { category: 'topping', name: 'Capsicum', price: 0, included: false, color: '#40916c', description: 'Crunchy green bell peppers' },
      { category: 'topping', name: 'Mushroom', price: 20, included: false, color: '#7f5539', description: 'Garlic butter sautéed mushrooms' },

      // Premium Toppings
      { category: 'premium_topping', name: 'Crispy Onion Straws', price: 30, included: false, description: 'Deep fried crunchy onions' },
      { category: 'premium_topping', name: 'Caramelized Onion', price: 40, included: false, description: 'Slow cooked sweet brown onions' },
      { category: 'premium_topping', name: 'Sunny Fried Egg', price: 40, included: false, description: 'Farm fresh runny egg' },
      { category: 'premium_topping', name: 'Smoked Bacon', price: 80, included: false, description: 'Applewood smoked crispy bacon strips' },
      { category: 'premium_topping', name: 'Extra Chicken Slices', price: 100, included: false, description: 'Grilled chicken breast strips' },

      // Sauces
      { category: 'sauce', name: 'Signature House Sauce', price: 0, included: true, color: '#f77f00', description: 'Creamy smoked paprika burger sauce' },
      { category: 'sauce', name: 'Creamy Mayo', price: 0, included: false, color: '#f8f9fa', description: 'Rich eggless mayonnaise' },
      { category: 'sauce', name: 'Garlic Aioli Mayo', price: 0, included: false, color: '#ede0d4', description: 'Roasted garlic infused aioli' },
      { category: 'sauce', name: 'Smoky BBQ Sauce', price: 0, included: false, color: '#4a0e17', description: 'Hickory wood smoked barbecue sauce' },
      { category: 'sauce', name: 'Peri Peri Hot Sauce', price: 0, included: false, color: '#d90429', description: 'Fiery African bird’s eye chili' },
      { category: 'sauce', name: 'Spicy Chipotle', price: 0, included: false, color: '#ca6702', description: 'Smoky chipotle pepper relish' },
      { category: 'sauce', name: 'Yellow American Mustard', price: 0, included: false, color: '#ffd166', description: 'Tangy mild yellow mustard' },
      { category: 'sauce', name: 'Warm Cheese Sauce', price: 0, included: false, color: '#ffb703', description: 'Liquid cheddar gold cheese' },

      // Spice Levels
      { category: 'spice_level', name: 'Mild', price: 0, color: '#2a9d8f', description: 'Pleasantly gentle, no heat' },
      { category: 'spice_level', name: 'Medium', price: 0, color: '#e9c46a', description: 'Balanced kick of flavor' },
      { category: 'spice_level', name: 'Spicy', price: 0, color: '#f4a261', description: 'Hot & bold pepper punch' },
      { category: 'spice_level', name: 'Extra Spicy 🔥', price: 0, color: '#e76f51', description: 'Fire alarm ghost pepper burn' },

      // Combo items
      { category: 'side', name: 'Regular Fries', price: 0 },
      { category: 'side', name: 'Peri Peri Fries', price: 30 },
      { category: 'side', name: 'Onion Rings', price: 50 },
      { category: 'side', name: 'Nuggets (4 Pcs)', price: 70 },

      { category: 'drink', name: 'Coke (Can)', price: 0 },
      { category: 'drink', name: 'Pepsi', price: 0 },
      { category: 'drink', name: 'Sprite', price: 0 },
      { category: 'drink', name: 'Peach Iced Tea', price: 29 },
      { category: 'drink', name: 'Chocolate Shake', price: 80 }
    ]);

    // 3. STORES
    await Store.insertMany([
      {
        name: 'Burger Hub — Baner',
        area: 'Baner High Street',
        distance: '0.8 KM',
        address: 'Shop 104, Westend Galleria, Baner Road, Pune, Maharashtra 411045',
        phone: '+91 98230 11223',
        openNow: true,
        openingHours: '11:00 AM - 11:30 PM',
        deliveryZoneKm: 8,
        tables: Array.from({ length: 16 }, (_, i) => ({
          tableNumber: `T${i + 1}`,
          capacity: i % 3 === 0 ? 6 : (i % 2 === 0 ? 4 : 2),
          occupied: i === 13, // T14 occupied
          qrCode: `BURGERHUB-BANER-T${i + 1}`
        })),
        grillStations: [
          { grillId: 1, status: 'Busy', currentOrder: '#10245', pattyType: 'Chicken Double', remainingSeconds: 270 },
          { grillId: 2, status: 'Available', currentOrder: '', pattyType: '', remainingSeconds: 0 },
          { grillId: 3, status: 'Maintenance', currentOrder: '', pattyType: '', remainingSeconds: 0 }
        ]
      },
      {
        name: 'Burger Hub — Aundh',
        area: 'DP Road',
        distance: '2.4 KM',
        address: 'Bungalow 4, Harmony Complex, DP Road, Aundh, Pune 411007',
        phone: '+91 98230 44556',
        openNow: true,
        openingHours: '11:00 AM - 11:00 PM',
        deliveryZoneKm: 6,
        tables: Array.from({ length: 12 }, (_, i) => ({
          tableNumber: `T${i + 1}`,
          capacity: 4,
          occupied: false,
          qrCode: `BURGERHUB-AUNDH-T${i + 1}`
        })),
        grillStations: [
          { grillId: 1, status: 'Available', currentOrder: '', pattyType: '', remainingSeconds: 0 },
          { grillId: 2, status: 'Available', currentOrder: '', pattyType: '', remainingSeconds: 0 }
        ]
      },
      {
        name: 'Burger Hub — Kothrud',
        area: 'Paud Road',
        distance: '4.1 KM',
        address: 'City Pride Square, Paud Road, Kothrud, Pune 411038',
        phone: '+91 98230 77889',
        openNow: true,
        openingHours: '11:00 AM - 11:00 PM'
      },
      {
        name: 'Burger Hub — Hinjewadi',
        area: 'Phase 1 IT Park',
        distance: '6.2 KM',
        address: 'Techzone Plaza, Shivaji Chowk, Hinjewadi Phase 1, Pune 411057',
        phone: '+91 98230 99001',
        openNow: true,
        openingHours: '11:00 AM - 11:00 PM'
      },
      {
        name: 'Burger Hub — Viman Nagar',
        area: 'Phoenix Marketcity Area',
        distance: '8.5 KM',
        address: 'Row House 3, Clover Park, Viman Nagar, Pune 411014',
        phone: '+91 98230 33445',
        openNow: true,
        openingHours: '11:00 AM - Midnight'
      }
    ]);

    // 4. INVENTORY ITEMS & LOW STOCK
    await Inventory.insertMany([
      { name: 'Veg Patty', category: 'patty', currentStock: 450, unit: 'PCS', minThreshold: 100, unitCost: 18 },
      { name: 'Chicken Patty', category: 'patty', currentStock: 320, unit: 'PCS', minThreshold: 80, unitCost: 35 },
      { name: 'Paneer Patty', category: 'patty', currentStock: 180, unit: 'PCS', minThreshold: 50, unitCost: 28 },
      { name: 'Premium Patty', category: 'patty', currentStock: 120, unit: 'PCS', minThreshold: 40, unitCost: 55 },
      { name: 'Classic Bun', category: 'bun', currentStock: 500, unit: 'PCS', minThreshold: 100, unitCost: 10 },
      { name: 'Brioche Bun', category: 'bun', currentStock: 40, unit: 'PCS', minThreshold: 60, unitCost: 22 }, // LOW STOCK!
      { name: 'Sesame Bun', category: 'bun', currentStock: 350, unit: 'PCS', minThreshold: 80, unitCost: 14 },
      { name: 'Whole Wheat Bun', category: 'bun', currentStock: 180, unit: 'PCS', minThreshold: 50, unitCost: 16 },
      { name: 'Pretzel Bun', category: 'bun', currentStock: 120, unit: 'PCS', minThreshold: 30, unitCost: 26 },
      { name: 'Cheddar Cheese', category: 'cheese', currentStock: 3, unit: 'KG', minThreshold: 5, unitCost: 450 }, // LOW STOCK!
      { name: 'Classic Cheese Slices', category: 'cheese', currentStock: 380, unit: 'PCS', minThreshold: 100, unitCost: 12 },
      { name: 'Mozzarella', category: 'cheese', currentStock: 12, unit: 'KG', minThreshold: 4, unitCost: 380 },
      { name: 'Lettuce', category: 'topping', currentStock: 25, unit: 'KG', minThreshold: 8, unitCost: 60 },
      { name: 'Tomato', category: 'topping', currentStock: 30, unit: 'KG', minThreshold: 10, unitCost: 40 },
      { name: 'Onion', category: 'topping', currentStock: 35, unit: 'KG', minThreshold: 10, unitCost: 30 },
      { name: 'Pickles', category: 'topping', currentStock: 15, unit: 'KG', minThreshold: 5, unitCost: 110 },
      { name: 'Jalapeno', category: 'topping', currentStock: 2, unit: 'KG', minThreshold: 4, unitCost: 180 }, // LOW STOCK!
      { name: 'Mushroom', category: 'topping', currentStock: 12, unit: 'KG', minThreshold: 4, unitCost: 160 },
      { name: 'Signature Sauce', category: 'sauce', currentStock: 20, unit: 'LITERS', minThreshold: 5, unitCost: 180 },
      { name: 'Chipotle Sauce', category: 'sauce', currentStock: 15, unit: 'LITERS', minThreshold: 4, unitCost: 210 },
      { name: 'French Fries Cut', category: 'side', currentStock: 250, unit: 'PACKS', minThreshold: 60, unitCost: 32 },
      { name: 'Burger Craft Box', category: 'packaging', currentStock: 600, unit: 'PCS', minThreshold: 150, unitCost: 6 }
    ]);

    // 5. RECIPES
    await Recipe.insertMany([
      {
        productName: 'Double Chicken Smash Burger',
        prepTimeMinutes: 7,
        ingredients: [
          { inventoryItemName: 'Brioche Bun', quantity: 1, unit: 'PCS' },
          { inventoryItemName: 'Chicken Patty', quantity: 2, unit: 'PCS' },
          { inventoryItemName: 'Cheddar Cheese', quantity: 0.05, unit: 'KG' },
          { inventoryItemName: 'Lettuce', quantity: 0.02, unit: 'KG' },
          { inventoryItemName: 'Tomato', quantity: 0.03, unit: 'KG' },
          { inventoryItemName: 'Chipotle Sauce', quantity: 0.025, unit: 'LITERS' },
          { inventoryItemName: 'Burger Craft Box', quantity: 1, unit: 'PCS' }
        ]
      },
      {
        productName: 'Classic Cheese Burger',
        prepTimeMinutes: 5,
        ingredients: [
          { inventoryItemName: 'Classic Bun', quantity: 1, unit: 'PCS' },
          { inventoryItemName: 'Veg Patty', quantity: 1, unit: 'PCS' },
          { inventoryItemName: 'Classic Cheese Slices', quantity: 1, unit: 'PCS' },
          { inventoryItemName: 'Lettuce', quantity: 0.015, unit: 'KG' },
          { inventoryItemName: 'Tomato', quantity: 0.025, unit: 'KG' },
          { inventoryItemName: 'Signature Sauce', quantity: 0.02, unit: 'LITERS' },
          { inventoryItemName: 'Burger Craft Box', quantity: 1, unit: 'PCS' }
        ]
      }
    ]);

    // 6. PREP BATCHES & WASTAGE
    await Batch.insertMany([
      { batchNumber: 'PATTY-BATCH #52', pattyType: 'Chicken Patty', quantity: 100, preparedAt: '08:00 AM', status: 'Ready' },
      { batchNumber: 'PATTY-BATCH #53', pattyType: 'Veg Patty', quantity: 200, preparedAt: '09:30 AM', status: 'Completed' },
      { batchNumber: 'PATTY-BATCH #54', pattyType: 'Paneer Patty', quantity: 150, preparedAt: '11:00 AM', status: 'Preparing' }
    ]);

    await Wastage.insertMany([
      { itemName: 'Patties', quantity: 12, unit: 'PCS', reason: 'Burnt', costLoss: 420, loggedBy: 'Grill Chef Aman' },
      { itemName: 'Buns', quantity: 8, unit: 'PCS', reason: 'Expired', costLoss: 160, loggedBy: 'Prep Lead' },
      { itemName: 'Lettuce', quantity: 1.5, unit: 'KG', reason: 'Production Error', costLoss: 90, loggedBy: 'Station 2' }
    ]);

    // 7. SUPPLIERS & PURCHASE ORDERS
    await Supplier.insertMany([
      {
        name: 'Meat Masters & Poultry Co.',
        category: 'Meat Supplier',
        contactPerson: 'Suresh Patil',
        phone: '+91 99221 00223',
        email: 'orders@meatmasters.in',
        itemsSupplied: ['Chicken Patty', 'Smoked Bacon', 'Fresh Chicken Breast']
      },
      {
        name: 'Artisan Bakery Hub',
        category: 'Bakery Supplier',
        contactPerson: 'Karan Mehra',
        phone: '+91 98901 33445',
        email: 'bakery@artisanhub.com',
        itemsSupplied: ['Brioche Bun', 'Classic Bun', 'Sesame Bun', 'Pretzel Bun']
      },
      {
        name: 'Royal Dairy Farm Pune',
        category: 'Dairy Supplier',
        contactPerson: 'Pravin Jadhav',
        phone: '+91 98224 88990',
        email: 'royal@punedairy.com',
        itemsSupplied: ['Cheddar Cheese', 'Mozzarella', 'Classic Cheese Slices', 'Paneer Patty']
      },
      {
        name: 'Agro Fresh Farms',
        category: 'Fresh Foods / Veggies',
        contactPerson: 'Anita Rao',
        phone: '+91 94220 55667',
        email: 'fresh@agrofarms.in',
        itemsSupplied: ['Lettuce', 'Tomato', 'Onion', 'Jalapeno', 'Mushroom']
      }
    ]);

    await PurchaseOrder.insertMany([
      {
        poNumber: 'PO-2026-881',
        supplierName: 'Artisan Bakery Hub',
        item: 'Brioche Buns',
        quantity: 500,
        unit: 'PCS',
        unitPrice: 20,
        totalAmount: 10000,
        status: 'Approved',
        expectedDelivery: 'Today, 04:00 PM'
      },
      {
        poNumber: 'PO-2026-882',
        supplierName: 'Royal Dairy Farm Pune',
        item: 'Aged Cheddar Cheese',
        quantity: 20,
        unit: 'KG',
        unitPrice: 420,
        totalAmount: 8400,
        status: 'Pending',
        expectedDelivery: 'Tomorrow, 10:00 AM'
      }
    ]);

    // 8. COUPONS
    await Coupon.insertMany([
      {
        code: 'BURGER50',
        title: 'Flat ₹50 OFF',
        description: 'Get flat ₹50 off on minimum orders above ₹299.',
        discountType: 'FLAT',
        discountValue: 50,
        minOrder: 299,
        maxDiscount: 50
      },
      {
        code: 'BOGO',
        title: 'Buy 1 Get 1 Free',
        description: 'Buy one burger, get another classic burger free!',
        discountType: 'BOGO',
        discountValue: 249,
        minOrder: 349
      },
      {
        code: 'COMBO20',
        title: '20% OFF on Combos',
        description: 'Enjoy 20% discount on any burger combo box up to ₹100.',
        discountType: 'PERCENTAGE',
        discountValue: 20,
        minOrder: 300,
        maxDiscount: 100,
        categoryRestriction: 'Combos'
      },
      {
        code: 'WELCOME100',
        title: '₹100 OFF First Order',
        description: 'Welcome foodie! Enjoy ₹100 OFF on your first grand feast.',
        discountType: 'FLAT',
        discountValue: 100,
        minOrder: 499,
        maxDiscount: 100
      }
    ]);

    // 9. CUSTOMER
    await Customer.create({
      name: 'Dipal Roy',
      mobile: '+91 98765 43210',
      email: 'dipal@burgerhub.in',
      rewardPoints: 650, // 500 points = ₹50 OFF
      membership: {
        active: true,
        plan: 'BURGER CLUB VIP',
        annualPrice: 699,
        benefits: ['10% OFF Every Order', 'Free Peri Peri Fries Monthly', 'Birthday Burger Free', '2X Reward Points', 'Priority Kitchen Dispatch'],
        validUntil: new Date('2027-09-01')
      },
      savedAddresses: [
        { label: 'Home', flat: 'A-402, Marvel Heights', street: 'Baner-Pashan Link Road', area: 'Baner', city: 'Pune', pincode: '411045' },
        { label: 'Office', flat: 'Floor 6, Tech Park Towers', street: 'Hinjewadi IT Phase 1', area: 'Hinjewadi', city: 'Pune', pincode: '411057' }
      ],
      favorites: ['Double Chicken Smash Burger', 'Classic Cheese Burger', 'Peri Peri Seasoned Fries', 'Belgian Chocolate Fudge Milkshake'],
      totalOrders: 18,
      totalSpend: 9420
    });

    // 10. REVIEWS
    await Review.insertMany([
      {
        orderNumber: 'BRG10192',
        customerName: 'Aarav Mehta',
        burgerName: 'Double Chicken Smash Burger',
        overallRating: 5,
        tasteRating: 5,
        pattyRating: 5,
        bunRating: 5,
        cheeseRating: 5,
        packagingRating: 4,
        deliveryRating: 5,
        comment: 'Best smash burger in Pune hands down! The brioche was ultra fluffy and the caramelized onion + chipotle combo is unbeatable.'
      },
      {
        orderNumber: 'BRG10140',
        customerName: 'Pooja Deshmukh',
        burgerName: 'Classic Cheese Burger',
        overallRating: 4.8,
        tasteRating: 5,
        pattyRating: 4,
        bunRating: 5,
        cheeseRating: 5,
        packagingRating: 5,
        deliveryRating: 5,
        comment: 'Crispy patty, perfectly melted cheese. Arrived piping hot in under 20 minutes!'
      }
    ]);

    // 11. SAMPLE ORDERS (Covering active KDS, Grill, Assembly, and Delivery stages)
    await Order.insertMany([
      {
        orderNumber: 'BRG10245',
        store: 'Burger Hub — Baner',
        orderType: 'DELIVERY',
        customer: { name: 'Dipal Roy', mobile: '+91 98765 43210', email: 'dipal@burgerhub.in' },
        deliveryAddress: { type: 'Home', flat: 'Flat 402, Marvel Heights', street: 'Baner Link Road', area: 'Baner', city: 'Pune', pincode: '411045' },
        deliveryTimeType: 'ASAP',
        scheduledTime: '25-35 min',
        specialInstructions: 'Please make the burger extra crispy and keep sauce on the side.',
        items: [
          {
            name: 'Double Chicken Smash Burger',
            category: 'Chicken Burgers',
            price: 449,
            quantity: 1,
            isCustomBurger: true,
            customization: {
              size: { name: 'Double', price: 349 },
              bun: { name: 'Brioche Bun', price: 50 },
              patty: { name: 'Grilled Chicken', quantity: 'Double', price: 80 },
              cheese: { name: 'Cheddar', price: 50 },
              toppings: [
                { name: 'Lettuce', price: 0 },
                { name: 'Tomato', price: 0 },
                { name: 'Jalapeno', price: 0 }
              ],
              removedIngredients: ['Onion'],
              sauce: { name: 'Spicy Chipotle', quantity: 'Extra', price: 20 },
              spiceLevel: 'Spicy',
              visualLayers: ['Brioche Bun Bottom', 'Chipotle Sauce', 'Lettuce', 'Tomato', 'Grilled Chicken', 'Cheddar', 'Grilled Chicken', 'Jalapeno', 'Brioche Bun Top']
            },
            itemTotal: 449
          },
          {
            name: 'Peri Peri Seasoned Fries',
            category: 'Fries',
            price: 129,
            quantity: 1,
            itemTotal: 129
          },
          {
            name: 'Coca Cola Chilled Can (330ml)',
            category: 'Drinks',
            price: 60,
            quantity: 1,
            itemTotal: 60
          }
        ],
        pricing: {
          subtotal: 638,
          discount: 50,
          deliveryFee: 40,
          tax: 31,
          total: 659
        },
        couponApplied: { code: 'BURGER50', discountAmount: 50 },
        payment: { method: 'UPI', status: 'PAID', transactionId: 'UPI-77490281-PAY' },
        kitchenStatus: 'GRILLING',
        qualityCheck: { correctBurger: true, correctPatty: true, correctCheese: true, correctToppings: false, correctSauce: false, correctSides: false, approved: false },
        packagingChecklist: { burgerBox: false, friesBox: false, drinkCup: false, extraSauceCups: false, napkinsAndCutlery: false, packed: false },
        deliveryPartner: { name: 'Rahul Sharma', phone: '+91 91234 56789', vehicle: 'Ather 450X (MH 12 AB 4590)', etaMinutes: 12, rating: 4.9 }
      },
      {
        orderNumber: 'BRG10240',
        store: 'Burger Hub — Baner',
        orderType: 'DINE_IN',
        tableNumber: 'T14',
        guests: 2,
        customer: { name: 'Vikram Joshi', mobile: '+91 98220 99881', email: 'vikram@gmail.com' },
        items: [
          {
            name: 'Classic Cheese Burger',
            price: 249,
            quantity: 1,
            customization: {
              size: { name: 'Regular', price: 249 },
              bun: { name: 'Classic Bun', price: 0 },
              patty: { name: 'Veg Patty', quantity: 'Single', price: 0 },
              cheese: { name: 'Classic Cheese', price: 30 },
              toppings: [{ name: 'Lettuce', price: 0 }, { name: 'Tomato', price: 0 }, { name: 'Pickles', price: 0 }],
              sauce: { name: 'Signature', quantity: 'Regular', price: 0 },
              spiceLevel: 'Medium'
            },
            itemTotal: 249
          },
          { name: 'Regular Golden Salted Fries', price: 99, quantity: 1, itemTotal: 99 },
          { name: 'Sprite Lemon Lime (330ml)', price: 60, quantity: 1, itemTotal: 60 }
        ],
        pricing: { subtotal: 408, discount: 0, deliveryFee: 0, tax: 20, total: 428 },
        payment: { method: 'Card', status: 'PAID' },
        kitchenStatus: 'PREP'
      },
      {
        orderNumber: 'BRG10241',
        store: 'Burger Hub — Baner',
        orderType: 'PICKUP',
        pickupTime: '07:30 PM',
        customer: { name: 'Sneha Kulkarni', mobile: '+91 97660 33221', email: 'sneha@yahoo.com' },
        items: [
          {
            name: 'Double Chicken Smash Burger',
            price: 349,
            quantity: 1,
            customization: {
              size: { name: 'Double', price: 349 },
              patty: { name: 'Crispy Chicken', quantity: 'Double', price: 70 },
              bun: { name: 'Sesame Bun', price: 20 },
              cheese: { name: 'Cheddar', price: 50 },
              sauce: { name: 'Signature', quantity: 'Regular', price: 0 },
              spiceLevel: 'Spicy'
            },
            itemTotal: 349
          }
        ],
        pricing: { subtotal: 349, discount: 0, deliveryFee: 0, tax: 17, total: 366 },
        payment: { method: 'UPI', status: 'PAID' },
        kitchenStatus: 'ASSEMBLY'
      },
      {
        orderNumber: 'BRG10192',
        store: 'Burger Hub — Baner',
        orderType: 'DELIVERY',
        customer: { name: 'Dipal Roy', mobile: '+91 98765 43210', email: 'dipal@burgerhub.in' },
        items: [{ name: 'Classic Cheese Burger', price: 249, quantity: 1, itemTotal: 249 }, { name: 'Coca Cola Chilled Can (330ml)', price: 60, quantity: 1, itemTotal: 60 }],
        pricing: { subtotal: 309, discount: 0, deliveryFee: 40, tax: 15, total: 364 },
        payment: { method: 'UPI', status: 'PAID' },
        kitchenStatus: 'DELIVERED',
        isReviewed: true
      }
    ]);

    // 12. SUPPORT TICKET
    await SupportTicket.create({
      ticketNumber: 'TKT-1049',
      orderNumber: 'BRG10192',
      customerName: 'Dipal Roy',
      customerPhone: '+91 98765 43210',
      issueType: 'Wrong Customization',
      description: 'Ordered burger with no onions, but there were onions in the burger.',
      refundRequested: true,
      refundAmount: 150,
      refundStatus: 'Pending',
      status: 'OPEN'
    });

    console.log('✅ Burger Hub database successfully seeded with full master records!');
  } catch (error) {
    console.error('Error seeding database:', error);
  }
};

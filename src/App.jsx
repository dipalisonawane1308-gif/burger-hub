import React, { useState, useMemo } from 'react';
import AdminLogin from './components/AdminLogin';
import AdminDashboard from './components/AdminDashboard';
import './App.css';
import Auth from './components/auth';
import { STORES, CATEGORIES, MENU_PRODUCTS, COUPONS } from './data/burgerData';
import StoreModal from './components/StoreModal';
import BurgerCustomizer from './components/BurgerCustomizer';
import BurgerBuilderModal from './components/BurgerBuilderModal';
import SidesAndDrinkModal from './components/SidesAndDrinkModal';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import OrderConfirmationModal from './components/OrderConfirmationModal';
import ReviewModal from './components/ReviewModal';

function App() {

  const [loggedInCustomer, setLoggedInCustomer] = useState(() => {
    const savedCustomer = localStorage.getItem('customer');
    return savedCustomer ? JSON.parse(savedCustomer) : null;
  });

  const [loggedInAdmin, setLoggedInAdmin] = useState(() => {
    const savedAdmin = localStorage.getItem('admin');
    return savedAdmin ? JSON.parse(savedAdmin) : null;
  });


  // 1. STORE STATE
  const [selectedStore, setSelectedStore] = useState(STORES[0]); // Burger Hub — Baner
  const [isStoreModalOpen, setIsStoreModalOpen] = useState(false);

  // 2. MENU & FILTERING STATE
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [favorites, setFavorites] = useState(['classic-cheese', 'double-cheese']);

  // 3. MODALS STATE
  const [customizingBurger, setCustomizingBurger] = useState(null);
  const [isBuilderOpen, setIsBuilderOpen] = useState(false);
  const [isSidesModalOpen, setIsSidesModalOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isConfirmationOpen, setIsConfirmationOpen] = useState(false);
  const [isReviewOpen, setIsReviewOpen] = useState(false);

  // 4. CART & ORDER STATE
  const [cart, setCart] = useState([
    {
      id: 'initial-chicken-burger',
      name: 'Double Chicken Smash Burger',
      image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=800&q=80',
      itemTotal: 449,
      quantity: 1,
      customization: {
        size: 'Double',
        bun: 'Brioche Bun',
        patty: 'Double Grilled Chicken',
        cheese: 'Cheddar',
        toppings: ['Lettuce', 'Tomato', 'Jalapeno'],
        removedIngredients: ['Onion'],
        sauce: 'Spicy Chipotle (Extra)',
        spiceLevel: 'Spicy'
      }
    }
  ]);

  const [appliedCoupon, setAppliedCoupon] = useState(COUPONS[0]); // BURGER50
  const [placedOrder, setPlacedOrder] = useState(null);

  // Filtered menu items
  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'all') return MENU_PRODUCTS;
    if (selectedCategory === 'burgers') {
      return MENU_PRODUCTS.filter(p => ['cheese', 'chicken', 'veg', 'spicy', 'premium'].includes(p.category));
    }
    return MENU_PRODUCTS.filter(p => p.category === selectedCategory);
  }, [selectedCategory]);

  // Cart total items & subtotal
  const totalCartCount = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
  }, [cart]);

  const cartSubtotal = useMemo(() => {
    return cart.reduce((sum, item) => sum + (item.itemTotal * item.quantity), 0);
  }, [cart]);

  // Add Item to Cart
  const handleAddToCart = (item) => {
    setCart(prev => {
      // Check if exact same item exists
      const existingIdx = prev.findIndex(i => i.id === item.id);
      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx].quantity += (item.quantity || 1);
        return updated;
      }
      return [...prev, item];
    });

    // If it's a burger, prompt upsell for sides and drinks!
    if (!['fries', 'sides', 'drinks', 'desserts'].includes(item.category)) {
      setIsSidesModalOpen(true);
    }
  };

  // Add multiple upsell items (Sides & Drinks)
  const handleAddUpsellItems = (items) => {
    const formatted = items.map(i => ({
      id: `${i.id}-${Date.now()}`,
      name: i.name,
      image: i.image || '/images/burger.jpg',
      itemTotal: i.price,
      quantity: 1,
      category: i.category
    }));
    setCart(prev => [...prev, ...formatted]);
  };

  // Update Cart Qty
  const handleUpdateQty = (itemId, newQty) => {
    if (newQty <= 0) {
      handleRemoveFromCart(itemId);
      return;
    }
    setCart(prev => prev.map(item => item.id === itemId ? { ...item, quantity: newQty } : item));
  };

  // Remove Item
  const handleRemoveFromCart = (itemId) => {
    setCart(prev => prev.filter(item => item.id !== itemId));
  };

  // Toggle favorite
  const toggleFavorite = (productId) => {
    setFavorites(prev => 
      prev.includes(productId) ? prev.filter(id => id !== productId) : [...prev, productId]
    );
  };

  // Place order
  const handleOrderPlaced = (orderData) => {
    setPlacedOrder(orderData);
    setCart([]); // Clear cart
    setIsConfirmationOpen(true);
  };

  // Reorder
  const handleReorder = (order) => {
    setCart(order.items);
    setIsCartOpen(true);
  };

  if (window.location.pathname === '/admin') {
    if (loggedInAdmin) {
      return (
        <AdminDashboard
          admin={loggedInAdmin}
          onLogout={() => setLoggedInAdmin(null)}
        />
      );
    }
  
    return (
      <AdminLogin onLoginSuccess={setLoggedInAdmin} />
    );
  }

  if (!loggedInCustomer) {
    return <Auth onLoginSuccess={setLoggedInCustomer} />;
  } 

  return (
    <div className="app">

      {/* NAVBAR */}
      <nav className="navbar">
        <div className="logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} style={{ cursor: 'pointer' }}>
          <span className="logo-icon">🍔</span>
          BURGER<span>HUB</span>
        </div>

        {/* 2. STORE SELECTOR PILL */}
        <button className="store-selector-nav" onClick={() => setIsStoreModalOpen(true)}>
          <span>📍</span>
          <span>{selectedStore.name.replace('Burger Hub — ', '')} • {selectedStore.distance}</span>
          <span className="caret">▼</span>
        </button>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#menu" onClick={() => setSelectedCategory('all')}>Menu</a>
          <a href="#bestsellers">Best Sellers</a>
          <a href="#offers">Offers</a>
          {placedOrder && (
            <button 
              className="track-nav-btn"
              style={{ background: 'none', border: 'none', color: '#ff6410', fontWeight: '800', cursor: 'pointer' }}
              onClick={() => setIsConfirmationOpen(true)}
            >
              🔔 Track Order
            </button>
          )}
        </div>

        <button className="cart-btn" onClick={() => setIsCartOpen(true)}>
          🛒 <span>Cart</span>
          <b>{totalCartCount}</b>
        </button>
      </nav>

      {/* HERO */}
      <section className="hero" id="home">

        <div className="hero-content">

          <div className="eyebrow">
            <span></span>
            FRESHLY MADE • NEVER FROZEN
          </div>

          <h1>
            THE BURGER
            <br />
            YOU'VE BEEN
            <br />
            <em>CRAVING.</em>
          </h1>

          <p className="hero-description">
            Big flavours. Juicy patties. Melted cheese.
            Everything you love, stacked between two perfect buns.
          </p>

          <div className="hero-actions">
            <button 
              className="order-btn"
              onClick={() => {
                const el = document.getElementById('menu');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              ORDER NOW <span>→</span>
            </button>

            {/* 17. BUILD YOUR BURGER BUTTON */}
            <button className="build-btn" onClick={() => setIsBuilderOpen(true)}>
              BUILD YOUR BURGER <span>🍔</span>
            </button>
          </div>

          <div className="hero-info">
            <div>
              <strong>4.9</strong>
              <span>★</span>
              <small>Customer Rating</small>
            </div>

            <div className="divider"></div>

            <div>
              <strong>100%</strong>
              <small>Fresh Ingredients</small>
            </div>

            <div className="divider"></div>

            <div>
              <strong>25</strong>
              <small>Min Delivery</small>
            </div>
          </div>

        </div>

        {/* BURGER VISUAL */}
        <div className="hero-visual">

          <div className="orange-glow"></div>

          <div className="circle circle-one"></div>
          <div className="circle circle-two"></div>

          <div className="floating-tag tag-rating">
            <span>★</span>
            <div>
              <strong>4.9/5</strong>
              <small>Loved by foodies</small>
            </div>
          </div>

          <div className="floating-tag tag-price">
            <small>STARTING FROM</small>
            <strong>₹249</strong>
          </div>

          <div className="hero-burger">
            <img
              src="/images/burger.jpg"
              alt="Juicy Burger"
            />
          </div>

        </div>

      </section>

      {/* 3. MENU STRIP (Category Switcher) */}
      <section className="menu-strip" id="menu">

        <div className="strip-title">
          <span>WHAT'S YOUR</span>
          <strong>CRAVING?</strong>
        </div>

        <div 
          className={`menu-item ${selectedCategory === 'burgers' || selectedCategory === 'all' ? 'active' : ''}`}
          onClick={() => setSelectedCategory('burgers')}
        >
          <span>🍔</span>
          <div>
            <strong>Burgers</strong>
            <small>6 items</small>
          </div>
        </div>

        <div 
          className={`menu-item ${selectedCategory === 'fries' ? 'active' : ''}`}
          onClick={() => setSelectedCategory('fries')}
        >
          <span>🍟</span>
          <div>
            <strong>Fries</strong>
            <small>3 items</small>
          </div>
        </div>

        <div 
          className={`menu-item ${selectedCategory === 'drinks' ? 'active' : ''}`}
          onClick={() => setSelectedCategory('drinks')}
        >
          <span>🥤</span>
          <div>
            <strong>Drinks</strong>
            <small>6 items</small>
          </div>
        </div>

        <div 
          className={`menu-item ${selectedCategory === 'desserts' ? 'active' : ''}`}
          onClick={() => setSelectedCategory('desserts')}
        >
          <span>🍰</span>
          <div>
            <strong>Desserts</strong>
            <small>3 items</small>
          </div>
        </div>

      </section>

      {/* 4. BEST SELLERS & FULL MENU */}
      <section className="bestsellers" id="bestsellers">

        <div className="section-top">
          <div>
            <span className="section-label">
              {selectedCategory === 'all' ? "DON'T JUST TAKE OUR WORD" : `CATEGORY: ${selectedCategory.toUpperCase()}`}
            </span>
            <h2>
              {selectedCategory === 'all' ? (
                <>BEST <em>SELLERS.</em></>
              ) : (
                <>{selectedCategory.toUpperCase()} <em>MENU.</em></>
              )}
            </h2>
          </div>

          <button 
            className="view-menu"
            onClick={() => setSelectedCategory(selectedCategory === 'all' ? 'burgers' : 'all')}
          >
            {selectedCategory === 'all' ? 'SHOW BURGERS ONLY →' : 'VIEW FULL MENU →'}
          </button>
        </div>

        {/* BURGER GRID */}
        <div className="burger-grid">
          {filteredProducts.map((product) => {
            const isFav = favorites.includes(product.id);
            return (
              <div key={product.id} className="burger-card">
                <div className="card-image">
                  <img src={product.image} alt={product.name} />
                  {product.badge && (
                    <span className={`card-badge ${product.badgeType || ''}`}>
                      {product.badge}
                    </span>
                  )}
                  <button 
                    className={`heart ${isFav ? 'active-heart' : ''}`}
                    onClick={() => toggleFavorite(product.id)}
                    style={{ color: isFav ? '#ff6410' : '#321b12' }}
                  >
                    {isFav ? '♥' : '♡'}
                  </button>
                </div>

                <div className="card-content">
                  <div className="rating">★ {product.rating} ({product.reviews || 120})</div>

                  <h3>{product.name}</h3>

                  <p>{product.description}</p>

                  <div className="card-footer">
                    <strong>₹{product.price}</strong>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      {product.category !== 'drinks' && product.category !== 'desserts' && (
                        <button 
                          className="customize-card-btn"
                          onClick={() => setCustomizingBurger(product)}
                        >
                          CUSTOMIZE ✎
                        </button>
                      )}
                      <button onClick={() => {
                        handleAddToCart({
                          id: `${product.id}-${Date.now()}`,
                          name: product.name,
                          image: product.image,
                          itemTotal: product.price,
                          quantity: 1,
                          category: product.category,
                          customization: product.defaultOptions ? {
                            bun: product.defaultOptions.bun,
                            patty: product.defaultOptions.patty,
                            cheese: product.defaultOptions.cheese,
                            sauce: product.defaultOptions.sauce
                          } : null
                        });
                      }}>
                        ADD <span>+</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 22. OFFER SECTION: BURGER COMBO */}
      <section className="offer-section" id="offers">

        <div className="offer-content">
          <span className="offer-label">🔥 LIMITED TIME DEAL</span>

          <h2>
            BURGER.
            <br />
            FRIES.
            <br />
            <em>HAPPINESS.</em>
          </h2>

          <p>
            Get your favourite Classic Burger with crispy golden
            fries and a chilled cold drink at an irresistible combo price. Save ₹69!
          </p>

          <div className="offer-price">
            <span>ONLY</span>
            <strong>₹349</strong>
            <small style={{ color: '#888', textDecoration: 'line-through', marginLeft: '10px' }}>₹418</small>
          </div>

          <button 
            className="order-btn"
            onClick={() => {
              handleAddToCart({
                id: `classic-combo-${Date.now()}`,
                name: 'Classic Burger Combo (Burger + Fries + Drink)',
                image: 'https://images.unsplash.com/photo-1619881589947-8a623a8e945c?auto=format&fit=crop&w=800&q=80',
                itemTotal: 349,
                quantity: 1,
                category: 'combos'
              });
              setIsCartOpen(true);
            }}
          >
            GRAB THE DEAL <span>→</span>
          </button>
        </div>

        <div className="offer-visual">
          <div className="offer-circle"></div>
          <div className="offer-food">🍔</div>
          <div className="offer-fries">🍟</div>
        </div>

      </section>

      {/* FOOTER */}
      <footer>

        <div className="footer-brand">
          <div className="logo">
            🍔 BURGER<span>HUB</span>
          </div>

          <p>
            Crafted for cravings.
            Made for burger lovers across Pune.
          </p>
          <small style={{ color: '#a28c80', display: 'block', marginTop: '8px' }}>
            Store: {selectedStore.name} • {selectedStore.address}
          </small>
        </div>

        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#menu" onClick={() => setSelectedCategory('all')}>Menu</a>
          <a href="#offers">Offers</a>
          <a href="#bestsellers">Best Sellers</a>
          <a href="#builder" onClick={(e) => { e.preventDefault(); setIsBuilderOpen(true); }}>Builder</a>
        </div>

        <div className="copyright">
          © 2026 BurgerHub • Made with ❤️ for burger lovers
        </div>

      </footer>

      {/* ================= MODAL COMPONENTS ================= */}

      {/* 1. STORE SELECTION MODAL */}
      <StoreModal 
        isOpen={isStoreModalOpen}
        onClose={() => setIsStoreModalOpen(false)}
        selectedStore={selectedStore}
        onSelectStore={(store) => setSelectedStore(store)}
      />

      {/* 2. BURGER CUSTOMIZER MODAL */}
      <BurgerCustomizer 
        isOpen={Boolean(customizingBurger)}
        burger={customizingBurger}
        onClose={() => setCustomizingBurger(null)}
        onAddToCart={handleAddToCart}
      />

      {/* 3. BURGER BUILDER 7-STEP MODAL */}
      <BurgerBuilderModal 
        isOpen={isBuilderOpen}
        onClose={() => setIsBuilderOpen(false)}
        onAddToCart={handleAddToCart}
      />

      {/* 4. UPSELL SIDES & DRINKS MODAL */}
      <SidesAndDrinkModal 
        isOpen={isSidesModalOpen}
        onClose={() => setIsSidesModalOpen(false)}
        onAddItems={handleAddUpsellItems}
        onProceedToCart={() => setIsCartOpen(true)}
      />

      {/* 5. CART DRAWER */}
      <CartDrawer 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveFromCart}
        onOpenCheckout={() => setIsCheckoutOpen(true)}
        appliedCoupon={appliedCoupon}
      />

      {/* 6. CHECKOUT MODAL */}
      <CheckoutModal 
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cart}
        selectedStore={selectedStore}
        onOrderPlaced={handleOrderPlaced}
      />

      {/* 7. ORDER CONFIRMATION & LIVE TRACKING MODAL */}
      <OrderConfirmationModal 
        isOpen={isConfirmationOpen}
        onClose={() => setIsConfirmationOpen(false)}
        order={placedOrder}
        onOpenReview={() => setIsReviewOpen(true)}
        onReorder={handleReorder}
      />

      {/* 8. REVIEW MODAL */}
      <ReviewModal 
        isOpen={isReviewOpen}
        onClose={() => setIsReviewOpen(false)}
        orderNumber={placedOrder?.orderId || 'BRG10245'}
      />

    </div>
  );
}

export default App;
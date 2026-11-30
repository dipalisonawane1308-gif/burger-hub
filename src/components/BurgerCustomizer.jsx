import React, { useState, useMemo } from 'react';
import { CUSTOMIZATION_DATA } from '../data/burgerData';

export default function BurgerCustomizer({ burger, isOpen, onClose, onAddToCart }) {
  if (!isOpen || !burger) return null;

  // Initialize state based on burger defaults or standard defaults
  const [size, setSize] = useState(burger.defaultOptions?.size || 'Regular');
  const [bun, setBun] = useState(burger.defaultOptions?.bun || 'Classic Bun');
  const [patty, setPatty] = useState(burger.defaultOptions?.patty || 'Veg Patty');
  const [pattyQty, setPattyQty] = useState(burger.defaultOptions?.pattyQty || 'Single');
  const [cheese, setCheese] = useState(burger.defaultOptions?.cheese || 'Classic Cheese');
  
  // Toppings & Removals
  const [selectedToppings, setSelectedToppings] = useState(
    burger.defaultOptions?.toppings || ['Lettuce', 'Tomato', 'Pickles']
  );
  const [removedIngredients, setRemovedIngredients] = useState([]);
  const [selectedPremiumToppings, setSelectedPremiumToppings] = useState([]);

  // Sauce & Spice
  const [sauce, setSauce] = useState(burger.defaultOptions?.sauce || 'Signature');
  const [sauceQty, setSauceQty] = useState(burger.defaultOptions?.sauceQty || 'Regular');
  const [spiceLevel, setSpiceLevel] = useState(burger.defaultOptions?.spiceLevel || 'Medium');

  // Active section tab for easy mobile/desktop navigation
  const [activeTab, setActiveTab] = useState('size');

  // Base price according to size / patty quantity
  const sizePrice = useMemo(() => {
    if (size === 'Triple' || pattyQty === 'Triple') return 449;
    if (size === 'Double' || pattyQty === 'Double') return 349;
    return burger.price || 249;
  }, [size, pattyQty, burger.price]);

  // Bun extra
  const bunObj = CUSTOMIZATION_DATA.buns.find(b => b.name === bun) || CUSTOMIZATION_DATA.buns[0];
  const bunPrice = bunObj?.price || 0;

  // Patty extra
  const pattyObj = CUSTOMIZATION_DATA.patties.find(p => p.name === patty) || CUSTOMIZATION_DATA.patties[0];
  const pattyPrice = pattyObj?.price || 0;

  // Cheese extra
  const cheeseObj = CUSTOMIZATION_DATA.cheeses.find(c => c.name === cheese) || CUSTOMIZATION_DATA.cheeses[1];
  const cheesePrice = cheeseObj?.price || 0;

  // Mushroom or paid veggie toppings
  const mushroomPrice = selectedToppings.includes('Mushroom') ? 20 : 0;

  // Premium toppings
  const premiumToppingsTotal = selectedPremiumToppings.reduce((sum, name) => {
    const item = CUSTOMIZATION_DATA.premiumToppings.find(p => p.name === name);
    return sum + (item?.price || 0);
  }, 0);

  // Sauce extra
  const sauceExtra = sauceQty === 'Extra' ? 20 : (sauceQty === 'Double' ? 40 : 0);

  // Grand Calculated Price
  const totalPrice = sizePrice + bunPrice + pattyPrice + cheesePrice + mushroomPrice + premiumToppingsTotal + sauceExtra;

  // Toggle veggie toppings
  const handleToggleTopping = (toppingName) => {
    if (selectedToppings.includes(toppingName)) {
      setSelectedToppings(selectedToppings.filter(t => t !== toppingName));
      if (!removedIngredients.includes(toppingName)) {
        setRemovedIngredients([...removedIngredients, toppingName]);
      }
    } else {
      setSelectedToppings([...selectedToppings, toppingName]);
      setRemovedIngredients(removedIngredients.filter(t => t !== toppingName));
    }
  };

  // Toggle premium toppings
  const handleTogglePremium = (premiumName) => {
    if (selectedPremiumToppings.includes(premiumName)) {
      setSelectedPremiumToppings(selectedPremiumToppings.filter(p => p !== premiumName));
    } else {
      setSelectedPremiumToppings([...selectedPremiumToppings, premiumName]);
    }
  };

  // Handle Add To Cart
  const handleAdd = () => {
    const customizedItem = {
      id: `${burger.id}-${Date.now()}`,
      productId: burger.id,
      name: burger.name,
      image: burger.image,
      itemTotal: totalPrice,
      quantity: 1,
      customization: {
        size,
        bun,
        bunPrice,
        patty,
        pattyPrice,
        pattyQty,
        cheese,
        cheesePrice,
        toppings: selectedToppings,
        removedIngredients,
        premiumToppings: selectedPremiumToppings,
        sauce,
        sauceQty,
        sauceExtra,
        spiceLevel,
        layers: [
          `${bun} (Top)`,
          `${sauce} Sauce (${sauceQty})`,
          ...selectedPremiumToppings,
          ...selectedToppings,
          cheese !== 'No Cheese' ? cheese : null,
          `${patty} (${pattyQty})`,
          `${bun} (Bottom)`
        ].filter(Boolean)
      }
    };

    onAddToCart(customizedItem);
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-container customizer-modal" onClick={(e) => e.stopPropagation()}>
        {/* TOP HEADER */}
        <div className="customizer-header">
          <div className="customizer-title-area">
            <span className="modal-eyebrow">CUSTOMIZE YOUR BURGER 🍔</span>
            <h2>{burger.name}</h2>
            <p className="customizer-desc">{burger.description}</p>
          </div>
          <button className="modal-close-btn" onClick={onClose}>✕</button>
        </div>

        {/* NAVIGATION TABS */}
        <div className="customizer-tabs">
          <button className={activeTab === 'size' ? 'active' : ''} onClick={() => setActiveTab('size')}>
            1. Size & Patty
          </button>
          <button className={activeTab === 'bun' ? 'active' : ''} onClick={() => setActiveTab('bun')}>
            2. Bun & Cheese
          </button>
          <button className={activeTab === 'toppings' ? 'active' : ''} onClick={() => setActiveTab('toppings')}>
            3. Veggies & Extras
          </button>
          <button className={activeTab === 'sauce' ? 'active' : ''} onClick={() => setActiveTab('sauce')}>
            4. Sauce & Spice
          </button>
          <button className={activeTab === 'preview' ? 'active' : ''} onClick={() => setActiveTab('preview')}>
            5. Preview Stack 🍔
          </button>
        </div>

        {/* TAB BODY */}
        <div className="customizer-body">
          {/* TAB 1: SIZE & PATTY */}
          {activeTab === 'size' && (
            <div className="customizer-section">
              <div className="option-group">
                <label className="group-label">
                  <strong>6. SELECT SIZE</strong>
                  <small>Choose your burger appetite</small>
                </label>
                <div className="option-cards-grid">
                  {CUSTOMIZATION_DATA.sizes.map(s => (
                    <div 
                      key={s.id}
                      className={`option-card ${size === s.name ? 'selected' : ''}`}
                      onClick={() => {
                        setSize(s.name);
                        setPattyQty(s.name);
                      }}
                    >
                      <div className="card-top">
                        <strong>{s.name}</strong>
                        <span className="price-tag">₹{s.price}</span>
                      </div>
                      <small className="card-desc">{s.desc}</small>
                    </div>
                  ))}
                </div>
              </div>

              <div className="option-group">
                <label className="group-label">
                  <strong>8. SELECT PATTY</strong>
                  <small>Freshly crafted & grilled to perfection</small>
                </label>
                <div className="option-cards-grid">
                  {CUSTOMIZATION_DATA.patties.map(p => (
                    <div 
                      key={p.id}
                      className={`option-card ${patty === p.name ? 'selected' : ''}`}
                      onClick={() => setPatty(p.name)}
                    >
                      <div className="card-top">
                        <span className="bullet-dot" style={{ background: p.color }}></span>
                        <strong>{p.name}</strong>
                        <span className="price-tag">{p.tag}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="option-group">
                <label className="group-label">
                  <strong>9. PATTY QUANTITY</strong>
                  <small>Stack it high</small>
                </label>
                <div className="pill-selector">
                  {['Single', 'Double', 'Triple'].map(qty => (
                    <button 
                      key={qty} 
                      className={`pill-btn ${pattyQty === qty ? 'active' : ''}`}
                      onClick={() => {
                        setPattyQty(qty);
                        setSize(qty);
                      }}
                    >
                      {qty} Patty ({qty === 'Single' ? '₹249' : (qty === 'Double' ? '₹349' : '₹449')})
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: BUN & CHEESE */}
          {activeTab === 'bun' && (
            <div className="customizer-section">
              <div className="option-group">
                <label className="group-label">
                  <strong>7. SELECT BUN 🍞</strong>
                  <small>Freshly toasted in gourmet butter</small>
                </label>
                <div className="option-cards-grid">
                  {CUSTOMIZATION_DATA.buns.map(b => (
                    <div 
                      key={b.id}
                      className={`option-card ${bun === b.name ? 'selected' : ''}`}
                      onClick={() => setBun(b.name)}
                    >
                      <div className="card-top">
                        <span className="bun-swatch" style={{ background: b.color }}></span>
                        <strong>{b.name}</strong>
                        <span className="price-tag">{b.tag}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="option-group">
                <label className="group-label">
                  <strong>10. SELECT CHEESE 🧀</strong>
                  <small>Melted golden dairy goodness</small>
                </label>
                <div className="option-cards-grid">
                  {CUSTOMIZATION_DATA.cheeses.map(c => (
                    <div 
                      key={c.id}
                      className={`option-card ${cheese === c.name ? 'selected' : ''}`}
                      onClick={() => setCheese(c.name)}
                    >
                      <div className="card-top">
                        <span className="cheese-swatch" style={{ background: c.color }}></span>
                        <strong>{c.name}</strong>
                        <span className="price-tag">{c.tag}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: TOPPINGS & EXTRAS */}
          {activeTab === 'toppings' && (
            <div className="customizer-section">
              <div className="option-group">
                <label className="group-label">
                  <strong>11 & 16. FRESH VEGGIES & INGREDIENT REMOVAL</strong>
                  <small>Uncheck any ingredient to remove it from your burger</small>
                </label>
                <div className="checkbox-grid">
                  {CUSTOMIZATION_DATA.toppings.map(t => {
                    const isChecked = selectedToppings.includes(t.name);
                    return (
                      <label 
                        key={t.id} 
                        className={`checkbox-item ${isChecked ? 'checked' : 'unchecked'}`}
                        onClick={() => handleToggleTopping(t.name)}
                      >
                        <input 
                          type="checkbox" 
                          checked={isChecked} 
                          onChange={() => {}} 
                        />
                        <span className="custom-check">{isChecked ? '☑' : '☐'}</span>
                        <span className="topping-name">{t.name}</span>
                        {t.price > 0 && <span className="price-tag-sm">{t.tag}</span>}
                      </label>
                    );
                  })}
                </div>
                {removedIngredients.length > 0 && (
                  <div className="removed-alert">
                    <span>🚫 Removed Ingredients: </span>
                    <b>{removedIngredients.join(', ')}</b>
                  </div>
                )}
              </div>

              <div className="option-group">
                <label className="group-label">
                  <strong>12. PREMIUM TOPPINGS & EXTRAS</strong>
                  <small>Elevate your burger experience</small>
                </label>
                <div className="option-cards-grid">
                  {CUSTOMIZATION_DATA.premiumToppings.map(pt => {
                    const isSelected = selectedPremiumToppings.includes(pt.name);
                    return (
                      <div 
                        key={pt.id}
                        className={`option-card ${isSelected ? 'selected' : ''}`}
                        onClick={() => handleTogglePremium(pt.name)}
                      >
                        <div className="card-top">
                          <strong>{isSelected ? '✓ ' : '+ '}{pt.name}</strong>
                          <span className="price-tag">{pt.tag}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: SAUCE & SPICE */}
          {activeTab === 'sauce' && (
            <div className="customizer-section">
              <div className="option-group">
                <label className="group-label">
                  <strong>13. SELECT SAUCE</strong>
                  <small>Signature chef dips and drizzles</small>
                </label>
                <div className="option-cards-grid">
                  {CUSTOMIZATION_DATA.sauces.map(s => (
                    <div 
                      key={s.id}
                      className={`option-card ${sauce === s.name ? 'selected' : ''}`}
                      onClick={() => setSauce(s.name)}
                    >
                      <div className="card-top">
                        <span className="sauce-swatch" style={{ background: s.color }}></span>
                        <strong>{s.name}</strong>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="option-group">
                <label className="group-label">
                  <strong>14. SAUCE QUANTITY</strong>
                  <small>How saucy do you want it?</small>
                </label>
                <div className="pill-selector">
                  {CUSTOMIZATION_DATA.sauceQuantities.map(sq => (
                    <button 
                      key={sq.id}
                      className={`pill-btn ${sauceQty === sq.name ? 'active' : ''}`}
                      onClick={() => setSauceQty(sq.name)}
                    >
                      {sq.name} {sq.tag !== 'Standard' && `(${sq.tag})`}
                    </button>
                  ))}
                </div>
              </div>

              <div className="option-group">
                <label className="group-label">
                  <strong>15. SPICE LEVEL 🌶️</strong>
                  <small>Choose your chili heat</small>
                </label>
                <div className="option-cards-grid">
                  {CUSTOMIZATION_DATA.spiceLevels.map(sp => (
                    <div 
                      key={sp.id}
                      className={`option-card ${spiceLevel === sp.name ? 'selected' : ''}`}
                      onClick={() => setSpiceLevel(sp.name)}
                    >
                      <div className="card-top">
                        <span>{sp.icon}</span>
                        <strong>{sp.name}</strong>
                      </div>
                      <small className="card-desc">{sp.desc}</small>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: BURGER PREVIEW (Section 18) */}
          {activeTab === 'preview' && (
            <div className="customizer-section preview-section">
              <div className="preview-card-banner">
                <div className="preview-burger-graphic">
                  <div className="burger-emoji-large">🍔</div>
                  <div className="burger-stack-visual">
                    <div className="stack-layer layer-bun-top">🍞 {bun} (Top Bun)</div>
                    <div className="stack-layer layer-sauce">🥣 {sauce} Sauce ({sauceQty})</div>
                    {selectedPremiumToppings.map(p => (
                      <div key={p} className="stack-layer layer-premium">✨ {p}</div>
                    ))}
                    {selectedToppings.map(t => (
                      <div key={t} className="stack-layer layer-veg">🥗 Fresh {t}</div>
                    ))}
                    {cheese !== 'No Cheese' && (
                      <div className="stack-layer layer-cheese">🧀 {cheese} Melt</div>
                    )}
                    <div className="stack-layer layer-patty">🔥 {patty} ({pattyQty} Patty)</div>
                    <div className="stack-layer layer-bun-bottom">🍞 {bun} (Bottom Bun)</div>
                  </div>
                </div>

                <div className="preview-summary-box">
                  <h3>YOUR CRAFTED MASTERPIECE</h3>
                  <ul className="summary-list">
                    <li><strong>Size:</strong> <span>{size}</span></li>
                    <li><strong>Bun:</strong> <span>{bun} {bunPrice > 0 && `(+₹${bunPrice})`}</span></li>
                    <li><strong>Patty:</strong> <span>{patty} ({pattyQty}) {pattyPrice > 0 && `(+₹${pattyPrice})`}</span></li>
                    <li><strong>Cheese:</strong> <span>{cheese} {cheesePrice > 0 && `(+₹${cheesePrice})`}</span></li>
                    <li><strong>Sauce:</strong> <span>{sauce} ({sauceQty}) {sauceExtra > 0 && `(+₹${sauceExtra})`}</span></li>
                    <li><strong>Spice:</strong> <span>{spiceLevel}</span></li>
                    <li><strong>Toppings:</strong> <span>{selectedToppings.join(', ') || 'None'}</span></li>
                    {selectedPremiumToppings.length > 0 && (
                      <li><strong>Extras:</strong> <span>{selectedPremiumToppings.join(', ')} (+₹{premiumToppingsTotal})</span></li>
                    )}
                    {removedIngredients.length > 0 && (
                      <li className="text-red"><strong>Removed:</strong> <span>{removedIngredients.join(', ')}</span></li>
                    )}
                  </ul>

                  <div className="preview-total-row">
                    <span>TOTAL BURGER PRICE:</span>
                    <strong>₹{totalPrice}</strong>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* BOTTOM ACTION BAR */}
        <div className="customizer-footer">
          <div className="footer-price-info">
            <small>CALCULATED TOTAL</small>
            <strong>₹{totalPrice}</strong>
          </div>

          <div className="footer-actions">
            {activeTab !== 'preview' ? (
              <button 
                className="preview-tab-btn" 
                onClick={() => setActiveTab('preview')}
              >
                PREVIEW BURGER 🍔
              </button>
            ) : (
              <button 
                className="preview-tab-btn" 
                onClick={() => setActiveTab('size')}
              >
                EDIT CHOICES ✎
              </button>
            )}

            <button className="add-cart-btn" onClick={handleAdd}>
              ADD TO CART • ₹{totalPrice} →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

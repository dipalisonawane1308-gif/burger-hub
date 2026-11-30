import React, { useState } from 'react';
import { CUSTOMIZATION_DATA } from '../data/burgerData';

export default function BurgerBuilderModal({ isOpen, onClose, onAddToCart }) {
  if (!isOpen) return null;

  const [step, setStep] = useState(1);
  const totalSteps = 7;

  // Selected components
  const [selectedBun, setSelectedBun] = useState(CUSTOMIZATION_DATA.buns[2]); // Brioche default
  const [selectedPatty, setSelectedPatty] = useState(CUSTOMIZATION_DATA.patties[2]); // Crispy Chicken
  const [pattyQty, setPattyQty] = useState('Single');
  const [selectedCheese, setSelectedCheese] = useState(CUSTOMIZATION_DATA.cheeses[2]); // Cheddar
  const [selectedToppings, setSelectedToppings] = useState(['Lettuce', 'Tomato', 'Jalapeno']);
  const [selectedSauce, setSelectedSauce] = useState(CUSTOMIZATION_DATA.sauces[5]); // Chipotle
  const [sauceQty, setSauceQty] = useState('Regular');
  const [selectedSpice, setSelectedSpice] = useState(CUSTOMIZATION_DATA.spiceLevels[2]); // Spicy
  const [selectedExtras, setSelectedExtras] = useState([]);

  // Base price for custom build starts at ₹249 (or ₹349 for double, ₹449 for triple)
  const basePrice = pattyQty === 'Triple' ? 449 : (pattyQty === 'Double' ? 349 : 249);
  const bunExtra = selectedBun?.price || 0;
  const pattyExtra = selectedPatty?.price || 0;
  const cheeseExtra = selectedCheese?.price || 0;
  const extrasTotal = selectedExtras.reduce((acc, curr) => {
    const item = CUSTOMIZATION_DATA.premiumToppings.find(p => p.name === curr);
    return acc + (item?.price || 0);
  }, 0);
  const sauceExtra = sauceQty === 'Extra' ? 20 : (sauceQty === 'Double' ? 40 : 0);

  const totalPrice = basePrice + bunExtra + pattyExtra + cheeseExtra + extrasTotal + sauceExtra;

  // Toggle toppings
  const handleToggleTopping = (name) => {
    if (selectedToppings.includes(name)) {
      setSelectedToppings(selectedToppings.filter(t => t !== name));
    } else {
      setSelectedToppings([...selectedToppings, name]);
    }
  };

  // Toggle extras
  const handleToggleExtra = (name) => {
    if (selectedExtras.includes(name)) {
      setSelectedExtras(selectedExtras.filter(e => e !== name));
    } else {
      setSelectedExtras([...selectedExtras, name]);
    }
  };

  // Add to cart
  const handleAddToCart = () => {
    const customBurgerItem = {
      id: `custom-burger-${Date.now()}`,
      name: `Custom Crafted Burger (${selectedPatty.name})`,
      image: '/images/burger.jpg',
      itemTotal: totalPrice,
      quantity: 1,
      isCustomBurger: true,
      customization: {
        bun: selectedBun.name,
        patty: `${selectedPatty.name} (${pattyQty})`,
        cheese: selectedCheese.name,
        toppings: selectedToppings,
        extras: selectedExtras,
        sauce: `${selectedSauce.name} (${sauceQty})`,
        spice: selectedSpice.name,
        layers: [
          `${selectedBun.name} (Top)`,
          `${selectedSauce.name} Sauce`,
          ...selectedToppings,
          ...selectedExtras,
          selectedCheese.name !== 'No Cheese' ? selectedCheese.name : null,
          `${selectedPatty.name} (${pattyQty})`,
          `${selectedBun.name} (Bottom)`
        ].filter(Boolean)
      }
    };

    onAddToCart(customBurgerItem);
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-container builder-modal-container" onClick={(e) => e.stopPropagation()}>
        {/* HEADER */}
        <div className="builder-header">
          <div>
            <span className="modal-eyebrow">🔥 MAJOR FEATURE</span>
            <h2>BUILD YOUR BURGER</h2>
            <div className="step-indicator">
              STEP {step} OF {totalSteps}: {
                step === 1 ? 'Choose Bun 🍞' :
                step === 2 ? 'Choose Patty & Quantity 🥩' :
                step === 3 ? 'Choose Cheese 🧀' :
                step === 4 ? 'Choose Toppings 🥗' :
                step === 5 ? 'Choose Sauce 🥣' :
                step === 6 ? 'Choose Spice Level 🌶️' : 'Add Premium Extras ✨'
              }
            </div>
          </div>
          <button className="modal-close-btn" onClick={onClose}>✕</button>
        </div>

        {/* PROGRESS BAR */}
        <div className="builder-progress-track">
          <div 
            className="builder-progress-fill" 
            style={{ width: `${(step / totalSteps) * 100}%` }}
          ></div>
        </div>

        {/* MAIN LAYOUT: CHOICES ON LEFT, LIVE VISUAL STACK ON RIGHT */}
        <div className="builder-grid-layout">
          <div className="builder-options-panel">
            {/* STEP 1: BUN */}
            {step === 1 && (
              <div className="builder-step-content">
                <h3>Select Your Freshly Baked Bun</h3>
                <div className="option-cards-grid">
                  {CUSTOMIZATION_DATA.buns.map(bun => (
                    <div 
                      key={bun.id}
                      className={`option-card ${selectedBun.id === bun.id ? 'selected' : ''}`}
                      onClick={() => setSelectedBun(bun)}
                    >
                      <div className="card-top">
                        <span className="bun-swatch" style={{ background: bun.color }}></span>
                        <strong>{bun.name}</strong>
                        <span className="price-tag">{bun.tag}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* STEP 2: PATTY */}
            {step === 2 && (
              <div className="builder-step-content">
                <h3>Select Patty & Quantity</h3>
                <div className="option-cards-grid">
                  {CUSTOMIZATION_DATA.patties.map(patty => (
                    <div 
                      key={patty.id}
                      className={`option-card ${selectedPatty.id === patty.id ? 'selected' : ''}`}
                      onClick={() => setSelectedPatty(patty)}
                    >
                      <div className="card-top">
                        <span className="bullet-dot" style={{ background: patty.color }}></span>
                        <strong>{patty.name}</strong>
                        <span className="price-tag">{patty.tag}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="qty-subgroup" style={{ marginTop: '20px' }}>
                  <label><strong>Patty Quantity:</strong></label>
                  <div className="pill-selector">
                    {['Single', 'Double', 'Triple'].map(qty => (
                      <button 
                        key={qty}
                        className={`pill-btn ${pattyQty === qty ? 'active' : ''}`}
                        onClick={() => setPattyQty(qty)}
                      >
                        {qty} ({qty === 'Single' ? '₹249' : (qty === 'Double' ? '₹349' : '₹449')})
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* STEP 3: CHEESE */}
            {step === 3 && (
              <div className="builder-step-content">
                <h3>Select Cheese Layer</h3>
                <div className="option-cards-grid">
                  {CUSTOMIZATION_DATA.cheeses.map(cheese => (
                    <div 
                      key={cheese.id}
                      className={`option-card ${selectedCheese.id === cheese.id ? 'selected' : ''}`}
                      onClick={() => setSelectedCheese(cheese)}
                    >
                      <div className="card-top">
                        <span className="cheese-swatch" style={{ background: cheese.color }}></span>
                        <strong>{cheese.name}</strong>
                        <span className="price-tag">{cheese.tag}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* STEP 4: TOPPINGS */}
            {step === 4 && (
              <div className="builder-step-content">
                <h3>Pick Fresh Veggie Toppings</h3>
                <div className="checkbox-grid">
                  {CUSTOMIZATION_DATA.toppings.map(top => {
                    const isChecked = selectedToppings.includes(top.name);
                    return (
                      <label 
                        key={top.id}
                        className={`checkbox-item ${isChecked ? 'checked' : 'unchecked'}`}
                        onClick={() => handleToggleTopping(top.name)}
                      >
                        <input type="checkbox" checked={isChecked} onChange={() => {}} />
                        <span className="custom-check">{isChecked ? '☑' : '☐'}</span>
                        <span className="topping-name">{top.name}</span>
                        {top.price > 0 && <span className="price-tag-sm">{top.tag}</span>}
                      </label>
                    );
                  })}
                </div>
              </div>
            )}

            {/* STEP 5: SAUCE */}
            {step === 5 && (
              <div className="builder-step-content">
                <h3>Select Sauce & Quantity</h3>
                <div className="option-cards-grid">
                  {CUSTOMIZATION_DATA.sauces.map(sauce => (
                    <div 
                      key={sauce.id}
                      className={`option-card ${selectedSauce.id === sauce.id ? 'selected' : ''}`}
                      onClick={() => setSelectedSauce(sauce)}
                    >
                      <div className="card-top">
                        <span className="sauce-swatch" style={{ background: sauce.color }}></span>
                        <strong>{sauce.name}</strong>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="qty-subgroup" style={{ marginTop: '20px' }}>
                  <label><strong>Sauce Quantity:</strong></label>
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
              </div>
            )}

            {/* STEP 6: SPICE */}
            {step === 6 && (
              <div className="builder-step-content">
                <h3>Choose Spice Level</h3>
                <div className="option-cards-grid">
                  {CUSTOMIZATION_DATA.spiceLevels.map(sp => (
                    <div 
                      key={sp.id}
                      className={`option-card ${selectedSpice.id === sp.id ? 'selected' : ''}`}
                      onClick={() => setSelectedSpice(sp)}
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
            )}

            {/* STEP 7: EXTRAS */}
            {step === 7 && (
              <div className="builder-step-content">
                <h3>Add Premium Gourmet Extras</h3>
                <div className="option-cards-grid">
                  {CUSTOMIZATION_DATA.premiumToppings.map(pt => {
                    const isSelected = selectedExtras.includes(pt.name);
                    return (
                      <div 
                        key={pt.id}
                        className={`option-card ${isSelected ? 'selected' : ''}`}
                        onClick={() => handleToggleExtra(pt.name)}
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
            )}
          </div>

          {/* RIGHT PANEL: LIVE VISUAL PREVIEW STACK (Section 18) */}
          <div className="builder-stack-panel">
            <div className="stack-header">
              <span>LIVE BURGER STACK</span>
              <strong>₹{totalPrice}</strong>
            </div>

            <div className="live-layers-tower">
              {/* TOP BUN */}
              <div className="tower-item tower-bun-top">
                <span>🍞</span> {selectedBun.name} (Top)
              </div>

              {/* SAUCE */}
              {step >= 5 && (
                <div className="tower-item tower-sauce">
                  <span>🥣</span> {selectedSauce.name} ({sauceQty})
                </div>
              )}

              {/* TOPPINGS */}
              {step >= 4 && selectedToppings.map(t => (
                <div key={t} className="tower-item tower-veg">
                  <span>🥗</span> {t}
                </div>
              ))}

              {/* EXTRAS */}
              {step >= 7 && selectedExtras.map(e => (
                <div key={e} className="tower-item tower-extra">
                  <span>✨</span> {e}
                </div>
              ))}

              {/* CHEESE */}
              {step >= 3 && selectedCheese.name !== 'No Cheese' && (
                <div className="tower-item tower-cheese">
                  <span>🧀</span> {selectedCheese.name}
                </div>
              )}

              {/* PATTY */}
              {step >= 2 && (
                <div className="tower-item tower-patty">
                  <span>🔥</span> {selectedPatty.name} ({pattyQty})
                </div>
              )}

              {/* BOTTOM BUN */}
              <div className="tower-item tower-bun-bottom">
                <span>🍞</span> {selectedBun.name} (Bottom)
              </div>
            </div>

            <div className="stack-footer">
              <small>TOTAL PRICE</small>
              <strong>₹{totalPrice}</strong>
            </div>
          </div>
        </div>

        {/* CONTROLS FOOTER */}
        <div className="builder-footer">
          <button 
            className="builder-back-btn" 
            disabled={step === 1}
            onClick={() => setStep(step - 1)}
          >
            ← BACK
          </button>

          <div className="builder-footer-info">
            <span>Current Total: <strong>₹{totalPrice}</strong></span>
          </div>

          {step < totalSteps ? (
            <button 
              className="builder-next-btn"
              onClick={() => setStep(step + 1)}
            >
              NEXT STEP →
            </button>
          ) : (
            <button 
              className="builder-add-btn"
              onClick={handleAddToCart}
            >
              ADD TO CART • ₹{totalPrice} 🛒
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

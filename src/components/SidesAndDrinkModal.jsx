import React, { useState } from 'react';
import { UPSELL_ITEMS } from '../data/burgerData';

export default function SidesAndDrinkModal({ isOpen, onClose, onAddItems, onProceedToCart }) {
  if (!isOpen) return null;

  const [selectedItems, setSelectedItems] = useState([]);

  const toggleItem = (item) => {
    if (selectedItems.some(i => i.id === item.id)) {
      setSelectedItems(selectedItems.filter(i => i.id !== item.id));
    } else {
      setSelectedItems([...selectedItems, item]);
    }
  };

  const handleAddAndProceed = () => {
    if (selectedItems.length > 0) {
      onAddItems(selectedItems);
    }
    onProceedToCart();
    onClose();
  };

  const sides = UPSELL_ITEMS.filter(i => i.category === 'side');
  const drinks = UPSELL_ITEMS.filter(i => i.category === 'drink');
  const desserts = UPSELL_ITEMS.filter(i => i.category === 'dessert');

  const extraTotal = selectedItems.reduce((acc, curr) => acc + curr.price, 0);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-container upsell-modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <span className="modal-eyebrow">MAKE IT A FEAST 🍟🥤</span>
            <h2>ADD SIDES, DRINKS & DESSERT</h2>
          </div>
          <button className="modal-close-btn" onClick={onClose}>✕</button>
        </div>

        <p className="modal-subtext">
          No burger is complete without crunchy sides and ice-cold refreshments!
        </p>

        <div className="upsell-body">
          {/* SIDES */}
          <div className="upsell-group">
            <h3 className="upsell-group-title">🍟 Add Crispy Sides</h3>
            <div className="upsell-cards-grid">
              {sides.map(item => {
                const isSelected = selectedItems.some(i => i.id === item.id);
                return (
                  <div 
                    key={item.id}
                    className={`upsell-card ${isSelected ? 'selected' : ''}`}
                    onClick={() => toggleItem(item)}
                  >
                    {item.image ? (
                      <img src={item.image} alt={item.name} className="upsell-item-thumb" />
                    ) : (
                      <span className="item-icon">{item.icon}</span>
                    )}
                    <div className="item-info">
                      <strong>{item.name}</strong>
                      <span className="price-tag">₹{item.price}</span>
                    </div>
                    <button className="select-badge">{isSelected ? 'ADDED ✓' : '+ ADD'}</button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* DRINKS */}
          <div className="upsell-group">
            <h3 className="upsell-group-title">🥤 Chilled Cold Drinks</h3>
            <div className="upsell-cards-grid">
              {drinks.map(item => {
                const isSelected = selectedItems.some(i => i.id === item.id);
                return (
                  <div 
                    key={item.id}
                    className={`upsell-card ${isSelected ? 'selected' : ''}`}
                    onClick={() => toggleItem(item)}
                  >
                    {item.image ? (
                      <img src={item.image} alt={item.name} className="upsell-item-thumb" />
                    ) : (
                      <span className="item-icon">{item.icon}</span>
                    )}
                    <div className="item-info">
                      <strong>{item.name}</strong>
                      <span className="price-tag">₹{item.price}</span>
                    </div>
                    <button className="select-badge">{isSelected ? 'ADDED ✓' : '+ ADD'}</button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* DESSERTS */}
          <div className="upsell-group">
            <h3 className="upsell-group-title">🍰 Sweet Treats</h3>
            <div className="upsell-cards-grid">
              {desserts.map(item => {
                const isSelected = selectedItems.some(i => i.id === item.id);
                return (
                  <div 
                    key={item.id}
                    className={`upsell-card ${isSelected ? 'selected' : ''}`}
                    onClick={() => toggleItem(item)}
                  >
                    {item.image ? (
                      <img src={item.image} alt={item.name} className="upsell-item-thumb" />
                    ) : (
                      <span className="item-icon">{item.icon}</span>
                    )}
                    <div className="item-info">
                      <strong>{item.name}</strong>
                      <span className="price-tag">₹{item.price}</span>
                    </div>
                    <button className="select-badge">{isSelected ? 'ADDED ✓' : '+ ADD'}</button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="modal-footer upsell-footer">
          <button className="skip-btn" onClick={() => { onProceedToCart(); onClose(); }}>
            SKIP TO CART →
          </button>

          <button className="add-cart-btn" onClick={handleAddAndProceed}>
            {selectedItems.length > 0 ? `ADD ${selectedItems.length} ITEMS (+₹${extraTotal}) & VIEW CART` : 'VIEW CART 🛒'}
          </button>
        </div>
      </div>
    </div>
  );
}

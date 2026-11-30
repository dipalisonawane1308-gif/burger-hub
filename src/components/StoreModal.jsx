import React from 'react';
import { STORES } from '../data/burgerData';

export default function StoreModal({ isOpen, onClose, selectedStore, onSelectStore }) {
  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-container store-modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <span className="modal-eyebrow">📍 LOCATION</span>
            <h2>SELECT YOUR STORE</h2>
          </div>
          <button className="modal-close-btn" onClick={onClose}>✕</button>
        </div>

        <p className="modal-subtext">
          Choose a Burger Hub near you for the fastest delivery or freshest counter pickup.
        </p>

        <div className="store-list">
          {STORES.map((store) => {
            const isSelected = selectedStore.id === store.id;
            return (
              <div 
                key={store.id} 
                className={`store-card ${isSelected ? 'selected' : ''}`}
                onClick={() => {
                  onSelectStore(store);
                  onClose();
                }}
              >
                <div className="store-card-info">
                  <div className="store-title-row">
                    <h3>{store.name}</h3>
                    <span className="distance-badge">{store.distance}</span>
                  </div>
                  <p className="store-address">{store.address}</p>
                  <div className="store-timing-row">
                    <span className="status-dot"></span>
                    <span className="store-timing">{store.timing}</span>
                  </div>
                </div>

                <div className="store-card-action">
                  <button className={`store-order-btn ${isSelected ? 'active-store' : ''}`}>
                    {isSelected ? 'SELECTED ✓' : 'ORDER HERE →'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

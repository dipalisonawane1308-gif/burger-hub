import React from 'react';

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQty,
  onRemoveItem,
  onOpenCheckout,
  appliedCoupon,
  rewardDiscount = 0,
  orderType = 'DELIVERY'
}) {
  if (!isOpen) return null;

  // Subtotal
  const subtotal = cartItems.reduce((acc, item) => acc + (item.itemTotal * item.quantity), 0);
  
  // Coupon Discount
  const couponDiscount = appliedCoupon ? appliedCoupon.discount : 0;
  
  // Total Discount
  const totalDiscount = couponDiscount + rewardDiscount;

  // Delivery fee (₹40 for delivery, ₹0 for pickup/dine-in)
  const deliveryFee = orderType === 'DELIVERY' && cartItems.length > 0 ? 40 : 0;

  // 5% GST
  const taxableAmount = Math.max(0, subtotal - totalDiscount);
  const tax = Math.round(taxableAmount * 0.05);

  // Grand Total
  const total = Math.max(0, taxableAmount + deliveryFee + tax);

  return (
    <div className="modal-backdrop drawer-backdrop" onClick={onClose}>
      <div className="cart-drawer-container" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <div className="drawer-title-row">
            <h2>YOUR CART 🛒</h2>
            <span className="cart-count-pill">{cartItems.length} items</span>
          </div>
          <button className="modal-close-btn" onClick={onClose}>✕</button>
        </div>

        {cartItems.length === 0 ? (
          <div className="cart-empty-state">
            <span className="empty-cart-emoji">🍔</span>
            <h3>Your cart is empty!</h3>
            <p>Add some juicy burgers and crispy fries to get this feast rolling.</p>
            <button className="browse-menu-btn" onClick={onClose}>
              BROWSE MENU →
            </button>
          </div>
        ) : (
          <>
            <div className="cart-items-list">
              {cartItems.map((item) => (
                <div key={item.id} className="cart-item-card">
                  <div className="cart-item-main">
                    {item.image && (
                      <img src={item.image} alt={item.name} className="cart-item-thumb" />
                    )}
                    <div className="cart-item-details">
                      <h4>{item.name}</h4>
                      {item.customization && (
                        <div className="cart-customization-tags">
                          <span>{item.customization.bun}</span> • 
                          <span>{item.customization.patty}</span> • 
                          {item.customization.cheese !== 'No Cheese' && <span>{item.customization.cheese} • </span>}
                          {item.customization.toppings?.length > 0 && <span>{item.customization.toppings.join(', ')} • </span>}
                          <span>{item.customization.sauce}</span>
                        </div>
                      )}
                      {item.customization?.removedIngredients?.length > 0 && (
                        <div className="removed-note">
                          No {item.customization.removedIngredients.join(', ')}
                        </div>
                      )}
                      <div className="cart-item-price">₹{item.itemTotal}</div>
                    </div>

                    <div className="cart-item-controls">
                      <div className="qty-counter">
                        <button onClick={() => onUpdateQty(item.id, item.quantity - 1)}>-</button>
                        <span>{item.quantity}</span>
                        <button onClick={() => onUpdateQty(item.id, item.quantity + 1)}>+</button>
                      </div>
                      <button className="delete-item-btn" onClick={() => onRemoveItem(item.id)}>🗑</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* BILL SUMMARY */}
            <div className="bill-summary-box">
              <div className="bill-row">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>

              {totalDiscount > 0 && (
                <div className="bill-row discount-row">
                  <span>Discount {appliedCoupon ? `(${appliedCoupon.code})` : ''}</span>
                  <span>-₹{totalDiscount}</span>
                </div>
              )}

              <div className="bill-row">
                <span>Delivery Fee ({orderType})</span>
                <span>{deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}</span>
              </div>

              <div className="bill-row">
                <span>Tax & Packaging (5% GST)</span>
                <span>₹{tax}</span>
              </div>

              <div className="bill-divider"></div>

              <div className="bill-row total-row">
                <strong>TOTAL</strong>
                <strong>₹{total}</strong>
              </div>

              <button 
                className="checkout-proceed-btn"
                onClick={() => {
                  onClose();
                  onOpenCheckout({ subtotal, totalDiscount, deliveryFee, tax, total });
                }}
              >
                PROCEED TO CHECKOUT • ₹{total} →
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

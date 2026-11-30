import React, { useState, useEffect } from 'react';

export default function OrderConfirmationModal({
  isOpen,
  onClose,
  order,
  onOpenReview,
  onReorder
}) {
  if (!isOpen || !order) return null;

  // Simulate kitchen station progress through real-time stages
  const stages = [
    { key: 'CONFIRMED', label: 'Order Confirmed', icon: '✓' },
    { key: 'PREP', label: 'Ingredients Prepared', icon: '🥗' },
    { key: 'GRILLING', label: 'Patty Grilling 🔥', icon: '🥩' },
    { key: 'ASSEMBLY', label: 'Burger Assembly', icon: '🍔' },
    { key: 'QUALITY_CHECK', label: 'Quality Check', icon: '🔎' },
    { key: 'PACKED', label: 'Packed & Sealed', icon: '📦' },
    { key: 'READY', label: 'Ready / Out for Delivery', icon: '🛵' }
  ];

  const [currentStageIndex, setCurrentStageIndex] = useState(2); // Patty Grilling by default

  useEffect(() => {
    // Automatically advance stage every 10 seconds to simulate a live kitchen
    const timer = setInterval(() => {
      setCurrentStageIndex((prev) => (prev < stages.length - 1 ? prev + 1 : prev));
    }, 12000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-container confirmation-modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="confirm-top-pill">🎉 ORDER CONFIRMED!</div>
          <button className="modal-close-btn" onClick={onClose}>✕</button>
        </div>

        <div className="confirmation-hero">
          <div className="order-id-badge">Order ID: <strong>#{order.orderId}</strong></div>
          <h2>BIG. JUICY. ON THE WAY! 🍔</h2>
          <p className="eta-text">Estimated Arrival: <strong>25–30 Minutes</strong></p>
        </div>

        <div className="confirmation-body">
          {/* 38. KITCHEN TRACKING STEPPER */}
          <div className="kitchen-tracking-box">
            <div className="section-subtitle">38. LIVE KITCHEN PIPELINE STATUS</div>
            <div className="stepper-horizontal">
              {stages.map((stage, idx) => {
                const isCompleted = idx < currentStageIndex;
                const isCurrent = idx === currentStageIndex;
                return (
                  <div 
                    key={stage.key}
                    className={`step-node ${isCompleted ? 'completed' : ''} ${isCurrent ? 'current' : ''}`}
                  >
                    <div className="step-circle">
                      {isCompleted ? '✓' : stage.icon}
                    </div>
                    <span className="step-label">{stage.label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 47 & 48. DELIVERY PARTNER CARD */}
          {order.orderType === 'DELIVERY' && (
            <div className="delivery-partner-card">
              <div className="partner-avatar">🛵</div>
              <div className="partner-details">
                <span className="partner-role">DELIVERY PARTNER</span>
                <h4>Rahul Sharma (Ather 450X)</h4>
                <div className="partner-meta">
                  <span>⭐ 4.9 Rating</span> • <span>ETA: 12 min</span>
                </div>
              </div>
              <button className="contact-partner-btn" onClick={() => alert('Calling Rahul at +91 91234 56789...')}>
                📞 CALL
              </button>
            </div>
          )}

          {/* DINE-IN OR PICKUP BADGE */}
          {order.orderType === 'DINE_IN' && (
            <div className="pickup-summary-pill">
              🪑 Table <strong>{order.dineIn?.tableNo || 'T14'}</strong> • <strong>{order.dineIn?.guests || 2} Guests</strong> • Our servers will bring the food directly to your table!
            </div>
          )}

          {order.orderType === 'PICKUP' && (
            <div className="pickup-summary-pill">
              🏪 Counter Pickup at <strong>{order.store}</strong> • Ready at <strong>{order.pickup?.time || '07:30 PM'}</strong>
            </div>
          )}

          {/* ORDER ITEMS SUMMARY */}
          <div className="order-receipt-summary">
            <h4>Ordered Items</h4>
            <div className="receipt-items-list">
              {order.items.map((item, idx) => (
                <div key={idx} className="receipt-row">
                  <div>
                    <strong>{item.name}</strong> x{item.quantity}
                    {item.customization && (
                      <small className="receipt-custom-line">
                        ({item.customization.bun}, {item.customization.patty}, {item.customization.sauce})
                      </small>
                    )}
                  </div>
                  <span>₹{item.itemTotal * item.quantity}</span>
                </div>
              ))}
            </div>

            <div className="receipt-divider"></div>

            <div className="receipt-row receipt-total">
              <strong>Paid ({order.paymentMethod})</strong>
              <strong>₹{order.pricing.total}</strong>
            </div>
          </div>
        </div>

        {/* FOOTER ACTIONS: REORDER & RATE */}
        <div className="confirmation-footer">
          <button className="reorder-btn" onClick={() => { onReorder(order); onClose(); }}>
            🔄 REORDER AGAIN
          </button>

          <button className="rate-btn" onClick={() => { onOpenReview(order); onClose(); }}>
            ⭐ RATE YOUR MEAL
          </button>

          <button className="done-btn" onClick={onClose}>
            CONTINUE BROWSING →
          </button>
        </div>
      </div>
    </div>
  );
}

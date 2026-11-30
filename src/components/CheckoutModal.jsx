import React, { useState } from 'react';
import { COUPONS } from '../data/burgerData';

export default function CheckoutModal({
  isOpen,
  onClose,
  cartItems,
  selectedStore,
  onOrderPlaced
}) {
  if (!isOpen) return null;

  // 26. Order Type: DELIVERY, PICKUP, DINE_IN
  const [orderType, setOrderType] = useState('DELIVERY');

  // 27. Delivery Address
  const [addressType, setAddressType] = useState('Home');
  const [flatNo, setFlatNo] = useState('Flat 402, Marvel Heights');
  const [street, setStreet] = useState('Baner Link Road');
  const [area, setArea] = useState('Baner');
  const [city, setCity] = useState('Pune');
  const [pincode, setPincode] = useState('411045');

  // 28. Delivery Time
  const [deliveryTimeType, setDeliveryTimeType] = useState('ASAP');
  const [scheduledSlot, setScheduledSlot] = useState('07:30 PM');

  // 29. Pickup details
  const [pickupTime, setPickupTime] = useState('07:30 PM');

  // 30. Dine-In details
  const [tableNo, setTableNo] = useState('T14');
  const [guests, setGuests] = useState(2);

  // 31. Customer details
  const [fullName, setFullName] = useState('Dipal Roy');
  const [mobile, setMobile] = useState('+91 98765 43210');
  const [email, setEmail] = useState('dipal@burgerhub.in');

  // 32. Special instructions
  const [specialInstructions, setSpecialInstructions] = useState('Please make the burger extra crispy');

  // 33. Coupon
  const [couponInput, setCouponInput] = useState('BURGER50');
  const [appliedCoupon, setAppliedCoupon] = useState({ code: 'BURGER50', discount: 50, title: 'Flat ₹50 OFF' });
  const [couponError, setCouponError] = useState('');

  // 34. Rewards
  const availablePoints = 650;
  const [redeemPoints, setRedeemPoints] = useState(false);
  const rewardDiscount = redeemPoints ? 50 : 0; // 500 points = ₹50 OFF

  // 36. Payment
  const [paymentMethod, setPaymentMethod] = useState('UPI');

  // Calculations
  const subtotal = cartItems.reduce((acc, item) => acc + (item.itemTotal * item.quantity), 0);
  const couponDiscount = appliedCoupon ? appliedCoupon.discount : 0;
  const totalDiscount = couponDiscount + rewardDiscount;
  const deliveryFee = orderType === 'DELIVERY' ? 40 : 0;
  const taxable = Math.max(0, subtotal - totalDiscount);
  const tax = Math.round(taxable * 0.05);
  const total = Math.max(0, taxable + deliveryFee + tax);

  // Apply coupon handler
  const handleApplyCoupon = () => {
    setCouponError('');
    const code = couponInput.trim().toUpperCase();
    const found = COUPONS.find(c => c.code === code);
    if (!found) {
      setCouponError('Invalid coupon code. Try BURGER50, BOGO, or COMBO20');
      return;
    }
    if (subtotal < found.minOrder) {
      setCouponError(`Min order value of ₹${found.minOrder} required for ${found.code}`);
      return;
    }
    setAppliedCoupon(found);
  };

  // Submit Order
  const handlePlaceOrder = () => {
    const orderData = {
      orderId: `BRG${Math.floor(10000 + Math.random() * 90000)}`,
      orderType,
      store: selectedStore.name,
      customer: { fullName, mobile, email },
      address: orderType === 'DELIVERY' ? { addressType, flatNo, street, area, city, pincode } : null,
      dineIn: orderType === 'DINE_IN' ? { tableNo, guests } : null,
      pickup: orderType === 'PICKUP' ? { time: pickupTime } : null,
      deliveryTime: orderType === 'DELIVERY' ? (deliveryTimeType === 'ASAP' ? 'ASAP (25–35 min)' : scheduledSlot) : null,
      specialInstructions,
      items: cartItems,
      pricing: { subtotal, discount: totalDiscount, deliveryFee, tax, total },
      couponApplied: appliedCoupon?.code,
      rewardPointsUsed: redeemPoints ? 500 : 0,
      paymentMethod,
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    onOrderPlaced(orderData);
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-container checkout-modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <span className="modal-eyebrow">FINAL STEP</span>
            <h2>CHECKOUT & PAYMENT</h2>
          </div>
          <button className="modal-close-btn" onClick={onClose}>✕</button>
        </div>

        <div className="checkout-body">
          {/* 26. ORDER TYPE */}
          <div className="checkout-section">
            <h3 className="section-title">26. HOW DO YOU WANT YOUR ORDER?</h3>
            <div className="order-type-tabs">
              <button 
                className={`type-tab ${orderType === 'DELIVERY' ? 'active' : ''}`}
                onClick={() => setOrderType('DELIVERY')}
              >
                <span className="tab-icon">🚗</span>
                <strong>DELIVERY</strong>
                <small>Delivered to door</small>
              </button>

              <button 
                className={`type-tab ${orderType === 'PICKUP' ? 'active' : ''}`}
                onClick={() => setOrderType('PICKUP')}
              >
                <span className="tab-icon">🏪</span>
                <strong>PICKUP</strong>
                <small>Ready in 15 mins</small>
              </button>

              <button 
                className={`type-tab ${orderType === 'DINE_IN' ? 'active' : ''}`}
                onClick={() => setOrderType('DINE_IN')}
              >
                <span className="tab-icon">🪑</span>
                <strong>DINE-IN</strong>
                <small>Table QR Detected</small>
              </button>
            </div>
          </div>

          {/* 27. DELIVERY ADDRESS OR PICKUP/DINE-IN INFO */}
          {orderType === 'DELIVERY' && (
            <div className="checkout-section">
              <h3 className="section-title">27. DELIVERY ADDRESS</h3>
              <div className="address-type-pills">
                {['Home', 'Work', 'Other'].map(type => (
                  <button 
                    key={type}
                    className={`pill-btn ${addressType === type ? 'active' : ''}`}
                    onClick={() => setAddressType(type)}
                  >
                    {type}
                  </button>
                ))}
              </div>

              <div className="input-grid">
                <input 
                  type="text" 
                  placeholder="Flat / House No." 
                  value={flatNo} 
                  onChange={(e) => setFlatNo(e.target.value)} 
                />
                <input 
                  type="text" 
                  placeholder="Street / Society" 
                  value={street} 
                  onChange={(e) => setStreet(e.target.value)} 
                />
                <input 
                  type="text" 
                  placeholder="Area / Locality" 
                  value={area} 
                  onChange={(e) => setArea(e.target.value)} 
                />
                <input 
                  type="text" 
                  placeholder="City" 
                  value={city} 
                  onChange={(e) => setCity(e.target.value)} 
                />
                <input 
                  type="text" 
                  placeholder="Pincode" 
                  value={pincode} 
                  onChange={(e) => setPincode(e.target.value)} 
                />
              </div>

              {/* 28. DELIVERY TIME */}
              <div className="delivery-timing-area" style={{ marginTop: '16px' }}>
                <h4 style={{ fontSize: '13px', marginBottom: '8px' }}>28. DELIVERY TIME</h4>
                <div className="pill-selector">
                  <button 
                    className={`pill-btn ${deliveryTimeType === 'ASAP' ? 'active' : ''}`}
                    onClick={() => setDeliveryTimeType('ASAP')}
                  >
                    ⚡ ASAP (25–35 min)
                  </button>
                  <button 
                    className={`pill-btn ${deliveryTimeType === 'SCHEDULE' ? 'active' : ''}`}
                    onClick={() => setDeliveryTimeType('SCHEDULE')}
                  >
                    📅 Schedule Slot
                  </button>
                </div>

                {deliveryTimeType === 'SCHEDULE' && (
                  <div className="slot-selector" style={{ marginTop: '10px' }}>
                    {['07:00 PM', '07:30 PM', '08:00 PM', '08:30 PM'].map(slot => (
                      <button 
                        key={slot}
                        className={`slot-chip ${scheduledSlot === slot ? 'active' : ''}`}
                        onClick={() => setScheduledSlot(slot)}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* 29. PICKUP VIEW */}
          {orderType === 'PICKUP' && (
            <div className="checkout-section info-card-block">
              <h3 className="section-title">29. PICKUP DETAILS</h3>
              <div className="pickup-box">
                <div><strong>Store:</strong> {selectedStore.name}</div>
                <div><strong>Estimated Prep:</strong> 15 Minutes</div>
                <div><strong>Pickup Ready By:</strong> {pickupTime}</div>
                <small style={{ color: '#888' }}>Show your Order ID at the pickup counter.</small>
              </div>
            </div>
          )}

          {/* 30. DINE-IN VIEW */}
          {orderType === 'DINE_IN' && (
            <div className="checkout-section info-card-block">
              <h3 className="section-title">30. DINE-IN TABLE ORDER</h3>
              <div className="dine-in-box">
                <div className="qr-detected-pill">✓ SCAN TABLE QR DETECTED</div>
                <div className="dine-in-inputs">
                  <div>
                    <label>Table Number:</label>
                    <input 
                      type="text" 
                      value={tableNo} 
                      onChange={(e) => setTableNo(e.target.value)} 
                    />
                  </div>
                  <div>
                    <label>Guests Count:</label>
                    <input 
                      type="number" 
                      value={guests} 
                      onChange={(e) => setGuests(Number(e.target.value))} 
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 31. CUSTOMER DETAILS */}
          <div className="checkout-section">
            <h3 className="section-title">31. CUSTOMER DETAILS</h3>
            <div className="input-grid three-col">
              <input 
                type="text" 
                placeholder="Full Name" 
                value={fullName} 
                onChange={(e) => setFullName(e.target.value)} 
              />
              <input 
                type="text" 
                placeholder="Mobile Number" 
                value={mobile} 
                onChange={(e) => setMobile(e.target.value)} 
              />
              <input 
                type="email" 
                placeholder="Email Address" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
              />
            </div>
          </div>

          {/* 32. SPECIAL INSTRUCTIONS */}
          <div className="checkout-section">
            <h3 className="section-title">32. SPECIAL INSTRUCTIONS</h3>
            <input 
              type="text" 
              className="note-input"
              placeholder="e.g. Please make the burger extra crispy, hold onions" 
              value={specialInstructions} 
              onChange={(e) => setSpecialInstructions(e.target.value)} 
            />
          </div>

          {/* 33. COUPON & 34. REWARDS */}
          <div className="checkout-section">
            <h3 className="section-title">33 & 34. COUPON & REWARDS</h3>
            <div className="coupon-apply-row">
              <input 
                type="text" 
                placeholder="Enter Promo Code (e.g. BURGER50)" 
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value)}
              />
              <button className="apply-btn" onClick={handleApplyCoupon}>APPLY</button>
            </div>
            {couponError && <span className="input-error">{couponError}</span>}
            {appliedCoupon && (
              <div className="coupon-success-pill">
                🎟️ {appliedCoupon.code} applied! -₹{appliedCoupon.discount} OFF
              </div>
            )}

            {/* REWARDS */}
            <div className="rewards-redemption-box">
              <div className="rewards-info">
                <span>BURGER REWARDS: <strong>{availablePoints} Points Available</strong></span>
                <small>500 Points = ₹50 OFF</small>
              </div>
              <label className="redeem-checkbox">
                <input 
                  type="checkbox" 
                  checked={redeemPoints} 
                  onChange={(e) => setRedeemPoints(e.target.checked)} 
                />
                <span>Redeem 500 Points (-₹50)</span>
              </label>
            </div>
          </div>

          {/* 36. PAYMENT METHOD */}
          <div className="checkout-section">
            <h3 className="section-title">36. SELECT PAYMENT METHOD</h3>
            <div className="payment-options-grid">
              {['UPI', 'Credit Card', 'Debit Card', 'Net Banking', 'Wallet', 'Cash'].map(method => (
                <div 
                  key={method}
                  className={`payment-card ${paymentMethod === method ? 'selected' : ''}`}
                  onClick={() => setPaymentMethod(method)}
                >
                  <span className="pay-radio">{paymentMethod === method ? '◉' : '○'}</span>
                  <strong>{method}</strong>
                </div>
              ))}
            </div>
          </div>

          {/* 35. ORDER SUMMARY & FINAL PAY */}
          <div className="checkout-summary-bar">
            <div className="summary-left">
              <span>Grand Total</span>
              <strong>₹{total}</strong>
            </div>

            <button className="confirm-pay-btn" onClick={handlePlaceOrder}>
              CONFIRM & PAY ₹{total} 🎉
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

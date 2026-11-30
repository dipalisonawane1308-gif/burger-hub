import express from 'express';
import { Order } from '../models/Order.js';
import { Inventory } from '../models/Inventory.js';
import { Recipe } from '../models/Recipe.js';
import { Customer } from '../models/Customer.js';

export const createOrderRoutes = (io) => {
  const router = express.Router();

  // Helper to deduct inventory based on order items
  const deductInventoryForOrder = async (items) => {
    try {
      for (const item of items) {
        // Look for custom recipe or deduce ingredients
        if (item.customization) {
          const { bun, patty, cheese, toppings, sauce } = item.customization;
          
          // Deduct Bun
          if (bun && bun.name) {
            await Inventory.updateOne(
              { name: { $regex: new RegExp(bun.name.split(' ')[0], 'i') } },
              { $inc: { currentStock: -item.quantity } }
            );
          }

          // Deduct Patty
          if (patty && patty.name) {
            const pattyMultiplier = patty.quantity === 'Triple' ? 3 : (patty.quantity === 'Double' ? 2 : 1);
            await Inventory.updateOne(
              { name: { $regex: new RegExp(patty.name.split(' ')[0], 'i') } },
              { $inc: { currentStock: -(pattyMultiplier * item.quantity) } }
            );
          }

          // Deduct Cheese
          if (cheese && cheese.name && cheese.name !== 'No Cheese') {
            await Inventory.updateOne(
              { name: { $regex: /cheese/i } },
              { $inc: { currentStock: -(item.quantity * 0.03) } }
            );
          }

          // Deduct Veggies
          if (toppings && toppings.length > 0) {
            for (const t of toppings) {
              await Inventory.updateOne(
                { name: { $regex: new RegExp(t.name, 'i') } },
                { $inc: { currentStock: -(item.quantity * 0.02) } }
              );
            }
          }

          // Deduct Packaging Box
          await Inventory.updateOne(
            { name: { $regex: /box/i } },
            { $inc: { currentStock: -item.quantity } }
          );
        } else {
          // Standard item
          await Inventory.updateOne(
            { name: { $regex: new RegExp(item.name.split(' ')[0], 'i') } },
            { $inc: { currentStock: -item.quantity } }
          );
        }
      }
    } catch (err) {
      console.error('Inventory deduction error:', err);
    }
  };

  // Get all orders
  router.get('/', async (req, res) => {
    try {
      const { status, store, customerMobile } = req.query;
      let filter = {};
      if (status) filter.kitchenStatus = status;
      if (store) filter.store = store;
      if (customerMobile) filter['customer.mobile'] = customerMobile;

      const orders = await Order.find(filter).sort({ createdAt: -1 });
      res.json(orders);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  });

  // Get single order by order number
  router.get('/:orderNumber', async (req, res) => {
    try {
      const order = await Order.findOne({ orderNumber: req.params.orderNumber });
      if (!order) return res.status(404).json({ message: 'Order not found' });
      res.json(order);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  });

  // Create new order (Customer Checkout)
  router.post('/', async (req, res) => {
    try {
      const {
        items,
        orderType,
        tableNumber,
        guests,
        customer,
        deliveryAddress,
        deliveryTimeType,
        scheduledTime,
        specialInstructions,
        couponApplied,
        rewardPointsUsed,
        paymentMethod,
        store
      } = req.body;

      if (!items || items.length === 0) {
        return res.status(400).json({ message: 'Cart items cannot be empty' });
      }

      // Calculate subtotal
      let subtotal = 0;
      items.forEach(item => {
        subtotal += (item.price || item.itemTotal) * (item.quantity || 1);
      });

      // Discount
      let discount = couponApplied?.discountAmount || 0;
      if (rewardPointsUsed && rewardPointsUsed > 0) {
        // 500 points = ₹50
        const pointsDiscount = Math.floor(rewardPointsUsed / 10);
        discount += pointsDiscount;
      }

      // Delivery fee: ₹40 for delivery, ₹0 for Pickup/Dine-In
      const deliveryFee = orderType === 'DELIVERY' ? 40 : 0;
      
      // 5% GST tax
      const taxableAmount = Math.max(0, subtotal - discount);
      const tax = Math.round(taxableAmount * 0.05);

      const total = Math.max(0, taxableAmount + deliveryFee + tax);

      // Generate Order Number
      const randomId = Math.floor(10000 + Math.random() * 90000);
      const orderNumber = `BRG${randomId}`;

      const newOrder = new Order({
        orderNumber,
        store: store || 'Burger Hub — Baner',
        orderType: orderType || 'DELIVERY',
        tableNumber,
        guests: guests || 1,
        customer: customer || { name: 'Foodie Guest', mobile: '+91 98765 43210', email: 'guest@burgerhub.in' },
        deliveryAddress,
        deliveryTimeType: deliveryTimeType || 'ASAP',
        scheduledTime: scheduledTime || '25-35 min',
        specialInstructions,
        items,
        pricing: {
          subtotal,
          discount,
          deliveryFee,
          tax,
          total
        },
        couponApplied,
        rewardPointsUsed: rewardPointsUsed || 0,
        payment: {
          method: paymentMethod || 'UPI',
          status: 'PAID',
          transactionId: `TXN-${Date.now()}-${randomId}`
        },
        kitchenStatus: 'CONFIRMED',
        deliveryPartner: {
          name: 'Rahul Sharma',
          phone: '+91 91234 56789',
          vehicle: 'Ather 450X (MH 12 AB 4590)',
          etaMinutes: 22,
          rating: 4.9
        }
      });

      await newOrder.save();

      // Deduct inventory ingredients in background
      await deductInventoryForOrder(items);

      // Update customer loyalty points (100 spent = 10 points earned, subtract used points)
      if (customer && customer.mobile) {
        const pointsEarned = Math.floor(total / 10);
        await Customer.findOneAndUpdate(
          { mobile: customer.mobile },
          { 
            $inc: { 
              rewardPoints: pointsEarned - (rewardPointsUsed || 0),
              totalOrders: 1,
              totalSpend: total
            } 
          },
          { upsert: true }
        );
      }

      // Broadcast to WebSocket clients (Kitchen, Admin, etc.)
      if (io) {
        io.emit('new_order', newOrder);
        io.emit('inventory_updated');
      }

      res.status(201).json(newOrder);
    } catch (error) {
      console.error('Order creation error:', error);
      res.status(500).json({ message: error.message });
    }
  });

  // Update order kitchen status
  router.patch('/:id/status', async (req, res) => {
    try {
      const { status } = req.body;
      const order = await Order.findByIdAndUpdate(
        req.params.id,
        { kitchenStatus: status },
        { new: true }
      );
      if (!order) return res.status(404).json({ message: 'Order not found' });

      // Broadcast update
      if (io) {
        io.emit('order_status_updated', order);
      }

      res.json(order);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  });

  return router;
};

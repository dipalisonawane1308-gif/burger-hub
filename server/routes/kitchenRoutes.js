import express from 'express';
import { Order } from '../models/Order.js';
import { Store } from '../models/Store.js';

export const createKitchenRoutes = (io) => {
  const router = express.Router();

  // Get active kitchen display orders
  router.get('/orders', async (req, res) => {
    try {
      const activeStatuses = ['CONFIRMED', 'PREP', 'GRILLING', 'ASSEMBLY', 'QUALITY_CHECK', 'PACKED', 'READY'];
      const orders = await Order.find({ kitchenStatus: { $in: activeStatuses } }).sort({ createdAt: 1 });
      res.json(orders);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  });

  // Get Grill Stations status & active grill queue
  router.get('/grill', async (req, res) => {
    try {
      const store = await Store.findOne({ name: /Baner/i }) || await Store.findOne();
      const grillingOrders = await Order.find({ 
        kitchenStatus: { $in: ['CONFIRMED', 'PREP', 'GRILLING'] } 
      }).sort({ createdAt: 1 });

      const grillQueue = grillingOrders.map(o => {
        const customItem = o.items.find(i => i.customization?.patty?.name);
        return {
          orderNumber: o.orderNumber,
          pattyType: customItem?.customization?.patty?.name || 'Crispy Chicken',
          quantity: customItem?.customization?.patty?.quantity || 'Single',
          status: o.kitchenStatus
        };
      });

      res.json({
        stations: store?.grillStations || [
          { grillId: 1, status: 'Busy', currentOrder: '#10245', pattyType: 'Chicken Double', remainingSeconds: 210 },
          { grillId: 2, status: 'Available', currentOrder: '', pattyType: '', remainingSeconds: 0 },
          { grillId: 3, status: 'Maintenance', currentOrder: '', pattyType: '', remainingSeconds: 0 }
        ],
        queue: grillQueue
      });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  });

  // Update Grill Station action (Mark Done / Assign)
  router.post('/grill/action', async (req, res) => {
    try {
      const { grillId, action, orderNumber } = req.body;
      const store = await Store.findOne({ name: /Baner/i }) || await Store.findOne();

      if (store && store.grillStations) {
        const station = store.grillStations.find(g => g.grillId === Number(grillId));
        if (station) {
          if (action === 'MARK_DONE') {
            station.status = 'Available';
            station.currentOrder = '';
            station.pattyType = '';
            station.remainingSeconds = 0;

            // Move the order to ASSEMBLY stage
            if (orderNumber) {
              const cleanOrderNo = orderNumber.replace('#', '');
              const updatedOrder = await Order.findOneAndUpdate(
                { orderNumber: cleanOrderNo },
                { kitchenStatus: 'ASSEMBLY' },
                { new: true }
              );
              if (io && updatedOrder) {
                io.emit('order_status_updated', updatedOrder);
              }
            }
          } else if (action === 'START_GRILL') {
            station.status = 'Busy';
            station.currentOrder = orderNumber;
            station.remainingSeconds = 270; // 4.5 minutes

            if (orderNumber) {
              const cleanOrderNo = orderNumber.replace('#', '');
              const updatedOrder = await Order.findOneAndUpdate(
                { orderNumber: cleanOrderNo },
                { kitchenStatus: 'GRILLING' },
                { new: true }
              );
              if (io && updatedOrder) {
                io.emit('order_status_updated', updatedOrder);
              }
            }
          }
          await store.save();
        }
      }

      if (io) {
        io.emit('grill_updated');
      }

      res.json({ success: true, message: `Grill ${grillId} updated` });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  });

  // Quality Check approval
  router.patch('/orders/:id/quality-check', async (req, res) => {
    try {
      const { correctBurger, correctPatty, correctCheese, correctToppings, correctSauce, correctSides, notes } = req.body;
      const allApproved = correctBurger && correctPatty && correctCheese && correctToppings && correctSauce && correctSides;

      const order = await Order.findByIdAndUpdate(
        req.params.id,
        {
          qualityCheck: {
            correctBurger,
            correctPatty,
            correctCheese,
            correctToppings,
            correctSauce,
            correctSides,
            approved: allApproved,
            approvedBy: 'QA Station Lead'
          },
          ...(allApproved ? { kitchenStatus: 'PACKED' } : {})
        },
        { new: true }
      );

      if (io && order) {
        io.emit('order_status_updated', order);
      }

      res.json(order);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  });

  // Packaging checklist completion
  router.patch('/orders/:id/packaging', async (req, res) => {
    try {
      const { burgerBox, friesBox, drinkCup, extraSauceCups, napkinsAndCutlery } = req.body;
      const isPacked = burgerBox && friesBox && drinkCup && napkinsAndCutlery;

      const order = await Order.findByIdAndUpdate(
        req.params.id,
        {
          packagingChecklist: {
            burgerBox,
            friesBox,
            drinkCup,
            extraSauceCups,
            napkinsAndCutlery,
            packed: isPacked
          },
          ...(isPacked ? { kitchenStatus: 'READY' } : {})
        },
        { new: true }
      );

      if (io && order) {
        io.emit('order_status_updated', order);
      }

      res.json(order);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  });

  return router;
};

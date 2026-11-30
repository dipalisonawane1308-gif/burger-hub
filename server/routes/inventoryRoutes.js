import express from 'express';
import { Inventory } from '../models/Inventory.js';
import { Recipe } from '../models/Recipe.js';
import { Batch } from '../models/Batch.js';
import { Wastage } from '../models/Wastage.js';
import { Supplier, PurchaseOrder } from '../models/Supplier.js';

export const createInventoryRoutes = (io) => {
  const router = express.Router();

  // Get all inventory with low-stock warnings
  router.get('/', async (req, res) => {
    try {
      const items = await Inventory.find().sort({ category: 1, name: 1 });
      const lowStockItems = items.filter(i => i.currentStock <= i.minThreshold);
      res.json({
        items,
        lowStockAlerts: lowStockItems,
        totalItems: items.length,
        lowStockCount: lowStockItems.length
      });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  });

  // Update single inventory item
  router.put('/:id', async (req, res) => {
    try {
      const item = await Inventory.findByIdAndUpdate(req.params.id, req.body, { new: true });
      if (io) io.emit('inventory_updated');
      res.json(item);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  });

  // RECIPES
  router.get('/recipes', async (req, res) => {
    try {
      const recipes = await Recipe.find();
      res.json(recipes);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  });

  router.post('/recipes', async (req, res) => {
    try {
      const recipe = new Recipe(req.body);
      await recipe.save();
      res.status(201).json(recipe);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  });

  // PREP BATCHES
  router.get('/batches', async (req, res) => {
    try {
      const batches = await Batch.find().sort({ createdAt: -1 });
      res.json(batches);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  });

  router.post('/batches', async (req, res) => {
    try {
      const batch = new Batch(req.body);
      await batch.save();
      res.status(201).json(batch);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  });

  // Complete Batch & Auto-Add to inventory stock!
  router.patch('/batches/:id/complete', async (req, res) => {
    try {
      const batch = await Batch.findByIdAndUpdate(req.params.id, { status: 'Completed' }, { new: true });
      if (batch) {
        // Find matching inventory item and replenish stock
        await Inventory.findOneAndUpdate(
          { name: { $regex: new RegExp(batch.pattyType.split(' ')[0], 'i') } },
          { $inc: { currentStock: batch.quantity } }
        );
        if (io) io.emit('inventory_updated');
      }
      res.json(batch);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  });

  // WASTAGE
  router.get('/wastage', async (req, res) => {
    try {
      const wastage = await Wastage.find().sort({ createdAt: -1 });
      res.json(wastage);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  });

  router.post('/wastage', async (req, res) => {
    try {
      const waste = new Wastage(req.body);
      await waste.save();

      // Deduct from inventory
      await Inventory.findOneAndUpdate(
        { name: { $regex: new RegExp(waste.itemName, 'i') } },
        { $inc: { currentStock: -waste.quantity } }
      );
      if (io) io.emit('inventory_updated');

      res.status(201).json(waste);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  });

  // SUPPLIERS & PURCHASE ORDERS
  router.get('/suppliers', async (req, res) => {
    try {
      const suppliers = await Supplier.find();
      res.json(suppliers);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  });

  router.get('/purchase-orders', async (req, res) => {
    try {
      const pos = await PurchaseOrder.find().sort({ createdAt: -1 });
      res.json(pos);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  });

  router.post('/purchase-orders', async (req, res) => {
    try {
      const po = new PurchaseOrder(req.body);
      await po.save();
      res.status(201).json(po);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  });

  // Receive Purchase Order (Restocks inventory)
  router.patch('/purchase-orders/:id/receive', async (req, res) => {
    try {
      const po = await PurchaseOrder.findByIdAndUpdate(req.params.id, { status: 'Received' }, { new: true });
      if (po) {
        await Inventory.findOneAndUpdate(
          { name: { $regex: new RegExp(po.item.split(' ')[0], 'i') } },
          { $inc: { currentStock: po.quantity } }
        );
        if (io) io.emit('inventory_updated');
      }
      res.json(po);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  });

  return router;
};

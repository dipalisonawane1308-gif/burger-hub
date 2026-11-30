import express from 'express';
import { Product } from '../models/Product.js';
import { CustomizationOption } from '../models/CustomizationOption.js';

const router = express.Router();

// Get all products with optional filters
router.get('/', async (req, res) => {
  try {
    const { category, search, veg, bestseller, cheesy, spicy, premium } = req.query;
    let query = {};

    if (category && category !== 'All') {
      query.category = category;
    }
    if (search) {
      query.name = { $regex: search, $options: 'i' };
    }
    if (veg === 'true') {
      query.veg = true;
    }
    if (bestseller === 'true') {
      query.bestseller = true;
    }
    if (cheesy === 'true') {
      query.cheesy = true;
    }
    if (spicy === 'true') {
      query.spicy = true;
    }
    if (premium === 'true') {
      query.premium = true;
    }

    const products = await Product.find(query).sort({ bestseller: -1, rating: -1 });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single product
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create product (Admin)
router.post('/', async (req, res) => {
  try {
    const product = new Product(req.body);
    await product.save();
    res.status(201).json(product);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update product (Admin)
router.put('/:id', async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(product);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete product (Admin)
router.delete('/:id', async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// CUSTOMIZATION OPTIONS
router.get('/customizations/all', async (req, res) => {
  try {
    const options = await CustomizationOption.find({ available: true });
    // Group by category
    const grouped = {
      sizes: options.filter(o => o.category === 'size'),
      buns: options.filter(o => o.category === 'bun'),
      patties: options.filter(o => o.category === 'patty'),
      cheeses: options.filter(o => o.category === 'cheese'),
      toppings: options.filter(o => o.category === 'topping'),
      premiumToppings: options.filter(o => o.category === 'premium_topping'),
      sauces: options.filter(o => o.category === 'sauce'),
      spiceLevels: options.filter(o => o.category === 'spice_level'),
      sides: options.filter(o => o.category === 'side'),
      drinks: options.filter(o => o.category === 'drink')
    };
    res.json(grouped);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Add customization option (Admin)
router.post('/customizations', async (req, res) => {
  try {
    const option = new CustomizationOption(req.body);
    await option.save();
    res.status(201).json(option);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update customization option (Admin)
router.put('/customizations/:id', async (req, res) => {
  try {
    const option = await CustomizationOption.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(option);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

export default router;

import express from 'express';
import adminRoutes from './adminRoutes.js';
import 'dotenv/config';
import http from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import mongoose from 'mongoose';

import productRoutes from './routes/productRoutes.js';
import { createOrderRoutes } from './routes/orderRoutes.js';
import { createKitchenRoutes } from './routes/kitchenRoutes.js';
import { createInventoryRoutes } from './routes/inventoryRoutes.js';
import storeRoutes from './routes/storeRoutes.js';
import couponRoutes from './routes/couponRoutes.js';
import { seedDatabase } from './data/seedData.js';
import authRoutes from './routes/authRoutes.js';

const app = express();

const server = http.createServer(app);

app.use(cors());
app.use(express.json());
app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);

// Setup Socket.IO
const io = new Server(server, {
  cors: { origin: '*', methods: ['GET', 'POST', 'PATCH', 'PUT', 'DELETE'] }
});

io.on('connection', (socket) => {
  console.log(`⚡ WebSocket client connected: ${socket.id}`);
  socket.on('disconnect', () => {
    console.log(`🔌 WebSocket client disconnected: ${socket.id}`);
  });
});

// Mount Routes
app.use('/api/products', productRoutes);
app.use('/api/orders', createOrderRoutes(io));
app.use('/api/kitchen', createKitchenRoutes(io));
app.use('/api/inventory', createInventoryRoutes(io));
app.use('/api/stores', storeRoutes);
app.use('/api/coupons', couponRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    service: 'Burger Hub API & KDS Engine',
    database: mongoose.connection.readyState === 1 ? 'MongoDB Connected' : 'In-Memory RAM Mode',
    timestamp: new Date().toISOString()
  });
});

const startServer = async () => {
  const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/burgerhub';
  
  try {
    console.log(`Attempting MongoDB connection to: ${mongoUri}...`);
    // Connect with a 2-second timeout so it never hangs if local mongod is absent
    await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 2000 });
    console.log('🍔 Connected to MongoDB successfully.');
    await seedDatabase();
  } catch (err) {
    console.log('⚠️ MongoDB instance not found on localhost:27017.');
    console.log('💡 Running with In-Memory fallback mode. All customer flows & API endpoints will run seamlessly!');
  }

  const PORT = process.env.PORT || 5000;
  server.listen(PORT, () => {
    console.log(`🚀 Burger Hub API Server running on port ${PORT}`);
    console.log(`🌐 Health check: http://localhost:${PORT}/api/health`);
  });
};

startServer();

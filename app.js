require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// CORS — must be first
app.use(cors({
  origin: [
    'http://localhost:5173',
    'http://localhost:5174',
    'https://chitz-auto-3.netlify.app',
  ],
  credentials: true,
}));

// Handle preflight requests
app.options('*', cors());

// Body parser
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Routes — ALL THREE must be here
app.use('/api/cars', require('./routes/carRoutes'));
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/requests', require('./routes/requestRoutes'));

// Health check
app.get('/', (req, res) => res.json({ status: 'Chitz Auto API running' }));

// Database
const DB_URI = process.env.DATABASE_URL;

if (!DB_URI) {
  console.error('❌ DATABASE_URL not set in .env');
  process.exit(1);
}



mongoose.connect(DB_URI, {
  serverSelectionTimeoutMS: 15000,
  socketTimeoutMS: 45000,
})
  
  .catch((err) => {
    console.error('❌ MongoDB connection error:', err.message);
    process.exit(1);
  });

const PORT = process.env.PORT || 5000;

// server.js
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const connectDB = require('./config/db');
const apiRoutes = require('./routes/api');

const app = express();

// Middleware
app.use(cors()); // Allows frontend frameworks (React/Vue/Vite) to connect without CORS errors
app.use(express.json()); // Allows your server to accept and read JSON data sent in request bodies

// Connect to MongoDB
connectDB();

// Mount API Routes
app.use('/api/v1', apiRoutes);

// Root Health Check Route
app.get('/', (req, res) => {
  res.json({ 
    status: 'Active', 
    message: '🚀 PES Elective Management System Backend is running seamlessly!' 
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`\n==================================================`);
  console.log(`🚀 Server live and listening on port ${PORT}`);
  console.log(`==================================================\n`);
});
const express = require('express');
const cors = require('cors');
const { globalErrorHandler } = require('./middleware/errorHandler');

const authRoutes = require('./routes/auth.routes');
const quantityRoutes = require('./routes/quantity.routes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json()); // Parses application/json requests

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/quantity', quantityRoutes);

// Centralized Error Handling
app.use(globalErrorHandler);

module.exports = app;
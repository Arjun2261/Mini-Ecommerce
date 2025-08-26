const express = require('express');
const path = require('path');
const productRoutes = require('./routes/productRoutes');
const { notFound, errorHandler } = require('./middlewares/errorMiddleware');

const app = express();

app.use(express.json());

// 👉 static frontend serve
app.use(express.static(path.join(__dirname, '../public')));

// API routes
app.use('/api/products', productRoutes);

// Middleware
app.use(notFound);
app.use(errorHandler);

module.exports = app;

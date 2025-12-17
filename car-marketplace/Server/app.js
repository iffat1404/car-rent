// app.js
require('./db'); // MongoDB connection

const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');
const app = express();

const path = require('path');
const listingsRouter = require('./api/listings');
const bookingRoutes = require('./api/bookings');

// Middleware
app.use(cors());
app.use(express.json()); // To parse JSON request bodies
app.use(express.urlencoded({ extended: true }));

app.use('/uploads', express.static(path.join(__dirname, 'uploads'))); // Mount review routes under `/api`
// Routes
app.use(require('./api/password-reset'));
// app.use(require('./api/login'));
app.use(require('./api/register'));
app.use(require('./api/change-password'));
app.use(require('./api/update-profile'));
// app.use(require('./api/carListing'));
app.use('/api/listings', listingsRouter);
console.log("Booking routes loaded");

app.use('/api/booking', bookingRoutes);
   

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});


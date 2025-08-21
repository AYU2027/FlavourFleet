const express = require('express');
const dotenv = require('dotenv');

// --- STEP 1: LOAD ENVIRONMENT VARIABLES ---
// This line MUST be at the very top, before any other of our files are imported.
// It reads the .env file and loads its variables into process.env.
dotenv.config();

// --- STEP 2: IMPORT OUR MODULES ---
// Now that process.env is populated, we can safely import files
// that rely on it, like our database connection and routes.
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const restaurantRoutes = require('./routes/restaurantRoutes');
const orderRoutes = require('./routes/orderRoutes');
const restaurantAuthRoutes = require('./routes/restaurantAuthRoutes');
const restaurantDashboardRoutes = require('./routes/restaurantDashboardRoutes');
const adminRoutes = require('./routes/adminRoutes');
const publicRoutes = require('./routes/publicRoutes');
const paymentRoutes = require('./routes/paymentRoutes');

// --- STEP 3: INITIALIZE DATABASE AND APP ---
connectDB();
const app = express();

// --- Core Middleware ---
app.use(express.json());

// --- Simple Health-Check Route ---
app.get('/', (req, res) => {
  res.send('FlavorFleet API is running successfully...');
});

// --- Mount All Routers ---
app.use('/api/auth', authRoutes);
app.use('/api/restaurants', restaurantRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/restaurant-auth', restaurantAuthRoutes);
app.use('/api/restaurant-dashboard', restaurantDashboardRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/public', publicRoutes);
app.use('/api/payments', paymentRoutes);

// --- Start the Server ---
const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log(`Server is running successfully on port ${PORT}`);
});
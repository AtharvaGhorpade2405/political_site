require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
const bcrypt = require('bcryptjs');

const app = express();

// ── Middleware ──
const corsOptions = {
  origin: ['http://localhost:5173', process.env.FRONTEND_URL],
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: false,
};
app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


// (static uploads removed – images are now served from Cloudinary)


// ── Routes ──
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/config', require('./routes/configRoutes'));
app.use('/api/focus-areas', require('./routes/focusAreaRoutes'));
app.use('/api/updates', require('./routes/updateRoutes'));
app.use('/api/grievances', require('./routes/grievanceRoutes'));
app.use('/api/testimonials', require('./routes/testimonialRoutes'));
app.use('/api/gallery', require('./routes/galleryRoutes'));
app.use('/api/admins', require('./routes/adminUsers'));

// ── Health check ──
app.get('/', (_req, res) => {
  res.json({ status: 'API is running' });
});

// ── Seed default admin ──
const Admin = require('./models/Admin');
async function seedAdmin() {
  const adminCount = await Admin.countDocuments();
  if (adminCount === 0) {
    const initialUsername = process.env.INITIAL_ADMIN_USERNAME;
    const initialPassword = process.env.INITIAL_ADMIN_PASSWORD;
    
    const hashedPassword = await bcrypt.hash(initialPassword, 10);
    await Admin.create({ username: initialUsername, password: hashedPassword });
    console.log('Initial admin created from environment variables.');
  }
}

// ── Connect to MongoDB & Start Server ──
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/political_site';

mongoose
  .connect(MONGO_URI)
  .then(async () => {
    console.log('✅ MongoDB connected');
    await seedAdmin();
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('❌ MongoDB connection error:', err.message);
    process.exit(1);
  });

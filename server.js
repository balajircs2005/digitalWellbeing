require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const authRoutes = require('./routes/auth');
const screenTimeRoutes = require('./routes/screentime');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('✅ Connected to MongoDB Atlas'))
  .catch(err => {
    console.error('❌ MongoDB Connection Error:', err.message);
    console.log('⚠️ Running in demo mode (data won\'t persist)');
  });

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/screentime', screenTimeRoutes);

// Serve HTML pages
app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'public', 'index.html')));
app.get('/login', (req, res) => res.sendFile(path.join(__dirname, 'public', 'login.html')));
app.get('/signup', (req, res) => res.sendFile(path.join(__dirname, 'public', 'signup.html')));
app.get('/dashboard', (req, res) => res.sendFile(path.join(__dirname, 'public', 'dashboard.html')));
app.get('/tracker', (req, res) => res.sendFile(path.join(__dirname, 'public', 'tracker.html')));
app.get('/reminders', (req, res) => res.sendFile(path.join(__dirname, 'public', 'reminders.html')));
app.get('/exercises', (req, res) => res.sendFile(path.join(__dirname, 'public', 'exercises.html')));
app.get('/tips', (req, res) => res.sendFile(path.join(__dirname, 'public', 'tips.html')));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Digital Wellbeing server running on http://localhost:${PORT}`);
});

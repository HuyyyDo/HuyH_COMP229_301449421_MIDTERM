const mongoose = require('mongoose');
require('dotenv').config();

const defaultUri = 'mongodb://127.0.0.1:27017/comp229_midterm'; // fallback for local dev

module.exports = function connectDB() {
  const uri = process.env.MONGODB_URI || defaultUri;
  mongoose.connect(uri, {
    autoIndex: true
  });
  const db = mongoose.connection;
  db.on('error', (err) => console.error('MongoDB connection error:', err.message));
  db.once('open', () => console.log('====> Connected to MongoDB.'));
  return db;
};

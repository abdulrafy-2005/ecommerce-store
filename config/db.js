const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ MongoDB connected successfully');
  } catch (err) {
    console.error('❌ MongoDB connection error:', err.message);
    console.error('   Make sure MongoDB is running and MONGO_URI in your .env file is correct.');
    // We don't exit the process here so the static frontend can still be inspected,
    // but API routes that need the database will fail until the connection succeeds.
  }
};

module.exports = connectDB;

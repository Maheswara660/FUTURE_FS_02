const mongoose = require('mongoose');

let isConnected = false;
let useFallbackStore = false;

const connectDB = async () => {
  const mongoUri = process.env.MONGODB_URI;

  if (!mongoUri || mongoUri.trim() === '') {
    console.log('ℹ️  No MONGODB_URI provided in environment. Utilizing Local Smart DataStore for Mini CRM.');
    useFallbackStore = true;
    return false;
  }

  try {
    const conn = await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 5000,
    });

    isConnected = true;
    console.log(`✅ MongoDB Atlas Connected: ${conn.connection.host}`);
    return true;
  } catch (error) {
    console.warn(`⚠️  MongoDB Atlas Connection Warning: ${error.message}`);
    console.log('🔄 Fallback: Switching to Local Smart DataStore for uninterrupted CRM operations.');
    useFallbackStore = true;
    return false;
  }
};

const getDBState = () => ({
  isConnected,
  useFallbackStore,
});

module.exports = { connectDB, getDBState };

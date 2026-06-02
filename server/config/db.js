const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB Connection Error: ${error.message}`);
    // Don't exit in development - allow running without MongoDB for demo mode
    if (process.env.NODE_ENV === 'production') {
      process.exit(1);
    } else {
      console.log('Running in demo mode without MongoDB connection');
    }
  }
};

module.exports = connectDB;

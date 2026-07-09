import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

export let isDbConnected = false;

const connectDB = async (): Promise<void> => {
  try {
    const connString = process.env.MONGODB_URI || 'mongodb://localhost:27017/pulseanalytics';
    
    // Disable command buffering so queries fail immediately if not connected instead of hanging
    mongoose.set('bufferCommands', false);
    
    // Attempt fast connection selection selection Selection Selection 
    await mongoose.connect(connString, {
      serverSelectionTimeoutMS: 2500,
    });
    
    isDbConnected = true;
    console.log(`MongoDB Connected successfully to ${mongoose.connection.host}`);
  } catch (error) {
    isDbConnected = false;
    console.warn(`[WARNING] MongoDB Connection failed: ${(error as Error).message}`);
    console.warn(`Falling back to local in-memory store so the app remains fully functional without an active database.`);
  }
};

export default connectDB;

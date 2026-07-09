"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.isDbConnected = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
exports.isDbConnected = false;
const connectDB = async () => {
    try {
        const connString = process.env.MONGODB_URI || 'mongodb://localhost:27017/pulseanalytics';
        // Disable command buffering so queries fail immediately if not connected instead of hanging
        mongoose_1.default.set('bufferCommands', false);
        // Attempt fast connection selection selection Selection Selection 
        await mongoose_1.default.connect(connString, {
            serverSelectionTimeoutMS: 2500,
        });
        exports.isDbConnected = true;
        console.log(`MongoDB Connected successfully to ${mongoose_1.default.connection.host}`);
    }
    catch (error) {
        exports.isDbConnected = false;
        console.warn(`[WARNING] MongoDB Connection failed: ${error.message}`);
        console.warn(`Falling back to local in-memory store so the app remains fully functional without an active database.`);
    }
};
exports.default = connectDB;

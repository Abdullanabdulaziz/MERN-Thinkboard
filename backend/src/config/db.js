
import mongoose from "mongoose";

export const connectDB = async () => {
    // TODO: Connect to MongoDB
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB connected");
        
    } catch (error) {
        console.error("MongoDB connection error:", error);
        process.exit(1);
    }
};


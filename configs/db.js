import mongoose from "mongoose";

const connectDB = async () => {
    try {
        await mongoose.connect(`${process.env.MONGODB_URI}/car-rental`, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log("✅ Database connected");
    } catch (error) {
        console.error("❌ DB connection error:", error.message);
        throw error;
    }
};

export default connectDB;

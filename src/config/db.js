import mongoose from "mongoose";

const connectDb = async()=>{
    try {
        const connectionInstance = await mongoose.connect(process.env.MONGO_URI);
        console.log(`\n Connected!
            ${connectionInstance.connection.host}`);
    } catch (error) {
        console.error("Mongodb connection failed", error);
        process.exit(1);
    }
};

export default connectDb;
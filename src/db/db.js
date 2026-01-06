import mongoose from "mongoose";
import { DB_NAME } from "../utils/constant.js";

const connectDB = async () => {
    try {
        const db = await mongoose.connect(`${process.env.MONGO_DB_URI}/${DB_NAME}`);
        console.log(`📍 Database connected at host: ${db.connection.host}`);
    } catch (error) {
        console.log("Error in ConnectDB:", error.message);
        process.exit(1);
    }
}

export default connectDB;
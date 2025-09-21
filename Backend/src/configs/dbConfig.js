import mongoose from "mongoose";
import { DB_URL } from "./serverConfig.js";

async function connectDB(){
    try {
        await mongoose.connect(DB_URL);
        console.log("DB Connected Successfully");
    } catch (error) {
        console.log("DB Connection Error: ", error);
        throw new Error("DB Connection Error");
    }
}

export default connectDB;
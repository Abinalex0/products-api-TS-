import mongoose from "mongoose";

export const connectDB = async () => {
try{
    const url = "mongodb://127.0.0.1:27017/productDB"
    await mongoose.connect(url)
    console.log("Mongodb connected successfully");
    
}catch(error){
    console.error("Mongodb connection failed")
    
}
}
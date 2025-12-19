import mongoose from "mongoose";

export default async function ConnectDB() {
    try {
        await mongoose.connect(process.env.MongoDB_Url)
        console.log("DB connected");
        
    } catch (error) {
        console.log("something wrong at connection",error);
        
    }
}
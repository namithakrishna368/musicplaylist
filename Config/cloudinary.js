import {v2 as cloudinary} from 'cloudinary'
import fs from 'fs'
import dotenv from 'dotenv'
dotenv.config()

cloudinary.config({
    cloud_name:process.env.CLOUD_NAME,
    api_key:process.env.CLOUD_API_KEY,
    api_secret:process.env.CLOUD_API_SECRET,
    secure:true
})

export const uploadToCloudinary = async(localfilepath) =>{
    try {
        const uploaded = await cloudinary.uploader.upload(localfilepath,{
            resource_type:"video",
            folder:"songs"
        })
        fs.unlinkSync(localfilepath);
        return uploaded.secure_url;

    } catch (error) {
        console.log("error occured",error);
        
    }
}

export default cloudinary
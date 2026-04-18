import { v2 as cloudinary } from 'cloudinary';
import fs from 'fs'; // Node.js ka file system module
import dotenv from 'dotenv';

dotenv.config();

cloudinary.config({ 
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME, 
  api_key: process.env.CLOUDINARY_API_KEY, 
  api_secret: process.env.CLOUDINARY_API_SECRET 
});

const uploadOnCloudinary = async (localFilePath) => {
    try {
        if (!localFilePath) return null;
        
        // Cloudinary par upload karo
        const response = await cloudinary.uploader.upload(localFilePath, {
            resource_type: "auto",
            folder: "avatars"
        });
        
        // Upload success! Ab local file delete kar do
        fs.unlinkSync(localFilePath); 
        return response;

    } catch (error) {
        // Agar fail hua, tab bhi local file delete karo taaki server full na ho
        fs.unlinkSync(localFilePath);
        console.log("Cloudinary Error:", error.message);
        return null;
    }
};

export { uploadOnCloudinary };
import { uploadOnCloudinary } from "../utils/cloudinary.js";
import { User } from "../models/user.models.js";
import asyncHandler from "../Middleware/error.middleware.js";

const uploadAvatar = asyncHandler(async (req, res) => {
    const avatarLocalPath = req.file?.path;

    if (!avatarLocalPath) {
        return res.status(400).json({ message: "Avatar file is required" });
    }

    // Utility use karke upload karo
    const avatar = await uploadOnCloudinary(avatarLocalPath);

    if (!avatar) {
        return res.status(400).json({ message: "Error while uploading avatar" });
    }

    // Database mein save karo (Yeh sabse important step hai)
    const user = await User.findByIdAndUpdate(
        req.user._id, // verifyJWT se mila
        {
            $set: { avatar: avatar.url }
        },
        { new: true }
    ).select("-password");

    return res.status(200).json({
        message: "Avatar updated successfully",
        user
    });
});


const deleteAvatar = asyncHandler(async (req, res) => {

    
res.status(200).json({ message: 'File deleted successfully' });
})

const changeAvatar = asyncHandler(async (req, res) => {

    
res.status(200).json({ message: 'File changed successfully' });
})

export { uploadAvatar, deleteAvatar, changeAvatar };
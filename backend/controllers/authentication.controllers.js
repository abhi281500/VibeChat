
import asyncHandler from "../Middleware/error.middleware.js";
import { User } from "../models/user.models.js"
import { uploadAvatar } from "./upload.controllers.js";

const register = asyncHandler(async (req, res) => {
    const { username, email, password } = req.body;

    if (!username) {
        return res.status(400).json({ message: "username is required" })
    }

    if (!email) {
        return res.status(400).json({ message: "email is required" })
    }

    if (!password) {
        return res.status(400).json({ message: "password is required" })
    }

    const existuser = await User.findOne({ email })

    if (existuser) {
        return res.status(400).json({ message: "User with email already exists" })
    }


    const user = new User(
        {
            username,
            email,
            password,
            avatar: ""
        }
    );

    await user.save();
    console.log(user)

    res
        .status(201)
        .json({ message: "User registered successfully" })

})

const login = asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    if (!email) {
        return res.status(400).json({ message: "email is required" })
    }
    if (!password) {
        return res.status(400).json({ message: "password is required" })
    }

    const existuser = await User.findOne({ email })

    if (!existuser) {
        return res.status(400).json({ message: "Invalid email or password" })
    }

    const isMatch = await existuser.matchPassword(password)

    if (!isMatch) {
        return res.status(400).json({ message: "Invalid password" })
    }
    const accessToken = existuser.generateAccessToken()
    const refreshToken = existuser.generateRefreshToken()

    existuser.Isonline = true
    existuser.lastseen = Date.now()
    
    existuser.refreshToken = refreshToken
    await existuser.save({ validateBeforeSave: false })

    const options = {
        httpOnly: true, // Browser ki JS ise nahi padh sakti
        secure: true,   // Sirf HTTPS par kaam karega (production mein zaroori hai)
        sameSite: 'None', // Cross-site requests ke liye (agar frontend/backend alag domain par hain)
        maxAge: 7 * 24 * 60 * 60 * 1000 // Cookie kab expire hogi (7 din)
    };

    return res
        .status(200)
        .cookie("accessToken", accessToken, options) // Cookie set ho gayi
        .cookie("refreshToken", refreshToken, options)
        .json({
            message: "User logged in successfully",
            user: {
                _id: existuser._id,
                username: existuser.username,
                email: existuser.email,
                avatar: existuser.avatar

            },
            accessToken, // Optional: Frontend ko debugging ke liye de sakte hain
            refreshToken
        })

})

const logout = asyncHandler(async (req, res) => {
    const user = await User.findById(req.user._id);

    if (!user) {
        return res.status(400).json({ message: "User not found" })
    }
    user.refreshToken = undefined
    user.lastseen = Date.now()
    user.Isonline = false
    await user.save({ validateBeforeSave: false })

    const options = {
        httpOnly: true, // Browser ki JS ise nahi padh sakti
        secure: true,   // Sirf HTTPS par kaam karega (production mein zaroori hai)
        sameSite: 'None', // Cross-site requests ke liye (agar frontend/backend alag domain par hain)
        maxAge: 0 // Cookie ko turant expire kar do
    };

    res.status(200)
        .clearCookie("accessToken", options)
        .clearCookie("refreshToken", options)
        .json({ message: "User logged out successfully" })

})

// const refreshToken =(req,res) =>{

// }

const forgotPassword = asyncHandler(async (req, res) => {
    const { email } = req.body;

    if (!email) {
        return res.status(400).json({ message: "email is required" })
    }
    const existuser = await User.findOne({ email })

    if (!existuser) {
        return res.status(400).json({ message: "User with email not found" })
    }

    const resetToken = existuser.generateResetPasswordToken()
    await existuser.save({ validateBeforeSave: false })



})

// const resetPassword =(req,res) =>{

// }

// const updatePassword =(req,res) =>{

// }

// const updateProfile =(req,res) =>{

// }

// const deleteProfile =(req,res) =>{

// }

const getUserProfile = asyncHandler(async (req, res) => {
    const user = await User.findById(req.user._id)

    if (!user) {
        return res.status(400).json({ message: "User not found" })
    }

    res.status(200).json({
        message: "User profile fetched successfully",
        id: user._id,
        username: user.username,
        email: user.email,
        avatar: user.avatar,
        lastseen: user.lastseen,
        Isonline: user.Isonline
    })


})

// const getAllUsers =(req,res) =>{

// }

// const getUserById =(req,res) =>{

// }

// const searchUsers =(req,res) =>{

// }

// const followUser =(req,res) =>{

// }






export { register, login, logout }
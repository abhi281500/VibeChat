import jwt from 'jsonwebtoken';
import asyncHandler from './error.middleware.js';
import { User } from '../models/user.models.js';


export const verifyJWT = asyncHandler(async (req, res, next) => {
    const token = req.cookies?.accessToken || req.header("Authorization")?.replace("Bearer ", "");
    if (!token) return res.status(401).json({ message: "Unauthorized" });

    const decodedToken = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
    console.log(decodedToken);
    const user = await User.findById(decodedToken.id); // Id se user dhunda

    req.user = user; // Yahan user ko request object mein daal diya!
    next();
});
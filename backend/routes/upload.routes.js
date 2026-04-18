import express from 'express';
import { uploadAvatar } from '../controllers/upload.controllers.js';
import upload from '../Middleware/upload.Middleware.js';  
import { verifyJWT } from '../Middleware/auth.Middleware.js';  


const router = express.Router();

router.route('/upload').post(verifyJWT, upload.single('avatar'), uploadAvatar);

export default router;
import express from 'express';
import { SendMessage, GetMessages } from '../controllers/message.controllers.js';
import { verifyJWT } from '../Middleware/auth.Middleware.js';
import upload from '../Middleware/upload.Middleware.js';

const router = express.Router();

router.route('/send').post(verifyJWT,upload.single('file'), SendMessage);
router.route('/:conversationId').get(verifyJWT, GetMessages);   

export default router;


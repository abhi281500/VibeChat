import asyncHandler from '../Middleware/error.middleware.js';

import { MessageModel } from '../models/message.models.js';
import { ConversationModel } from '../models/conversational.models.js';
import { uploadOnCloudinary } from '../utils/cloudinary.js';


const SendMessage = asyncHandler(async (req, res) => {

    const { content, conversationId } = req.body;
    const senderId = req.user._id;
    let fileUrl = "";

   
    if (req.file) {
        const uploadedFile = await uploadOnCloudinary(req.file.path);
        fileUrl = uploadedFile.url;
    }

    
    const newMessage = await MessageModel.create({
        sender: senderId,
        text: content || "",
        fileUrl: fileUrl, 
        messageType: fileUrl ? "image" : "text",
        conversationId: conversationId
    });

    // 3. Conversation ka "lastMessage" update karo (Taki sidebar refresh ho)
    await ConversationModel.findByIdAndUpdate(conversationId, {
        lastMessage: newMessage._id
    });

    // 4. Socket.io Response (Real-time magic)
    // Iska setup hum server.js mein karenge
    const io = req.app.get("socketio");
    io.to(conversationId).emit("new_message", newMessage);

    res.status(201).json(newMessage);
});



const GetMessages = asyncHandler(async (req, res) => {
    const { conversationId } = req.params;  
    const messages = await MessageModel.find({ conversationId }).populate("sender", "username avatar");
    res.status(200).json(messages);
});

export { SendMessage, GetMessages };    




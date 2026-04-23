import { User } from "../models/user.models.js";
import { ConversationModel } from "../models/conversational.models.js";
import { MessageModel } from "../models/message.models.js";

import asyncHandler from "../Middleware/error.Middleware.js";

// 1 -1 chat get conversation
const Getconversation = asyncHandler(async (req, res) => {
    const user = await User.findById(req.user._id)

    if (!user) {
        return res.status(404).json({ message: "User not found" })
    }
    const conversations = await ConversationModel.find({
        members: { $in: [req.user._id] }
    })
    .populate("members", "username avatar")
    .populate("lastMessage")
    .sort({ updatedAt: -1 })   

    return res.status(200)
    .json(conversations) 

})


// 1 -1 chat create conversation
const Createconversation = asyncHandler(async (req, res) => {
    const { receiverId } = req.body;

    const user = await User.findById(receiverId)

    if (!user) {
        return res.status(404).json({ message: "User not found" })
    }

    const existconversation = await ConversationModel.findOne({
        isGroup: false,
        members: { $all: [req.user._id, receiverId] }
    })
    if (existconversation) {
        return res.status(200).json(existconversation)
    }
    if (!existconversation) {
        const newconversation = new ConversationModel({
            members: [req.user._id, receiverId],
            isGroup: false
        })
        await newconversation.save()
        return res.status(201).json(newconversation)
    }

})


export { Getconversation, Createconversation }




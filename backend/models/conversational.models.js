import mongoose from "mongoose";

const conversationSchema = new mongoose.Schema({
    members: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }],
    lastMessage: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Message"
    },
    isGroup: {
        type: Boolean,
        default: false
    },
    GroupName: {
        type: String
    },
    GroupAdmin: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }

}, { timestamps: true })





export const ConversationModel = mongoose.model("Conversation", conversationSchema)    
import mongoose from "mongoose";

const messageSchema = new mongoose.Schema({
  conversationId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Conversation"
  },

  sender: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  text: String,

  messageType: {
    type: String,
    enum: ["text", "image", "file"],
    default: "text"
  },

  status: {
    type: String,
    enum: ["sent", "delivered", "seen"],
    default: "sent"
  }

}, { timestamps: true });

export const MessageModel = mongoose.model("Message", messageSchema);
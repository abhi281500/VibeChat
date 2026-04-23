import mongoose from "mongoose";

const messageStatusSchema = new mongoose.Schema({
  messageId: { type: mongoose.Schema.Types.ObjectId, ref: "Message" },

  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },

  status: {
    type: String,
    enum: ["delivered", "seen"]
  }
});




export const MessageStatusModel = mongoose.model("MessageStatus", messageStatusSchema);

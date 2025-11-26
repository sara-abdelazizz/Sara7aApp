import mongoose, { Schema } from "mongoose";



const messageSchema = new Schema({

    content: {
        type: String,
        required: true,
        minLength: [2, "Message content must be at least 2 characters long."],
        maxLength: [500, "Message content must not exceed 500 characters."],

    },
    receiverId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },



}, { timestamps: true });

const MessageModel = mongoose.models.Message || mongoose.model("Message", messageSchema)

export default MessageModel;
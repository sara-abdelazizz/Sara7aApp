import *as dbService from "../../DB/dbService.js";
import userModel from "../../DB/Models/user.model.js";
import MessageModel from "../../DB/Models/message.model.js";
import { successResponse } from "../../Utils/successResponse.utils.js";

export const sendMessage = async (req, res, next) => {

    const { content } = req.body;
    const { receiverId } = req.params;

    //check if user exists

    const user = await dbService.findById({
        model: userModel,
        id: receiverId
    });
    if (!user) { return next(new Error("User not found", { cause: 404 })) }

    //create message
    const message = await dbService.create({
        model: MessageModel,
        data: [
            {
                content,
                receiverId: user._id
            }
        ]
    });

    return successResponse({
        res,
        status: 201,
        message: "Message sent successfully",
        data: { message }
    })
};

export const getMessage = async (req, res, next) => {

    const message = await dbService.find({
        model: MessageModel,
        populate: [
            {
                path: "receiverId",
                select: "firstName lastName email gender -_id"
            }
        ]

    });

    return successResponse({
        res,
        status: 200,
        message: "Message fetched successfully",
        data: { message }
    })
};


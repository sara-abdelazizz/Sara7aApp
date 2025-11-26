import * as dbService from "../../DB/dbService.js"
import userModel, { roleEnum } from "../../DB/Models/user.model.js"
import { asymmetricDecrypt } from "../../Utils/Encryption/encryption.utils.js"
import { cloudinaryConfig } from "../../Utils/Multer/cloudinary.config.js"
import { successResponse } from "../../Utils/successResponse.utils.js"




export const listAllUser = async (req, res, next) => {
    let users = await dbService.find({
        model: userModel,
        populate: [{
            path: "messages",
            select: "content  -_id  -receiverId "
        }]
    })

    // users = users.map((user) => {
    //     return { ...user._doc, phone: asymmetricDecrypt(user.phone) }
    // })
    return successResponse({ res, statusCode: 200, message: "user fetched successfully", data: { users } })

};

export const updateProfile = async (req, res, next) => {

    const { firstName, lastName, gender } = req.body;




    const user = await dbService.findByIdAndUpdate({
        model: userModel,
        id: req.user._id,
        data: { firstName, lastName, gender, $inc: { __v: 1 } },

    })



    return successResponse({
        res,
        statusCode: 200,
        message: "user updated successfully",
        data: { user }
    })

};

export const profileImage = async (req, res, next) => {


    const { public_id, secure_url } = await cloudinaryConfig().uploader.upload(req.file.path, { folder: `SARAHA_APP/User/${req.user._id}` })
    const user = await dbService.findOneAndUpdate({
        model: userModel,
        filter: { _id: req.user._id },
        data: { cloudProfileImage: { public_id, secure_url } },
    })

    //destroy

    if (req.user.cloudProfileImage?.public_id) {
        await cloudinaryConfig().uploader.destroy(req.user.cloudProfileImage.public_id)
    }
    return successResponse({
        res,
        statusCode: 200,
        message: "Image updated successfully",
        data: { user }
    })

};

export const coverImages = async (req, res, next) => {

    const attachments = [];
    for (const file of req.files) {
        const { public_id, secure_url } = await cloudinaryConfig().uploader.upload(file.path, { folder: `SARAHA_APP/User/${req.user._id}` })
        attachments.push({ public_id, secure_url })
    }




    const user = await dbService.findOneAndUpdate({
        model: userModel,
        filter: { _id: req.user._id },
        data: { cloudCoverImages: attachments },
    })
    if (req.user.cloudCoverImages?.length > 0) {
        for (const img of req.user.cloudCoverImages) {
            if (img.public_id) {
                await cloudinaryConfig().uploader.destroy(img.public_id);
            }
        }
    }

    return successResponse({
        res,
        statusCode: 200,
        message: "cover Image updated successfully",
        data: { user }
    })

};

export const freezeAccount = async (req, res, next) => {
    const { userId } = req.params;
    if (userId && req.user.role !== roleEnum.ADMIN)
        return next(new Error("You are not authorized to freeze this account"))

    const updatedUser = await dbService.findOneAndUpdate({
        model: userModel,
        filter: {
            _id: userId || req.user._id,
            freezedAt: { $exists: false }
        },
        data: {
            freezedAt: Date.now(),
            freezedBy: req.user._id
        }
    })
    return updatedUser ? successResponse({
        res,
        statusCode: 200,
        message: "Account freezed successfully",
        data: { user: updatedUser }
    })
        : next(new Error("Invalid account"))

};

export const restoreAccount = async (req, res, next) => {
    const { userId } = req.params;


    const updatedUser = await dbService.findOneAndUpdate({
        model: userModel,
        filter: {
            _id: userId,
            freezedAt: { $exists: true },
            freezedBy: { $exists: true },
        },
        data: {
            $unset: {
                freezedAt: true,
                freezedBy: true,
            },
            restoredAt: Date.now(),
            restoredBy: req.user._id,
        }
    })
    return updatedUser ? successResponse({
        res,
        statusCode: 200,
        message: "Account restored successfully",
        data: { user: updatedUser }
    })
        : next(new Error("Invalid account"))

};

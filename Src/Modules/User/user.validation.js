import joi from "joi";
import { generalField } from "../../Middlewares/validation.middleware.js";
import { filesValidation } from "../../Utils/Multer/local.multer.js";



export const profileImageSchema = {
    file: joi.object({
        fieldname: generalField.file.fieldname.valid("profileImage").required(),
        originalname: generalField.file.originalname.required(),
        encoding: generalField.file.encoding.required(),
        mimetype: generalField.file.mimetype.valid(...filesValidation.image).required(),
        size: generalField.file.size.max(5 * 1024 * 1024).required(),
        destination: generalField.file.destination.required(),
        path: generalField.file.path.required(),
        filename: generalField.file.filename.required(),
        finalPath: generalField.file.finalPath.required(),
    }).required()
};

export const coverImagesSchema = {
    file: joi.object({
        fieldname: generalField.file.fieldname.valid("profileImage").required(),
        originalname: generalField.file.originalname.required(),
        encoding: generalField.file.encoding.required(),
        mimetype: generalField.file.mimetype.valid(...filesValidation.image).required(),
        size: generalField.file.size.max(5 * 1024 * 1024).required(),
        destination: generalField.file.destination.required(),
        path: generalField.file.path.required(),
        filename: generalField.file.filename.required(),
        finalPath: generalField.file.finalPath.required(),
    }).required()
};

export const freezeAccountSchema = {
    params: joi.object({
        userId: generalField.id
    })
};

export const restoreAccountSchema = {
    params: joi.object({
        userId: generalField.id.required()
    })
};

import Joi from "joi";
import { genderEnum } from "../DB/Models/user.model.js";
import { Types } from "mongoose";


export const validation = (schema) => {
    return (req, res, next) => {
        const validationErrors = [];

        for (const key of Object.keys(schema)) {
            const result = schema[key].validate(req[key], { abortEarly: false });

            if (result.error) {
                validationErrors.push({
                    key,
                    details: result.error.details
                });
            }
        }

        if (validationErrors.length) {
            return res.status(400).json({
                message: "Validation errors",
                details: validationErrors
            });
        }

        return next();
    };
};

export const generalField = {
    firstName: Joi.string().min(2).max(20).messages({
        "string.min": "first name must be at least 2 characters long",
        "string.max": "first name must be at most 20 characters long",
        "any.required": "first name is required",


    }),
    lastName: Joi.string().min(2).max(20).messages({
        "string.min": "last name must be at least 2 characters long",
        "string.max": "last name must be at most 20 characters long",
        "any.required": "last name is required"
    }),
    email: Joi.string().email({
        minDomainSegments: 2,
        maxDomainSegments: 5,
        tlds: { allow: ["com", "net", "io", "org"] }
    }),
    password: Joi.string(),
    confirmPassword: Joi.ref("password"),
    gender: Joi.string().valid(...Object.values(genderEnum)).default(genderEnum.MALE),
    phone: Joi.string().pattern(new RegExp(/^01[0125][0-8]{8}$/)),
    otp: Joi.string(),
    id: Joi.string().custom((value, helper) => {
        return (Types.ObjectId.isValid(value) || helper.message("invalid objectId format"));
    }),

    file:{

        fieldname: Joi.string(),
        originalname: Joi.string(),
        encoding: Joi.string(),
        mimetype: Joi.string(),
        size: Joi.number().positive(),
        destination: Joi.string(),
        filename: Joi.string(),
        finalPath: Joi.string(),
        path: Joi.string(),
    }
    
}
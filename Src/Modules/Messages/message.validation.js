import Joi from "joi";
import { generalField } from "../../Middlewares/validation.middleware.js";

export const sendmessageSchema = {

    body: Joi.object({
        content: Joi.string().min(2).max(500).required().messages({
            "string.min": "Message content must be at least 2 character long",
            "string.max": "Message content must be at most 500 character long",
            "any.required": "Message content is required",
        }),

    }),
    params:Joi.object({
        receiverId:generalField.id.required()
    })

};



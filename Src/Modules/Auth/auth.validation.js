import Joi from "joi"
import { genderEnum, roleEnum } from "../../DB/Models/user.model.js"
import { generalField } from "../../Middlewares/validation.middleware.js";


export const signupSchema = {
    body: Joi.object({
        firstName: generalField.firstName.required(),
        lastName: generalField.lastName.required(),
        email: generalField.email.required(),
        password: generalField.password.required(),
        confirmPassword: generalField.confirmPassword,
        gender: generalField.gender,
        phone: generalField.phone,
        role: Joi.string().valid("USER", "ADMIN").default(roleEnum.USER),
    })
};

export const loginSchema = {
    body: Joi.object({

        email: generalField.email.required(),
        password: generalField.password.required(),

    })
};

export const confirmEmailSchema = {
    body: Joi.object({

        email: generalField.email.required(),
        otp: generalField.otp.required(),

    })
};

export const forgetPasswordSchema = {
    body: Joi.object({

        email: generalField.email.required(),


    })
};

export const resetPasswordSchema = {
    body: Joi.object({

        email: generalField.email.required(),
        otp: generalField.otp.required(),
        password: generalField.password.required(),
        confirmPassword: generalField.confirmPassword,



    })
};


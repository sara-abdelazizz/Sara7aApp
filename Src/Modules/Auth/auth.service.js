import userModel, { providerEnum } from "../../DB/Models/user.model.js"
import { successResponse } from "../../Utils/successResponse.utils.js"
import * as dbService from "../../DB/dbService.js"
import { asymmetricEncrypt } from "../../Utils/Encryption/encryption.utils.js"
import { hash, compare } from "../../Utils/Hashing/hashing.utils.js"
import { eventEmitter } from "../../Utils/Events/email.events.utils.js"
import { customAlphabet } from "nanoid"
import { generateToken } from "../../Utils/tokens/tokens.utils.js"
import { v4 as uuid } from "uuid"
import TokenModel from "../../DB/Models/token.model.js"
import { verifyToken } from "../../Utils/tokens/tokens.utils.js"
import { OAuth2Client } from "google-auth-library"
import { getNewLoginCredentials } from "../../Utils/tokens/tokens.utils.js"



export const signup = (async (req, res, next) => {

    const { firstName, lastName, email, password, gender, phone } = req.body


    const checkUser = await dbService.findOne({ model: userModel, filter: { email } })
    //check if user exists


    if (checkUser) // expected error
        return next(new Error("User already exists", { cause: 409 }))




    //generate otp
    const otp = customAlphabet("0123456789sjdsnjaniadaiojass", 6)()
    const otpExpireAt = Date.now() + 2 * 60 * 1000


    const user = await dbService.create({
        model: userModel,
        data: [{
            firstName,
            lastName,
            email,
            password: await hash({ plaintext: password }),
            phone: asymmetricEncrypt(phone),
            confirmEmailOTP: await hash({ plaintext: otp }),
            confirmEmailOTPExpireAt: otpExpireAt,
            gender
        }]
    })

    //emit event
    eventEmitter.emit("confirmEmail", { to: email, otp, firstName })

    return successResponse({ res, statusCode: 201, message: "user created successfully", data: { user } })
});

export const login = (async (req, res, next) => {
    try {

        const { email, password } = req.body

        const checkUser = await dbService.findOne({ model: userModel, filter: { email } })
        //check if user exists

        if (!checkUser)
            return next(new Error("User not found", { cause: 404 }))


        if (!(await compare({ plaintext: password, hash: checkUser.password })))
            return next(new Error("invalid email or password", { cause: 404 }))

        if (!checkUser.confirmEmail) return next(new Error("Confirm your Email", { cause: 400 }))



        const credentials = await getNewLoginCredentials(checkUser)


        return successResponse({ res, statusCode: 200, message: "user loggedin successfully", data: { credentials } })


    } catch (error) {
        return res.status(500).json({ message: "Internal error", error })
    }
});

export const confirmEmail = (async (req, res, next) => {
    try {

        const { email, otp } = req.body

        const checkUser = await dbService.findOne({
            model: userModel,
            filter: {
                email,
                confirmEmail: { $exists: false },
                confirmEmailOTP: { $exists: true }
            }
        })
        //check if user exists

        if (!checkUser)
            return next(new Error("User not found or email is already confirmed", { cause: 404 }))


        // Check expiration
        if (Date.now() > new Date(checkUser.confirmEmailOTPExpireAt)) {
            // generate and resend new OTP
            const newOtp = customAlphabet("0123456789", 6)()
            const newExpireAt = Date.now() + 2 * 60 * 1000

            await dbService.updateOne({
                model: userModel,
                filter: { email },
                data: {
                    confirmEmailOTP: await hash({ plaintext: newOtp }),
                    confirmEmailOTPExpireAt: newExpireAt
                }
            })

            eventEmitter.emit("confirmEmail", { to: email, otp: newOtp, firstName: checkUser.firstName })

            return next(new Error("OTP expired — new OTP sent to your email", { cause: 400 }))
        }



        if (!(await compare({ plaintext: otp, hash: checkUser.confirmEmailOTP })))
            return next(new Error("invalid OTP", { cause: 400 }))



        // UPDATE USER

        await dbService.updateOne({
            model: userModel,
            filter: { email },
            data: {
                confirmEmail: Date.now(),
                $unset: { confirmEmailOTP: true, confirmEmailOTPExpireAt: true },
                $inc: { __v: 1 },
            }
        })

        return successResponse({
            res,
            statusCode: 200,
            message: "Email confirmed successfully",

        })


    } catch (error) {
        return res.status(500).json({ message: "Internal error", error })
    }
});

export const logout = (async (req, res, next) => {


    await dbService.create({
        model: TokenModel,
        data: [{
            jwtid: req.decoded.jti,
            expiresIn: new Date(req.decoded.exp * 1000),
            userId: req.user._id,
        }]
    })



    return successResponse({
        res,
        statusCode: 200,
        message: "logged out successfully",

    })



});

export const refreshToken = (async (req, res, next) => {

    const user = req.user;

    const credentials= await getNewLoginCredentials(user);
        


        const accessToken = generateToken({
            payload: { id: decoded.id, email: decoded.email },
            secretKey: signature.accessSignature,
            options: {
                expiresIn: parseInt(process.env.ACCESS_TOKEN_EXIPIRE_IN),
                jwtid: uuid(),
            }
        });

        return successResponse({
            res,
            statusCode: 200,
            message: "Token refreshed successfully",
            data: { credentials }
        });

  
});


export const forgetPassword = (async (req, res, next) => {


    const { email } = req.body;

    const otp = await customAlphabet("0123456789juhfwefhwwfw", 6)();
    const hashOtp = await hash({ plaintext: otp });
    const otpExpireAt = Date.now() + 2 * 60 * 1000;



    const user = await dbService.findOneAndUpdate({
        model: userModel,
        filter: {
            email,
            confirmEmail: { $exists: true },
        },
        data: {
            forgetPasswordOtp: hashOtp,
            forgetPasswordOtpExpireAt: otpExpireAt,

        }
    })

    if (!user)
        return next(new Error("User not found or email is not confirmed", { cause: 404 }))


    eventEmitter.emit("forgetPassword",
        {
            to: email,
            firstName: user.firstName,
            otp,
        })


    return successResponse({
        res,
        statusCode: 200,
        message: "Check Your Box",


    })



});

export const resetPassword = (async (req, res, next) => {


    const { email, otp, password } = req.body;

    const user = await dbService.findOne({
        model: userModel,
        filter: {
            email,
            confirmEmail: { $exists: true },
        },


    });

    if (!user)
        return next(new Error("Invalid-Account", { cause: 404 }))

    if (!(await compare({ plaintext: otp, hash: user.forgetPasswordOtp })))
        return next(new Error("Invalid-OTP", { cause: 400 }));

    await dbService.updateOne({
        model: userModel,
        filter: { email },
        data: {
            password: await hash({ plaintext: password }),
            $unset: { forgetPasswordOtp: true },
            $inc: { __v: 1 },
        }
    })






    return successResponse({
        res,
        statusCode: 200,
        message: "Password Reset Successfully",


    })



});




async function verifyGoogleAccount({ idToken }) {
    const client = new OAuth2Client();
    const ticket = await client.verifyIdToken({
        idToken,
        audience: process.env.CLIENT_ID
    });
    const payload = ticket.getPayload();


    return payload;

}

export const loginWithGmail = (async (req, res, next) => {


    const { idToken } = req.body;

    const { email, email_verified, given_name, family_name } = await verifyGoogleAccount({ idToken });

    if (!email_verified)
        return next(new Error("Unverified Email", { cause: 401 }));

    const user = await dbService.findOne
        (
            {
                model: userModel,
                filter: { email }
            }
        );

    if (user) {
        if (user.providers === providerEnum.GOOGLE) {
            const credentials = await getNewLoginCredentials(user)



            return successResponse({ res, statusCode: 200, message: "user loggedin successfully", data: { credentials } })

        }
    }


    const newUser = await dbService.create({
        model: userModel,
        data: [{
            firstName: given_name,
            lastName: family_name,
            email,
            confirmEmail: Date.now(),
            providers: providerEnum.GOOGLE,

        }]
    });
    const credentials = await getNewLoginCredentials(newUser)


    return successResponse({
        res,
        statusCode: 200,
        message: "login Successfully",
        data: { credentials }


    })



});




export const emailSubject = {
    confirmEmail: "confirm your email",
    resetPassword: "reset your password",
    welcome: "welcome to route academy",
};

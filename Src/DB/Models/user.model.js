

import mongoose, { Schema } from "mongoose";


export const genderEnum = {
    MALE: "MALE",
    FEMALE: "FEMALE",
};

export const providerEnum = {
    SYSTEM: "SYSTEM",
    GOOGLE: "GOOGLE",
};

export const roleEnum = {
    USER: "USER",
    ADMIN: "ADMIN",
};

const userSchema = new Schema({

    firstName: {
        type: String,
        required: true,
        trim: true,
        minLength: [2, "first name must be at lease 2 characters long"],
        maxLength: [20, "first name must be at most 20 characters long"],
    },

    lastName: {
        type: String,
        required: true,
        trim: true,
        minLength: [2, "last name must be at lease 2 characters long"],
        maxLength: [20, "last name must be at most 20 characters long"],
    },

    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true,
    },

    password: {
        type: String,
        required: function () {
            providerEnum.GOOGLE ? false : true;
        },

    },

    gender: {
        type: String,
        enum: {
            values: Object.values(genderEnum),
            message: "{VALUE} is not valid gender",
        },
        default: genderEnum.MALE,
    },

    providers: {
        type: String,
        enum: {
            values: Object.values(providerEnum),
            message: "{VALUE} is not valid gender",
        },
        default: providerEnum.SYSTEM,
    },

    role: {
        type: String,
        enum: {
            values: Object.values(roleEnum),
            message: "{VALUE} is not valid role",
        },
        default: roleEnum.USER,
    },



    phone: String,
    profileImage: String,
    freezedAt: Date,
    freezedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    restoredAt: Date,
    restoredBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    coverImages: [String],
    cloudProfileImage: { public_id: String, secure_url: String },
    cloudCoverImages: [{ public_id: String, secure_url: String }],
    confirmEmail: Date,
    confirmEmailOTP: String,
    confirmEmailOTPExpireAt: Date,
    forgetPasswordOtp: String,
    forgetPasswordOtpExpireAt: Date,


}, {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }

});

userSchema.virtual("messages", {
    localField: "_id",
    foreignField: "receiverId",
    ref: "Message",
    //justOne:true
}


)

const userModel = mongoose.models.User || mongoose.model("User", userSchema)

export default userModel;
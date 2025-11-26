import { Router } from "express";
import * as userService from "./user.service.js"
import { authentication, tokenTypeEnum } from "../../Middlewares/auth.middleware.js";
import { filesValidation, localFileUpload } from "../../Utils/Multer/local.multer.js";
import { validateMagicNumber } from "../../Middlewares/validateMagicNumber.js";
import { validation } from "../../Middlewares/validation.middleware.js";
import { coverImagesSchema, profileImageSchema, freezeAccountSchema , restoreAccountSchema } from "./user.validation.js";
import { cloudFileUploadMulter } from "../../Utils/Multer/cloud.multer.js";
import { authorization } from "../../Middlewares/auth.middleware.js";
import { roleEnum } from "../../DB/Models/user.model.js";



const router = Router();

router.get("/", userService.listAllUser)

router.patch("/update", authentication({ tokenType: tokenTypeEnum.ACCESS }), authorization({ accessRoles: [roleEnum.USER] }), userService.updateProfile)

router.patch("/profile-image", authentication, authorization({ accessRoles: roleEnum.USER }), cloudFileUploadMulter({ validation: [...filesValidation.image] }).single("profileImage"),
    //localFileUpload({customPath :"User" , validation :[...filesValidation.image]}).single("profileImage"),validation(profileImageSchema), validateMagicNumber,
    userService.profileImage
)

router.patch("/cover-image", authentication, cloudFileUploadMulter({ validation: [...filesValidation.image] }).array("coverImages", 5)// localFileUpload({ customPath: "User", validation: [...filesValidation.image] }).array("coverImages", 4), validation(coverImagesSchema), validateMagicNumber
    , userService.coverImages)

router.delete("{/:userId}/freeze-account", authentication({ tokenType: tokenTypeEnum.ACCESS }), authorization({ accessRoles: [roleEnum.USER, roleEnum.ADMIN] }), validation(freezeAccountSchema), userService.freezeAccount)

router.patch("/:userId/restore-account", authentication({ tokenType: tokenTypeEnum.ACCESS }), authorization({ accessRoles: [roleEnum.USER, roleEnum.ADMIN] }), validation(restoreAccountSchema), userService.restoreAccount)


export default router;
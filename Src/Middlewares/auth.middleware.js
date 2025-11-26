import TokenModel from "../DB/Models/token.model.js";
import * as dbService from "../DB/dbService.js"
import { getSignature, verifyToken } from "../Utils/tokens/tokens.utils.js";
import userModel from "../DB/Models/user.model.js";

export const tokenTypeEnum = {
    ACCESS: "ACCESS",
    REFRESH: "REFRESH",
};

const decodedToken = async ({ authorization, tokenType = tokenTypeEnum.ACCESS, next } = {}) => {

    const [Bearer, token] = authorization?.split(" ") || [];
    if (!Bearer || !token) return next(new Error("invalid token"));

    let signature = await getSignature({ signatureLevel: Bearer })

    const decoded = verifyToken({
        token,
        secretKey: tokenType === tokenTypeEnum.ACCESS ? signature.accessSignature : signature.refreshSignature
    })

    if (!decoded.jti) return next(new Error("invalid token ", { cause: 401 }))
    const revokedToken = await dbService.findOne({
        model: TokenModel,
        filter: { jwtid: decoded.jti }
    })
    if (revokedToken) {
        return next(new Error("Token is revoked", { cause: 401 }))
    }
    // find user



    const user = await dbService.findById({
        model: userModel,
        id: decoded.id
    })
    if (!user) {
        return next(new Error("user is not registerd", { cause: 404 }))
    }
    return { decoded, user };

}

export const authentication = ({ tokenType = tokenTypeEnum.ACCESS } = {}) => {
    return async (req, res, next) => {
        const { user, decoded } = await decodedToken({ authorization: req.headers.authorization, tokenType, next } || {});
         
        req.user = user;
        req.decoded = decoded;
        return next();
    }
}






export const authorization = ({ accessRoles = [] } = {}) => {
    return (req, res, next) => {
        if (!accessRoles.includes(req.user.role)) {
            return next(new Error("unauthorized user", { cause: 403 }))
        }
        return next();
    }
}



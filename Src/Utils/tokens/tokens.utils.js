import jwt from "jsonwebtoken";
import { roleEnum } from "../../DB/Models/user.model.js";
import { v4 as uuid } from "uuid";

export const signatureEnum={
    ADMIN :"ADMIN",
    USER:"USER",
}


export const generateToken = ({
    payload,
    secretKey = process.env.TOKEN_ACCESS_SECRET,
    options = { exipiresIn: process.env.ACCESS_TOKEN_EXIPIRE_IN }
}) => {
    return jwt.sign(payload, secretKey, options)
}

export const verifyToken = ({
    token,
    secretKey = process.env.TOKEN_ACCESS_SECRET
}) => {
   return jwt.verify(token, secretKey)
}

export const getSignature = async({signatureLevel = signatureEnum.USER}={})=>{
    let signature ={accessSignature : undefined , refreshSignature : undefined};

    switch (signatureLevel) {
        case signatureEnum.ADMIN :
            signature.accessSignature = process.env.TOKEN_ACCESS_ADMIN_SECRET;
            signature.refreshSignature = process.env.TOKEN_REFRESH_ADMIN_SECRET;
            break;
        default: 
            signature.acccessSignature = process.env.TOKEN_ACCESS_USER_SECRET;
            signature.refreshSignature = process.env.TOKEN_REFRESH_USER_SECRET;
         break;  }
         console.log(signature);

         return signature;
}

export const getNewLoginCredentials = async(user)=>{
    const signature = await getSignature({signatureLevel : user.role != roleEnum.USER ? signatureEnum.ADMIN : signatureEnum.USER});
   const jwtid = uuid();

    const accessToken = generateToken({
                payload: { id: user._id, email: user.email },
                secretKey: signature.acccessSignature,
                options: {
                    expiresIn: parseInt(process.env.ACCESS_TOKEN_EXIPIRE_IN),
                    jwtid,
                }

            })

            const refreshToken = await generateToken({
                payload: { id: user._id, email: user.email },
                secretKey: signature.refreshSignature,
                options: {
                    expiresIn: parseInt(process.env.REFRESH_TOKEN_EXIPIRE_IN),
                    issuer: "http://localhost:3000",
                    audience: "http://localhost:4000",
                    jwtid,
                }

            })
            return { accessToken, refreshToken };
}
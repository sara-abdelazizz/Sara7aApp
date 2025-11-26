import { EventEmitter } from "node:events";
import { sendEmail } from "../Emails/email.utils.js";
import { emailSubject } from "../../Modules/Auth/auth.service.js";
import {template} from "../Emails/generateHTML.js"

export const eventEmitter = new EventEmitter();

eventEmitter.on("confirmEmail" , async(data)=>{
      await sendEmail({
            to: data.to,
            subject: emailSubject.confirmEmail,
            html: template(data.otp , data.firstName),
        }).catch((err)=>{
            console.log(`Error sending email: ${err}`);
        })
    
})


eventEmitter.on("forgetPassword" , async(data)=>{
      await sendEmail({
            to: data.to,
            subject: emailSubject.resetPassword,
            html: template(data.otp , data.firstName ,  emailSubject.resetPassword),
        }).catch((err)=>{
            console.log(`Error sending email: ${err}`);
        })
    
})
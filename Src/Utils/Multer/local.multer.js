import multer from "multer";
import path from "node:path";
import fs from "node:fs";

export const filesValidation = {
    image : ["image/jpeg" , "image/png" , "image/jpg"],
    video : ["video/mp4" , "video/mkv" , "video/avi"],
    audio : ["audio/mpeg" , "audio/wav" , "audio/ogg"],
    document : ["application/pdf" , "application/msword"]
}
export const localFileUpload = ({ customPath = "general" , validation=[] }) => {
    const basePath =`uploads/${customPath}`; //uploads/User
    const storage = multer.diskStorage({
        destination: function (req, file, cb) {

            let userBasePath =basePath;
            if(req.user?._id) userBasePath +=`/${req.user._id}`; //uploads/User/_id
            const fullPath = path.resolve(`./src/${userBasePath}`);
            if (!fs.existsSync(fullPath)) fs.mkdirSync (fullPath, { recursive: true });
            cb(null, fullPath); 
        },
        filename: function (req, file, cb) {
            const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9) + "-" + file.originalname;
            file.finalPath = `${basePath}/${req.user._id}/${uniqueSuffix}`;
            cb(null, uniqueSuffix);
        },

    })

    const fileFilter = (req , file , cb) =>{
        if(validation.includes( file.mimetype))
            cb(null , true);
        else
            cb ( new Error ("Invalid file type") , false);

    }

    return multer({ fileFilter , storage })
}
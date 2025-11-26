import multer from "multer";

export const cloudFileUploadMulter = ({ validation = [] }) => {

    const storage = multer.diskStorage({
        destination: (req, file, cb) => {
            cb(null, "uploads/");  // temporary folder
        },
        filename: (req, file, cb) => {
            cb(null, Date.now() + "-" + file.originalname);
        }
    });

    const fileFilter = (req, file, cb) => {
        if (validation.includes(file.mimetype))
            cb(null, true);
        else
            cb(new Error("Invalid file type"), false);
    };

    return multer({ storage, fileFilter });
};

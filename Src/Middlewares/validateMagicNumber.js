import { fileTypeFromBuffer } from "file-type";
import fs from "fs";

export const validateMagicNumber = async (req, res, next) => {
  try {
    const files = req.file ? [req.file] : req.files; 
    if (!files || files.length === 0)
      return next(new Error("No file uploaded"));

    const allowedTypes = ["image/jpeg", "image/png"];

    for (const file of files) {
      const buffer = fs.readFileSync(file.path);
      const type = await fileTypeFromBuffer(buffer);

      if (!type || !allowedTypes.includes(type.mime)) {
        return next(new Error("Invalid file type"));
      }
    }

    return next();
  } catch (error) {
    return next(new Error("Internal server error"));
  }
};

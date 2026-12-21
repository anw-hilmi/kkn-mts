import multer from "multer";
import InvariantError from "../exceptions/invariantError.js";

export const uploadImage = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith("image/")) cb(null, true);
    else cb(new InvariantError("Hanya file gambar yang diperbolehkan"), false);
  },
});

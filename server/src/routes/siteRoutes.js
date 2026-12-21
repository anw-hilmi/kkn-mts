import { Router } from "express";
import {
  getSiteData,
  saveSiteData,
  uploadMedia,
} from "../controller/siteController.js";
import { uploadImage } from "../middlewares/uploadMiddlewares.js";
import validate from "../middlewares/validateMiddleware.js";
import { siteDataSchema } from "../validations/siteValidation.js";

const router = Router();

router.get("/site-data", getSiteData);
router.put("/site-data", validate(siteDataSchema), saveSiteData);
router.post("/upload", uploadImage.single("file"), uploadMedia);

export default router;

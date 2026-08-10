import express from "express";
import contentController from "../controllers/content.controller.js";
import authenticate from "../middleware/auth.middleware.js";
import authorize from "../middleware/role.middleware.js";
import { uploadBanner, uploadPartner, uploadMisc } from "../middleware/upload.middleware.js";

const router = express.Router();

// Public
router.get("/", contentController.getHomeContent);

// Admin – homepage JSON content
router.put(
  "/",
  authenticate,
  authorize("ADMIN"),
  contentController.updateHomeContent
);

// Admin – banners
router.post(
  "/banners",
  authenticate,
  authorize("ADMIN"),
  uploadBanner.single("image"),
  contentController.addBanner
);

router.delete(
  "/banners/:id",
  authenticate,
  authorize("ADMIN"),
  contentController.deleteBanner
);

// Admin – trusted partners
router.post(
  "/partners",
  authenticate,
  authorize("ADMIN"),
  uploadPartner.single("image"),
  contentController.addPartner
);

router.delete(
  "/partners/:id",
  authenticate,
  authorize("ADMIN"),
  contentController.deletePartner
);

// Admin – misc image upload (e.g. WayWeWork illustration)
router.post(
  "/misc-image",
  authenticate,
  authorize("ADMIN"),
  uploadMisc.single("image"),
  contentController.uploadMiscImage
);

export default router;

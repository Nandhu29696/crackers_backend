import express from "express";
import productController from "../controllers/product.controller.js";
import authenticate from "../middleware/auth.middleware.js";
import authorize from "../middleware/role.middleware.js";
import { uploadProduct } from "../middleware/upload.middleware.js";

const router = express.Router();

// Public
router.get("/", productController.getAll);
router.get("/:id", productController.getById);

// Admin
router.post(
  "/",
  authenticate,
  authorize("ADMIN"),
  uploadProduct.single("image"),
  productController.create
);

router.put(
  "/:id",
  authenticate,
  authorize("ADMIN"),
  uploadProduct.single("image"),
  productController.update
);

router.delete(
  "/:id",
  authenticate,
  authorize("ADMIN"),
  productController.delete
);

export default router;

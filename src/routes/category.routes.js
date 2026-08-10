import express from "express";

import categoryController from "../controllers/category.controller.js";

import authenticate from "../middleware/auth.middleware.js";
import authorize from "../middleware/role.middleware.js";
import { uploadCategory } from "../middleware/upload.middleware.js";

const router = express.Router();

/**
 * Public APIs
 */

// Get All Categories
router.get("/", categoryController.getAll);

// Get Category By Id
router.get("/:id", categoryController.getById);

/**
 * Protected APIs (ADMIN)
 */

// Create Category
router.post(
  "/",
  authenticate,
  authorize("ADMIN"),
  uploadCategory.single("image"),
  categoryController.create
);

// Update Category
router.put(
  "/:id",
  authenticate,
  authorize("ADMIN"),
  uploadCategory.single("image"),
  categoryController.update
);

// Update Category Status
router.patch(
  "/:id/status",
  authenticate,
  authorize("ADMIN"),
  categoryController.updateStatus
);

// Delete Category
router.delete(
  "/:id",
  authenticate,
  authorize("ADMIN"),
  categoryController.delete
);

export default router;
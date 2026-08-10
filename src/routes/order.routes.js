import express from "express";
import orderController from "../controllers/order.controller.js";
import authenticate from "../middleware/auth.middleware.js";
import authorize from "../middleware/role.middleware.js";

const router = express.Router();

// Public – create order
router.post("/", orderController.create);

// Public – confirm payment
router.post("/:id/confirm-payment", orderController.confirmPayment);

// Admin – list all orders
router.get(
  "/",
  authenticate,
  authorize("ADMIN"),
  orderController.getAll
);

// Admin – update order status
router.patch(
  "/:id/status",
  authenticate,
  authorize("ADMIN"),
  orderController.updateStatus
);

// Admin – edit order details and line items
router.patch(
  "/:id",
  authenticate,
  authorize("ADMIN"),
  orderController.updateOrder
);

export default router;

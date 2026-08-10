import orderService from "../services/order.service.js";
import { successResponse, errorResponse } from "../utils/response.js";

class OrderController {
  async create(req, res) {
    try {
      const order = await orderService.createOrder(req.body);
      return successResponse(res, "Order created successfully", order, 201);
    } catch (error) {
      return errorResponse(res, error.message, 400);
    }
  }

  async confirmPayment(req, res) {
    try {
      const order = await orderService.confirmPayment(req.params.id);
      return successResponse(res, "Payment confirmed", order);
    } catch (error) {
      return errorResponse(res, error.message, 400);
    }
  }

  async getAll(req, res) {
    try {
      const orders = await orderService.getAllOrders();
      return successResponse(res, "Orders fetched successfully", orders);
    } catch (error) {
      return errorResponse(res, error.message);
    }
  }

  async updateStatus(req, res) {
    try {
      const order = await orderService.updateStatus(req.params.id, req.body.status, req.user);
      return successResponse(res, "Order status updated", order);
    } catch (error) {
      return errorResponse(res, error.message, 400);
    }
  }

  async updateOrder(req, res) {
    try {
      const order = await orderService.updateOrder(req.params.id, req.body, req.user);
      return successResponse(res, "Order updated", order);
    } catch (error) {
      return errorResponse(res, error.message, 400);
    }
  }
}

export default new OrderController();

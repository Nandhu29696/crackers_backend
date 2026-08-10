import productService from "../services/product.service.js";
import { successResponse, errorResponse } from "../utils/response.js";

class ProductController {
  async create(req, res) {
    try {
      const product = await productService.create(req.body, req.file);
      return successResponse(res, "Product created successfully", product, 201);
    } catch (error) {
      return errorResponse(res, error.message, 400);
    }
  }

  async getAll(req, res) {
    try {
      const products = await productService.getAll(req.query);
      return successResponse(res, "Products fetched successfully", products);
    } catch (error) {
      return errorResponse(res, error.message);
    }
  }

  async getById(req, res) {
    try {
      const product = await productService.getById(req.params.id);
      return successResponse(res, "Product fetched successfully", product);
    } catch (error) {
      return errorResponse(res, error.message, 404);
    }
  }

  async update(req, res) {
    try {
      const product = await productService.update(req.params.id, req.body, req.file);
      return successResponse(res, "Product updated successfully", product);
    } catch (error) {
      return errorResponse(res, error.message, 400);
    }
  }

  async delete(req, res) {
    try {
      await productService.delete(req.params.id);
      return successResponse(res, "Product deleted successfully", null);
    } catch (error) {
      return errorResponse(res, error.message, 404);
    }
  }
}

export default new ProductController();

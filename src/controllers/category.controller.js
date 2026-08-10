import categoryService from "../services/category.service.js";
import {
  successResponse,
  errorResponse,
} from "../utils/response.js";

class CategoryController {
  /**
   * Create Category
   * POST /api/categories
   */
  async create(req, res) {
    try {
      const category = await categoryService.create(req.body, req.file);

      return successResponse(
        res,
        "Category created successfully",
        category,
        201
      );
    } catch (error) {
      return errorResponse(
        res,
        error.message,
        400
      );
    }
  }

  /**
   * Get All Categories
   * GET /api/categories
   */
  async getAll(req, res) {
    try {
      const categories = await categoryService.getAll(req.query);

      return successResponse(
        res,
        "Categories fetched successfully",
        categories
      );
    } catch (error) {
      return errorResponse(
        res,
        error.message
      );
    }
  }

  /**
   * Get Category By Id
   * GET /api/categories/:id
   */
  async getById(req, res) {
    try {
      const category = await categoryService.getById(
        req.params.id
      );

      return successResponse(
        res,
        "Category fetched successfully",
        category
      );
    } catch (error) {
      return errorResponse(
        res,
        error.message,
        404
      );
    }
  }

  /**
   * Update Category
   * PUT /api/categories/:id
   */
  async update(req, res) {
    try {
      const category = await categoryService.update(
        req.params.id,
        req.body,
        req.file
      );

      return successResponse(
        res,
        "Category updated successfully",
        category
      );
    } catch (error) {
      return errorResponse(
        res,
        error.message,
        400
      );
    }
  }

  /**
   * Delete Category
   * DELETE /api/categories/:id
   */
  async delete(req, res) {
    try {
      await categoryService.delete(req.params.id);

      return successResponse(
        res,
        "Category deleted successfully"
      );
    } catch (error) {
      return errorResponse(
        res,
        error.message,
        404
      );
    }
  }

  /**
   * Update Category Status
   * PATCH /api/categories/:id/status
   */
  async updateStatus(req, res) {
    try {
      const { status } = req.body;

      const category =
        await categoryService.updateStatus(
          req.params.id,
          status
        );

      return successResponse(
        res,
        "Category status updated successfully",
        category
      );
    } catch (error) {
      return errorResponse(
        res,
        error.message,
        400
      );
    }
  }
}

export default new CategoryController();
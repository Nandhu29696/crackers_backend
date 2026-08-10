import contentService from "../services/content.service.js";
import { successResponse, errorResponse } from "../utils/response.js";

class ContentController {
  async getHomeContent(req, res) {
    try {
      const content = await contentService.getHomeContent();
      return successResponse(res, "Content fetched successfully", content);
    } catch (error) {
      return errorResponse(res, error.message);
    }
  }

  async updateHomeContent(req, res) {
    try {
      const content = await contentService.updateHomeContent(req.body);
      return successResponse(res, "Content updated successfully", content);
    } catch (error) {
      return errorResponse(res, error.message, 400);
    }
  }

  async addBanner(req, res) {
    try {
      const banner = await contentService.addBanner(req.body, req.file);
      return successResponse(res, "Banner added successfully", banner, 201);
    } catch (error) {
      return errorResponse(res, error.message, 400);
    }
  }

  async deleteBanner(req, res) {
    try {
      await contentService.deleteBanner(req.params.id);
      return successResponse(res, "Banner deleted successfully", null);
    } catch (error) {
      return errorResponse(res, error.message, 404);
    }
  }

  async addPartner(req, res) {
    try {
      const partner = await contentService.addPartner(req.body, req.file);
      return successResponse(res, "Partner added successfully", partner, 201);
    } catch (error) {
      return errorResponse(res, error.message, 400);
    }
  }

  async deletePartner(req, res) {
    try {
      await contentService.deletePartner(req.params.id);
      return successResponse(res, "Partner deleted successfully", null);
    } catch (error) {
      return errorResponse(res, error.message, 404);
    }
  }

  async uploadMiscImage(req, res) {
    try {
      const result = contentService.saveMiscImage(req.file);
      return successResponse(res, "Image uploaded successfully", result, 201);
    } catch (error) {
      return errorResponse(res, error.message, 400);
    }
  }
}

export default new ContentController();

import slugify from "slugify";
import categoryRepository from "../repositories/category.repository.js";

class CategoryService {
  /**
   * Create Category
   */
  async create(data, file) {
    const { name } = data;

    const exists = await categoryRepository.findByName(name);

    if (exists) {
      throw new Error("Category already exists");
    }

    let slug = slugify(name, {
      lower: true,
      strict: true,
      trim: true,
    });

    // Make slug unique
    let uniqueSlug = slug;
    let counter = 1;

    while (await categoryRepository.findBySlug(uniqueSlug)) {
      uniqueSlug = `${slug}-${counter++}`;
    }

    data.slug = uniqueSlug;

    if (file) {
      data.image = `/uploads/categories/${file.filename}`;
    }

    return await categoryRepository.create(data);
  }

  /**
   * Get Categories – returns flat array for public use
   */
  async getAll(query) {
    const result = await categoryRepository.findAll({
      page: 1,
      limit: 1000,
      search: query.search || "",
      sortBy: query.sortBy || "displayOrder",
      order: query.order || "ASC",
    });

    return result.rows;
  }

  /**
   * Get Category By Id
   */
  async getById(id) {
    const category = await categoryRepository.findById(id);

    if (!category) {
      throw new Error("Category not found");
    }

    return category;
  }

  /**
   * Update Category
   */
  async update(id, data, file) {
    const category = await categoryRepository.findById(id);

    if (!category) {
      throw new Error("Category not found");
    }

    if (
      data.name &&
      data.name.toLowerCase() !== category.name.toLowerCase()
    ) {
      const exists = await categoryRepository.findByName(data.name);

      if (exists) {
        throw new Error("Category name already exists");
      }

      let slug = slugify(data.name, {
        lower: true,
        strict: true,
        trim: true,
      });

      let uniqueSlug = slug;
      let counter = 1;

      while (await categoryRepository.findBySlug(uniqueSlug)) {
        if (uniqueSlug === category.slug) break;
        uniqueSlug = `${slug}-${counter++}`;
      }

      data.slug = uniqueSlug;
    }

    if (file) {
      data.image = `/uploads/categories/${file.filename}`;
    }

    return await categoryRepository.update(id, data);
  }

  /**
   * Delete Category
   */
  async delete(id) {
    const category = await categoryRepository.findById(id);

    if (!category) {
      throw new Error("Category not found");
    }

    await categoryRepository.delete(id);

    return true;
  }

  /**
   * Change Status
   */
  async updateStatus(id, status) {
    const category = await categoryRepository.updateStatus(id, status);

    if (!category) {
      throw new Error("Category not found");
    }

    return category;
  }
}

export default new CategoryService();
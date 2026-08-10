import db from "../models/index.js";

const { Category } = db;

class CategoryRepository {
  async create(data) {
    return await Category.create(data);
  }

  async findById(id) {
    return await Category.findById(id).exec();
  }

  async findByName(name) {
    return await Category.findOne({ name }).exec();
  }

  async findBySlug(slug) {
    return await Category.findOne({ slug }).exec();
  }

  async findAll({ page = 1, limit = 10, search = "", sortBy = "displayOrder", order = "ASC" } = {}) {
    const offset = (page - 1) * limit;
    const filter = {};
    if (search) {
      const re = new RegExp(search, "i");
      filter.$or = [{ name: re }, { slug: re }];
    }

    const count = await Category.countDocuments(filter);
    const rows = await Category.find(filter)
      .sort({ [sortBy]: order === "ASC" ? 1 : -1 })
      .skip(offset)
      .limit(Number(limit))
      .exec();

    return { rows, count };
  }

  async update(id, data) {
    return await Category.findByIdAndUpdate(id, data, { new: true }).exec();
  }

  async delete(id) {
    const res = await Category.findByIdAndDelete(id).exec();
    return !!res;
  }

  async updateStatus(id, status) {
    return await Category.findByIdAndUpdate(id, { status }, { new: true }).exec();
  }
}

export default new CategoryRepository();
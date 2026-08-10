import db from "../models/index.js";

const { Product, Category } = db;

class ProductRepository {
  async create(data) {
    return await Product.create(data);
  }

  async findById(id) {
    const prod = await Product.findById(id).populate({ path: "categoryId", select: "id name" }).exec();
    if (!prod) return null;
    const obj = prod.toObject();
    obj.category = obj.categoryId;
    return obj;
  }

  async findBySlug(slug) {
    return await Product.findOne({ slug }).exec();
  }

  async findAll({ categoryId, status, search } = {}) {
    const filter = {};
    if (categoryId) filter.categoryId = categoryId;
    if (status !== undefined) filter.status = status;
    if (search) {
      const re = new RegExp(search, "i");
      filter.$or = [{ name: re }, { nameTa: re }];
    }

    return await Product.find(filter).populate({ path: "categoryId", select: "id name" }).sort({ categoryId: 1, sno: 1, name: 1 }).exec();
  }

  async update(id, data) {
    return await Product.findByIdAndUpdate(id, data, { new: true }).exec();
  }

  async delete(id) {
    const res = await Product.deleteOne({ _id: id }).exec();
    return res.deletedCount > 0;
  }
}

export default new ProductRepository();

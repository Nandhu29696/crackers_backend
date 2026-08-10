import slugify from "slugify";
import productRepository from "../repositories/product.repository.js";

class ProductService {
  async create(data, file) {
    let slug = slugify(data.name, { lower: true, strict: true, trim: true });
    let uniqueSlug = slug;
    let counter = 1;
    while (await productRepository.findBySlug(uniqueSlug)) {
      uniqueSlug = `${slug}-${counter++}`;
    }
    data.slug = uniqueSlug;

    if (file) {
      data.image = `/uploads/products/${file.filename}`;
    }

    data.price = parseFloat(data.price) || 0;
    data.discountPrice = parseFloat(data.discountPrice) || 0;
    data.sno = parseInt(data.sno) || 0;

    return await productRepository.create(data);
  }

  async getAll(query = {}) {
    return await productRepository.findAll({
      categoryId: query.categoryId,
      status: query.status !== undefined ? query.status === "true" : undefined,
      search: query.search,
    });
  }

  async getById(id) {
    const product = await productRepository.findById(id);
    if (!product) throw new Error("Product not found");
    return product;
  }

  async update(id, data, file) {
    const product = await productRepository.findById(id);
    if (!product) throw new Error("Product not found");

    if (file) {
      data.image = `/uploads/products/${file.filename}`;
    }

    if (data.price !== undefined) data.price = parseFloat(data.price);
    if (data.discountPrice !== undefined) data.discountPrice = parseFloat(data.discountPrice);
    if (data.sno !== undefined) data.sno = parseInt(data.sno);

    if (data.name && data.name !== product.name) {
      let slug = slugify(data.name, { lower: true, strict: true, trim: true });
      let uniqueSlug = slug;
      let counter = 1;
      while (await productRepository.findBySlug(uniqueSlug)) {
        const existing = await productRepository.findBySlug(uniqueSlug);
        if (existing && existing.id === id) break;
        uniqueSlug = `${slug}-${counter++}`;
      }
      data.slug = uniqueSlug;
    }

    return await productRepository.update(id, data);
  }

  async delete(id) {
    const product = await productRepository.findById(id);
    if (!product) throw new Error("Product not found");
    await productRepository.delete(id);
  }
}

export default new ProductService();

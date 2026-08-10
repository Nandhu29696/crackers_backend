import db from "../models/index.js";

const { Banner, Partner, Content } = db;

const HOME_PAGE = "home";

const DEFAULT_HOME_CONTENT = {
  whyChooseUs: [],
  specifications: [],
  wayWeWork: [],
  wayWeWorkImage: "",
  contact: {
    phone: "",
    whatsapp: "",
    email: "",
    address: "",
  },
};

class ContentRepository {
  // Banners
  async getAllBanners() {
    return await Banner.find({ status: true }).sort({ displayOrder: 1, createdAt: 1 }).exec();
  }

  async createBanner(data) {
    return await Banner.create(data);
  }

  async deleteBanner(id) {
    const res = await Banner.findByIdAndDelete(id).exec();
    return !!res;
  }

  // Partners
  async getAllPartners() {
    return await Partner.find({ status: true }).sort({ displayOrder: 1, createdAt: 1 }).exec();
  }

  async createPartner(data) {
    return await Partner.create(data);
  }

  async deletePartner(id) {
    const res = await Partner.findByIdAndDelete(id).exec();
    return !!res;
  }

  // Home content
  async getHomeContent() {
    let record = await Content.findOne({ page: HOME_PAGE }).exec();
    if (!record) {
      record = await Content.create({ page: HOME_PAGE, data: DEFAULT_HOME_CONTENT });
    }
    return record;
  }

  async updateHomeContent(data) {
    let record = await Content.findOne({ page: HOME_PAGE }).exec();
    if (!record) {
      record = await Content.create({ page: HOME_PAGE, data });
    } else {
      record.data = data;
      await record.save();
    }
    return record;
  }
}

export default new ContentRepository();

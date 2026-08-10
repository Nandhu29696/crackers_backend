import contentRepository from "../repositories/content.repository.js";

class ContentService {
  async getHomeContent() {
    const [banners, partners, homeRecord] = await Promise.all([
      contentRepository.getAllBanners(),
      contentRepository.getAllPartners(),
      contentRepository.getHomeContent(),
    ]);

    return {
      banners: banners.map((b) => ({
        id: b.id,
        title: b.title || "",
        subtitle: b.subtitle || "",
        desc: b.desc || "",
        image: b.image,
      })),
      trustedPartners: partners.map((p) => ({
        id: p.id,
        image: p.image,
        alt: p.alt || "Trusted partner",
      })),
      ...(homeRecord.data || {}),
    };
  }

  async updateHomeContent(body) {
    const { whyChooseUs, specifications, wayWeWork, wayWeWorkImage, contact } = body;
    const data = { whyChooseUs, specifications, wayWeWork, wayWeWorkImage, contact };
    const record = await contentRepository.updateHomeContent(data);

    const [banners, partners] = await Promise.all([
      contentRepository.getAllBanners(),
      contentRepository.getAllPartners(),
    ]);

    return {
      banners: banners.map((b) => ({
        id: b.id,
        title: b.title || "",
        subtitle: b.subtitle || "",
        desc: b.desc || "",
        image: b.image,
      })),
      trustedPartners: partners.map((p) => ({
        id: p.id,
        image: p.image,
        alt: p.alt || "Trusted partner",
      })),
      ...(record.data || {}),
    };
  }

  async addBanner(body, file) {
    if (!file) throw new Error("Banner image is required");
    const banner = await contentRepository.createBanner({
      title: body.title || "",
      subtitle: body.subtitle || "",
      desc: body.desc || "",
      image: `/uploads/banners/${file.filename}`,
    });
    return { id: banner.id, title: banner.title, subtitle: banner.subtitle, desc: banner.desc, image: banner.image };
  }

  async deleteBanner(id) {
    const deleted = await contentRepository.deleteBanner(id);
    if (!deleted) throw new Error("Banner not found");
  }

  async addPartner(body, file) {
    if (!file) throw new Error("Partner image is required");
    const partner = await contentRepository.createPartner({
      alt: body.alt || "Trusted partner",
      image: `/uploads/partners/${file.filename}`,
    });
    return { id: partner.id, image: partner.image, alt: partner.alt };
  }

  async deletePartner(id) {
    const deleted = await contentRepository.deletePartner(id);
    if (!deleted) throw new Error("Partner not found");
  }

  saveMiscImage(file) {
    if (!file) throw new Error("Image file is required");
    return { url: `/uploads/misc/${file.filename}` };
  }
}

export default new ContentService();

import db from "../models/index.js";

const { Order, OrderItem, Product, OrderEditLog, User } = db;

class OrderRepository {
  async create(orderData, itemsData) {
    const order = await Order.create(orderData);
    const items = await OrderItem.bulkCreate(itemsData.map((i) => ({ ...i, orderId: order._id })));
    return { order, items };
  }

  async findById(id) {
    const order = await Order.findById(id).exec();
    if (!order) return null;

    const items = await OrderItem.find({ orderId: order._id }).populate({ path: "productId", select: "id name per image" }).exec();
    const editLogs = await OrderEditLog.find({ orderId: order._id }).sort({ createdAt: -1 }).limit(100).populate({ path: "changedByUserId", select: "id name email" }).exec();

    const obj = order.toObject();
    obj.items = items.map((it) => {
      const o = it.toObject();
      o.product = o.productId;
      return o;
    });
    obj.editLogs = editLogs.map((l) => {
      const o = l.toObject();
      o.changedByUser = o.changedByUserId;
      return o;
    });
    return obj;
  }

  async findAll() {
    const orders = await Order.find().sort({ createdAt: -1 }).exec();
    // populate items and small edit log for each
    const results = [];
    for (const ord of orders) {
      const items = await OrderItem.find({ orderId: ord._id }).populate({ path: "productId", select: "id name per image" }).exec();
      const editLogs = await OrderEditLog.find({ orderId: ord._id }).sort({ createdAt: -1 }).limit(10).populate({ path: "changedByUserId", select: "id name email" }).exec();
      const o = ord.toObject();
      o.items = items.map((it) => {
        const obj = it.toObject();
        obj.product = obj.productId;
        return obj;
      });
      o.editLogs = editLogs.map((l) => {
        const obj = l.toObject();
        obj.changedByUser = obj.changedByUserId;
        return obj;
      });
      results.push(o);
    }
    return results;
  }

  async updateStatus(id, status, extra = {}) {
    return await Order.findByIdAndUpdate(id, { status, ...extra }, { new: true }).exec();
  }

  async updateOrderFields(id, fields) {
    return await Order.findByIdAndUpdate(id, fields, { new: true }).exec();
  }

  async replaceItems(orderId, itemsData) {
    await OrderItem.deleteMany({ orderId }).exec();
    await OrderItem.bulkCreate(itemsData.map((item) => ({ ...item, orderId })));
  }

  async createEditLog(data) {
    return await OrderEditLog.create(data);
  }
}

export default new OrderRepository();

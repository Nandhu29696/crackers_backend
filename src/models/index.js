import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

const db = {};

// Helper to add compatibility methods expected by repositories/seeders
function addCompatibility(schema) {
  // virtual id field
  schema.set("toObject", { virtuals: true });
  schema.set("toJSON", { virtuals: true });

  schema.virtual("id").get(function () {
    return this._id?.toString();
  });

  schema.statics.findByPk = function (id, options = {}) {
    let q = this.findById(id);
    if (options && options.include) {
      // support simple populate of categoryId -> category
      for (const inc of options.include) {
        if (inc.as === "category") {
          q = q.populate({ path: "categoryId", select: (inc.attributes || []).join(" ") });
        }
        if (inc.as === "items") {
          q = q.populate({ path: "items", populate: (inc.include || []) });
        }
      }
    }
    return q.exec();
  };

  schema.statics.count = function (filter = {}) {
    return this.countDocuments(filter).exec();
  };

  schema.statics.bulkCreate = async function (docs, opts = {}) {
    try {
      return await this.insertMany(docs, { ordered: false });
    } catch (e) {
      // ignore duplicate key errors
      if (e.code && e.code === 11000) {
        return [];
      }
      throw e;
    }
  };

  schema.statics.findAndCountAll = async function ({ where = {}, limit = 10, offset = 0, order = [] } = {}) {
    const count = await this.countDocuments(where).exec();
    let q = this.find(where);
    if (order && order.length) {
      const sortObj = {};
      for (const [field, dir] of order) {
        sortObj[field] = dir === "ASC" ? 1 : -1;
      }
      q = q.sort(sortObj);
    }
    q = q.skip(Number(offset)).limit(Number(limit));
    const rows = await q.exec();
    return { rows, count };
  };

  schema.methods.update = async function (data) {
    Object.assign(this, data);
    return this.save();
  };

  schema.methods.destroy = async function () {
    await this.deleteOne();
    return true;
  };
}

// Define Schemas
const { Schema } = mongoose;

const CategorySchema = new Schema(
  {
    name: { type: String, required: true },
    nameTa: { type: String, default: "" },
    slug: { type: String, unique: true, index: true },
    image: String,
    displayOrder: { type: Number, default: 0 },
    status: { type: Boolean, default: true },
  },
  { timestamps: true }
);

addCompatibility(CategorySchema);

const ProductSchema = new Schema(
  {
    categoryId: { type: Schema.Types.ObjectId, ref: "Category", required: true },
    name: { type: String, required: true },
    slug: { type: String, unique: true, index: true },
    nameTa: { type: String, default: "" },
    sno: { type: Number, default: 0 },
    per: { type: String, default: "1 BOX" },
    description: String,
    price: { type: Number, default: 0 },
    discountPrice: { type: Number, default: 0 },
    stock: { type: Number, default: 0 },
    image: String,
    status: { type: Boolean, default: true },
  },
  { timestamps: true }
);

addCompatibility(ProductSchema);

const UserSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, unique: true, index: true },
    mobile: String,
    password: { type: String, required: true },
    role: { type: String, enum: ["ADMIN", "USER"], default: "USER" },
    status: { type: Boolean, default: true },
  },
  { timestamps: true }
);

addCompatibility(UserSchema);

const OrderItemSchema = new Schema(
  {
    orderId: { type: Schema.Types.ObjectId, ref: "Order", required: true },
    productId: { type: Schema.Types.ObjectId, ref: "Product", required: true },
    quantity: { type: Number, default: 1 },
    price: { type: Number, required: true },
    total: { type: Number, required: true },
  },
  { timestamps: true }
);

addCompatibility(OrderItemSchema);

const OrderSchema = new Schema(
  {
    orderNumber: { type: String, unique: true, index: true },
    customerName: String,
    mobile: String,
    email: String,
    address: String,
    city: String,
    district: String,
    pincode: String,
    subtotal: Number,
    discount: { type: Number, default: 0 },
    grandTotal: Number,
    status: {
      type: String,
      enum: ["pending_payment", "paid", "fulfilled", "cancelled"],
      default: "pending_payment",
    },
    paidAt: { type: Date },
  },
  { timestamps: true }
);

addCompatibility(OrderSchema);

const OrderEditLogSchema = new Schema(
  {
    orderId: { type: Schema.Types.ObjectId, ref: "Order", required: true },
    changedByUserId: { type: Schema.Types.ObjectId, ref: "User" },
    changedByName: String,
    changedByEmail: String,
    action: { type: String, required: true },
    note: String,
    changes: { type: Schema.Types.Mixed },
  },
  { timestamps: true }
);

addCompatibility(OrderEditLogSchema);

const BannerSchema = new Schema(
  {
    title: String,
    subtitle: { type: String, default: "" },
    desc: { type: String, default: "" },
    image: String,
    link: String,
    displayOrder: { type: Number, default: 0 },
    status: { type: Boolean, default: true },
  },
  { timestamps: true }
);

addCompatibility(BannerSchema);

const PartnerSchema = new Schema(
  {
    image: { type: String, required: true },
    alt: { type: String, default: "Trusted partner" },
    displayOrder: { type: Number, default: 0 },
    status: { type: Boolean, default: true },
  },
  { timestamps: true }
);

addCompatibility(PartnerSchema);

const ContentSchema = new Schema(
  {
    page: { type: String, unique: true, required: true },
    data: { type: Schema.Types.Mixed, default: {} },
  },
  { timestamps: true }
);

addCompatibility(ContentSchema);

// Create Models
db.Category = mongoose.models.Category || mongoose.model("Category", CategorySchema);
db.Product = mongoose.models.Product || mongoose.model("Product", ProductSchema);
db.User = mongoose.models.User || mongoose.model("User", UserSchema);
db.Order = mongoose.models.Order || mongoose.model("Order", OrderSchema);
db.OrderItem = mongoose.models.OrderItem || mongoose.model("OrderItem", OrderItemSchema);
db.OrderEditLog = mongoose.models.OrderEditLog || mongoose.model("OrderEditLog", OrderEditLogSchema);
db.Banner = mongoose.models.Banner || mongoose.model("Banner", BannerSchema);
db.Partner = mongoose.models.Partner || mongoose.model("Partner", PartnerSchema);
db.Content = mongoose.models.Content || mongoose.model("Content", ContentSchema);

db.mongoose = mongoose;

export default db;
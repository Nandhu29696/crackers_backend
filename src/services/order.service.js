import db from "../models/index.js";
import orderRepository from "../repositories/order.repository.js";

const { Product } = db;

function toFixedNumber(value) {
  return Number(Number(value || 0).toFixed(2));
}

function snapshotFromOrder(order, items) {
  const lineItems = items.map((item) => ({
    productId: item.productId,
    name: item.product?.name || "",
    per: item.product?.per || "",
    qty: item.quantity,
    unitPrice: toFixedNumber(item.price),
    lineTotal: toFixedNumber(item.total),
  }));

  const totalQty = lineItems.reduce((sum, item) => sum + item.qty, 0);
  const totalAmount = toFixedNumber(
    lineItems.reduce((sum, item) => sum + item.lineTotal, 0)
  );

  return {
    customer: {
      name: order.customerName || "",
      phone: order.mobile || "",
      address: order.address || "",
    },
    items: lineItems,
    totalQty,
    totalAmount,
    status: order.status,
  };
}

function buildOrderEditNote(before, after) {
  const changes = [];

  const customerFields = ["name", "phone", "address"];
  const changedCustomerFields = customerFields.filter(
    (field) => (before.customer[field] || "") !== (after.customer[field] || "")
  );
  if (changedCustomerFields.length) {
    changes.push(`Customer updated (${changedCustomerFields.join(", ")})`);
  }

  const itemsChanged = JSON.stringify(before.items) !== JSON.stringify(after.items);
  if (itemsChanged) {
    changes.push(`Items updated (${before.items.length} to ${after.items.length} lines)`);
  }

  if (before.totalAmount !== after.totalAmount || before.totalQty !== after.totalQty) {
    changes.push(
      `Totals changed (${before.totalQty} items / Rs.${before.totalAmount} to ${after.totalQty} items / Rs.${after.totalAmount})`
    );
  }

  return changes.length ? changes.join(" | ") : "No material changes detected";
}

function formatOrder(order, items) {
  const lineItems = items.map((item) => ({
    productId: item.productId,
    name: item.product?.name || "",
    per: item.product?.per || "",
    unitPrice: parseFloat(item.price),
    qty: item.quantity,
    lineTotal: parseFloat(item.total),
  }));

  return {
    id: order.id,
    items: lineItems,
    customer: {
      name: order.customerName || "",
      phone: order.mobile || "",
      address: order.address || "",
    },
    totalQty: lineItems.reduce((s, i) => s + i.qty, 0),
    totalAmount: parseFloat(order.grandTotal),
    status: order.status,
    editHistory: (order.editLogs || []).map((log) => ({
      id: log.id,
      action: log.action,
      note: log.note || "",
      changedAt: log.createdAt,
      changedBy: {
        id: log.changedByUserId || log.changedByUser?.id || "",
        name: log.changedByName || log.changedByUser?.name || "Admin",
        email: log.changedByEmail || log.changedByUser?.email || "",
      },
      changes: log.changes || null,
    })),
    createdAt: order.createdAt,
    paidAt: order.paidAt || null,
  };
}

class OrderService {
  async resolveActor(actor) {
    if (!actor?.id) {
      return {
        changedByUserId: null,
        changedByName: "Admin",
        changedByEmail: null,
      };
    }

    const user = await db.User.findById(actor.id).exec();

    return {
      changedByUserId: actor.id,
      changedByName: user?.name || "Admin",
      changedByEmail: user?.email || null,
    };
  }

  async createOrder({ items, customer }) {
    if (!items || !items.length) throw new Error("No items in order");
    if (!customer?.name || !customer?.phone) throw new Error("Customer name and phone are required");

    // Resolve products and prices
    const resolvedItems = await Promise.all(
      items.map(async ({ productId, qty }) => {
        const product = await Product.findById(productId).exec();
        if (!product) throw new Error(`Product ${productId} not found`);
        if (!product.status) throw new Error(`Product ${product.name} is unavailable`);
        const qty_ = parseInt(qty) || 1;
        return {
          productId: product.id,
          product,
          quantity: qty_,
          price: parseFloat(product.discountPrice),
          total: parseFloat(product.discountPrice) * qty_,
        };
      })
    );

    const grandTotal = resolvedItems.reduce((s, i) => s + i.total, 0);

    const orderData = {
      orderNumber: `ORD-${Date.now()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`,
      customerName: customer.name,
      mobile: customer.phone,
      email: customer.email || null,
      address: customer.address || "",
      grandTotal,
      subtotal: grandTotal,
    };

    const { order, items: createdItems } = await orderRepository.create(orderData, resolvedItems);

    // Re-fetch with associations
    const full = await orderRepository.findById(order.id);
    return formatOrder(full, full.items);
  }

  async confirmPayment(id) {
    const order = await orderRepository.findById(id);
    if (!order) throw new Error("Order not found");
    if (order.status === "paid") return formatOrder(order, order.items);

    await orderRepository.updateStatus(id, "paid", { paidAt: new Date() });
    const updated = await orderRepository.findById(id);
    return formatOrder(updated, updated.items);
  }

  async getAllOrders() {
    const orders = await orderRepository.findAll();
    return orders.map((o) => formatOrder(o, o.items));
  }

  async updateStatus(id, status, actor) {
    const validStatuses = ["pending_payment", "paid", "fulfilled", "cancelled"];
    if (!validStatuses.includes(status)) throw new Error("Invalid status");

    const order = await orderRepository.findById(id);
    if (!order) throw new Error("Order not found");

    const extra = status === "paid" && !order.paidAt ? { paidAt: new Date() } : {};
    await orderRepository.updateStatus(id, status, extra);

    if (order.status !== status) {
      const actorInfo = await this.resolveActor(actor);
      await orderRepository.createEditLog({
        orderId: id,
        action: "status_update",
        note: `Status changed from ${order.status} to ${status}`,
        changes: {
          before: { status: order.status },
          after: { status },
        },
        ...actorInfo,
      });
    }

    const updated = await orderRepository.findById(id);
    return formatOrder(updated, updated.items);
  }

  async updateOrder(id, payload, actor) {
    const order = await orderRepository.findById(id);
    if (!order) throw new Error("Order not found");

    const beforeSnapshot = snapshotFromOrder(order, order.items);

    const customer = payload?.customer || {};
    const items = payload?.items;

    const name = (customer.name ?? order.customerName ?? "").trim();
    const phone = (customer.phone ?? order.mobile ?? "").trim();
    const address = (customer.address ?? order.address ?? "").trim();

    if (!name || !phone) {
      throw new Error("Customer name and phone are required");
    }

    if (!Array.isArray(items) || items.length === 0) {
      throw new Error("At least one order item is required");
    }

    const normalizedItems = items.map((item, index) => {
      const qty = parseInt(item.qty, 10);
      const unitPrice = parseFloat(item.unitPrice);
      const productId = (item.productId || "").trim();

      if (!productId) throw new Error(`Item ${index + 1}: product id is required`);
      if (!Number.isFinite(qty) || qty < 1) throw new Error(`Item ${index + 1}: invalid quantity`);
      if (!Number.isFinite(unitPrice) || unitPrice < 0) throw new Error(`Item ${index + 1}: invalid unit price`);

      const lineTotal = Number((qty * unitPrice).toFixed(2));
      return {
        productId,
        quantity: qty,
        price: Number(unitPrice.toFixed(2)),
        total: lineTotal,
      };
    });

    const grandTotal = Number(
      normalizedItems.reduce((sum, item) => sum + item.total, 0).toFixed(2)
    );

    const actorInfo = await this.resolveActor(actor);

    // perform updates sequentially (MongoDB transactions not used here)
    await orderRepository.updateOrderFields(id, {
      customerName: name,
      mobile: phone,
      address,
      subtotal: grandTotal,
      grandTotal,
    });

    await orderRepository.replaceItems(id, normalizedItems);

    const changedItemLines = normalizedItems.map((item) => ({
      productId: item.productId,
      qty: item.quantity,
      unitPrice: toFixedNumber(item.price),
      lineTotal: toFixedNumber(item.total),
    }));

    const afterPreview = {
      customer: {
        name,
        phone,
        address,
      },
      items: changedItemLines,
      totalQty: changedItemLines.reduce((sum, item) => sum + item.qty, 0),
      totalAmount: toFixedNumber(grandTotal),
      status: order.status,
    };

    await orderRepository.createEditLog({
      orderId: id,
      action: "order_edit",
      note: buildOrderEditNote(beforeSnapshot, afterPreview),
      changes: {
        before: beforeSnapshot,
        after: afterPreview,
      },
      ...actorInfo,
    });

    const updated = await orderRepository.findById(id);
    return formatOrder(updated, updated.items);
  }
}

export default new OrderService();

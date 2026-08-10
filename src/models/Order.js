import { Model } from "sequelize";

export default(sequelize, DataTypes) => {
  return sequelize.define(
    "Order",
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },

      orderNumber: {
        type: DataTypes.STRING,
        unique: true,
      },

      customerName: {
        type: DataTypes.STRING,
      },

      mobile: {
        type: DataTypes.STRING,
      },

      email: {
        type: DataTypes.STRING,
      },

      address: {
        type: DataTypes.TEXT,
      },

      city: {
        type: DataTypes.STRING,
      },

      district: {
        type: DataTypes.STRING,
      },

      pincode: {
        type: DataTypes.STRING,
      },

      subtotal: {
        type: DataTypes.DECIMAL(10, 2),
      },

      discount: {
        type: DataTypes.DECIMAL(10, 2),
        defaultValue: 0,
      },

      grandTotal: {
        type: DataTypes.DECIMAL(10, 2),
      },

      status: {
        type: DataTypes.ENUM(
          "pending_payment",
          "paid",
          "fulfilled",
          "cancelled"
        ),
        defaultValue: "pending_payment",
      },

      paidAt: {
        type: DataTypes.DATE,
        allowNull: true,
      },
    },
    {
      tableName: "orders",
    }
  );
};
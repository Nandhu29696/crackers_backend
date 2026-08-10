import { Model } from "sequelize";

export default(sequelize, DataTypes) => {
  return sequelize.define(
    "Product",
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },

      categoryId: {
        type: DataTypes.UUID,
        allowNull: false,
      },

      name: {
        type: DataTypes.STRING,
        allowNull: false,
      },

      slug: {
        type: DataTypes.STRING,
        unique: true,
      },

      nameTa: {
        type: DataTypes.STRING,
        defaultValue: "",
      },

      sno: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
      },

      per: {
        type: DataTypes.STRING,
        defaultValue: "1 BOX",
      },

      description: {
        type: DataTypes.TEXT,
      },

      price: {
        type: DataTypes.DECIMAL(10, 2),
        defaultValue: 0,
      },

      discountPrice: {
        type: DataTypes.DECIMAL(10, 2),
        defaultValue: 0,
      },

      stock: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
      },

      image: {
        type: DataTypes.STRING,
      },

      status: {
        type: DataTypes.BOOLEAN,
        defaultValue: true,
      },
    },
    {
      tableName: "products",
    }
  );
};
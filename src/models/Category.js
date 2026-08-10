import { Model } from "sequelize";

export default (sequelize, DataTypes) => {
  return sequelize.define(
    "Category",
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },

      name: {
        type: DataTypes.STRING,
        allowNull: false,
      },

      nameTa: {
        type: DataTypes.STRING,
        defaultValue: "",
      },

      slug: {
        type: DataTypes.STRING,
        unique: true,
      },

      image: {
        type: DataTypes.STRING,
      },

      displayOrder: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
      },

      status: {
        type: DataTypes.BOOLEAN,
        defaultValue: true,
      },
    },
    {
      tableName: "categories",
    }
  );
};
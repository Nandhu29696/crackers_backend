import { Model } from "sequelize";

export default(sequelize, DataTypes) => {
  return sequelize.define(
    "Content",
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },

      page: {
        type: DataTypes.STRING,
        unique: true,
        allowNull: false,
      },

      data: {
        type: DataTypes.JSON,
        defaultValue: {},
      },
    },
    {
      tableName: "contents",
    }
  );
};
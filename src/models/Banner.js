import { Model } from "sequelize";

export default (sequelize, DataTypes) => {
  return sequelize.define(
    "Banner",
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },

      title: {
        type: DataTypes.STRING,
      },

      subtitle: {
        type: DataTypes.STRING,
        defaultValue: "",
      },

      desc: {
        type: DataTypes.TEXT,
        defaultValue: "",
      },

      image: {
        type: DataTypes.STRING,
      },

      link: {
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
      tableName: "banners",
    }
  );
};
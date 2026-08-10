export default (sequelize, DataTypes) => {
  return sequelize.define(
    "Partner",
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },

      image: {
        type: DataTypes.STRING,
        allowNull: false,
      },

      alt: {
        type: DataTypes.STRING,
        defaultValue: "Trusted partner",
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
      tableName: "partners",
    }
  );
};

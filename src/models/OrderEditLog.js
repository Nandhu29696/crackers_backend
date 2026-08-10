export default (sequelize, DataTypes) => {
  return sequelize.define(
    "OrderEditLog",
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },
      orderId: {
        type: DataTypes.UUID,
        allowNull: false,
      },
      changedByUserId: {
        type: DataTypes.UUID,
        allowNull: true,
      },
      changedByName: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      changedByEmail: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      action: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      note: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      changes: {
        type: DataTypes.JSON,
        allowNull: true,
      },
    },
    {
      tableName: "order_edit_logs",
    }
  );
};

const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Order = sequelize.define('Order', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    table_number: { type: DataTypes.STRING },
    waiter_id: { type: DataTypes.INTEGER },
    status: { type: DataTypes.ENUM('pending', 'in_progress', 'completed', 'cancelled'), defaultValue: 'pending' },
    total_amount: { type: DataTypes.DECIMAL(10, 2), defaultValue: 0 },
    created_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  }, { timestamps: false, tableName: 'orders' });
  return Order;
};

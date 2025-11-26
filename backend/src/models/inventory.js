const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Inventory = sequelize.define('Inventory', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    item_name: { type: DataTypes.STRING, allowNull: false },
    quantity: { type: DataTypes.FLOAT, defaultValue: 0 },
    unit: { type: DataTypes.STRING },
    min_stock_level: { type: DataTypes.FLOAT, defaultValue: 0 },
    supplier: { type: DataTypes.STRING },
  }, { timestamps: false, tableName: 'inventory' });
  return Inventory;
};

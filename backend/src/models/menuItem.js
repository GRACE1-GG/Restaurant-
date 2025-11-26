const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const MenuItem = sequelize.define('MenuItem', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    name: { type: DataTypes.STRING, allowNull: false },
    category: { type: DataTypes.STRING },
    price: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
    description: { type: DataTypes.TEXT },
    image_url: { type: DataTypes.STRING },
    available: { type: DataTypes.BOOLEAN, defaultValue: true },
    inventory_id: { type: DataTypes.INTEGER, allowNull: true },
  }, { timestamps: false, tableName: 'menu_items' });
  return MenuItem;
};

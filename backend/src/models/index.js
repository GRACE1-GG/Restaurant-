const { Sequelize } = require('sequelize');
const path = require('path');

const sequelize = new Sequelize(
  process.env.DB_NAME || 'restaurant_management',
  process.env.DB_USER || 'root',
  process.env.DB_PASSWORD || 'Gwema@2025#',
  {
    host: process.env.DB_HOST || 'localhost',
    dialect: 'mysql',
    logging: false,
    define: {
      // Our SQL schema uses explicit columns and does not include Sequelize's
      // automatic `createdAt`/`updatedAt` timestamp columns, so disable them
      // globally to match the existing schema.
      timestamps: false,
    },
  }
);

const db = { sequelize };

db.User = require('./user')(sequelize);
db.MenuItem = require('./menuItem')(sequelize);
db.Inventory = require('./inventory')(sequelize);
db.Order = require('./order')(sequelize);
db.OrderItem = require('./orderItem')(sequelize);
db.Receipt = require('./receipt')(sequelize);

// Associations
db.User.hasMany(db.Order, { foreignKey: 'waiter_id', onDelete: 'SET NULL', onUpdate: 'CASCADE' });
db.Order.belongsTo(db.User, { foreignKey: 'waiter_id', onDelete: 'SET NULL', onUpdate: 'CASCADE' });

db.Order.hasMany(db.OrderItem, { foreignKey: 'order_id', onDelete: 'CASCADE', onUpdate: 'CASCADE' });
db.OrderItem.belongsTo(db.Order, { foreignKey: 'order_id', onDelete: 'CASCADE', onUpdate: 'CASCADE' });

db.MenuItem.hasMany(db.OrderItem, { foreignKey: 'menu_item_id', onDelete: 'SET NULL', onUpdate: 'CASCADE' });
db.OrderItem.belongsTo(db.MenuItem, { foreignKey: 'menu_item_id', onDelete: 'SET NULL', onUpdate: 'CASCADE' });

db.MenuItem.belongsTo(db.Inventory, { foreignKey: 'inventory_id', onDelete: 'SET NULL', onUpdate: 'CASCADE' });
db.Inventory.hasMany(db.MenuItem, { foreignKey: 'inventory_id', onDelete: 'SET NULL', onUpdate: 'CASCADE' });

db.Order.hasOne(db.Receipt, { foreignKey: 'order_id', onDelete: 'CASCADE', onUpdate: 'CASCADE' });
db.Receipt.belongsTo(db.Order, { foreignKey: 'order_id', onDelete: 'CASCADE', onUpdate: 'CASCADE' });

module.exports = db;

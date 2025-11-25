const { sequelize } = require('../models');

async function sync() {
  try {
    await sequelize.sync({ alter: true });
    console.log('Models synced');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

sync();

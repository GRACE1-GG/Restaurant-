const models = require('../models');
const userSeeder = require('./001-users');
const menuSeeder = require('./002-menuItems');

async function run() {
  try {
    await userSeeder(models);
    await menuSeeder(models);
    console.log('Seeders finished');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

run();

const bcrypt = require('bcryptjs');

module.exports = async (models) => {
  const password = await bcrypt.hash('password', 10);
  await models.User.bulkCreate([
    { username: 'waiter1', email: 'waiter1@example.com', password, role: 'waiter' },
    { username: 'admin', email: 'admin@example.com', password, role: 'admin' },
    { username: 'boss', email: 'boss@example.com', password, role: 'boss' },
  ], { ignoreDuplicates: true });
};

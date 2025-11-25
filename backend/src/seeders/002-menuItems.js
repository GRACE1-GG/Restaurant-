module.exports = async (models) => {
  await models.MenuItem.bulkCreate([
    { name: 'Margherita Pizza', category: 'Pizza', price: 8.99, description: 'Classic cheese & tomato' },
    { name: 'Caesar Salad', category: 'Salad', price: 6.5, description: 'Romaine, croutons, parmesan' },
    { name: 'Espresso', category: 'Beverage', price: 2.5, description: 'Strong espresso shot' },
  ], { ignoreDuplicates: true });
};

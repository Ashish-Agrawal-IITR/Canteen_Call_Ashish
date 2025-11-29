import { Canteen, FoodItem, Order, sequelize } from '../models/index.js';

async function deleteAllCanteens() {
  try {
    console.log('🗑️  Starting canteen deletion process...');

    // Delete all orders first (foreign key constraint)
    const orderCount = await Order.destroy({ where: {} });
    console.log(`✅ Deleted ${orderCount} orders`);

    // Delete all food items (foreign key constraint)
    const foodCount = await FoodItem.destroy({ where: {} });
    console.log(`✅ Deleted ${foodCount} food items`);

    // Delete all canteens
    const canteenCount = await Canteen.destroy({ where: {} });
    console.log(`✅ Deleted ${canteenCount} canteens`);

    console.log('✅ All canteens, food items, and orders deleted successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error deleting canteens:', error);
    process.exit(1);
  }
}

deleteAllCanteens();

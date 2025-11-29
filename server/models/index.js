import sequelize from '../config/database.js';
import User from './User.js';
import Canteen from './Canteen.js';
import FoodItem from './FoodItem.js';
import Order from './Order.js';

// Define relationships
User.belongsTo(Canteen, { foreignKey: 'canteenId', as: 'canteen' });
Canteen.hasMany(User, { foreignKey: 'canteenId', as: 'owners' });

FoodItem.belongsTo(Canteen, { foreignKey: 'canteenId', as: 'canteen' });
Canteen.hasMany(FoodItem, { foreignKey: 'canteenId', as: 'foodItems' });

Order.belongsTo(User, { foreignKey: 'studentId', as: 'student' });
Order.belongsTo(Canteen, { foreignKey: 'canteenId', as: 'canteen' });
User.hasMany(Order, { foreignKey: 'studentId', as: 'orders' });
Canteen.hasMany(Order, { foreignKey: 'canteenId', as: 'orders' });

export { sequelize, User, Canteen, FoodItem, Order };
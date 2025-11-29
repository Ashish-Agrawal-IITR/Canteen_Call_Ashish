import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const FoodItem = sequelize.define('FoodItem', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  name: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  price: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  },
  image: {
    type: DataTypes.STRING(500),
    allowNull: true
  },
  category: {
    type: DataTypes.ENUM('breakfast', 'lunch', 'dinner', 'snacks', 'beverages'),
    allowNull: false
  },
  canteenId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'Canteens',
      key: 'id'
    }
  },
  isAvailable: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  },
  prepTime: {
    type: DataTypes.INTEGER,
    defaultValue: 15
  }
}, {
  tableName: 'FoodItems',
  timestamps: true
});

export default FoodItem;
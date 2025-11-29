import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Order = sequelize.define('Order', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  tokenNumber: {
    type: DataTypes.STRING(50),
    allowNull: false,
    unique: true
  },
  studentId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'Users',
      key: 'id'
    }
  },
  canteenId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'Canteens',
      key: 'id'
    }
  },
  items: {
    type: DataTypes.JSON,
    allowNull: false
  },
  totalAmount: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  },
  status: {
    type: DataTypes.ENUM('payment_pending', 'pending', 'preparing', 'ready', 'completed', 'cancelled'),
    defaultValue: 'payment_pending'
  },
  paymentId: {
    type: DataTypes.STRING(100),
    allowNull: true
  },
  paymentStatus: {
    type: DataTypes.ENUM('pending', 'completed', 'failed'),
    defaultValue: 'pending'
  }
}, {
  tableName: 'Orders',
  timestamps: true
});

export default Order;
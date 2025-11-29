import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Canteen = sequelize.define('Canteen', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  name: {
    type: DataTypes.STRING(100),
    allowNull: false,
    unique: true
  },
  location: {
    type: DataTypes.STRING(200),
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  image: {
    type: DataTypes.STRING(500),
    allowNull: true
  },
  isActive: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  },
  openTime: {
    type: DataTypes.STRING(20),
    allowNull: true
  },
  closeTime: {
    type: DataTypes.STRING(20),
    allowNull: true
  },
  upiId: {
    type: DataTypes.STRING(100),
    allowNull: true
  }
}, {
  tableName: 'Canteens',
  timestamps: true
});

export default Canteen;
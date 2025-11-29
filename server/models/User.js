import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const User = sequelize.define('User', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  name: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  email: {
    type: DataTypes.STRING(100),
    allowNull: false,
    unique: true
  },
  googleId: {
    type: DataTypes.STRING(100),
    allowNull: true,
    unique: true
  },
  password: {
    type: DataTypes.STRING(255),
    allowNull: true
  },
  role: {
    type: DataTypes.ENUM('student', 'canteen_owner', 'admin'),
    defaultValue: 'student'
  },
  canteenId: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: 'Canteens',
      key: 'id'
    }
  }
}, {
  tableName: 'Users',
  timestamps: true
});

export default User;
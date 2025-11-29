import { sequelize } from '../models/index.js';
import dotenv from 'dotenv';

dotenv.config();

const initDatabase = async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ MySQL Connected');

    // Create all tables
    await sequelize.sync({ force: false });
    console.log('✅ All tables created successfully');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error initializing database:', error);
    process.exit(1);
  }
};

initDatabase();
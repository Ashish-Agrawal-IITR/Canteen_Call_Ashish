import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import { sequelize, User } from '../models/index.js';

dotenv.config();

const createAdmin = async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ MySQL Connected');

    // Check if admin already exists
    const existingAdmin = await User.findOne({ where: { role: 'admin' } });
    if (existingAdmin) {
      console.log('⚠️  Admin user already exists');
      console.log(`   Email: ${existingAdmin.email}`);
      process.exit(0);
    }

    // Create admin credentials
    const adminEmail = 'admin@canteen.com'; // Change this
    const adminPassword = 'admin123'; // Change this to a strong password
    const adminName = 'Admin';

    const hashedPassword = await bcrypt.hash(adminPassword, 10);

    const admin = await User.create({
      name: adminName,
      email: adminEmail,
      password: hashedPassword,
      role: 'admin'
    });

    console.log('✅ Admin user created successfully!');
    console.log('');
    console.log('📝 Admin Credentials:');
    console.log(`   Email: ${adminEmail}`);
    console.log(`   Password: ${adminPassword}`);
    console.log('');
    console.log('⚠️  IMPORTANT: Change the password after first login!');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error creating admin:', error);
    process.exit(1);
  }
};

createAdmin();
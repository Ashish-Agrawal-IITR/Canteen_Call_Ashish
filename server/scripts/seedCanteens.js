import dotenv from 'dotenv';
import { sequelize, Canteen } from '../models/index.js';

dotenv.config();

const canteens = [
  {
    name: "Main Cafeteria",
    location: "Academic Block A",
    description: "The largest canteen serving variety of cuisines",
    openTime: "07:00 AM",
    closeTime: "10:00 PM",
    upiId: "maincafeteria@paytm"
  },
  {
    name: "Hostel Mess 1",
    location: "Boys Hostel Block 1",
    description: "Quick bites and snacks for hostel students",
    openTime: "06:00 AM",
    closeTime: "11:00 PM",
    upiId: "hostelmess1@ybl"
  },
  {
    name: "Hostel Mess 2",
    location: "Girls Hostel Block 1",
    description: "Healthy and hygienic food options",
    openTime: "06:00 AM",
    closeTime: "11:00 PM",
    upiId: "hostelmess2@ybl"
  },
  {
    name: "Fast Food Corner",
    location: "Near Library",
    description: "Quick snacks, sandwiches, and beverages",
    openTime: "08:00 AM",
    closeTime: "08:00 PM",
    upiId: "fastfood@paytm"
  },
  {
    name: "South Indian Delight",
    location: "Engineering Block",
    description: "Authentic South Indian breakfast and meals",
    openTime: "07:00 AM",
    closeTime: "09:00 PM",
    upiId: "southindian@paytm"
  },
  {
    name: "Juice & Shake Bar",
    location: "Sports Complex",
    description: "Fresh juices, shakes, and healthy drinks",
    openTime: "09:00 AM",
    closeTime: "07:00 PM",
    upiId: "juicebar@ybl"
  },
  {
    name: "Night Canteen",
    location: "Central Square",
    description: "Late night munchies and midnight cravings",
    openTime: "08:00 PM",
    closeTime: "02:00 AM",
    upiId: "nightcanteen@paytm"
  },
  {
    name: "Punjabi Dhaba",
    location: "Medical Block",
    description: "North Indian delicacies and thalis",
    openTime: "11:00 AM",
    closeTime: "10:00 PM",
    upiId: "punjabidhaba@ybl"
  },
  {
    name: "Coffee House",
    location: "Admin Building",
    description: "Premium coffee, tea, and pastries",
    openTime: "08:00 AM",
    closeTime: "06:00 PM",
    upiId: "coffeehouse@paytm"
  },
  {
    name: "Chinese Wok",
    location: "Recreation Center",
    description: "Chinese and Indo-Chinese cuisine",
    openTime: "12:00 PM",
    closeTime: "10:00 PM",
    upiId: "chinesewok@ybl"
  }
];

const seedCanteens = async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ MySQL Connected');

    // Clear existing canteens (optional)
    // Disable foreign key checks temporarily
    await sequelize.query('SET FOREIGN_KEY_CHECKS = 0');
    await Canteen.destroy({ where: {}, truncate: true });
    await sequelize.query('SET FOREIGN_KEY_CHECKS = 1');
    console.log('🗑️  Cleared existing canteens');

    // Insert new canteens
    const result = await Canteen.bulkCreate(canteens);
    console.log(`✅ ${result.length} canteens added successfully`);

    result.forEach(canteen => {
      console.log(`   - ${canteen.name} (${canteen.location})`);
    });

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding canteens:', error);
    process.exit(1);
  }
};

seedCanteens();
import sequelize from '../config/database.js';

async function migrateToUpiId() {
  try {
    console.log('🔄 Starting migration: qrCodeImage -> upiId...');
    
    // Check if upiId column exists
    const [results] = await sequelize.query(`
      SELECT COLUMN_NAME 
      FROM INFORMATION_SCHEMA.COLUMNS 
      WHERE TABLE_NAME = 'Canteens' 
      AND COLUMN_NAME = 'upiId'
    `);

    if (results.length === 0) {
      // Add upiId column
      await sequelize.query(`
        ALTER TABLE Canteens 
        ADD COLUMN upiId VARCHAR(100) NULL
      `);
      console.log('✅ Added upiId column');
    } else {
      console.log('ℹ️  upiId column already exists');
    }

    // Check if qrCodeImage column exists before dropping
    const [qrResults] = await sequelize.query(`
      SELECT COLUMN_NAME 
      FROM INFORMATION_SCHEMA.COLUMNS 
      WHERE TABLE_NAME = 'Canteens' 
      AND COLUMN_NAME = 'qrCodeImage'
    `);

    if (qrResults.length > 0) {
      // Drop qrCodeImage column
      await sequelize.query(`
        ALTER TABLE Canteens 
        DROP COLUMN qrCodeImage
      `);
      console.log('✅ Removed qrCodeImage column');
    } else {
      console.log('ℹ️  qrCodeImage column already removed');
    }

    console.log('✅ Migration completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Migration failed:', error);
    process.exit(1);
  }
}

migrateToUpiId();

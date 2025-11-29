# MySQL Setup Guide for Canteen App

## Prerequisites
- MySQL Workbench installed
- MySQL Server running

## Step 1: Create Database

Open MySQL Workbench and run:

```sql
CREATE DATABASE canteen_app CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

## Step 2: Configure Environment Variables

Create `server/.env` file (copy from server/.env.example):

```env
PORT=5000

# MySQL Database Configuration
DB_HOST=localhost
DB_PORT=3306
DB_NAME=canteen_app
DB_USER=root
DB_PASSWORD=your_mysql_password_here

# JWT Secret
JWT_SECRET=your_strong_secret_key

# Google OAuth
GOOGLE_CLIENT_ID=your_google_client_id

# Razorpay
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret

# Client URL
CLIENT_URL=http://localhost:5173
```

**Important:** Replace the following:
- `DB_PASSWORD`: Your MySQL root password
- `JWT_SECRET`: Generate a strong secret key
- `GOOGLE_CLIENT_ID`: Get from Google Cloud Console
- `RAZORPAY_KEY_ID` & `RAZORPAY_KEY_SECRET`: Get from Razorpay Dashboard

## Step 3: Install Dependencies

```bash
cd server
npm install
```

## Step 4: Initialize Database (Create Tables)

The tables will be created automatically when you first run the server, OR you can manually run:

```bash
node scripts/initDatabase.js
```

This creates all necessary tables:
- Users
- Canteens
- FoodItems
- Orders

## Step 5: Create Admin Account

```bash
node scripts/createAdmin.js
```

Default credentials:
- Email: `admin@canteen.com`
- Password: `admin123`

⚠️ Change these in the script before running!

## Step 6: Seed Sample Canteens (Optional)

```bash
node scripts/seedCanteens.js
```

This adds 10 sample canteens to get you started.

## Step 7: Start the Server

```bash
npm run dev
```

You should see:
```
✅ MySQL Connected
✅ Database synced
🚀 Server running on port 5000
```

## Database Schema

### Users Table
- id (INT, PRIMARY KEY, AUTO_INCREMENT)
- name (VARCHAR(100))
- email (VARCHAR(100), UNIQUE)
- googleId (VARCHAR(100), UNIQUE)
- password (VARCHAR(255))
- role (ENUM: 'student', 'canteen_owner', 'admin')
- canteenId (INT, FOREIGN KEY → Canteens)
- createdAt, updatedAt (TIMESTAMP)

### Canteens Table
- id (INT, PRIMARY KEY, AUTO_INCREMENT)
- name (VARCHAR(100), UNIQUE)
- location (VARCHAR(200))
- description (TEXT)
- image (VARCHAR(500))
- isActive (BOOLEAN, DEFAULT TRUE)
- openTime (VARCHAR(20))
- closeTime (VARCHAR(20))
- createdAt, updatedAt (TIMESTAMP)

### FoodItems Table
- id (INT, PRIMARY KEY, AUTO_INCREMENT)
- name (VARCHAR(100))
- description (TEXT)
- price (DECIMAL(10,2))
- image (VARCHAR(500))
- category (ENUM: 'breakfast', 'lunch', 'dinner', 'snacks', 'beverages')
- canteenId (INT, FOREIGN KEY → Canteens)
- isAvailable (BOOLEAN, DEFAULT TRUE)
- prepTime (INT, DEFAULT 15)
- createdAt, updatedAt (TIMESTAMP)

### Orders Table
- id (INT, PRIMARY KEY, AUTO_INCREMENT)
- tokenNumber (VARCHAR(50), UNIQUE)
- studentId (INT, FOREIGN KEY → Users)
- canteenId (INT, FOREIGN KEY → Canteens)
- items (JSON)
- totalAmount (DECIMAL(10,2))
- status (ENUM: 'pending', 'preparing', 'ready', 'completed', 'cancelled')
- paymentId (VARCHAR(100))
- paymentStatus (ENUM: 'pending', 'completed', 'failed')
- createdAt, updatedAt (TIMESTAMP)

## Troubleshooting

### Error: Access denied for user 'root'@'localhost'
- Check your MySQL password in .env file
- Make sure MySQL server is running

### Error: Unknown database 'canteen_app'
- Create the database using the SQL command in Step 1

### Error: ER_NOT_SUPPORTED_AUTH_MODE
Update MySQL authentication:
```sql
ALTER USER 'root'@'localhost' IDENTIFIED WITH mysql_native_password BY 'your_password';
FLUSH PRIVILEGES;
```

### Tables not being created
Run the init script manually:
```bash
node scripts/initDatabase.js
```

## Viewing Data in MySQL Workbench

1. Open MySQL Workbench
2. Connect to your local MySQL server
3. Select `canteen_app` database from the left sidebar
4. Run queries:

```sql
-- View all canteens
SELECT * FROM Canteens;

-- View all users
SELECT * FROM Users;

-- View all orders with details
SELECT o.*, c.name as canteen_name, u.name as student_name
FROM Orders o
JOIN Canteens c ON o.canteenId = c.id
JOIN Users u ON o.studentId = u.id
ORDER BY o.createdAt DESC;
```

## Migration from MongoDB (If Applicable)

If you had MongoDB data before:
1. Export data from MongoDB
2. Transform to match MySQL schema
3. Import using MySQL Workbench or scripts

## Next Steps

1. ✅ Database is set up
2. ✅ Admin account created
3. Go to http://localhost:5173/login
4. Click "Admin" tab and login
5. Start adding canteens!

---

For main setup guide, see [SETUP_GUIDE.md](SETUP_GUIDE.md)
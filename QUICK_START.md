# Quick Start Guide - Canteen App with MySQL

## 🚀 Super Quick Setup (5 minutes)

### 1. Install Dependencies
```bash
npm run install-all
```

### 2. Setup MySQL Database
Open MySQL Workbench → Run:
```sql
CREATE DATABASE canteen_app;
```

### 3. Create .env Files

**server/.env:**
```env
PORT=5000
DB_HOST=localhost
DB_PORT=3306
DB_NAME=canteen_app
DB_USER=root
DB_PASSWORD=YOUR_MYSQL_PASSWORD
JWT_SECRET=my_secret_key_12345
GOOGLE_CLIENT_ID=your_google_client_id
RAZORPAY_KEY_ID=your_razorpay_key
RAZORPAY_KEY_SECRET=your_razorpay_secret
CLIENT_URL=http://localhost:5173
```

**client/.env:**
```env
VITE_GOOGLE_CLIENT_ID=your_google_client_id
VITE_RAZORPAY_KEY_ID=your_razorpay_key
VITE_API_URL=http://localhost:5000/api
```

### 4. Initialize & Setup
```bash
cd server
node scripts/createAdmin.js
node scripts/seedCanteens.js
cd ..
```

### 5. Run!
```bash
npm run dev
```

### 6. Access Admin Panel
- Open: http://localhost:5173/login
- Click "Admin"
- Login: `admin@canteen.com` / `admin123`
- Add canteens!

---

## 📋 Command Reference

```bash
# Install everything
npm run install-all

# Start both frontend & backend
npm run dev

# Start backend only
npm run server

# Start frontend only
npm run client

# Initialize database
cd server && node scripts/initDatabase.js

# Create admin
cd server && node scripts/createAdmin.js

# Seed canteens
cd server && node scripts/seedCanteens.js
```

---

## 🔑 Default Credentials

**Admin:**
- Email: `admin@canteen.com`
- Password: `admin123`

---

## 📚 Documentation Links

- **MySQL Setup:** [MYSQL_SETUP.md](MYSQL_SETUP.md)
- **Migration Details:** [MIGRATION_SUMMARY.md](MIGRATION_SUMMARY.md)
- **Full Setup Guide:** [SETUP_GUIDE.md](SETUP_GUIDE.md)
- **Main README:** [README.md](README.md)

---

## ✅ What Works

- ✅ Student login (Google OAuth)
- ✅ Admin panel (add/edit/delete canteens)
- ✅ Owner dashboard (manage menu & orders)
- ✅ Payment integration (Razorpay)
- ✅ Real-time notifications
- ✅ Token-based order system

---

## 🆘 Quick Troubleshooting

**MySQL Connection Error:**
- Check MySQL is running
- Verify password in `.env`

**Tables Not Found:**
```bash
cd server && node scripts/initDatabase.js
```

**Admin Already Exists:**
- Use existing credentials or delete from MySQL and recreate

**Port Already in Use:**
- Change PORT in server/.env

---

That's it! You're ready to go! 🎉
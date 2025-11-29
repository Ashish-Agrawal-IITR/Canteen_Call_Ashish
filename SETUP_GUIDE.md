# Quick Setup Guide

## Step-by-Step Setup Instructions

### 1. Install Dependencies
```bash
npm run install-all
```

### 2. Setup MongoDB
Make sure MongoDB is running on your machine or use MongoDB Atlas.

### 3. Configure Environment Variables

**server/.env** (copy from server/.env.example):
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/canteen-app
JWT_SECRET=your_strong_secret_key_here
GOOGLE_CLIENT_ID=your_google_oauth_client_id
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
CLIENT_URL=http://localhost:5173
```

**client/.env** (copy from client/.env.example):
```env
VITE_GOOGLE_CLIENT_ID=your_google_oauth_client_id
VITE_RAZORPAY_KEY_ID=your_razorpay_key_id
VITE_API_URL=http://localhost:5000/api
```

### 4. Get Google OAuth Credentials
1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a new project or select existing
3. Enable Google+ API
4. Go to Credentials → Create Credentials → OAuth 2.0 Client ID
5. Add authorized JavaScript origins: `http://localhost:5173`
6. Add authorized redirect URIs: `http://localhost:5173`
7. Copy Client ID and paste in both .env files

### 5. Get Razorpay Credentials (Test Mode)
1. Sign up at [Razorpay](https://dashboard.razorpay.com/signup)
2. Go to Settings → API Keys → Generate Test Key
3. Copy Key ID and Key Secret to .env files

### 6. Create Admin Account
```bash
cd server
node scripts/createAdmin.js
```

**Default Admin Credentials:**
- Email: `admin@canteen.com`
- Password: `admin123`

⚠️ **IMPORTANT:** Edit `server/scripts/createAdmin.js` to change these credentials before running!

### 7. Start the Application
```bash
# From root directory
npm run dev
```

This starts both frontend (port 5173) and backend (port 5000).

### 8. Access Admin Panel
1. Open browser: http://localhost:5173
2. Click "Admin" tab on login page
3. Login with admin credentials
4. Add canteens and register owners

---

## Usage Flow

### As Admin:
1. Login → Admin Dashboard
2. Add canteens with details
3. Register owners for each canteen
4. Share owner credentials securely

### As Canteen Owner:
1. Login with provided credentials
2. Add food items to menu
3. Manage orders as they come in
4. Update order status (preparing → ready → completed)

### As Student:
1. Login with college Gmail
2. Browse canteens
3. Select canteen → View menu
4. Add items to cart → Checkout
5. Pay via Razorpay → Receive token
6. Track order status → Pick up when ready

---

## Troubleshooting

### MongoDB Connection Error
- Make sure MongoDB is running: `mongod`
- Or update MONGODB_URI to use MongoDB Atlas

### Google OAuth Not Working
- Check if origins and redirect URIs are correct in Google Console
- Make sure GOOGLE_CLIENT_ID is the same in both .env files

### Payment Integration Issues
- Use Razorpay test mode keys for development
- Test card: 4111 1111 1111 1111, any future date, any CVV

### Admin Already Exists Error
- This means admin was already created
- Use existing credentials or delete from MongoDB and recreate

---

## Security Notes

1. **Change default admin password** after first login
2. **Never commit .env files** to git (already in .gitignore)
3. **Use strong passwords** for production
4. **Enable MongoDB authentication** in production
5. **Use HTTPS** in production
6. **Switch to Razorpay live keys** only in production

---

## Need Help?

- Check the main [README.md](README.md) for detailed documentation
- Review API endpoints section for integration
- Check file structure for component locations

Happy Coding! 🚀
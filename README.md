# Canteen Call 🍽️

A premium full-stack web application connecting college students with campus canteens for seamless food ordering and pickup. Built with modern technologies and a professional UI/UX design.

## Features

### For Students
- 🔐 **Google OAuth Login** - Sign in with institutional Gmail
- � **Browse Canteens** - Choose from 10+ campus canteens with search
- 📋 **View Menu** - Browse food items by category with beautiful cards
- 🛒 **Cart Management** - Add items, adjust quantities with real-time totals
- 💳 **UPI Payment** - Secure payment via UPI ID with transaction verification
- 🎫 **Token System** - Receive unique token for order pickup
- 📱 **Real-time Updates** - Get notified when order is ready via WebSocket
- 📜 **Order History** - Track all your orders with detailed status

### For Canteen Owners
- 🔑 **Secure Login** - Email/password authentication
- 📝 **Menu Management** - Add, edit, delete food items with images
- 🍔 **Category Organization** - Organize by breakfast, lunch, dinner, snacks, beverages
- ⏰ **Availability Toggle** - Mark items as available/unavailable instantly
- 📦 **Order Management** - View and process incoming orders in real-time
- 🔔 **Live Notifications** - Instant alerts for new orders via Socket.io
- ✅ **Payment Verification** - Verify/reject UPI payments manually
- 📊 **Status Workflow** - Update order status (payment_pending → pending → preparing → ready → completed)

### For Admin
- 👨‍💼 **Secure Admin Panel** - Protected admin-only access
- 🏪 **Canteen Management** - Add, edit, delete canteens with UPI configuration
- 👥 **Owner Registration** - Register canteen owners with credentials
- 📍 **Location & Timing** - Configure canteen locations and operating hours
- 💳 **UPI Setup** - Configure UPI IDs for each canteen
- 📊 **Full Control** - Manage all aspects of the platform

## Tech Stack

### Frontend
- **React 18** with Vite for blazing-fast development
- **Tailwind CSS** with custom gradient design system
- **React Router v6** for client-side routing
- **Zustand** for lightweight state management
- **Socket.io Client** for real-time order updates
- **@react-oauth/google** for Google OAuth authentication
- **Heroicons-style SVG** icons throughout the UI

### Backend
- **Node.js + Express** with ES Modules
- **MySQL + Sequelize ORM** for robust data management
- **Socket.io** for real-time bidirectional communication
- **JWT** for secure token-based authentication
- **Google Auth Library** for OAuth verification
- **bcrypt** for password hashing
- **multer** for file uploads

### Design System
- **Orange-to-Red Gradients** for primary actions
- **Purple-Pink Gradients** for user avatars
- **Rounded Corners** (rounded-xl, rounded-2xl, rounded-3xl)
- **Professional Shadows** (shadow-lg, shadow-2xl)
- **Smooth Transitions** with duration-200/300
- **SVG Icons** replacing all emoji characters
- **Backdrop Blur** effects on modals

## Installation

### Prerequisites
- **Node.js** (v16 or higher)
- **MySQL Server** + MySQL Workbench
- **Google OAuth Client ID** (for student login)

### Quick Setup

1. **Clone the Repository**
```bash
git clone <your-repo-url>
cd CanteenApp
```

2. **Install Dependencies**
```bash
npm install
cd client && npm install
cd ../server && npm install
cd ..
```

3. **Create MySQL Database**

Open MySQL Workbench and run:
```sql
CREATE DATABASE canteen_app;
```

4. **Configure Environment Variables**

Create `server/.env`:
```env
PORT=5000

# MySQL Configuration
DB_HOST=localhost
DB_PORT=3306
DB_NAME=canteen_app
DB_USER=root
DB_PASSWORD=your_mysql_password

# JWT Secret (generate a random string)
JWT_SECRET=your_super_secret_jwt_key_here_at_least_32_chars

# Google OAuth
GOOGLE_CLIENT_ID=your_google_client_id.apps.googleusercontent.com

# Client URL
CLIENT_URL=http://localhost:5173
```

Create `client/.env`:
```env
VITE_GOOGLE_CLIENT_ID=your_google_client_id.apps.googleusercontent.com
VITE_API_URL=http://localhost:5000/api
```

5. **Initialize Database Tables**

Tables are created automatically on first run, or manually:
```bash
cd server
node scripts/initDatabase.js
```

6. **Create Admin Account**
```bash
cd server
node scripts/createAdmin.js
```
Default credentials:
- Email: `admin@canteen.com`
- Password: `admin123`
⚠️ **Change these in the script before running!**

7. **Seed Sample Canteens (Optional)**
```bash
cd server
node scripts/seedCanteens.js
```
This creates 10+ sample canteens with UPI IDs configured.

8. **Start Development Servers**

From the root directory:
```bash
npm run dev
```

This starts both:
- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:5000

9. **Access Admin Panel**
- Go to http://localhost:5173/login
- Click "Admin" tab
- Login with admin credentials
- Start adding canteens!

## Managing Canteens (Admin Panel)

### Adding New Canteens
1. Login as admin
2. Click "Add New Canteen" button
3. Fill in canteen details:
   - **Name** (required)
   - **Location** (required)
   - **Description** (optional)
   - **Opening/Closing time** (e.g., "8:00 AM", "10:00 PM")
   - **Image URL** (optional - use direct image links)
   - **UPI ID** (required for payments - e.g., "canteen@paytm" or "9876543210@ybl")
4. Click "Create Canteen"

### Registering Canteen Owners
1. After creating a canteen
2. Click "Register Owner" on the canteen card
3. Fill in owner details:
   - Name
   - Email
   - Password (min 6 characters)
4. Share credentials with the canteen owner securely

### Editing/Deleting Canteens
- Click "Edit Canteen" to modify details
- Click "Delete Canteen" to remove (⚠️ this deletes all associated orders and food items!)

## Payment Flow

This app uses **UPI-based payments** with manual verification:

1. **Student** adds items to cart and proceeds to checkout
2. **System** shows UPI ID with "Pay Now" deep link
3. **Student** completes payment via any UPI app (GPay, PhonePe, Paytm)
4. **Student** enters transaction ID from UPI app
5. **Order** goes to "Payment Pending" status
6. **Canteen Owner** verifies transaction ID in their UPI app
7. **Owner** accepts/rejects payment
8. **Order** moves to "Pending" status and enters preparation workflow

## Project Structure

```
CanteenApp/
├── client/                     # React frontend
│   ├── src/
│   │   ├── components/        # Reusable components (Navbar)
│   │   ├── pages/             # Page components (8 total)
│   │   │   ├── LoginPage.jsx
│   │   │   ├── StudentDashboard.jsx
│   │   │   ├── CanteenMenu.jsx
│   │   │   ├── MyOrders.jsx
│   │   │   ├── AdminDashboard.jsx
│   │   │   ├── OwnerDashboard.jsx
│   │   │   └── OwnerOrders.jsx
│   │   ├── store/             # Zustand stores
│   │   │   ├── useAuthStore.js
│   │   │   └── useCartStore.js
│   │   └── utils/             # API calls, helpers
│   │       └── api.js
│   ├── .env                   # Environment variables
│   └── package.json
├── server/                    # Node.js backend
│   ├── config/               # Database configuration
│   ├── models/               # Sequelize models
│   │   ├── User.js
│   │   ├── Canteen.js
│   │   ├── FoodItem.js
│   │   ├── Order.js
│   │   └── index.js
│   ├── routes/               # API routes
│   │   ├── auth.js
│   │   ├── canteen.js
│   │   ├── food.js
│   │   ├── order.js
│   │   └── upload.js
│   ├── middleware/           # Auth middleware
│   ├── scripts/              # Utility scripts
│   │   ├── initDatabase.js
│   │   ├── createAdmin.js
│   │   ├── seedCanteens.js
│   │   └── deleteAllCanteens.js
│   ├── uploads/              # File uploads directory
│   ├── .env                  # Environment variables
│   └── package.json
├── .gitignore
├── package.json              # Root package with concurrent scripts
└── README.md
```

## API Endpoints

### Authentication
- `POST /api/auth/google` - Student Google OAuth login
- `POST /api/auth/login/admin` - Admin login
- `POST /api/auth/login/owner` - Canteen owner login
- `POST /api/auth/register/owner` - Register canteen owner (admin only)

### Canteens
- `GET /api/canteens` - Get all canteens
- `GET /api/canteens/:id` - Get canteen details
- `POST /api/canteens` - Create canteen (admin only)
- `PUT /api/canteens/:id` - Update canteen (admin only)
- `DELETE /api/canteens/:id` - Delete canteen (admin only)

### Food Items
- `GET /api/food/canteen/:canteenId` - Get canteen menu
- `GET /api/food/owner/items` - Get owner's food items
- `POST /api/food` - Create food item (owner only)
- `PUT /api/food/:id` - Update food item (owner only)
- `DELETE /api/food/:id` - Delete food item (owner only)

### Orders
- `POST /api/orders` - Create order with UPI payment
- `GET /api/orders/my-orders` - Get student's orders
- `GET /api/orders/canteen-orders` - Get canteen orders (owner only)
- `PATCH /api/orders/:id/verify-payment` - Accept payment (owner only)
- `PATCH /api/orders/:id/reject-payment` - Reject payment (owner only)
- `PATCH /api/orders/:id/status` - Update order status (owner only)

## Usage Flow

### Student Journey
1. Login with **institutional Gmail** via Google OAuth
2. Browse available canteens on dashboard
3. Select a canteen to view menu
4. Filter items by category (breakfast, lunch, dinner, snacks, beverages)
5. Add items to cart with quantity selection
6. Proceed to checkout and review cart
7. Complete payment via **UPI** (GPay, PhonePe, Paytm, etc.)
8. Enter transaction ID from UPI app
9. Wait for payment verification from canteen owner
10. Receive **token number** for order pickup
11. Track order status in real-time (preparing → ready → completed)
12. Pick up order from canteen counter

### Canteen Owner Journey
1. Login with email/password credentials
2. View and manage food menu items
3. Add new items with images, prices, categories, and prep time
4. Toggle item availability (available/unavailable)
5. Receive **real-time notifications** for new orders
6. Verify UPI transaction IDs in payment app
7. Accept or reject payments
8. Update order status workflow:
   - **Payment Pending** → Verify payment → Accept/Reject
   - **Pending** → Mark as **Preparing**
   - **Preparing** → Mark as **Ready**
   - **Ready** → Mark as **Completed** (student picked up)
9. View order history and statistics

### Admin Journey
1. Login with admin credentials
2. Add new canteens with location, timings, and UPI IDs
3. Edit existing canteen details
4. Register canteen owners with secure credentials
5. Delete canteens (with cascading deletion of orders/items)
6. Monitor platform-wide activity

## Security Features

- **JWT Token Authentication** - Secure token-based auth with 7-day expiry
- **Google OAuth Verification** - Official Google Auth Library integration
- **Password Hashing** - bcrypt with salt rounds for owner/admin passwords
- **Protected API Routes** - Middleware-based authentication
- **Role-Based Access Control** - Student, Owner, Admin roles with granular permissions
- **Environment Variables** - Sensitive credentials stored in .env files
- **CORS Configuration** - Restricted cross-origin requests

## Payment System

**UPI-based payment workflow:**
- Students pay directly via UPI apps (GPay, PhonePe, Paytm)
- Transaction verification by canteen owners
- Manual accept/reject workflow for security
- No third-party payment gateway fees
- Deep linking to UPI apps from browser
- Transaction ID tracking for accountability

**Payment States:**
- `payment_pending` - Awaiting owner verification
- `completed` - Payment accepted, order in preparation
- `failed` - Payment rejected by owner

## Real-time Features

**Socket.io implementation:**
- **New Order Notifications** - Instant alerts for canteen owners
- **Order Status Updates** - Real-time updates pushed to students
- **Live Order Tracking** - WebSocket-based status changes
- **Room-based Broadcasting** - Canteen-specific and user-specific rooms
- **Persistent Connections** - Automatic reconnection on network issues

## Database Schema

### Users Table
- id, name, email, password (hashed), googleId, role (student/canteen_owner/admin), canteenId

### Canteens Table
- id, name, location, description, image, openTime, closeTime, **upiId**

### FoodItems Table
- id, name, description, **price** (DECIMAL 10,2), category, prepTime, image, isAvailable, canteenId

### Orders Table
- id, tokenNumber, studentId, canteenId, items (JSON), **totalAmount** (DECIMAL 10,2), status, **paymentId**, paymentStatus

## Development Notes

### Price Precision Fix
- Store prices as `parseFloat(price)` (number, not string)
- Display with `.toFixed(2)` only in UI layer
- MySQL DECIMAL(10,2) ensures exact monetary calculations

### UPI Migration
- Replaced QR code upload system with direct UPI ID input
- Migration script: `server/scripts/migrateToUpiId.js`
- No more file uploads for payment configuration

### UI/UX Design System
- **No emojis** - Professional SVG icons only
- **Gradient branding** - Orange-to-red for CTAs, purple-pink for accents
- **Rounded corners** - Consistent 12px/16px/24px border radius
- **Smooth transitions** - 200-300ms duration for all interactions
- **Professional shadows** - Multi-layered shadow-lg and shadow-2xl
- **Backdrop blur** - Glass-morphism effects on modals

## Troubleshooting

### MySQL Connection Error
```bash
# Ensure MySQL is running
# Check credentials in server/.env
# Verify database exists: CREATE DATABASE canteen_app;
```

### Port Already in Use
```bash
# Kill process on port 5000 (backend)
# Windows: netstat -ano | findstr :5000 → taskkill /PID <PID> /F
# Or change PORT in server/.env
```

### Google OAuth Not Working
```bash
# Verify GOOGLE_CLIENT_ID in both server/.env and client/.env
# Check Google Cloud Console OAuth configuration
# Ensure authorized redirect URIs include http://localhost:5173
```

### Real-time Updates Not Working
```bash
# Check Socket.io connection in browser console
# Verify CLIENT_URL in server/.env matches frontend URL
# Ensure CORS settings allow WebSocket connections
```

## Scripts Reference

```bash
# Database management
cd server
node scripts/initDatabase.js        # Create all tables
node scripts/createAdmin.js         # Create admin user
node scripts/seedCanteens.js        # Seed 10+ sample canteens
node scripts/deleteAllCanteens.js   # Delete all canteens (dev only)

# Development
npm run dev                         # Start both frontend + backend
cd client && npm run dev            # Frontend only
cd server && npm run dev            # Backend only

# Production build
cd client && npm run build          # Build React app
```

## Future Enhancements

- [ ] Push notifications via Firebase Cloud Messaging
- [ ] Order rating and review system
- [ ] Analytics dashboard for canteen owners
- [ ] Loyalty points and rewards program
- [ ] Wallet integration for faster checkout
- [ ] Order scheduling (pre-order for later)
- [ ] Dietary preferences filter (veg/non-veg/vegan)
- [ ] Allergen warnings
- [ ] Canteen operating hours enforcement
- [ ] SMS notifications for order updates
- [ ] Multi-language support
- [ ] Dark mode theme
- [ ] Export order reports (CSV/PDF)
- [ ] Inventory management for owners
- [ ] Daily menu specials/discounts

## License

This project is open-source and available under the MIT License.

## Contributors

Built with ❤️ by [Your Name/Team]

---

**Note**: This is a college project demonstrating full-stack development with modern web technologies. Designed for educational purposes and campus food ordering use cases.

For issues or questions, please contact the development team.

## License

MIT License
# Testing the New UPI Payment System

## 🧪 **Quick Test Guide**

### **Step 1: Reseed the Database (Optional)**
If you want fresh canteens with UPI IDs:
```bash
cd server
node scripts/seedCanteens.js
```

### **Step 2: Restart the Server**
The server should auto-restart if nodemon is running. If not:
```bash
# From project root
npm run dev
```

### **Step 3: Test as Admin**

1. Go to: http://localhost:5173/login
2. Click **"Admin"** tab
3. Login: `admin@canteen.com` / `admin123`
4. Click **"Edit Canteen"** on any canteen
5. **Check:** You should see "UPI ID" field instead of "QR Code" upload
6. **Try:** Add or edit UPI ID (e.g., `test@paytm` or `9876543210@ybl`)
7. **Save** and verify the canteen updated

### **Step 4: Test as Student**

1. Go to: http://localhost:5173/login
2. Login with **Google** (Student tab)
3. Browse any canteen
4. Add items to cart
5. Click **"Checkout"**
6. **Check the payment modal:**
   - Should show a purple gradient card
   - Should display the canteen's UPI ID in large text
   - Should have "📱 Open UPI App" button
   - No QR code image should appear

### **Step 5: Test UPI Deep Link**

1. On payment modal, click **"📱 Open UPI App"**
2. If on mobile: Should open your default UPI app with pre-filled details
3. If on desktop: May ask to select UPI app or show error (this is expected)

---

## ✅ **What to Verify**

### **Admin Dashboard:**
- [ ] No QR code upload option visible
- [ ] UPI ID input field is present
- [ ] Can save canteen with UPI ID
- [ ] Placeholder shows example UPI IDs
- [ ] Green checkmark shows when UPI ID is entered

### **Payment Page:**
- [ ] No QR code image appears
- [ ] UPI ID is displayed prominently
- [ ] Purple gradient card looks good
- [ ] "Open UPI App" button is visible
- [ ] Instructions are clear
- [ ] UPI deep link button works (on mobile)

### **Database:**
- [ ] `upiId` column exists in Canteens table
- [ ] `qrCodeImage` column is removed
- [ ] Existing canteens have UPI IDs (if reseeded)

---

## 🐛 **Troubleshooting**

**If you see errors about missing columns:**
```bash
cd server
node scripts/migrateToUpiId.js
```

**If canteens don't have UPI IDs:**
```bash
cd server
node scripts/seedCanteens.js
```

**If changes don't appear:**
- Hard refresh browser (Ctrl+Shift+R or Cmd+Shift+R)
- Check if both frontend and backend are running
- Check browser console for errors

---

## 📸 **Expected UI**

### **Admin - Edit Canteen:**
```
┌────────────────────────────────┐
│ UPI ID                        │
│ ┌──────────────────────────┐ │
│ │ canteen@paytm or 9876... │ │
│ └──────────────────────────┘ │
│ UPI ID for student payments   │
│ ✓ UPI payment link will be... │
└────────────────────────────────┘
```

### **Student - Payment Modal:**
```
┌────────────────────────────────┐
│        ₹150.00                 │
│     Pay using UPI              │
│                                │
│ ┌──────────────────────────┐  │
│ │  Pay to this UPI ID:     │  │
│ │ ┌────────────────────┐   │  │
│ │ │ maincafeteria@paytm│   │  │
│ │ └────────────────────┘   │  │
│ │ Instructions...          │  │
│ │ [📱 Open UPI App]        │  │
│ └──────────────────────────┘  │
│                                │
│ UPI Transaction ID *           │
│ ┌──────────────────────────┐  │
│ │                          │  │
│ └──────────────────────────┘  │
└────────────────────────────────┘
```

---

**Happy Testing! 🚀**

# SevaLink Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Step 1: Environment Setup

Create a `.env.local` file in the root directory:

```env
# Database (You need to provide this)
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/sevalink
MONGODB_DB=sevalink

# Optional (for future use)
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key-32-characters-long
```

### Step 2: Install & Run

```bash
npm install
npm run dev
```

The app will run on http://localhost:3001 (if 3000 is busy)

### Step 3: Initialize Database

Visit: `http://localhost:3001/api/seed` to populate sample data

### Step 4: Test Core Features

#### ✅ Database Connection
- Visit: `http://localhost:3001/api/test-db`
- Should show database connection status

#### ✅ File Complaint System
- Go to: `http://localhost:3001/complaints/new`
- Fill out the form and submit
- Files are uploaded to `/public/uploads/`

#### ✅ Track Complaints
- Go to: `http://localhost:3001/complaints/track`
- Use complaint ID from previous step

#### ✅ Admin Authentication & Dashboard
- Go to: `http://localhost:3001/admin/login`
- Use demo credentials (see below)
- Access dashboard after login
- Manage complaints with proper authentication

#### ✅ Public Dashboard
- Go to: `http://localhost:3001/dashboard`
- See public statistics

#### ✅ File Upload
- Visit: `http://localhost:3001/api/upload` (GET) to see status
- Upload works without external services

#### ✅ Notifications
- Visit: `http://localhost:3001/api/notifications`
- See notification logs (simulated email/SMS)

## 📋 What Works Right Now

### Core Features
- ✅ **Complaint Filing** - Full form with file uploads
- ✅ **Complaint Tracking** - Real-time status with timeline
- ✅ **Smart Department Routing** - Auto-assigns based on category
- ✅ **Admin Dashboard** - Manage complaints and update status
- ✅ **File Upload** - Local file storage (no external API needed)
- ✅ **Notification System** - Logs notifications (no email API needed)
- ✅ **Database Seeding** - Sample departments and data
- ✅ **Responsive Design** - Works on mobile and desktop

### API Endpoints Working
- `POST /api/complaints` - File new complaint
- `GET /api/complaints` - List complaints with filters
- `GET /api/complaints/[id]` - Get specific complaint
- `PATCH /api/complaints/[id]` - Update complaint status
- `POST /api/upload` - Upload files
- `GET /api/notifications` - View notification logs
- `POST /api/seed` - Initialize database
- `GET /api/test-db` - Test database connection
- `POST /api/auth/login` - Admin login
- `GET /api/auth/verify` - Verify authentication
- `POST /api/auth/logout` - Admin logout

## 🔧 What You Need to Provide

### Essential (Required for full functionality):
1. **MongoDB Connection String** - For data storage
   - You can use MongoDB Atlas (free tier)
   - Or local MongoDB installation

### Optional (For production features):
2. **Email Service** - For real email notifications
   - Gmail SMTP, SendGrid, or similar
3. **SMS Service** - For SMS notifications
   - TextLocal, Twilio, or similar
4. **File Storage** - For production file uploads
   - Cloudinary, AWS S3, or similar

## 🧪 Testing the App

### Test Scenario 1: File a Complaint
1. Go to `/complaints/new`
2. Fill out form (select "Electricity" category)
3. Upload a file (image or PDF)
4. Submit and note the complaint ID
5. Check console for notification logs

### Test Scenario 2: Track Complaint
1. Go to `/complaints/track`
2. Enter the complaint ID from above
3. View timeline and details

### Test Scenario 3: Admin Authentication & Actions
1. Go to `/admin/login`
2. Login with: `superadmin@sevalink.gov.in` / `SuperAdmin@123`
3. Access admin dashboard
4. Find your complaint in the list
5. Click "Update" and change status to "In Progress"
6. Add a note like "Engineer assigned"
7. Check `/api/notifications` to see notifications sent

### Test Scenario 4: View Analytics
1. Go to `/dashboard`
2. See complaint statistics
3. View department performance

## 🎯 Next Steps

1. **Set up MongoDB** - Get your connection string
2. **Test everything** - Follow the test scenarios
3. **Customize** - Modify departments, categories as needed
4. **Add real APIs** - When ready for production

## 🐛 Troubleshooting

### Common Issues:
1. **Database connection error** - Check MONGODB_URI in .env.local
2. **File upload not working** - Check if /public/uploads/ directory exists
3. **Complaints not showing** - Run /api/seed first
4. **Port already in use** - App automatically uses 3001 if 3000 is busy

### Debug URLs:
- Database: `/api/test-db`
- Notifications: `/api/notifications`
- File upload: `/api/upload` (GET)

## 💡 Tips

- All notifications are logged in console for debugging
- Files are stored in `/public/uploads/` locally
- Admin panel shows real-time complaint status
- The app works without external APIs for testing
- Use browser dev tools to see API responses

---

**Ready to test!** Start with Step 1 and follow the testing scenarios. 
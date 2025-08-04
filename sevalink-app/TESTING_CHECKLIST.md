# 🧪 SevaLink Testing Checklist

## After Database Seeding - Complete Test Guide

### 1. ✅ **Database Initialization**
Visit: `http://localhost:3004/api/seed`

**Expected Result:**
```json
{
  "success": true,
  "message": "Database seeded successfully",
  "data": {
    "departmentsCount": 8,
    "usersCount": 5
  }
}
```

### 2. 🔐 **Admin Authentication Testing**

#### Test Super Admin Login
- **URL**: `http://localhost:3004/admin/login`
- **Credentials**: 
  - Email: `superadmin@sevalink.gov.in`
  - Password: `SuperAdmin@123`
- **Expected**: Redirect to admin dashboard

#### Test Other Admin Accounts
- **State Admin**: `admin@sevalink.gov.in` / `Admin@123`
- **BSEB Officer**: `officer@bseb.bihar.gov.in` / `BSEB@123`
- **PMC Officer**: `officer@pmc.bihar.gov.in` / `PMC@1234`
- **Police Officer**: `officer@biharpolice.gov.in` / `Police@123`

### 3. 📝 **Complaint Filing System**

#### File a New Complaint
- **URL**: `http://localhost:3004/complaints/new`
- **Test Steps**:
  1. Fill out citizen information (name, email, phone)
  2. Select category (e.g., "Electricity")
  3. Add title and description
  4. Upload a file (optional)
  5. Submit complaint
- **Expected**: 
  - Success message with complaint ID
  - Redirect to tracking page
  - File uploaded to `/public/uploads/`

### 4. 🔍 **Complaint Tracking**

#### Track Filed Complaint
- **URL**: `http://localhost:3004/complaints/track`
- **Test Steps**:
  1. Enter the complaint ID from step 3
  2. Click "Track Complaint"
- **Expected**:
  - Display complaint details
  - Show timeline with current status
  - Show assigned department

### 5. 👨‍💼 **Admin Dashboard Testing**

#### Access Admin Dashboard
- **URL**: `http://localhost:3004/admin/dashboard` (after login)
- **Test Features**:
  1. **View Statistics**: Check complaint counts
  2. **Filter Complaints**: Test status and category filters
  3. **Update Complaint**: 
     - Click "Update" on a complaint
     - Change status to "In Progress"
     - Add update note
     - Submit
  4. **View Complaint**: Click "View" to see full details

### 6. 📊 **Public Dashboard**

#### View Public Statistics
- **URL**: `http://localhost:3004/dashboard`
- **Expected**:
  - Display total complaints
  - Show resolution statistics
  - Department performance metrics
  - Recent complaints list

### 7. 🔧 **API Endpoints Testing**

#### Test Core APIs
1. **List Complaints**: `GET http://localhost:3004/api/complaints`
2. **Get Specific Complaint**: `GET http://localhost:3004/api/complaints/[complaintId]`
3. **Test Database**: `GET http://localhost:3004/api/test-db`
4. **View Notifications**: `GET http://localhost:3004/api/notifications`

### 8. 📁 **File Upload System**

#### Test File Upload
- **URL**: `GET http://localhost:3004/api/upload`
- **Expected**: Shows upload endpoint status
- **Test**: Upload files during complaint filing
- **Check**: Files saved in `/public/uploads/` directory

### 9. 🔔 **Notification System**

#### Check Notification Logs
- **URL**: `http://localhost:3004/api/notifications`
- **Expected**: 
  - List of notification logs
  - Shows email/SMS notifications sent
  - Displays notification status

### 10. 🔒 **Security Testing**

#### Test Authentication Protection
1. **Try accessing admin without login**: `http://localhost:3004/admin/dashboard`
   - **Expected**: Redirect to login page
2. **Test invalid credentials**: Wrong password at login
   - **Expected**: Error message displayed
3. **Test logout**: Click logout button
   - **Expected**: Redirect to login page

### 11. 📱 **Responsive Design**

#### Test Mobile Compatibility
1. Open website on mobile device or browser dev tools
2. Test all pages in mobile view
3. **Expected**: Responsive design, readable text, functional buttons

### 12. 🚀 **Performance Testing**

#### Check Loading Times
1. **Home Page**: `http://localhost:3004`
2. **Admin Dashboard**: After login
3. **Complaint Form**: Filing process
4. **Expected**: Pages load within 2-3 seconds

## 🎯 **Success Criteria**

### ✅ **Core Features Working**
- [ ] Database seeded successfully
- [ ] Admin login working for all accounts
- [ ] Complaint filing creates new complaints
- [ ] Complaint tracking shows correct information
- [ ] Admin can update complaint status
- [ ] File uploads work correctly
- [ ] Notifications are logged
- [ ] Public dashboard shows statistics

### ✅ **Security Features**
- [ ] Admin areas protected by authentication
- [ ] Passwords are hashed in database
- [ ] JWT tokens working correctly
- [ ] Logout functionality works

### ✅ **User Experience**
- [ ] Forms validate input correctly
- [ ] Error messages are clear
- [ ] Success messages are displayed
- [ ] Navigation is intuitive
- [ ] Mobile responsive design

## 🐛 **Common Issues & Solutions**

### Database Connection Error
- **Issue**: "Failed to connect to database"
- **Solution**: Check MONGODB_URI in `.env.local`

### Authentication Not Working
- **Issue**: "Invalid credentials" or redirect loops
- **Solution**: 
  1. Clear browser cookies
  2. Check NEXTAUTH_SECRET in `.env.local`
  3. Try seeding database again

### File Upload Failing
- **Issue**: Files not uploading
- **Solution**: 
  1. Check if `/public/uploads/` directory exists
  2. Create directory manually if needed
  3. Check file permissions

### Port Issues
- **Issue**: "Port 3000 in use"
- **Solution**: App automatically uses next available port (3004, 3005, etc.)

## 📞 **Support**

If any test fails, check:
1. Browser console for JavaScript errors
2. Terminal/server logs for backend errors
3. Network tab in browser dev tools for API errors
4. Database connection status

---

**🎉 All tests passing = SevaLink is ready for production!** 
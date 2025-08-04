# Environment Setup Guide

## Required Environment Variables

Create a `.env.local` file in the root directory with these variables:

```env
# MongoDB Configuration (REQUIRED)
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/sevalink

# Authentication (REQUIRED)
NEXTAUTH_SECRET=your-super-secret-jwt-key-32-characters-long-minimum
NEXTAUTH_URL=http://localhost:3000

# Application Configuration
NODE_ENV=development
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Optional - Email Notifications
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password

# Optional - File Upload (Cloudinary)
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret

# Optional - SMS Notifications
SMS_API_KEY=your-sms-api-key
SMS_SENDER_ID=SEVALK
```

## Database Setup

1. **MongoDB Atlas** (Recommended):
   - Create a free cluster at https://cloud.mongodb.com
   - Get your connection string
   - Replace `username`, `password`, and `cluster` in the URI

2. **Local MongoDB**:
   - Install MongoDB locally
   - Use: `MONGODB_URI=mongodb://localhost:27017/sevalink`

## Quick Start

1. Copy your environment variables to `.env.local`
2. Run: `npm install`
3. Run: `npm run dev`
4. Visit: `http://localhost:3004/api/seed` (initialize database)
5. Visit: `http://localhost:3004` (main site)

## Admin Login Credentials

After seeding the database, use these credentials:

- **Super Admin**: `superadmin@sevalink.gov.in` / `SuperAdmin@123`
- **State Admin**: `admin@sevalink.gov.in` / `Admin@123`
- **BSEB Officer**: `officer@bseb.bihar.gov.in` / `BSEB@123`

## Testing the Application

1. **File a Complaint**: Go to `/complaints/new`
2. **Track Complaint**: Go to `/complaints/track`
3. **Admin Dashboard**: Go to `/admin/login`
4. **Public Dashboard**: Go to `/dashboard`

## Troubleshooting

- **Port 3000 in use**: App automatically uses next available port
- **Database connection error**: Check your MONGODB_URI
- **Authentication issues**: Ensure NEXTAUTH_SECRET is set
- **File upload issues**: Check `/public/uploads/` directory exists 
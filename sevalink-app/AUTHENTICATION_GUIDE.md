# SevaLink Authentication System Guide

## 🔐 Authentication Overview

SevaLink implements a secure authentication system for government officials with role-based access control, JWT tokens, and comprehensive security features.

## 👥 User Roles & Permissions

### 1. **Super Admin** (`super_admin`)
- **Full system access**
- **Permissions**: All permissions
- **Access**: All departments, all complaints, user management
- **Use Case**: System administrators, IT department

### 2. **State Admin** (`admin`)
- **State-level access**
- **Permissions**: View/update complaints, manage users, analytics, notifications
- **Access**: All departments within the state
- **Use Case**: State-level coordinators, senior officials

### 3. **Department Admin** (`department_admin`)
- **Department-specific access**
- **Permissions**: View/update complaints, send notifications
- **Access**: Only their assigned department's complaints
- **Use Case**: Department officers, clerks, field staff

### 4. **Citizen** (`citizen`)
- **No admin access**
- **Permissions**: None (public access only)
- **Access**: File complaints, track complaints
- **Use Case**: General public (future implementation)

## 🔑 Demo Credentials

After running `/api/seed`, these accounts are available:

### Super Admin
- **Email**: `superadmin@sevalink.gov.in`
- **Password**: `SuperAdmin@123`
- **Employee ID**: `SA001`
- **Role**: System Administrator

### State Admin
- **Email**: `admin@sevalink.gov.in`
- **Password**: `Admin@123`
- **Employee ID**: `ADM001`
- **Role**: State Administrator

### Department Officers
1. **BSEB Officer**
   - **Email**: `officer@bseb.bihar.gov.in`
   - **Password**: `BSEB@123`
   - **Employee ID**: `BSEB001`
   - **Department**: Bihar State Electricity Board

2. **PMC Officer**
   - **Email**: `officer@pmc.bihar.gov.in`
   - **Password**: `PMC@123`
   - **Employee ID**: `PMC001`
   - **Department**: Patna Municipal Corporation

3. **Police Officer**
   - **Email**: `officer@biharpolice.gov.in`
   - **Password**: `Police@123`
   - **Employee ID**: `POL001`
   - **Department**: Bihar Police

## 🛡️ Security Features

### 1. **Password Security**
- Bcrypt hashing with salt rounds: 12
- Minimum 8 characters required
- Passwords never stored in plain text

### 2. **Account Lockout**
- 5 failed login attempts = 2-hour lockout
- Automatic unlock after lockout period
- Failed attempts counter reset on successful login

### 3. **JWT Tokens**
- 7-day expiration
- HTTP-only cookies for additional security
- Token includes user ID, role, permissions, department

### 4. **Session Management**
- Server-side token verification
- Automatic logout on token expiry
- Secure cookie settings (production)

## 🔗 API Endpoints

### Authentication APIs
```
POST /api/auth/login
- Login with email/employeeId and password
- Returns JWT token and user data

GET /api/auth/verify
- Verify current authentication status
- Returns user data if authenticated

POST /api/auth/logout
- Logout and clear authentication
- Clears cookies and tokens
```

### Protected Routes
All admin routes require authentication:
- `/admin/dashboard` - Admin dashboard
- `/admin/login` - Login page (public)
- API routes check authentication automatically

## 🔄 Login Flow

### 1. **User Login**
```
1. User visits /admin/login
2. Enters email/employeeId + password
3. System validates credentials
4. Checks account status (active, not locked)
5. Verifies role permissions
6. Generates JWT token
7. Sets HTTP-only cookie
8. Redirects to dashboard
```

### 2. **Session Verification**
```
1. User accesses protected route
2. System checks for auth token
3. Verifies JWT signature
4. Validates user still exists and active
5. Checks role permissions
6. Allows/denies access
```

### 3. **Logout Process**
```
1. User clicks logout
2. System calls logout API
3. Clears authentication cookie
4. Redirects to login page
```

## 🎯 Implementation Details

### Database Schema
```javascript
User Schema:
- name: String (required)
- email: String (unique, required)
- password: String (hashed, required for admins)
- role: Enum ['super_admin', 'admin', 'department_admin', 'citizen']
- department: ObjectId (ref to Department)
- employeeId: String (unique, optional)
- designation: String
- permissions: Array of permission strings
- isActive: Boolean
- loginAttempts: Number
- lockUntil: Date
- lastLogin: Date
```

### Permission System
```javascript
Permissions:
- 'view_complaints': View complaint data
- 'update_complaints': Update complaint status
- 'delete_complaints': Delete complaints
- 'manage_users': Manage user accounts
- 'view_analytics': Access analytics
- 'manage_departments': Manage departments
- 'send_notifications': Send notifications
- 'export_data': Export data
```

## 🔧 Environment Variables

Required in `.env.local`:
```env
# JWT Secret (32+ characters)
NEXTAUTH_SECRET=your-super-secret-jwt-key-change-in-production

# Database
MONGODB_URI=your-mongodb-connection-string
MONGODB_DB=sevalink
```

## 🧪 Testing Authentication

### 1. **Test Login**
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "admin@sevalink.gov.in", "password": "Admin@123"}'
```

### 2. **Test Token Verification**
```bash
curl -X GET http://localhost:3000/api/auth/verify \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### 3. **Test Logout**
```bash
curl -X POST http://localhost:3000/api/auth/logout
```

## 🔒 Security Best Practices

### 1. **Production Setup**
- Change default passwords immediately
- Use strong JWT secret (32+ characters)
- Enable HTTPS in production
- Set secure cookie flags

### 2. **Password Policy**
- Minimum 8 characters
- Mix of letters, numbers, symbols
- Regular password updates
- No password reuse

### 3. **Account Management**
- Regular audit of user accounts
- Disable unused accounts
- Monitor failed login attempts
- Review permission assignments

## 🚨 Troubleshooting

### Common Issues:

1. **"Invalid credentials"**
   - Check email/employeeId spelling
   - Verify password is correct
   - Ensure account is active

2. **"Account locked"**
   - Wait 2 hours for automatic unlock
   - Or contact super admin to reset

3. **"Token expired"**
   - Login again to get new token
   - Tokens expire after 7 days

4. **"Access denied"**
   - Check user role and permissions
   - Verify account is active
   - Contact admin for role update

## 📱 Frontend Integration

### React Hook Example
```javascript
// useAuth.js
import { useState, useEffect } from 'react';

export function useAuth() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const response = await fetch('/api/auth/verify');
      if (response.ok) {
        const data = await response.json();
        setUser(data.user);
      }
    } catch (error) {
      console.error('Auth check failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const login = async (credentials) => {
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials)
    });
    
    if (response.ok) {
      const data = await response.json();
      setUser(data.user);
      return { success: true };
    }
    
    return { success: false, error: 'Login failed' };
  };

  const logout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    setUser(null);
  };

  return { user, loading, login, logout };
}
```

---

## 🎉 Ready to Use!

The authentication system is fully implemented and ready for testing. Use the demo credentials above to explore the admin features!

**Next Steps:**
1. Run `/api/seed` to create demo accounts
2. Visit `/admin/login` to test authentication
3. Explore the admin dashboard
4. Test complaint management features 
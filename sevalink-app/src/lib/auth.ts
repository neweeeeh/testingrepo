import { NextRequest } from 'next/server';
import jwt from 'jsonwebtoken';
import connectToDatabase from '@/lib/mongodb';
import User from '@/models/User';

const JWT_SECRET = process.env.NEXTAUTH_SECRET || 'your-super-secret-jwt-key-change-in-production';

export interface AuthUser {
  id: string;
  email: string;
  role: string;
  departmentId?: string;
  permissions: string[];
  name: string;
  employeeId?: string;
}

export interface AuthResult {
  success: boolean;
  user?: AuthUser;
  error?: string;
}

/**
 * Verify authentication token and return user information
 */
export async function verifyAuth(request: NextRequest): Promise<AuthResult> {
  try {
    // Get token from cookie or Authorization header
    const token = request.cookies.get('auth-token')?.value || 
                 request.headers.get('Authorization')?.replace('Bearer ', '');

    if (!token) {
      return { success: false, error: 'No authentication token provided' };
    }

    // Verify JWT token
    const decoded = jwt.verify(token, JWT_SECRET) as any;
    
    if (!decoded.userId) {
      return { success: false, error: 'Invalid token format' };
    }

    await connectToDatabase();

    // Get fresh user data
    const user = await User.findById(decoded.userId)
      .populate('department', 'name shortName')
      .select('-password');

    if (!user) {
      return { success: false, error: 'User not found' };
    }

    if (!user.isActive) {
      return { success: false, error: 'Account is deactivated' };
    }

    return {
      success: true,
      user: {
        id: user._id.toString(),
        email: user.email,
        role: user.role,
        departmentId: user.department?._id?.toString(),
        permissions: user.permissions,
        name: user.name,
        employeeId: user.employeeId
      }
    };

  } catch (error) {
    if (error instanceof jwt.JsonWebTokenError) {
      return { success: false, error: 'Invalid token' };
    }
    return { success: false, error: 'Authentication failed' };
  }
}

/**
 * Check if user has required permission
 */
export function hasPermission(user: AuthUser, permission: string): boolean {
  return user.permissions.includes(permission);
}

/**
 * Check if user has any of the required roles
 */
export function hasRole(user: AuthUser, roles: string[]): boolean {
  return roles.includes(user.role);
}

/**
 * Check if user can access department-specific data
 */
export function canAccessDepartment(user: AuthUser, departmentId: string): boolean {
  // Super admin can access all departments
  if (user.role === 'super_admin') return true;
  
  // Admin can access all departments
  if (user.role === 'admin') return true;
  
  // Department admin can only access their own department
  if (user.role === 'department_admin') {
    return user.departmentId === departmentId;
  }
  
  return false;
}

/**
 * Middleware wrapper for protected routes
 */
export async function requireAuth(
  request: NextRequest,
  requiredPermissions?: string[],
  requiredRoles?: string[]
): Promise<{ success: boolean; user?: AuthUser; error?: string; status?: number }> {
  
  const authResult = await verifyAuth(request);
  
  if (!authResult.success || !authResult.user) {
    return { 
      success: false, 
      error: authResult.error || 'Authentication required',
      status: 401 
    };
  }

  const user = authResult.user;

  // Check required roles
  if (requiredRoles && !hasRole(user, requiredRoles)) {
    return { 
      success: false, 
      error: 'Insufficient role permissions',
      status: 403 
    };
  }

  // Check required permissions
  if (requiredPermissions) {
    const hasAllPermissions = requiredPermissions.every(permission => 
      hasPermission(user, permission)
    );
    
    if (!hasAllPermissions) {
      return { 
        success: false, 
        error: 'Insufficient permissions',
        status: 403 
      };
    }
  }

  return { success: true, user };
}

/**
 * Generate JWT token for user
 */
export function generateToken(user: any): string {
  const tokenPayload = {
    userId: user._id,
    email: user.email,
    role: user.role,
    departmentId: user.department?._id,
    permissions: user.permissions
  };

  return jwt.sign(tokenPayload, JWT_SECRET, { expiresIn: '7d' });
} 
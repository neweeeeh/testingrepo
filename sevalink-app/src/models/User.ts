import mongoose, { Document, Schema } from 'mongoose';

export interface IUser extends Document {
  _id: string;
  name: string;
  email: string;
  password?: string; // Only for admin users
  phone?: string;
  role: 'admin' | 'department_admin' | 'super_admin' | 'citizen';
  department?: mongoose.Types.ObjectId;
  employeeId?: string; // Government employee ID
  designation?: string; // Job title
  permissions: string[];
  isActive: boolean;
  lastLogin?: Date;
  loginAttempts: number;
  lockUntil?: Date;
  createdAt: Date;
  updatedAt: Date;
  
  // Methods
  comparePassword(password: string): Promise<boolean>;
  isLocked(): boolean;
  incLoginAttempts(): Promise<IUser>;
}

const UserSchema = new Schema<IUser>({
  name: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
  },
  password: {
    type: String,
    required: function(this: IUser) {
      return this.role !== 'citizen';
    },
    minlength: 8
  },
  phone: {
    type: String,
    match: [/^[+]?[1-9][\d]{0,15}$/, 'Please enter a valid phone number']
  },
  role: {
    type: String,
    enum: ['admin', 'department_admin', 'super_admin', 'citizen'],
    default: 'citizen',
    required: true
  },
  department: {
    type: Schema.Types.ObjectId,
    ref: 'Department',
    required: function(this: IUser) {
      return this.role === 'department_admin';
    }
  },
  employeeId: {
    type: String,
    unique: true,
    sparse: true, // Allows multiple null values
    uppercase: true,
    trim: true
  },
  designation: {
    type: String,
    trim: true,
    maxlength: 100
  },
  permissions: [{
    type: String,
    enum: [
      'view_complaints',
      'update_complaints', 
      'delete_complaints',
      'manage_users',
      'view_analytics',
      'manage_departments',
      'send_notifications',
      'export_data'
    ]
  }],
  isActive: {
    type: Boolean,
    default: true
  },
  lastLogin: {
    type: Date
  },
  loginAttempts: {
    type: Number,
    default: 0
  },
  lockUntil: {
    type: Date
  }
}, {
  timestamps: true,
  toJSON: {
    transform: function(doc, ret) {
      delete ret.password;
      delete ret.loginAttempts;
      delete ret.lockUntil;
      return ret;
    }
  }
});

// Indexes (email and employeeId already indexed via unique: true)
UserSchema.index({ role: 1, isActive: 1 });
UserSchema.index({ department: 1, role: 1 });

// Note: isLocked is implemented as a method below, not a virtual

// Pre-save middleware to hash password
UserSchema.pre('save', async function(next) {
  if (!this.isModified('password') || !this.password) return next();
  
  const bcrypt = require('bcryptjs');
  try {
    const salt = await bcrypt.genSalt(12);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error as Error);
  }
});

// Method to compare password
UserSchema.methods.comparePassword = async function(candidatePassword: string): Promise<boolean> {
  if (!this.password) return false;
  
  const bcrypt = require('bcryptjs');
  return await bcrypt.compare(candidatePassword, this.password);
};

// Method to check if account is locked
UserSchema.methods.isLocked = function(): boolean {
  return !!(this.lockUntil && this.lockUntil > new Date());
};

// Method to increment login attempts
UserSchema.methods.incLoginAttempts = async function(): Promise<IUser> {
  // If we have a previous lock that has expired, restart at 1
  if (this.lockUntil && this.lockUntil < new Date()) {
    return await this.updateOne({
      $unset: { lockUntil: 1 },
      $set: { loginAttempts: 1 }
    });
  }
  
  const updates: any = { $inc: { loginAttempts: 1 } };
  
  // Lock account after 5 failed attempts for 2 hours
  const isCurrentlyLocked = !!(this.lockUntil && this.lockUntil > new Date());
  if (this.loginAttempts + 1 >= 5 && !isCurrentlyLocked) {
    updates.$set = { lockUntil: new Date(Date.now() + 2 * 60 * 60 * 1000) }; // 2 hours
  }
  
  return await this.updateOne(updates);
};

// Set default permissions based on role
UserSchema.pre('save', function(next) {
  if (this.isNew || this.isModified('role')) {
    switch (this.role) {
      case 'super_admin':
        this.permissions = [
          'view_complaints', 'update_complaints', 'delete_complaints',
          'manage_users', 'view_analytics', 'manage_departments',
          'send_notifications', 'export_data'
        ];
        break;
      case 'admin':
        this.permissions = [
          'view_complaints', 'update_complaints', 'manage_users',
          'view_analytics', 'send_notifications', 'export_data'
        ];
        break;
      case 'department_admin':
        this.permissions = [
          'view_complaints', 'update_complaints', 'send_notifications'
        ];
        break;
      default:
        this.permissions = [];
    }
  }
  next();
});

const User = mongoose.models.User || mongoose.model<IUser>('User', UserSchema);

export default User; 
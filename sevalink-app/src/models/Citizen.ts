import mongoose, { Document, Schema } from 'mongoose';

export interface ICitizen extends Document {
  _id: string;
  name: string;
  email: string;
  phone: string;
  address?: string;
  city?: string;
  state?: string;
  pincode?: string;
  aadhaarNumber?: string; // Optional for future integration
  isVerified: boolean;
  complaintsCount: number;
  lastComplaintDate?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const CitizenSchema = new Schema<ICitizen>({
  name: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100
  },
  email: {
    type: String,
    required: true,
    lowercase: true,
    trim: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
  },
  phone: {
    type: String,
    required: true,
    match: [/^[+]?[1-9][\d]{9,15}$/, 'Please enter a valid phone number']
  },
  address: {
    type: String,
    trim: true,
    maxlength: 200
  },
  city: {
    type: String,
    trim: true,
    maxlength: 50,
    default: 'Patna'
  },
  state: {
    type: String,
    trim: true,
    maxlength: 50,
    default: 'Bihar'
  },
  pincode: {
    type: String,
    match: [/^[1-9][0-9]{5}$/, 'Please enter a valid pincode']
  },
  aadhaarNumber: {
    type: String,
    match: [/^[2-9]{1}[0-9]{3}[0-9]{4}[0-9]{4}$/, 'Please enter a valid Aadhaar number'],
    sparse: true // Allows multiple null values
  },
  isVerified: {
    type: Boolean,
    default: false
  },
  complaintsCount: {
    type: Number,
    default: 0
  },
  lastComplaintDate: {
    type: Date
  }
}, {
  timestamps: true,
  toJSON: {
    transform: function(doc, ret) {
      delete ret.aadhaarNumber; // Don't expose Aadhaar in JSON
      return ret;
    }
  }
});

// Indexes
CitizenSchema.index({ email: 1 });
CitizenSchema.index({ phone: 1 });
CitizenSchema.index({ city: 1, state: 1 });

// Method to increment complaint count
CitizenSchema.methods.incrementComplaintCount = function() {
  this.complaintsCount += 1;
  this.lastComplaintDate = new Date();
  return this.save();
};

const Citizen = mongoose.models.Citizen || mongoose.model<ICitizen>('Citizen', CitizenSchema);

export default Citizen; 
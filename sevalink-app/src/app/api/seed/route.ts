import { NextResponse } from 'next/server';
import connectToDatabase from '@/lib/mongodb';
import Department from '@/models/Department';
import User from '@/models/User';
import Citizen from '@/models/Citizen';

// GET method for browser access
export async function GET() {
  return seedDatabase();
}

// POST method for API calls
export async function POST() {
  return seedDatabase();
}

async function seedDatabase() {
  try {
    await connectToDatabase();

    // Clear existing data
    await Department.deleteMany({});
    await User.deleteMany({});
    await Citizen.deleteMany({});

    console.log('🧹 Cleared existing data');

    // Sample departments
    const departments = [
      {
        name: 'Bihar State Electricity Board',
        shortName: 'BSEB',
        category: 'utilities',
        location: ['patna', 'bihar', 'all'],
        email: 'complaints@bseb.bihar.gov.in',
        phone: '+91-612-2234567',
        responseTime: 24,
        isActive: true,
        description: 'Handles electricity related complaints including power outages, billing issues, and new connections.'
      },
      {
        name: 'Patna Municipal Corporation',
        shortName: 'PMC',
        category: 'municipal',
        location: ['patna', 'bihar', 'all'],
        email: 'complaints@pmc.bihar.gov.in',
        phone: '+91-612-2234568',
        responseTime: 18,
        isActive: true,
        description: 'Manages city services including sanitation, roads, water supply, and civic amenities.'
      },
      {
        name: 'Indian Railways - Patna Division',
        shortName: 'Railways',
        category: 'transportation',
        location: ['patna', 'bihar', 'all'],
        email: 'complaints@er.railnet.gov.in',
        phone: '+91-612-2234569',
        responseTime: 48,
        isActive: true,
        description: 'Railway services, booking issues, train delays, and station facilities.'
      },
      {
        name: 'Bihar Police',
        shortName: 'Police',
        category: 'police',
        location: ['patna', 'bihar', 'all'],
        email: 'complaints@biharpolice.gov.in',
        phone: '+91-612-2234570',
        responseTime: 12,
        isActive: true,
        description: 'Law and order, safety, security, crime reporting, and traffic management.'
      },
      {
        name: 'Public Health Department',
        shortName: 'PHD',
        category: 'health',
        location: ['patna', 'bihar', 'all'],
        email: 'complaints@health.bihar.gov.in',
        phone: '+91-612-2234571',
        responseTime: 36,
        isActive: true,
        description: 'Healthcare services, hospital facilities, sanitation, and public health issues.'
      },
      {
        name: 'Education Department',
        shortName: 'Education',
        category: 'education',
        location: ['patna', 'bihar', 'all'],
        email: 'complaints@education.bihar.gov.in',
        phone: '+91-612-2234572',
        responseTime: 42,
        isActive: true,
        description: 'Schools, colleges, scholarships, and educational infrastructure.'
      },
      {
        name: 'Roads & Transport Department',
        shortName: 'RTO',
        category: 'transportation',
        location: ['patna', 'bihar', 'all'],
        email: 'complaints@transport.bihar.gov.in',
        phone: '+91-612-2234573',
        responseTime: 36,
        isActive: true,
        description: 'Road maintenance, vehicle registration, driving licenses, and public transport.'
      },
      {
        name: 'Water Supply Department',
        shortName: 'Water',
        category: 'utilities',
        location: ['patna', 'bihar', 'all'],
        email: 'complaints@water.bihar.gov.in',
        phone: '+91-612-2234574',
        responseTime: 24,
        isActive: true,
        description: 'Water supply, quality, leakage issues, and new connections.'
      }
    ];

    // Insert departments first
    const insertedDepartments = await Department.insertMany(departments);
    console.log('✅ Departments created:', insertedDepartments.length);

    // Sample admin users with authentication
    const users = [
      {
        name: 'Super Admin',
        email: 'superadmin@sevalink.gov.in',
        password: 'SuperAdmin@123',
        role: 'super_admin',
        employeeId: 'SA001',
        designation: 'System Administrator',
        department: null,
        isActive: true
      },
      {
        name: 'State Admin',
        email: 'admin@sevalink.gov.in',
        password: 'Admin@123',
        role: 'admin',
        employeeId: 'ADM001',
        designation: 'State Administrator',
        department: null,
        isActive: true
      },
      {
        name: 'BSEB Officer',
        email: 'officer@bseb.bihar.gov.in',
        password: 'BSEB@123',
        role: 'department_admin',
        employeeId: 'BSEB001',
        designation: 'Assistant Engineer',
        department: insertedDepartments[0]._id, // BSEB department
        isActive: true
      },
      {
        name: 'PMC Officer',
        email: 'officer@pmc.bihar.gov.in',
        password: 'PMC@1234',
        role: 'department_admin',
        employeeId: 'PMC001',
        designation: 'Municipal Officer',
        department: insertedDepartments[1]._id, // PMC department
        isActive: true
      },
      {
        name: 'Police Officer',
        email: 'officer@biharpolice.gov.in',
        password: 'Police@123',
        role: 'department_admin',
        employeeId: 'POL001',
        designation: 'Inspector',
        department: insertedDepartments[3]._id, // Police department
        isActive: true
      }
    ];

    // Insert users one by one to ensure proper password hashing
    const insertedUsers = [];
    for (const userData of users) {
      try {
        const user = new User(userData);
        const savedUser = await user.save();
        insertedUsers.push(savedUser);
        console.log(`✅ User created: ${userData.name} (${userData.email})`);
      } catch (error) {
        console.error(`❌ Failed to create user ${userData.name}:`, error);
      }
    }

    // Sample dummy citizens
    const citizens = [
      {
        name: 'Rahul Kumar',
        email: 'rahul.kumar@gmail.com',
        phone: '+91-9876543210',
        address: 'Gandhi Maidan, Patna',
        city: 'Patna',
        state: 'Bihar',
        pincode: '800001',
        complaintsCount: 2
      },
      {
        name: 'Priya Sharma',
        email: 'priya.sharma@yahoo.com',
        phone: '+91-9876543211',
        address: 'Boring Road, Patna',
        city: 'Patna',
        state: 'Bihar',
        pincode: '800013',
        complaintsCount: 1
      },
      {
        name: 'Amit Singh',
        email: 'amit.singh@hotmail.com',
        phone: '+91-9876543212',
        address: 'Kankarbagh, Patna',
        city: 'Patna',
        state: 'Bihar',
        pincode: '800020',
        complaintsCount: 3
      },
      {
        name: 'Sunita Devi',
        email: 'sunita.devi@gmail.com',
        phone: '+91-9876543213',
        address: 'Rajendra Nagar, Patna',
        city: 'Patna',
        state: 'Bihar',
        pincode: '800016',
        complaintsCount: 1
      },
      {
        name: 'Vikash Gupta',
        email: 'vikash.gupta@gmail.com',
        phone: '+91-9876543214',
        address: 'Patliputra, Patna',
        city: 'Patna',
        state: 'Bihar',
        pincode: '800013',
        complaintsCount: 0
      }
    ];

    // Insert citizens
    const insertedCitizens = await Citizen.insertMany(citizens);
    console.log('✅ Citizens created:', insertedCitizens.length);

    return NextResponse.json({
      success: true,
      message: 'Database seeded successfully',
      data: {
        departments: insertedDepartments.length,
        users: insertedUsers.length,
        citizens: insertedCitizens.length,
        adminCredentials: {
          superAdmin: 'superadmin@sevalink.gov.in / SuperAdmin@123',
          stateAdmin: 'admin@sevalink.gov.in / Admin@123',
          bsebOfficer: 'officer@bseb.bihar.gov.in / BSEB@123',
          pmcOfficer: 'officer@pmc.bihar.gov.in / PMC@1234',
          policeOfficer: 'officer@biharpolice.gov.in / Police@123'
        }
      }
    });

  } catch (error) {
    console.error('❌ Seeding error:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to seed database',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
} 
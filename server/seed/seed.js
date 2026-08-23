/**
 * DGC Chakshu - Seed Script
 * 
 * This script populates the database with DEMO/DEVELOPMENT data.
 * IMPORTANT: All data is marked as demo data and must be replaced
 * with verified campus information before production use.
 */

require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../src/config/database');

// Import models
const Block = require('../src/models/Block');
const Floor = require('../src/models/Floor');
const Room = require('../src/models/Room');
const Department = require('../src/models/Department');
const Faculty = require('../src/models/Faculty');
const Facility = require('../src/models/Facility');

// Demo data disclaimer
console.log(`
╔════════════════════════════════════════════════════╗
║                                                    ║
║   ⚠️  DEMO DATA WARNING                           ║
║                                                    ║
║   This script creates DEMO/DEVELOPMENT data.      ║
║   All data must be replaced with verified         ║
║   campus information before production use.       ║
║                                                    ║
╚════════════════════════════════════════════════════╝
`);

const seedDatabase = async () => {
  try {
    await connectDB();
    
    // Clear existing data
    console.log('Clearing existing demo data...');
    await Block.deleteMany({});
    await Floor.deleteMany({});
    await Room.deleteMany({});
    await Department.deleteMany({});
    await Faculty.deleteMany({});
    await Facility.deleteMany({});
    
    // Create Blocks - DEMO DATA
    console.log('Creating blocks (DEMO DATA)...');
    const blocks = await Block.create([
      {
        name: 'Block A',
        description: 'DEMO DATA - Main academic block with classrooms and labs',
        location: { latitude: 28.4595, longitude: 77.0266 },
        totalFloors: 3,
        verificationStatus: 'PENDING',
        source: 'DEMO DATA — REPLACE WITH VERIFIED CAMPUS DATA',
      },
      {
        name: 'Block B',
        description: 'DEMO DATA - Administrative block and faculty offices',
        location: { latitude: 28.4598, longitude: 77.0270 },
        totalFloors: 2,
        verificationStatus: 'PENDING',
        source: 'DEMO DATA — REPLACE WITH VERIFIED CAMPUS DATA',
      },
      {
        name: 'Block C',
        description: 'DEMO DATA - Laboratory and workshop block',
        location: { latitude: 28.4592, longitude: 77.0262 },
        totalFloors: 2,
        verificationStatus: 'PENDING',
        source: 'DEMO DATA — REPLACE WITH VERIFIED CAMPUS DATA',
      },
    ]);
    
    // Create Floors - DEMO DATA
    console.log('Creating floors (DEMO DATA)...');
    const floors = await Floor.create([
      { block: blocks[0]._id, floorNumber: 'Ground Floor', totalRooms: 10, verificationStatus: 'PENDING' },
      { block: blocks[0]._id, floorNumber: '1st Floor', totalRooms: 10, verificationStatus: 'PENDING' },
      { block: blocks[0]._id, floorNumber: '2nd Floor', totalRooms: 8, verificationStatus: 'PENDING' },
      { block: blocks[1]._id, floorNumber: 'Ground Floor', totalRooms: 8, verificationStatus: 'PENDING' },
      { block: blocks[1]._id, floorNumber: '1st Floor', totalRooms: 6, verificationStatus: 'PENDING' },
      { block: blocks[2]._id, floorNumber: 'Ground Floor', totalRooms: 6, verificationStatus: 'PENDING' },
      { block: blocks[2]._id, floorNumber: '1st Floor', totalRooms: 6, verificationStatus: 'PENDING' },
    ]);
    
    // Create Departments - DEMO DATA
    console.log('Creating departments (DEMO DATA)...');
    const departments = await Department.create([
      {
        name: 'Computer Science',
        code: 'CS',
        description: 'DEMO DATA - Department of Computer Science and Applications',
        block: blocks[0]._id,
        floor: floors[2]._id,
        establishedYear: 2010,
        verificationStatus: 'PENDING',
        source: 'DEMO DATA — REPLACE WITH VERIFIED CAMPUS DATA',
      },
      {
        name: 'Mathematics',
        code: 'MATH',
        description: 'DEMO DATA - Department of Mathematics',
        block: blocks[0]._id,
        floor: floors[1]._id,
        establishedYear: 2008,
        verificationStatus: 'PENDING',
        source: 'DEMO DATA — REPLACE WITH VERIFIED CAMPUS DATA',
      },
      {
        name: 'Physics',
        code: 'PHY',
        description: 'DEMO DATA - Department of Physics',
        block: blocks[2]._id,
        floor: floors[4]._id,
        establishedYear: 2008,
        verificationStatus: 'PENDING',
        source: 'DEMO DATA — REPLACE WITH VERIFIED CAMPUS DATA',
      },
    ]);
    
    // Create Rooms - DEMO DATA
    console.log('Creating rooms (DEMO DATA)...');
    const rooms = await Room.create([
      {
        name: 'Computer Lab 1',
        roomNumber: '204',
        block: blocks[0]._id,
        floor: floors[2]._id,
        type: 'laboratory',
        department: departments[0]._id,
        description: 'DEMO DATA - Advanced computer laboratory with 40 systems',
        capacity: 40,
        verificationStatus: 'PENDING',
        source: 'DEMO DATA — REPLACE WITH VERIFIED CAMPUS DATA',
      },
      {
        name: 'Computer Lab 2',
        roomNumber: '205',
        block: blocks[0]._id,
        floor: floors[2]._id,
        type: 'laboratory',
        department: departments[0]._id,
        description: 'DEMO DATA - Basic computer laboratory with 30 systems',
        capacity: 30,
        verificationStatus: 'PENDING',
        source: 'DEMO DATA — REPLACE WITH VERIFIED CAMPUS DATA',
      },
      {
        name: 'Classroom 101',
        roomNumber: '101',
        block: blocks[0]._id,
        floor: floors[1]._id,
        type: 'classroom',
        department: departments[1]._id,
        description: 'DEMO DATA - General purpose classroom',
        capacity: 60,
        verificationStatus: 'PENDING',
        source: 'DEMO DATA — REPLACE WITH VERIFIED CAMPUS DATA',
      },
      {
        name: 'Physics Lab',
        roomNumber: '101',
        block: blocks[2]._id,
        floor: floors[4]._id,
        type: 'laboratory',
        department: departments[2]._id,
        description: 'DEMO DATA - Physics experimentation laboratory',
        capacity: 30,
        verificationStatus: 'PENDING',
        source: 'DEMO DATA — REPLACE WITH VERIFIED CAMPUS DATA',
      },
      {
        name: 'Principal Office',
        roomNumber: '101',
        block: blocks[1]._id,
        floor: floors[3]._id,
        type: 'office',
        description: 'DEMO DATA - Principal\'s office',
        verificationStatus: 'PENDING',
        source: 'DEMO DATA — REPLACE WITH VERIFIED CAMPUS DATA',
      },
    ]);
    
    // Create Faculty - DEMO DATA
    console.log('Creating faculty (DEMO DATA)...');
    const faculty = await Faculty.create([
      {
        name: 'Dr. Rajesh Kumar',
        designation: 'Professor & Head',
        department: departments[0]._id,
        qualification: 'Ph.D. (Computer Science)',
        experience: '15 years',
        officeRoom: rooms[0]._id,
        email: 'rajesh.kumar@dgc.ac.in',
        verificationStatus: 'PENDING',
        source: 'DEMO DATA — REPLACE WITH VERIFIED CAMPUS DATA',
      },
      {
        name: 'Dr. Priya Sharma',
        designation: 'Associate Professor',
        department: departments[0]._id,
        qualification: 'Ph.D. (Mathematics)',
        experience: '10 years',
        officeRoom: rooms[0]._id,
        email: 'priya.sharma@dgc.ac.in',
        verificationStatus: 'PENDING',
        source: 'DEMO DATA — REPLACE WITH VERIFIED CAMPUS DATA',
      },
      {
        name: 'Prof. Amit Singh',
        designation: 'Assistant Professor',
        department: departments[1]._id,
        qualification: 'M.Sc. Mathematics',
        experience: '5 years',
        officeRoom: rooms[2]._id,
        email: 'amit.singh@dgc.ac.in',
        verificationStatus: 'PENDING',
        source: 'DEMO DATA — REPLACE WITH VERIFIED CAMPUS DATA',
      },
    ]);
    
    // Create Facilities - DEMO DATA
    console.log('Creating facilities (DEMO DATA)...');
    const facilities = await Facility.create([
      {
        name: 'Central Library',
        type: 'library',
        description: 'DEMO DATA - Main college library with reading rooms',
        block: blocks[0]._id,
        floor: floors[0]._id,
        operatingHours: {
          opening: '9:00 AM',
          closing: '5:00 PM',
          days: 'Monday to Saturday',
        },
        capacity: 100,
        verificationStatus: 'PENDING',
        source: 'DEMO DATA — REPLACE WITH VERIFIED CAMPUS DATA',
      },
      {
        name: 'Seminar Hall',
        type: 'seminar_hall',
        description: 'DEMO DATA - Large seminar hall for events and lectures',
        block: blocks[1]._id,
        floor: floors[3]._id,
        capacity: 200,
        verificationStatus: 'PENDING',
        source: 'DEMO DATA — REPLACE WITH VERIFIED CAMPUS DATA',
      },
      {
        name: 'Cafeteria',
        type: 'cafeteria',
        description: 'DEMO DATA - College cafeteria and food court',
        block: blocks[0]._id,
        floor: floors[0]._id,
        operatingHours: {
          opening: '8:00 AM',
          closing: '4:00 PM',
          days: 'Monday to Saturday',
        },
        verificationStatus: 'PENDING',
        source: 'DEMO DATA — REPLACE WITH VERIFIED CAMPUS DATA',
      },
    ]);
    
    console.log(`
╔════════════════════════════════════════════════════╗
║                                                    ║
║   ✓ Seed completed successfully!                  ║
║                                                    ║
║   Created:                                        ║
║   - ${blocks.length} Blocks                          ║
║   - ${floors.length} Floors                          ║
║   - ${departments.length} Departments                ║
║   - ${rooms.length} Rooms                            ║
║   - ${faculty.length} Faculty Members               ║
║   - ${facilities.length} Facilities                  ║
║                                                    ║
║   ⚠️  Remember: Replace demo data with            ║
║   verified campus information!                    ║
║                                                    ║
╚════════════════════════════════════════════════════╝
    `);
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();

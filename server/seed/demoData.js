/**
 * DGC Chakshu - Seed Data
 * 
 * IMPORTANT: This is DEMO/DEVELOPMENT DATA only.
 * All data below must be replaced with verified campus information
 * before production deployment.
 * 
 * College Location (from Google Maps):
 * Latitude: 28.4686904
 * Longitude: 77.0249493
 * Address: Dronacharya Government College, Gurugram
 */

const seedData = {
  // ===== BLOCKS =====
  blocks: [
    {
      name: 'Block A',
      slug: 'block-a',
      description: 'Main academic block containing Computer Science and MCA departments',
      type: 'academic',
      totalFloors: 3,
      latitude: 28.4688,
      longitude: 77.0250,
      status: 'active',
      verificationStatus: 'demo',
      source: 'DEMO DATA - REPLACE WITH VERIFIED CAMPUS DATA'
    },
    {
      name: 'Block B',
      slug: 'block-b',
      description: 'Science laboratories and BCA department',
      type: 'academic',
      totalFloors: 2,
      latitude: 28.4690,
      longitude: 77.0252,
      status: 'active',
      verificationStatus: 'demo',
      source: 'DEMO DATA - REPLACE WITH VERIFIED CAMPUS DATA'
    },
    {
      name: 'Block C',
      slug: 'block-c',
      description: 'Administrative offices including Principal and Vice Principal offices',
      type: 'administrative',
      totalFloors: 2,
      latitude: 28.4685,
      longitude: 77.0248,
      status: 'active',
      verificationStatus: 'demo',
      source: 'DEMO DATA - REPLACE WITH VERIFIED CAMPUS DATA'
    },
    {
      name: 'Library Block',
      slug: 'library-block',
      description: 'Central library with reading rooms and digital resources',
      type: 'facility',
      totalFloors: 2,
      latitude: 28.4683,
      longitude: 77.0251,
      status: 'active',
      verificationStatus: 'demo',
      source: 'DEMO DATA - REPLACE WITH VERIFIED CAMPUS DATA'
    }
  ],

  // ===== FLOORS =====
  floors: [
    // Block A Floors
    { block: 'block-a', floorNumber: 1, floorName: 'Ground Floor', slug: 'block-a-ground' },
    { block: 'block-a', floorNumber: 2, floorName: 'First Floor', slug: 'block-a-first' },
    { block: 'block-a', floorNumber: 3, floorName: 'Second Floor', slug: 'block-a-second' },
    
    // Block B Floors
    { block: 'block-b', floorNumber: 1, floorName: 'Ground Floor', slug: 'block-b-ground' },
    { block: 'block-b', floorNumber: 2, floorName: 'First Floor', slug: 'block-b-first' },
    
    // Block C Floors
    { block: 'block-c', floorNumber: 1, floorName: 'Ground Floor', slug: 'block-c-ground' },
    { block: 'block-c', floorNumber: 2, floorName: 'First Floor', slug: 'block-c-first' },
    
    // Library Block Floors
    { block: 'library-block', floorNumber: 1, floorName: 'Ground Floor', slug: 'library-ground' },
    { block: 'library-block', floorNumber: 2, floorName: 'First Floor', slug: 'library-first' }
  ],

  // ===== ROOMS / LOCATIONS =====
  locations: [
    // Block A - Ground Floor
    {
      name: 'Computer Lab 1',
      slug: 'computer-lab-1',
      type: 'laboratory',
      block: 'block-a',
      floor: 'block-a-ground',
      roomNumber: '101',
      department: 'computer-science',
      description: 'Primary computer laboratory with 40 systems for practical sessions',
      capacity: 40,
      latitude: 28.4688,
      longitude: 77.0250,
      status: 'active',
      verificationStatus: 'demo',
      source: 'DEMO DATA - REPLACE WITH VERIFIED CAMPUS DATA'
    },
    {
      name: 'Computer Lab 2',
      slug: 'computer-lab-2',
      type: 'laboratory',
      block: 'block-a',
      floor: 'block-a-ground',
      roomNumber: '102',
      department: 'computer-science',
      description: 'Advanced computer laboratory with high-end workstations',
      capacity: 30,
      latitude: 28.4688,
      longitude: 77.0251,
      status: 'active',
      verificationStatus: 'demo',
      source: 'DEMO DATA - REPLACE WITH VERIFIED CAMPUS DATA'
    },
    {
      name: 'Multimedia Lab',
      slug: 'multimedia-lab',
      type: 'laboratory',
      block: 'block-a',
      floor: 'block-a-ground',
      roomNumber: '103',
      department: 'computer-science',
      description: 'Lab equipped with multimedia tools and audio-visual equipment',
      capacity: 25,
      latitude: 28.4689,
      longitude: 77.0250,
      status: 'active',
      verificationStatus: 'demo',
      source: 'DEMO DATA - REPLACE WITH VERIFIED CAMPUS DATA'
    },

    // Block A - First Floor
    {
      name: 'MCA Classroom 1',
      slug: 'mca-classroom-1',
      type: 'classroom',
      block: 'block-a',
      floor: 'block-a-first',
      roomNumber: '201',
      department: 'mca',
      description: 'Standard classroom for MCA lectures',
      capacity: 60,
      latitude: 28.4688,
      longitude: 77.0250,
      status: 'active',
      verificationStatus: 'demo',
      source: 'DEMO DATA - REPLACE WITH VERIFIED CAMPUS DATA'
    },
    {
      name: 'MCA Classroom 2',
      slug: 'mca-classroom-2',
      type: 'classroom',
      block: 'block-a',
      floor: 'block-a-first',
      roomNumber: '202',
      department: 'mca',
      description: 'Standard classroom for MCA lectures',
      capacity: 60,
      latitude: 28.4688,
      longitude: 77.0251,
      status: 'active',
      verificationStatus: 'demo',
      source: 'DEMO DATA - REPLACE WITH VERIFIED CAMPUS DATA'
    },
    {
      name: 'Faculty Room - CS',
      slug: 'faculty-room-cs',
      type: 'office',
      block: 'block-a',
      floor: 'block-a-first',
      roomNumber: '203',
      department: 'computer-science',
      description: 'Common faculty room for Computer Science department',
      capacity: 10,
      latitude: 28.4689,
      longitude: 77.0250,
      status: 'active',
      verificationStatus: 'demo',
      source: 'DEMO DATA - REPLACE WITH VERIFIED CAMPUS DATA'
    },

    // Block A - Second Floor
    {
      name: 'Seminar Hall',
      slug: 'seminar-hall',
      type: 'seminar-hall',
      block: 'block-a',
      floor: 'block-a-second',
      roomNumber: '301',
      department: 'computer-science',
      description: 'Large seminar hall for events, workshops and guest lectures',
      capacity: 150,
      latitude: 28.4688,
      longitude: 77.0250,
      status: 'active',
      verificationStatus: 'demo',
      source: 'DEMO DATA - REPLACE WITH VERIFIED CAMPUS DATA'
    },
    {
      name: 'Project Lab',
      slug: 'project-lab',
      type: 'laboratory',
      block: 'block-a',
      floor: 'block-a-second',
      roomNumber: '302',
      department: 'mca',
      description: 'Dedicated lab for final year projects and research work',
      capacity: 20,
      latitude: 28.4688,
      longitude: 77.0251,
      status: 'active',
      verificationStatus: 'demo',
      source: 'DEMO DATA - REPLACE WITH VERIFIED CAMPUS DATA'
    },

    // Block B - Ground Floor
    {
      name: 'Physics Lab',
      slug: 'physics-lab',
      type: 'laboratory',
      block: 'block-b',
      floor: 'block-b-ground',
      roomNumber: '101',
      department: 'science',
      description: 'Physics laboratory for undergraduate practicals',
      capacity: 30,
      latitude: 28.4690,
      longitude: 77.0252,
      status: 'active',
      verificationStatus: 'demo',
      source: 'DEMO DATA - REPLACE WITH VERIFIED CAMPUS DATA'
    },
    {
      name: 'Chemistry Lab',
      slug: 'chemistry-lab',
      type: 'laboratory',
      block: 'block-b',
      floor: 'block-b-ground',
      roomNumber: '102',
      department: 'science',
      description: 'Chemistry laboratory with modern equipment',
      capacity: 30,
      latitude: 28.4690,
      longitude: 77.0253,
      status: 'active',
      verificationStatus: 'demo',
      source: 'DEMO DATA - REPLACE WITH VERIFIED CAMPUS DATA'
    },
    {
      name: 'BCA Classroom 1',
      slug: 'bca-classroom-1',
      type: 'classroom',
      block: 'block-b',
      floor: 'block-b-ground',
      roomNumber: '103',
      department: 'bca',
      description: 'Primary classroom for BCA courses',
      capacity: 50,
      latitude: 28.4691,
      longitude: 77.0252,
      status: 'active',
      verificationStatus: 'demo',
      source: 'DEMO DATA - REPLACE WITH VERIFIED CAMPUS DATA'
    },

    // Block B - First Floor
    {
      name: 'BCA Classroom 2',
      slug: 'bca-classroom-2',
      type: 'classroom',
      block: 'block-b',
      floor: 'block-b-first',
      roomNumber: '201',
      department: 'bca',
      description: 'Secondary classroom for BCA courses',
      capacity: 50,
      latitude: 28.4690,
      longitude: 77.0252,
      status: 'active',
      verificationStatus: 'demo',
      source: 'DEMO DATA - REPLACE WITH VERIFIED CAMPUS DATA'
    },
    {
      name: 'Mathematics Lab',
      slug: 'mathematics-lab',
      type: 'laboratory',
      block: 'block-b',
      floor: 'block-b-first',
      roomNumber: '202',
      department: 'science',
      description: 'Laboratory for mathematics practicals and computational work',
      capacity: 25,
      latitude: 28.4690,
      longitude: 77.0253,
      status: 'active',
      verificationStatus: 'demo',
      source: 'DEMO DATA - REPLACE WITH VERIFIED CAMPUS DATA'
    },

    // Block C - Ground Floor
    {
      name: 'Principal Office',
      slug: 'principal-office',
      type: 'office',
      block: 'block-c',
      floor: 'block-c-ground',
      roomNumber: '101',
      department: 'administration',
      description: 'Office of the Principal',
      capacity: 5,
      latitude: 28.4685,
      longitude: 77.0248,
      status: 'active',
      verificationStatus: 'demo',
      source: 'DEMO DATA - REPLACE WITH VERIFIED CAMPUS DATA'
    },
    {
      name: 'Vice Principal Office',
      slug: 'vice-principal-office',
      type: 'office',
      block: 'block-c',
      floor: 'block-c-ground',
      roomNumber: '102',
      department: 'administration',
      description: 'Office of the Vice Principal',
      capacity: 5,
      latitude: 28.4685,
      longitude: 77.0249,
      status: 'active',
      verificationStatus: 'demo',
      source: 'DEMO DATA - REPLACE WITH VERIFIED CAMPUS DATA'
    },
    {
      name: 'Administration Office',
      slug: 'administration-office',
      type: 'office',
      block: 'block-c',
      floor: 'block-c-ground',
      roomNumber: '103',
      department: 'administration',
      description: 'Main administrative office for student services',
      capacity: 10,
      latitude: 28.4686,
      longitude: 77.0248,
      status: 'active',
      verificationStatus: 'demo',
      source: 'DEMO DATA - REPLACE WITH VERIFIED CAMPUS DATA'
    },

    // Block C - First Floor
    {
      name: 'Conference Room',
      slug: 'conference-room',
      type: 'office',
      block: 'block-c',
      floor: 'block-c-first',
      roomNumber: '201',
      department: 'administration',
      description: 'Conference room for meetings and official gatherings',
      capacity: 20,
      latitude: 28.4685,
      longitude: 77.0248,
      status: 'active',
      verificationStatus: 'demo',
      source: 'DEMO DATA - REPLACE WITH VERIFIED CAMPUS DATA'
    },
    {
      name: 'Staff Room',
      slug: 'staff-room',
      type: 'office',
      block: 'block-c',
      floor: 'block-c-first',
      roomNumber: '202',
      department: 'administration',
      description: 'Common staff room for faculty members',
      capacity: 30,
      latitude: 28.4685,
      longitude: 77.0249,
      status: 'active',
      verificationStatus: 'demo',
      source: 'DEMO DATA - REPLACE WITH VERIFIED CAMPUS DATA'
    },

    // Library Block - Ground Floor
    {
      name: 'Library Reading Room',
      slug: 'library-reading-room',
      type: 'library',
      block: 'library-block',
      floor: 'library-ground',
      roomNumber: '101',
      department: 'library',
      description: 'Main reading room with seating for 100 students',
      capacity: 100,
      latitude: 28.4683,
      longitude: 77.0251,
      status: 'active',
      verificationStatus: 'demo',
      source: 'DEMO DATA - REPLACE WITH VERIFIED CAMPUS DATA'
    },
    {
      name: 'Book Issue Counter',
      slug: 'book-issue-counter',
      type: 'office',
      block: 'library-block',
      floor: 'library-ground',
      roomNumber: '102',
      department: 'library',
      description: 'Counter for book issuance and returns',
      capacity: 5,
      latitude: 28.4683,
      longitude: 77.0252,
      status: 'active',
      verificationStatus: 'demo',
      source: 'DEMO DATA - REPLACE WITH VERIFIED CAMPUS DATA'
    },

    // Library Block - First Floor
    {
      name: 'Digital Library',
      slug: 'digital-library',
      type: 'library',
      block: 'library-block',
      floor: 'library-first',
      roomNumber: '201',
      department: 'library',
      description: 'Digital resource center with computers and e-resources',
      capacity: 30,
      latitude: 28.4683,
      longitude: 77.0251,
      status: 'active',
      verificationStatus: 'demo',
      source: 'DEMO DATA - REPLACE WITH VERIFIED CAMPUS DATA'
    },
    {
      name: 'Periodicals Section',
      slug: 'periodicals-section',
      type: 'library',
      block: 'library-block',
      floor: 'library-first',
      roomNumber: '202',
      department: 'library',
      description: 'Section for journals, magazines and newspapers',
      capacity: 20,
      latitude: 28.4683,
      longitude: 77.0252,
      status: 'active',
      verificationStatus: 'demo',
      source: 'DEMO DATA - REPLACE WITH VERIFIED CAMPUS DATA'
    }
  ],

  // ===== DEPARTMENTS =====
  departments: [
    {
      name: 'Computer Science',
      slug: 'computer-science',
      code: 'CS',
      description: 'Department of Computer Science offering undergraduate and postgraduate programs',
      block: 'block-a',
      floor: 'block-a-first',
      email: 'cs@dgc.ac.in',
      phone: '0124-XXXXXXX',
      headOfDepartment: 'Dr. [Name TBD]',
      establishedYear: null,
      status: 'active',
      verificationStatus: 'demo',
      source: 'DEMO DATA - REPLACE WITH VERIFIED CAMPUS DATA'
    },
    {
      name: 'MCA',
      slug: 'mca',
      code: 'MCA',
      description: 'Master of Computer Applications department',
      block: 'block-a',
      floor: 'block-a-first',
      email: 'mca@dgc.ac.in',
      phone: '0124-XXXXXXX',
      headOfDepartment: 'Dr. [Name TBD]',
      establishedYear: null,
      status: 'active',
      verificationStatus: 'demo',
      source: 'DEMO DATA - REPLACE WITH VERIFIED CAMPUS DATA'
    },
    {
      name: 'BCA',
      slug: 'bca',
      code: 'BCA',
      description: 'Bachelor of Computer Applications department',
      block: 'block-b',
      floor: 'block-b-ground',
      email: 'bca@dgc.ac.in',
      phone: '0124-XXXXXXX',
      headOfDepartment: 'Dr. [Name TBD]',
      establishedYear: null,
      status: 'active',
      verificationStatus: 'demo',
      source: 'DEMO DATA - REPLACE WITH VERIFIED CAMPUS DATA'
    },
    {
      name: 'Science',
      slug: 'science',
      code: 'SCI',
      description: 'Department of Sciences including Physics, Chemistry and Mathematics',
      block: 'block-b',
      floor: 'block-b-ground',
      email: 'science@dgc.ac.in',
      phone: '0124-XXXXXXX',
      headOfDepartment: 'Dr. [Name TBD]',
      establishedYear: null,
      status: 'active',
      verificationStatus: 'demo',
      source: 'DEMO DATA - REPLACE WITH VERIFIED CAMPUS DATA'
    },
    {
      name: 'Administration',
      slug: 'administration',
      code: 'ADMIN',
      description: 'Administrative office managing college operations',
      block: 'block-c',
      floor: 'block-c-ground',
      email: 'admin@dgc.ac.in',
      phone: '0124-XXXXXXX',
      headOfDepartment: 'Principal',
      establishedYear: null,
      status: 'active',
      verificationStatus: 'demo',
      source: 'DEMO DATA - REPLACE WITH VERIFIED CAMPUS DATA'
    },
    {
      name: 'Library',
      slug: 'library',
      code: 'LIB',
      description: 'Central library providing resources for all departments',
      block: 'library-block',
      floor: 'library-ground',
      email: 'library@dgc.ac.in',
      phone: '0124-XXXXXXX',
      headOfDepartment: 'Librarian',
      establishedYear: null,
      status: 'active',
      verificationStatus: 'demo',
      source: 'DEMO DATA - REPLACE WITH VERIFIED CAMPUS DATA'
    }
  ],

  // ===== FACULTY =====
  faculty: [
    {
      name: 'Dr. [FirstName] [LastName]',
      slug: 'dr-faculty-1',
      designation: 'Professor & Head',
      department: 'computer-science',
      office: 'block-a-first',
      roomNumber: '203',
      email: 'faculty1@dgc.ac.in',
      specialization: ['Artificial Intelligence', 'Machine Learning'],
      qualifications: ['Ph.D. in Computer Science'],
      experience: '15+ years',
      status: 'active',
      verificationStatus: 'demo',
      source: 'DEMO DATA - REPLACE WITH VERIFIED CAMPUS DATA'
    },
    {
      name: 'Dr. [FirstName] [LastName]',
      slug: 'dr-faculty-2',
      designation: 'Associate Professor',
      department: 'computer-science',
      office: 'block-a-first',
      roomNumber: '203',
      email: 'faculty2@dgc.ac.in',
      specialization: ['Data Structures', 'Algorithms'],
      qualifications: ['Ph.D. in Computer Science'],
      experience: '10+ years',
      status: 'active',
      verificationStatus: 'demo',
      source: 'DEMO DATA - REPLACE WITH VERIFIED CAMPUS DATA'
    },
    {
      name: 'Prof. [FirstName] [LastName]',
      slug: 'prof-faculty-1',
      designation: 'Assistant Professor',
      department: 'mca',
      office: 'block-a-first',
      roomNumber: '203',
      email: 'faculty3@dgc.ac.in',
      specialization: ['Database Systems', 'Web Technologies'],
      qualifications: ['M.Tech in Computer Science'],
      experience: '5+ years',
      status: 'active',
      verificationStatus: 'demo',
      source: 'DEMO DATA - REPLACE WITH VERIFIED CAMPUS DATA'
    },
    {
      name: 'Prof. [FirstName] [LastName]',
      slug: 'prof-faculty-2',
      designation: 'Assistant Professor',
      department: 'bca',
      office: 'block-b-ground',
      roomNumber: '103',
      email: 'faculty4@dgc.ac.in',
      specialization: ['Programming', 'Software Engineering'],
      qualifications: ['MCA'],
      experience: '4+ years',
      status: 'active',
      verificationStatus: 'demo',
      source: 'DEMO DATA - REPLACE WITH VERIFIED CAMPUS DATA'
    },
    {
      name: 'Dr. [FirstName] [LastName]',
      slug: 'dr-faculty-3',
      designation: 'Associate Professor',
      department: 'science',
      office: 'block-b-first',
      roomNumber: '202',
      email: 'faculty5@dgc.ac.in',
      specialization: ['Physics', 'Optics'],
      qualifications: ['Ph.D. in Physics'],
      experience: '12+ years',
      status: 'active',
      verificationStatus: 'demo',
      source: 'DEMO DATA - REPLACE WITH VERIFIED CAMPUS DATA'
    }
  ],

  // ===== FACILITIES =====
  facilities: [
    {
      name: 'Central Library',
      slug: 'central-library',
      type: 'library',
      category: 'academic',
      description: 'Main library with extensive collection of books, journals and digital resources',
      block: 'library-block',
      floor: 'library-ground',
      timings: '9:00 AM - 5:00 PM (Mon-Sat)',
      capacity: 150,
      amenities: ['Reading Rooms', 'Digital Resources', 'Periodicals', 'Book Bank'],
      latitude: 28.4683,
      longitude: 77.0251,
      status: 'active',
      verificationStatus: 'demo',
      source: 'DEMO DATA - REPLACE WITH VERIFIED CAMPUS DATA'
    },
    {
      name: 'Computer Center',
      slug: 'computer-center',
      type: 'laboratory',
      category: 'academic',
      description: 'Centralized computer facility with high-speed internet',
      block: 'block-a',
      floor: 'block-a-ground',
      timings: '9:00 AM - 5:00 PM (Mon-Sat)',
      capacity: 100,
      amenities: ['High-speed Internet', 'Printing Facility', 'Scanning'],
      latitude: 28.4688,
      longitude: 77.0250,
      status: 'active',
      verificationStatus: 'demo',
      source: 'DEMO DATA - REPLACE WITH VERIFIED CAMPUS DATA'
    },
    {
      name: 'Auditorium',
      slug: 'auditorium',
      type: 'seminar-hall',
      category: 'event',
      description: 'Large auditorium for college events, seminars and cultural programs',
      block: 'block-a',
      floor: 'block-a-second',
      timings: 'As per event schedule',
      capacity: 300,
      amenities: ['Audio System', 'Projector', 'Stage', 'AC'],
      latitude: 28.4688,
      longitude: 77.0250,
      status: 'active',
      verificationStatus: 'demo',
      source: 'DEMO DATA - REPLACE WITH VERIFIED CAMPUS DATA'
    },
    {
      name: 'Cafeteria',
      slug: 'cafeteria',
      type: 'cafeteria',
      category: 'amenity',
      description: 'College cafeteria providing refreshments and meals',
      block: 'block-b',
      floor: 'block-b-ground',
      timings: '8:00 AM - 4:00 PM (Mon-Sat)',
      capacity: 80,
      amenities: ['Seating Area', 'Food Counter', 'Water Cooler'],
      latitude: 28.4690,
      longitude: 77.0252,
      status: 'active',
      verificationStatus: 'demo',
      source: 'DEMO DATA - REPLACE WITH VERIFIED CAMPUS DATA'
    },
    {
      name: 'Sports Complex',
      slug: 'sports-complex',
      type: 'sports',
      category: 'recreation',
      description: 'Outdoor sports facility for various games and physical activities',
      block: 'outdoor',
      floor: null,
      timings: '6:00 AM - 6:00 PM (Daily)',
      capacity: 200,
      amenities: ['Cricket Ground', 'Football Field', 'Basketball Court', 'Volleyball Court'],
      latitude: 28.4680,
      longitude: 77.0255,
      status: 'active',
      verificationStatus: 'demo',
      source: 'DEMO DATA - REPLACE WITH VERIFIED CAMPUS DATA'
    },
    {
      name: 'Parking Area',
      slug: 'parking-area',
      type: 'parking',
      category: 'amenity',
      description: 'Designated parking area for students and staff',
      block: 'outdoor',
      floor: null,
      timings: '24/7',
      capacity: 100,
      amenities: ['Two-wheeler Parking', 'Four-wheeler Parking', 'Security'],
      latitude: 28.4682,
      longitude: 77.0247,
      status: 'active',
      verificationStatus: 'demo',
      source: 'DEMO DATA - REPLACE WITH VERIFIED CAMPUS DATA'
    },
    {
      name: 'Medical Room',
      slug: 'medical-room',
      type: 'medical',
      category: 'health',
      description: 'First aid and medical assistance room',
      block: 'block-c',
      floor: 'block-c-ground',
      timings: '9:00 AM - 5:00 PM (Mon-Sat)',
      capacity: 5,
      amenities: ['First Aid', 'Medical Staff', 'Emergency Contact'],
      latitude: 28.4685,
      longitude: 77.0248,
      status: 'active',
      verificationStatus: 'demo',
      source: 'DEMO DATA - REPLACE WITH VERIFIED CAMPUS DATA'
    }
  ]
};

module.exports = seedData;

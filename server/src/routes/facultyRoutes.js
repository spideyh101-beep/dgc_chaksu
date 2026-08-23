const express = require('express');
const router = express.Router();
const facultyController = require('../controllers/facultyController');

// GET /api/faculty - Get all faculty with pagination and filters
router.get('/', facultyController.getFaculty);

// GET /api/faculty/search?q=query - Search faculty
router.get('/search', facultyController.searchFaculty);

// GET /api/faculty/:id - Get faculty by ID
router.get('/:id', facultyController.getFacultyById);

module.exports = router;

const express = require('express');
const router = express.Router();
const departmentController = require('../controllers/departmentController');

// GET /api/departments - Get all departments
router.get('/', departmentController.getDepartments);

// GET /api/departments/:id - Get department by ID
router.get('/:id', departmentController.getDepartmentById);

// GET /api/departments/slug/:slug - Get department by slug
router.get('/slug/:slug', departmentController.getDepartmentBySlug);

module.exports = router;

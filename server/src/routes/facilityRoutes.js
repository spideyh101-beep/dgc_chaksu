const express = require('express');
const router = express.Router();
const facilityController = require('../controllers/facilityController');

// GET /api/facilities - Get all facilities with pagination and filters
router.get('/', facilityController.getFacilities);

// GET /api/facilities/:id - Get facility by ID
router.get('/:id', facilityController.getFacilityById);

// GET /api/facilities/slug/:slug - Get facility by slug
router.get('/slug/:slug', facilityController.getFacilityBySlug);

module.exports = router;

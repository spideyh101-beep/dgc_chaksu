const express = require('express');
const router = express.Router();
const locationController = require('../controllers/locationController');

// GET /api/locations - Get all locations with pagination and filters
router.get('/', locationController.getLocations);

// GET /api/locations/search?q=query - Search locations
router.get('/search', locationController.searchLocations);

// GET /api/locations/:id - Get location by ID
router.get('/:id', locationController.getLocationById);

module.exports = router;

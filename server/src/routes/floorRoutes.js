const express = require('express');
const router = express.Router();
const floorController = require('../controllers/floorController');

// GET /api/floors - Get all floors with optional block filter
router.get('/', floorController.getFloors);

// GET /api/floors/:id - Get floor by ID
router.get('/:id', floorController.getFloorById);

module.exports = router;

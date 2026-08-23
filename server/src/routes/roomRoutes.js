const express = require('express');
const router = express.Router();
const roomController = require('../controllers/roomController');

// GET /api/rooms - Get all rooms with pagination and filters
router.get('/', roomController.getRooms);

// GET /api/rooms/:id - Get room by ID
router.get('/:id', roomController.getRoomById);

module.exports = router;

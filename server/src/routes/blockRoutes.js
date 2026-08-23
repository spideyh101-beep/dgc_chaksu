const express = require('express');
const router = express.Router();
const blockController = require('../controllers/blockController');

// GET /api/blocks - Get all blocks
router.get('/', blockController.getBlocks);

// GET /api/blocks/:id - Get block by ID
router.get('/:id', blockController.getBlockById);

// GET /api/blocks/slug/:slug - Get block by slug
router.get('/slug/:slug', blockController.getBlockBySlug);

module.exports = router;

const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const ctrl = require('../controllers/grievanceController');

// Public
router.post('/', ctrl.create);

// Admin
router.get('/', auth, ctrl.getAll);
router.patch('/:id', auth, ctrl.updateStatus);

module.exports = router;

const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const ctrl = require('../controllers/testimonialController');

// Public
router.get('/', ctrl.getVisible);

// Admin
router.get('/admin', auth, ctrl.getAll);
router.post('/', auth, ctrl.create);
router.patch('/:id', auth, ctrl.update);
router.delete('/:id', auth, ctrl.remove);

module.exports = router;

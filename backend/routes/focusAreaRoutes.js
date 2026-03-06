const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const auth = require('../middleware/authMiddleware');
const ctrl = require('../controllers/focusAreaController');

// Public
router.get('/', ctrl.getVisible);

// Admin
router.get('/admin', auth, ctrl.getAll);
router.post('/', auth, upload.single('iconImage'), ctrl.create);
router.patch('/:id', auth, upload.single('iconImage'), ctrl.update);
router.delete('/:id', auth, ctrl.remove);

module.exports = router;

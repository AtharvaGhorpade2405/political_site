const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const ctrl = require('../controllers/adminUsersController');

router.get('/', auth, ctrl.getAll);
router.post('/', auth, ctrl.create);
router.delete('/:id', auth, ctrl.remove);
router.patch('/:id/password', auth, ctrl.changePassword);

module.exports = router;

const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const auth = require('../middleware/authMiddleware');
const ctrl = require('../controllers/configController');

// Public
router.get('/', ctrl.getConfig);

// Admin – accepts optional heroBgImage and aboutPortraitImage files
router.put(
  '/',
  auth,
  upload.fields([
    { name: 'heroBgImage', maxCount: 1 },
    { name: 'aboutPortraitImage', maxCount: 1 },
  ]),
  ctrl.updateConfig
);

module.exports = router;

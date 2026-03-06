const SiteConfig = require('../models/SiteConfig');

// GET /api/config – Public
exports.getConfig = async (_req, res) => {
  try {
    let config = await SiteConfig.findOne();
    if (!config) {
      config = await SiteConfig.create({});
    }
    res.json(config);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// PUT /api/config – Admin
exports.updateConfig = async (req, res) => {
  try {
    const updateData = { ...req.body };

    // Parse JSON strings that may come through multipart/form-data
    if (typeof updateData.toggles === 'string') {
      updateData.toggles = JSON.parse(updateData.toggles);
    }
    if (typeof updateData.heroSection === 'string') {
      updateData.heroSection = JSON.parse(updateData.heroSection);
    }
    if (typeof updateData.aboutSection === 'string') {
      updateData.aboutSection = JSON.parse(updateData.aboutSection);
    }
    if (typeof updateData.footerSection === 'string') {
      updateData.footerSection = JSON.parse(updateData.footerSection);
    }

    // Handle uploaded files
    if (req.files) {
      if (req.files.heroBgImage && req.files.heroBgImage[0]) {
        if (!updateData.heroSection) updateData.heroSection = {};
        updateData.heroSection.bgImageUrl = req.files.heroBgImage[0].path;
      }
      if (req.files.aboutPortraitImage && req.files.aboutPortraitImage[0]) {
        if (!updateData.aboutSection) updateData.aboutSection = {};
        updateData.aboutSection.portraitUrl = req.files.aboutPortraitImage[0].path;
      }
    }

    const config = await SiteConfig.findOneAndUpdate(
      {},
      { $set: updateData },
      { new: true, upsert: true, runValidators: true }
    );

    res.json(config);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

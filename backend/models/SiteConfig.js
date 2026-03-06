const mongoose = require('mongoose');

const SiteConfigSchema = new mongoose.Schema(
  {
    // ── Visibility Toggles ──
    toggles: {
      showHero: { type: Boolean, default: true },
      showAbout: { type: Boolean, default: true },
      showFocusAreas: { type: Boolean, default: true },
      showUpdates: { type: Boolean, default: true },
      showGrievances: { type: Boolean, default: true },
      showTestimonials: { type: Boolean, default: true },
      showFooter: { type: Boolean, default: true },
      showGallery: { type: Boolean, default: true },
    },

    // ── Hero Section ──
    heroSection: {
      bgImageUrl: { type: String, default: 'https://res.cloudinary.com/dcxjh073k/image/upload/v1772787899/mla_website/c17phk4mutefdu5ilaap.png' },
      slogan: { type: String, default: '' },
      ctaText: { type: String, default: '' },
      ctaLink: { type: String, default: '' },
    },

    // ── About Section ──
    aboutSection: {
      portraitUrl: { type: String, default: 'https://res.cloudinary.com/dcxjh073k/image/upload/v1772788827/mla_website/rronvp2ja6cjps53twfx.jpg' },
      shortBio: { type: String, default: '' },
    },

    // ── Footer Section ──
    footerSection: {
      address: { type: String, default: '' },
      mapEmbedUrl: { type: String, default: '' },
      phoneNumbers: { type: [String], default: [] },
      socialLinks: {
        twitter: { type: String, default: '' },
        facebook: { type: String, default: '' },
        instagram: { type: String, default: '' },
      },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('SiteConfig', SiteConfigSchema);

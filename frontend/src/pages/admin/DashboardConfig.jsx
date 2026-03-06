import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { Save, Loader2, Upload } from 'lucide-react';

const API = import.meta.env.VITE_API_BASE_URL;

const authHeader = () => ({
  Authorization: `Bearer ${sessionStorage.getItem('adminToken')}`,
});

const TOGGLE_LABELS = {
  showHero: 'Hero Section',
  showAbout: 'About Section',
  showFocusAreas: 'Focus Areas',
  showUpdates: 'Latest Updates',
  showGallery: 'Photo Gallery',
  showGrievances: 'Grievance Form',
  showTestimonials: 'Testimonials',
  showFooter: 'Footer',
};

function DashboardConfig() {
  const [config, setConfig] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [heroBgFile, setHeroBgFile] = useState(null);
  const [aboutPortraitFile, setAboutPortraitFile] = useState(null);

  useEffect(() => {
    fetchConfig();
  }, []);

  const fetchConfig = async () => {
    try {
      const res = await fetch(`${API}/api/config`);
      const data = await res.json();
      setConfig(data);
    } catch (err) {
      toast.error('Failed to load configuration');
    } finally {
      setLoading(false);
    }
  };

  const handleToggle = (key) => {
    setConfig((prev) => ({
      ...prev,
      toggles: { ...prev.toggles, [key]: !prev.toggles[key] },
    }));
  };

  const handleNestedChange = (section, key, value) => {
    setConfig((prev) => ({
      ...prev,
      [section]: { ...prev[section], [key]: value },
    }));
  };

  const handlePhoneChange = (value) => {
    const phones = value.split(',').map((p) => p.trim());
    setConfig((prev) => ({
      ...prev,
      footerSection: { ...prev.footerSection, phoneNumbers: phones },
    }));
  };

  const handleSocialChange = (key, value) => {
    setConfig((prev) => ({
      ...prev,
      footerSection: {
        ...prev.footerSection,
        socialLinks: { ...prev.footerSection.socialLinks, [key]: value },
      },
    }));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const fd = new FormData();
      fd.append('toggles', JSON.stringify(config.toggles));
      fd.append('heroSection', JSON.stringify(config.heroSection));
      fd.append('aboutSection', JSON.stringify(config.aboutSection));
      fd.append('footerSection', JSON.stringify(config.footerSection));
      if (heroBgFile) fd.append('heroBgImage', heroBgFile);
      if (aboutPortraitFile) fd.append('aboutPortraitImage', aboutPortraitFile);

      const res = await fetch(`${API}/api/config`, {
        method: 'PUT',
        headers: authHeader(),
        body: fd,
      });
      if (!res.ok) throw new Error('Save failed');
      const data = await res.json();
      setConfig(data);
      setHeroBgFile(null);
      setAboutPortraitFile(null);
      toast.success('Configuration saved successfully');
    } catch {
      toast.error('Failed to save configuration');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="animate-spin text-primary" size={32} />
      </div>
    );
  }

  if (!config) return <p className="text-red-500">Failed to load config.</p>;

  const { toggles, heroSection, aboutSection, footerSection } = config;

  return (
    <div className="max-w-4xl">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-heading font-bold text-gray-900">
            Site Configuration
          </h1>
          <p className="text-sm text-muted mt-1">
            Manage content and visibility of all homepage sections.
          </p>
        </div>
        <button
          onClick={handleSave}
          disabled={saving}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-white font-semibold text-sm rounded-lg hover:bg-primary-light disabled:opacity-50 transition-colors cursor-pointer"
        >
          {saving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
          {saving ? 'Saving...' : 'Save Changes'}
        </button>
      </div>

      {/* Master Toggles */}
      <section className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
        <h2 className="font-heading font-bold text-lg text-gray-800 mb-4">
          Master Toggles
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {Object.entries(TOGGLE_LABELS).map(([key, label]) => (
            <label
              key={key}
              className="flex items-center gap-3 p-3 rounded-lg border border-gray-100 hover:bg-gray-50 cursor-pointer transition-colors"
            >
              <input
                type="checkbox"
                checked={toggles[key] ?? true}
                onChange={() => handleToggle(key)}
                className="w-4 h-4 accent-primary"
              />
              <span className="text-sm font-medium text-gray-700">{label}</span>
            </label>
          ))}
        </div>
      </section>

      {/* Hero Section */}
      <section className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
        <h2 className="font-heading font-bold text-lg text-gray-800 mb-4">
          Hero Section
        </h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Slogan</label>
            <input
              type="text"
              value={heroSection.slogan || ''}
              onChange={(e) => handleNestedChange('heroSection', 'slogan', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">CTA Text</label>
              <input
                type="text"
                value={heroSection.ctaText || ''}
                onChange={(e) => handleNestedChange('heroSection', 'ctaText', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">CTA Link</label>
              <input
                type="text"
                value={heroSection.ctaLink || ''}
                onChange={(e) => handleNestedChange('heroSection', 'ctaLink', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Background Image</label>
            <input
              id="hero-bg-input"
              type="file"
              accept="image/*"
              onChange={(e) => setHeroBgFile(e.target.files[0])}
              className="hidden"
            />
            <label
              htmlFor="hero-bg-input"
              className="flex items-center w-52 gap-3 px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-primary/50 hover:bg-primary/5 transition-colors"
            >
              <Upload size={18} className="text-primary shrink-0" />
              <span className="text-sm text-gray-600 truncate">
                {heroBgFile ? heroBgFile.name : 'Choose an image…'}
              </span>
            </label>
            {heroSection.bgImageUrl && (
              <img src={heroSection.bgImageUrl} alt="Hero bg" className="mt-2 w-52 rounded-lg object-cover" />
            )}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
        <h2 className="font-heading font-bold text-lg text-gray-800 mb-4">
          About Section
        </h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Short Bio</label>
            <textarea
              rows={4}
              value={aboutSection.shortBio || ''}
              onChange={(e) => handleNestedChange('aboutSection', 'shortBio', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none resize-y"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Portrait Image</label>
            <input
              id="portrait-input"
              type="file"
              accept="image/*"
              onChange={(e) => setAboutPortraitFile(e.target.files[0])}
              className="hidden"
            />
            <label
              htmlFor="portrait-input"
              className="flex items-center w-52 gap-3 px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-primary/50 hover:bg-primary/5 transition-colors"
            >
              <Upload size={18} className="text-primary shrink-0" />
              <span className="text-sm text-gray-600 truncate">
                {aboutPortraitFile ? aboutPortraitFile.name : 'Choose an image…'}
              </span>
            </label>
            {aboutSection.portraitUrl && (
              <img src={aboutSection.portraitUrl} alt="Portrait" className="mt-2 w-52 rounded-lg object-cover" />
            )}
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <section className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
        <h2 className="font-heading font-bold text-lg text-gray-800 mb-4">
          Footer Section
        </h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
            <textarea
              rows={2}
              value={footerSection.address || ''}
              onChange={(e) => handleNestedChange('footerSection', 'address', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none resize-y"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Google Maps Embed URL
            </label>
            <input
              type="text"
              value={footerSection.mapEmbedUrl || ''}
              onChange={(e) => handleNestedChange('footerSection', 'mapEmbedUrl', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Phone Numbers (comma-separated)
            </label>
            <input
              type="text"
              value={(footerSection.phoneNumbers || []).join(', ')}
              onChange={(e) => handlePhoneChange(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {['twitter', 'facebook', 'instagram'].map((key) => (
              <div key={key}>
                <label className="block text-sm font-medium text-gray-700 mb-1 capitalize">
                  {key}
                </label>
                <input
                  type="text"
                  value={footerSection.socialLinks?.[key] || ''}
                  onChange={(e) => handleSocialChange(key, e.target.value)}
                  placeholder={`https://${key}.com/...`}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default DashboardConfig;

import { useState, useEffect } from 'react';
import Hero from '../components/Hero.jsx';
import About from '../components/About.jsx';
import FocusAreas from '../components/FocusAreas.jsx';
import Updates from '../components/Updates.jsx';
import Gallery from '../components/Gallery.jsx';
import GrievanceForm from '../components/GrievanceForm.jsx';
import Testimonials from '../components/Testimonials.jsx';
import Footer from '../components/Footer.jsx';

const API = import.meta.env.VITE_API_BASE_URL;

function Home() {
  const [config, setConfig] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API}/api/config`)
      .then((res) => res.json())
      .then((data) => {
        setConfig(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Failed to load site configuration:', err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="w-12 h-12 border-4 border-gray-200 border-t-primary rounded-full animate-spin-slow" />
      </div>
    );
  }

  if (!config) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <p className="text-muted text-lg">Unable to load site. Please try again later.</p>
      </div>
    );
  }

  const { toggles } = config;

  return (
    <>
      {toggles.showHero && <Hero data={config.heroSection} />}
      {toggles.showAbout && <About data={config.aboutSection} />}
      {toggles.showFocusAreas && <FocusAreas />}
      {toggles.showUpdates && <Updates />}
      {toggles.showGallery && <Gallery />}
      {toggles.showGrievances && <GrievanceForm />}
      {toggles.showTestimonials && <Testimonials />}
      {toggles.showFooter && <Footer data={config.footerSection} />}
    </>
  );
}

export default Home;

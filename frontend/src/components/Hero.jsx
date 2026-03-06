import { useState, useEffect } from 'react';
import { ChevronDown, LogIn } from 'lucide-react';
import LoginModal from './LoginModal.jsx';

const API = import.meta.env.VITE_API_BASE_URL;

// Map your UI labels to the exact Google Translate language codes
const LANGUAGES = [
  { label: 'English', code: 'en' },
  { label: 'Marathi', code: 'mr' },
  { label: 'Hindi', code: 'hi' } 
];

function Hero({ data }) {
  const [lang, setLang] = useState('English');
  const [showLogin, setShowLogin] = useState(false);

  const bgImage = data?.bgImageUrl || '';
  const isLoggedIn = !!sessionStorage.getItem('adminToken');

  // Google Translate Integration
  useEffect(() => {
    // Clear cookies to force English on initial load
    document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    document.cookie = "googtrans=/en/en; path=/;";

    const addGoogleTranslateScript = () => {
      if (typeof window !== "undefined" && !window.googleTranslateElementInit) {
        window.googleTranslateElementInit = () => {
          if (window.google?.translate?.TranslateElement) {
            new window.google.translate.TranslateElement(
              { pageLanguage: "en", autoDisplay: false },
              "google_translate_element"
            );
          }
        };

        const script = document.createElement("script");
        script.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
        script.async = true;
        document.body.appendChild(script);
      }
    };

    addGoogleTranslateScript();
  }, []);

  const handleLanguageChange = (langCode, label) => {
    setLang(label); // Update your UI state to show the active label

    // If the user is trying to translate to English, clear cookies and reload page
    if (langCode === "en") {
      document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
      window.location.reload(); 
      return;
    }

    const tryChangingLang = () => {
      const googleFrame = document.querySelector(".goog-te-combo");
      if (googleFrame) {
        googleFrame.value = langCode;
        googleFrame.dispatchEvent(new Event("change"));
      } else {
        setTimeout(tryChangingLang, 100);
      }
    };
    tryChangingLang();
  };

  const handleCTA = () => {
    const el = document.getElementById('grievance-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      className="relative min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat overflow-hidden"
      style={bgImage ? { backgroundImage: `url(${bgImage})` } : {}}
    >
      {/* Hidden element required for Google Translate to mount */}
      <div id="google_translate_element" style={{ display: 'none' }}></div>

      {/* Dark gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/92 via-primary-light/85 to-primary-light/80 z-[1]" />

      {/* Top bar: Language Toggle + Login */}
      <div className="absolute top-3 right-3 sm:top-5 sm:right-6 z-10 flex items-center gap-2 sm:gap-3 max-w-full flex-wrap justify-end">
        {/* Language toggle */}
        <div className="flex bg-white/12 backdrop-blur-lg rounded-full border border-white/20 overflow-hidden">
          {LANGUAGES.map((l) => (
            <button
              key={l.code}
              onClick={() => handleLanguageChange(l.code, l.label)}
              className={`px-2 py-1 text-xs sm:px-4 sm:py-2 sm:text-sm font-medium transition-all duration-300 cursor-pointer ${
                lang === l.label
                  ? 'bg-white/25 text-white'
                  : 'text-white/70 hover:bg-white/15 hover:text-white'
              }`}
            >
              {l.label}
            </button>
          ))}
        </div>

        {/* Login / Dashboard button */}
        {isLoggedIn ? (
          <a
            href="/admin"
            className="flex items-center gap-1 sm:gap-2 px-3 py-1.5 sm:px-4 sm:py-2 bg-white/15 backdrop-blur-lg rounded-full border border-white/20 text-white text-xs sm:text-sm font-medium hover:bg-white/25 transition-all duration-300"
          >
            Dashboard
          </a>
        ) : (
          <button
            onClick={() => setShowLogin(true)}
            className="flex items-center gap-1 sm:gap-2 px-3 py-1.5 sm:px-4 sm:py-2 bg-white/15 backdrop-blur-lg rounded-full border border-white/20 text-white text-xs sm:text-sm font-medium hover:bg-white/25 transition-all duration-300 cursor-pointer"
          >
            <LogIn size={16} className="hidden sm:block" />
            Login
          </button>
        )}
      </div>

      {/* Content */}
      <div className="relative z-[2] text-center px-6 max-w-3xl animate-fadeInUp">
        <h1 className="font-heading font-black text-white text-4xl sm:text-5xl lg:text-6xl leading-tight mb-6 drop-shadow-xl tracking-tight">
          {data?.slogan || 'Dedicated to Serving the People'}
        </h1>

        <button
          onClick={handleCTA}
          className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-accent to-amber-300 text-primary font-heading font-bold text-lg rounded-full shadow-[0_4px_20px_rgba(232,168,56,0.4)] hover:translate-y-[-3px] hover:shadow-[0_8px_30px_rgba(232,168,56,0.5)] transition-all duration-300 cursor-pointer"
        >
          {data?.ctaText || 'Submit a Grievance'}
          <ChevronDown size={20} />
        </button>
      </div>

      {/* Login Modal */}
      {showLogin && <LoginModal onClose={() => setShowLogin(false)} />}
    </section>
  );
}

export default Hero;
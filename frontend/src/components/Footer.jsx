import { Phone, MapPin, Twitter, Facebook, Instagram } from 'lucide-react';

function Footer({ data }) {
  const socialLinks = data?.socialLinks || {};

  return (
    <footer className="bg-primary text-white pt-14 pb-6">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Contact Info */}
          <div className="text-center md:text-left">
            <h3 className="font-heading text-lg font-bold text-accent mb-4">
              Contact Us
            </h3>
            <div className="flex items-start gap-2 text-white/85 text-sm leading-relaxed mb-4 justify-center md:justify-start">
              <MapPin size={18} className="mt-0.5 shrink-0 text-accent" />
              <span>{data?.address || 'Official constituency office address'}</span>
            </div>

            {data?.phoneNumbers?.length > 0 && (
              <ul className="space-y-2">
                {data.phoneNumbers.map((phone, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-white/85 text-sm justify-center md:justify-start">
                    <Phone size={15} className="text-accent shrink-0" />
                    <a href={`tel:${phone}`} className="hover:text-accent transition-colors">
                      {phone}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Map – centered */}
          <div className="text-center flex flex-col items-center">
            <h3 className="font-heading text-lg font-bold text-accent mb-4">
              Location
            </h3>
            {data?.mapEmbedUrl ? (
              <iframe
                src={data.mapEmbedUrl}
                title="Office Location"
                className="w-full max-w-sm h-56 rounded-lg opacity-90 border-0"
                loading="lazy"
                allowFullScreen
              />
            ) : (
              <div className="w-full max-w-sm h-56 rounded-lg bg-white/10 flex items-center justify-center text-white/40 text-sm">
                Map will appear here
              </div>
            )}
          </div>

          {/* Social Links – centered on mobile */}
          <div className="text-center md:text-right">
            <h3 className="font-heading text-lg font-bold text-accent mb-4">
              Follow Us
            </h3>
            <div className="flex gap-3 mt-2 justify-center md:justify-end">
              {socialLinks.twitter && (
                <a
                  href={socialLinks.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-accent hover:text-primary hover:-translate-y-1 transition-all duration-300"
                >
                  <Twitter size={18} />
                </a>
              )}
              {socialLinks.facebook && (
                <a
                  href={socialLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-accent hover:text-primary hover:-translate-y-1 transition-all duration-300"
                >
                  <Facebook size={18} />
                </a>
              )}
              {socialLinks.instagram && (
                <a
                  href={socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-accent hover:text-primary hover:-translate-y-1 transition-all duration-300"
                >
                  <Instagram size={18} />
                </a>
              )}
            </div>

            {/* Placeholder icons if no links are set */}
            {!socialLinks.twitter && !socialLinks.facebook && !socialLinks.instagram && (
              <div className="flex gap-3 mt-2 justify-center md:justify-end">
                {[Twitter, Facebook, Instagram].map((Icon, i) => (
                  <span
                    key={i}
                    className="w-11 h-11 flex items-center justify-center rounded-full bg-white/10 text-white/50"
                  >
                    <Icon size={18} />
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/12 pt-5 text-center text-sm text-white/50">
          &copy; {new Date().getFullYear()} Your MLA. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;

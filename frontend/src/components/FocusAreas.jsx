import { useState, useEffect } from 'react';
import { Target } from 'lucide-react';

const API = import.meta.env.VITE_API_BASE_URL;

function FocusAreas() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetch(`${API}/api/focus-areas`)
      .then((res) => res.json())
      .then((data) => setItems(data))
      .catch((err) => console.error('Failed to load focus areas:', err));
  }, []);

  if (items.length === 0) return null;

  return (
    <section className="py-20 bg-surface-alt">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="font-heading text-3xl md:text-4xl font-extrabold text-primary mb-3">
            Key Focus Areas
          </h2>
          <div className="w-14 h-1 bg-gradient-to-r from-accent to-amber-300 rounded-full mx-auto mb-4" />
          <p className="text-muted text-lg max-w-xl mx-auto">
            Our priorities for building a better community and brighter future.
          </p>
        </div>

        {/* Cards */}
        <div className="flex flex-wrap justify-center gap-6">
          {items.map((item) => (
            <div
              key={item._id}
              className="group relative bg-white rounded-xl p-7 text-center border border-border shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 overflow-hidden w-full sm:max-w-[260px]"
            >
              {/* Top accent bar on hover */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent to-amber-300 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-400" />

              {item.iconUrl ? (
                <img
                  className="w-16 h-16 object-contain mx-auto mb-5 drop-shadow-md"
                  src={item.iconUrl}
                  alt={item.title}
                />
              ) : (
                <div className="w-16 h-16 mx-auto mb-5 flex items-center justify-center bg-gradient-to-br from-primary to-primary-light rounded-full text-white">
                  <Target size={28} />
                </div>
              )}

              <h3 className="font-heading text-lg font-bold text-primary mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-muted leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FocusAreas;

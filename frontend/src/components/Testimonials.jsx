import { useState, useEffect } from 'react';

const API = import.meta.env.VITE_API_BASE_URL;

function Testimonials() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetch(`${API}/api/testimonials`)
      .then((res) => res.json())
      .then((data) => setItems(data))
      .catch((err) => console.error('Failed to load testimonials:', err));
  }, []);

  if (items.length === 0) return null;

  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="font-heading text-3xl md:text-4xl font-extrabold text-primary mb-3">
            What People Say
          </h2>
          <div className="w-14 h-1 bg-gradient-to-r from-accent to-amber-300 rounded-full mx-auto mb-4" />
          <p className="text-muted text-lg max-w-xl mx-auto">
            Hear from the citizens about the impact of our work.
          </p>
        </div>

        {/* Centered grid for small counts, scrollable for many */}
        <div className="flex justify-center">
          <div className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory hide-scrollbar max-w-full">
            {items.map((item) => (
              <div
                key={item._id}
                className="flex-shrink-0 w-[300px] sm:w-[340px] snap-center bg-surface-alt rounded-xl p-7 border border-border relative hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                {/* Quote mark */}
                <span className="absolute top-4 right-5 text-5xl text-accent/25 font-serif leading-none select-none">
                  &ldquo;
                </span>

                <p className="text-gray-700 italic leading-relaxed mb-5 relative z-[1]">
                  {item.quote}
                </p>

                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-gradient-to-br from-primary to-primary-light flex items-center justify-center text-white font-bold text-sm shrink-0">
                    {item.authorName?.charAt(0)?.toUpperCase() || '?'}
                  </div>
                  <div>
                    <p className="font-bold text-sm text-primary">
                      {item.authorName}
                    </p>
                    {item.authorRole && (
                      <p className="text-xs text-muted">{item.authorRole}</p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;

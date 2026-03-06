import { useState, useEffect } from 'react';
import { Newspaper } from 'lucide-react';

const API = import.meta.env.VITE_API_BASE_URL;

function Updates() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetch(`${API}/api/updates`)
      .then((res) => res.json())
      .then((data) => setItems(data.slice(0, 3)))
      .catch((err) => console.error('Failed to load updates:', err));
  }, []);

  if (items.length === 0) return null;

  const formatDate = (dateStr) =>
    new Date(dateStr).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });

  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="font-heading text-3xl md:text-4xl font-extrabold text-primary mb-3">
            Latest Updates
          </h2>
          <div className="w-14 h-1 bg-gradient-to-r from-accent to-amber-300 rounded-full mx-auto mb-4" />
          <p className="text-muted text-lg max-w-xl mx-auto">
            Stay informed about the latest development work and community news.
          </p>
        </div>

        {/* Cards */}
        <div className="flex flex-wrap justify-center gap-7">
          {items.map((item) => (
            <article
              key={item._id}
              className="group bg-white rounded-xl overflow-hidden border border-border shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 w-full md:max-w-[340px]"
            >
              {item.imageUrl ? (
                <img
                  className="w-full h-52 object-cover"
                  src={item.imageUrl}
                  alt={item.title}
                />
              ) : (
                <div className="w-full h-52 bg-gradient-to-br from-primary to-primary-light flex items-center justify-center text-white/40">
                  <Newspaper size={48} />
                </div>
              )}
              <div className="p-5">
                <p className="text-xs font-semibold text-accent uppercase tracking-wider mb-1.5">
                  {formatDate(item.date)}
                </p>
                <h3 className="font-heading text-lg font-bold text-primary leading-snug">
                  {item.title}
                </h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Updates;

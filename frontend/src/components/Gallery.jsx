import { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, ImageIcon } from 'lucide-react';

const API = import.meta.env.VITE_API_BASE_URL;

function Gallery() {
  const [items, setItems] = useState([]);
  const scrollRef = useRef(null);

  useEffect(() => {
    fetch(`${API}/api/gallery`)
      .then((res) => res.json())
      .then((data) => setItems(data))
      .catch((err) => console.error('Failed to load gallery:', err));
  }, []);

  if (items.length === 0) return null;

  const scroll = (direction) => {
    if (!scrollRef.current) return;
    const amount = 400;
    scrollRef.current.scrollBy({
      left: direction === 'next' ? amount : -amount,
      behavior: 'smooth',
    });
  };

  return (
    <section className="py-20 bg-surface-alt">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="font-heading text-3xl md:text-4xl font-extrabold text-primary mb-3">
            Photo Gallery
          </h2>
          <div className="w-14 h-1 bg-gradient-to-r from-accent to-amber-300 rounded-full mx-auto mb-4" />
          <p className="text-muted text-lg max-w-xl mx-auto">
            Glimpses of our work, events, and moments with the community.
          </p>
        </div>

        {/* Gallery slider */}
        <div className="relative">
          {/* Prev button */}
          <button
            onClick={() => scroll('prev')}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-3 z-10 w-11 h-11 flex items-center justify-center rounded-full bg-white shadow-lg border border-border text-primary hover:bg-primary hover:text-white transition-all duration-300 cursor-pointer"
            aria-label="Previous"
          >
            <ChevronLeft size={22} />
          </button>

          {/* Scrollable row — center when few items */}
          <div
            ref={scrollRef}
            className={`flex gap-5 scroll-smooth snap-x snap-mandatory pb-4 hide-scrollbar px-6 ${
              items.length <= 2 ? 'justify-center flex-wrap' : 'overflow-x-auto'
            }`}
          >
            {items.map((item) => (
              <div
                key={item._id}
                className="flex-shrink-0 w-[320px] sm:w-[360px] snap-center rounded-xl overflow-hidden shadow-md border border-border group transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
              >
                {item.imageUrl ? (
                  <img
                    className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-105"
                    src={item.imageUrl}
                    alt={item.title || item.caption || 'Gallery photo'}
                  />
                ) : (
                  <div className="w-full h-56 bg-gradient-to-br from-primary to-primary-light flex items-center justify-center text-white/40">
                    <ImageIcon size={48} />
                  </div>
                )}
                {(item.title || item.caption) && (
                  <div className="p-4 bg-white text-center">
                    {item.title && (
                      <h3 className="font-heading font-bold text-primary text-sm mb-1">
                        {item.title}
                      </h3>
                    )}
                    {item.caption && (
                      <p className="text-muted text-xs">{item.caption}</p>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Next button */}
          <button
            onClick={() => scroll('next')}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-3 z-10 w-11 h-11 flex items-center justify-center rounded-full bg-white shadow-lg border border-border text-primary hover:bg-primary hover:text-white transition-all duration-300 cursor-pointer"
            aria-label="Next"
          >
            <ChevronRight size={22} />
          </button>
        </div>
      </div>
    </section>
  );
}

export default Gallery;

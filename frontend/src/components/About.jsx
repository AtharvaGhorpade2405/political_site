const API = import.meta.env.VITE_API_BASE_URL;

function About({ data }) {
  const portraitSrc = data?.portraitUrl || '';

  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section header – centered */}
        <div className="text-center mb-12">
          <h2 className="font-heading text-3xl md:text-4xl font-extrabold text-primary mb-3">
            Meet Your MLA
          </h2>
          <div className="w-14 h-1 bg-gradient-to-r from-accent to-amber-300 rounded-full mx-auto mb-4" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center max-w-4xl mx-auto">
          {/* Portrait */}
          <div className="relative flex justify-center">
            <div className="relative">
              <div className="absolute w-full h-full bg-gradient-to-br from-accent to-amber-300 rounded-xl top-3 left-3 opacity-30" />
              {portraitSrc ? (
                <img
                  className="relative z-[1] w-full max-w-sm h-[380px] object-cover rounded-xl shadow-lg"
                  src={portraitSrc}
                  alt="Your MLA"
                />
              ) : (
                <div className="relative z-[1] w-full max-w-sm h-[380px] rounded-xl shadow-lg bg-gradient-to-br from-primary to-primary-light flex items-center justify-center text-white/40 text-lg">
                  Portrait
                </div>
              )}
            </div>
          </div>

          {/* Bio */}
          <div className="text-center md:text-left">
            <p className="text-muted text-lg leading-relaxed">
              {data?.shortBio ||
                'A dedicated public servant committed to the development and welfare of the constituency. With years of grassroots experience and a proven track record, your MLA continues to work tirelessly for every citizen. From infrastructure development to social welfare programs, the focus remains on creating a better tomorrow for all.'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;

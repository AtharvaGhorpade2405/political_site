import { useState } from 'react';
import { toast } from 'react-toastify';
import { Send } from 'lucide-react';

const API = import.meta.env.VITE_API_BASE_URL;
const INITIAL = { name: '', phoneNumber: '', wardOrLocation: '', issue: '' };

function GrievanceForm() {
  const [form, setForm] = useState(INITIAL);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const res = await fetch(`${API}/api/grievances`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        toast.success('Your grievance has been submitted successfully');
        setForm(INITIAL);
      } else {
        const data = await res.json();
        toast.error(data.error || 'Submission failed. Please try again.');
      }
    } catch {
      toast.error('Network error. Please check your connection and try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="grievance-section" className="py-20 bg-surface-alt relative overflow-hidden">
      {/* Decorative circle */}
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-primary/[0.03]" />

      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="font-heading text-3xl md:text-4xl font-extrabold text-primary mb-3">
            Grievance Redressal
          </h2>
          <div className="w-14 h-1 bg-gradient-to-r from-accent to-amber-300 rounded-full mx-auto mb-4" />
          <p className="text-muted text-lg max-w-xl mx-auto">
            Have an issue? Submit your concern and we will address it promptly.
          </p>
        </div>

        {/* Form */}
        <div className="max-w-2xl mx-auto">
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-xl p-8 shadow-md border border-border"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
              <div>
                <label htmlFor="griev-name" className="block text-sm font-semibold text-gray-800 mb-1.5">
                  Full Name
                </label>
                <input
                  id="griev-name"
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                  className="w-full px-4 py-3 text-sm border-2 border-border rounded-lg bg-gray-50 text-gray-900 outline-none focus:border-primary focus:shadow-[0_0_0_3px_rgba(26,54,93,0.1)] transition-all duration-300"
                />
              </div>
              <div>
                <label htmlFor="griev-phone" className="block text-sm font-semibold text-gray-800 mb-1.5">
                  Phone Number
                </label>
                <input
                  id="griev-phone"
                  type="tel"
                  name="phoneNumber"
                  value={form.phoneNumber}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                  required
                  className="w-full px-4 py-3 text-sm border-2 border-border rounded-lg bg-gray-50 text-gray-900 outline-none focus:border-primary focus:shadow-[0_0_0_3px_rgba(26,54,93,0.1)] transition-all duration-300"
                />
              </div>
            </div>

            <div className="mb-5">
              <label htmlFor="griev-ward" className="block text-sm font-semibold text-gray-800 mb-1.5">
                Location / Ward
              </label>
              <input
                id="griev-ward"
                type="text"
                name="wardOrLocation"
                value={form.wardOrLocation}
                onChange={handleChange}
                placeholder="Enter your ward or locality"
                required
                className="w-full px-4 py-3 text-sm border-2 border-border rounded-lg bg-gray-50 text-gray-900 outline-none focus:border-primary focus:shadow-[0_0_0_3px_rgba(26,54,93,0.1)] transition-all duration-300"
              />
            </div>

            <div className="mb-6">
              <label htmlFor="griev-issue" className="block text-sm font-semibold text-gray-800 mb-1.5">
                Issue Description
              </label>
              <textarea
                id="griev-issue"
                name="issue"
                value={form.issue}
                onChange={handleChange}
                placeholder="Describe your issue in detail..."
                required
                rows={4}
                className="w-full px-4 py-3 text-sm border-2 border-border rounded-lg bg-gray-50 text-gray-900 outline-none resize-y focus:border-primary focus:shadow-[0_0_0_3px_rgba(26,54,93,0.1)] transition-all duration-300"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 bg-gradient-to-r from-primary to-primary-light text-white font-heading font-bold text-base rounded-lg cursor-pointer shadow-[0_4px_20px_rgba(26,54,93,0.25)] hover:-translate-y-0.5 hover:shadow-[0_6px_25px_rgba(26,54,93,0.35)] disabled:opacity-60 disabled:cursor-not-allowed disabled:translate-y-0 transition-all duration-300"
            >
              <Send size={18} />
              {submitting ? 'Submitting...' : 'Submit Grievance'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default GrievanceForm;

import React, { useState } from "react";
import { Mail, Phone, MapPin, Linkedin, Github, Figma, Send, CheckCircle, AlertCircle, Loader2 } from "lucide-react";

interface ContactSectionProps {
  isDarkMode: boolean;
}

export default function ContactSection({ isDarkMode }: ContactSectionProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    subject: "",
    message: ""
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      setError("Please fill out all required fields.");
      return;
    }

    setLoading(true);
    setSuccess(null);
    setError(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      const data = await response.json();
      if (response.ok && data.success) {
        setSuccess(data.message || "Thank you! Your message has been received.");
        setFormData({ name: "", email: "", company: "", subject: "", message: "" });
      } else {
        throw new Error(data.error || "Failed to submit.");
      }
    } catch (err: any) {
      setError(err.message || "Failed to submit. Please ensure the server is active.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className={`py-20 transition-colors duration-300 relative z-10`} id="contact-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <p className="text-gold font-mono text-xs uppercase tracking-widest font-semibold">Get In Touch</p>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
            Connect With Freda
          </h2>
          <div className="h-1 w-12 bg-gold mx-auto rounded"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left: Metadata Contact detail Cards */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className={`p-6 rounded-3xl transition-all duration-300 ${
              isDarkMode ? "glass-card-dark text-slate-100" : "glass-card-light text-slate-900 border"
            } space-y-6`}>
              
              <h3 className="font-display font-bold text-sm uppercase tracking-wider text-slate-900 dark:text-white pb-3 border-b border-slate-850">
                Direct Channels
              </h3>

              <div className="space-y-4">
                <div className="flex gap-4 items-start">
                  <div className="p-2.5 rounded-xl bg-gold/10 text-gold border border-gold/15 shrink-0">
                    <Mail className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-mono font-bold uppercase text-slate-400">Email Direct</h4>
                    <p className="text-xs font-semibold text-slate-900 dark:text-white mt-0.5">
                      otoofredanaaayorkor@gmail.com
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="p-2.5 rounded-xl bg-gold/10 text-gold border border-gold/15 shrink-0">
                    <Phone className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-mono font-bold uppercase text-slate-400">Phone & Telegram</h4>
                    <p className="text-xs font-semibold text-slate-900 dark:text-white mt-0.5">
                      +233 24 928 5528 / +44 7555 817298
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="p-2.5 rounded-xl bg-gold/10 text-gold border border-gold/15 shrink-0">
                    <MapPin className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-mono font-bold uppercase text-slate-400">Location Base</h4>
                    <p className="text-xs font-semibold text-slate-900 dark:text-white mt-0.5">
                      Accra, Ghana / Relocation & Remote Available
                    </p>
                  </div>
                </div>
              </div>

            </div>

            {/* Social handles links */}
            <div className={`p-6 rounded-3xl transition-all duration-300 ${
              isDarkMode ? "glass-card-dark text-slate-100" : "glass-card-light text-slate-900 border"
            } space-y-4`}>
              <h4 className="font-display font-semibold text-xs text-slate-400 uppercase tracking-widest">
                Professional Networks
              </h4>
              <div className="flex items-center justify-center gap-3">
                <a href="https://www.linkedin.com/in/fredanaaayorkorotoo/" target="_blank" rel="noopener noreferrer" className="p-3 rounded-xl bg-slate-900 text-gold hover:bg-slate-950 transition-colors border border-gold/10">
                  <Linkedin className="h-4.5 w-4.5" />
                </a>
                <a href="https://github.com/freda-otoo" target="_blank" rel="noopener noreferrer" className="p-3 rounded-xl bg-slate-900 text-gold hover:bg-slate-950 transition-colors border border-gold/10">
                  <Github className="h-4.5 w-4.5" />
                </a>
                <a href="https://figma.com/@freda-otoo" target="_blank" rel="noopener noreferrer" className="p-3 rounded-xl bg-slate-900 text-gold hover:bg-slate-950 transition-colors border border-gold/10">
                  <Figma className="h-4.5 w-4.5" />
                </a>
              </div>
            </div>

            {/* Simulated premium elegant map layout */}
            <div className="relative rounded-2xl overflow-hidden aspect-video border border-slate-800/10 bg-slate-950">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-900 to-black"></div>
              <svg className="absolute inset-0 h-full w-full stroke-slate-800 opacity-30" fill="none">
                <defs>
                  <pattern id="map-pattern" width="30" height="30" patternUnits="userSpaceOnUse">
                    <circle cx="2" cy="2" r="1.5" fill="#C5A028" opacity="0.4" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#map-pattern)" />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4 z-10">
                <MapPin className="h-6 w-6 text-gold animate-bounce mb-1" />
                <p className="font-display font-bold text-xs text-white">Accra Metropolitan Area</p>
                <p className="text-[10px] text-slate-400 font-sans">Active Hub • Relocations Supported</p>
              </div>
            </div>

          </div>

          {/* Right: Message Submission Pipeline */}
          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} className={`p-6 sm:p-8 rounded-3xl transition-all duration-300 ${
              isDarkMode ? "glass-card-dark text-slate-100" : "glass-card-light text-slate-900 border"
            } space-y-4`}>
              
              <h3 className="font-display font-bold text-sm uppercase tracking-wider text-slate-900 dark:text-white pb-3 border-b border-slate-850 mb-2">
                Executive Dispatch Terminal
              </h3>

              {success && (
                <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 text-xs flex gap-2 items-center">
                  <CheckCircle className="h-4.5 w-4.5 shrink-0" />
                  <span>{success}</span>
                </div>
              )}

              {error && (
                <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-500 text-xs flex gap-2 items-center">
                  <AlertCircle className="h-4.5 w-4.5 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Full Name <span className="text-gold">*</span></label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Sarah Jenkins"
                    className={`w-full rounded-xl px-3.5 py-2.5 text-xs border focus:outline-none focus:ring-1 focus:ring-gold ${
                      isDarkMode ? "bg-slate-900 border-slate-850 text-slate-100" : "bg-slate-50 border-slate-200 text-slate-900"
                    }`}
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Email Address <span className="text-gold">*</span></label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="e.g. sarah@company.com"
                    className={`w-full rounded-xl px-3.5 py-2.5 text-xs border focus:outline-none focus:ring-1 focus:ring-gold ${
                      isDarkMode ? "bg-slate-900 border-slate-850 text-slate-100" : "bg-slate-50 border-slate-200 text-slate-900"
                    }`}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Company / Organization</label>
                  <input
                    type="text"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="e.g. Google, McKinsey"
                    className={`w-full rounded-xl px-3.5 py-2.5 text-xs border focus:outline-none focus:ring-1 focus:ring-gold ${
                      isDarkMode ? "bg-slate-900 border-slate-850 text-slate-100" : "bg-slate-50 border-slate-200 text-slate-900"
                    }`}
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Subject <span className="text-gold">*</span></label>
                  <input
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="e.g. Product Manager Interview Schedule"
                    className={`w-full rounded-xl px-3.5 py-2.5 text-xs border focus:outline-none focus:ring-1 focus:ring-gold ${
                      isDarkMode ? "bg-slate-900 border-slate-850 text-slate-100" : "bg-slate-50 border-slate-200 text-slate-900"
                    }`}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Message Body <span className="text-gold">*</span></label>
                <textarea
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Draft your inquiries or proposal specifics..."
                  className={`w-full rounded-xl p-3.5 text-xs border focus:outline-none focus:ring-1 focus:ring-gold resize-none ${
                    isDarkMode ? "bg-slate-900 border-slate-850 text-slate-100" : "bg-slate-50 border-slate-200 text-slate-900"
                  }`}
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-gold hover:bg-gold-hover text-slate-950 font-bold py-3 text-xs transition-colors shadow-md disabled:opacity-50 cursor-pointer"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Transmitting Dispatch...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>Transmit Secure Message</span>
                  </>
                )}
              </button>

            </form>
          </div>

        </div>

      </div>
    </section>
  );
}

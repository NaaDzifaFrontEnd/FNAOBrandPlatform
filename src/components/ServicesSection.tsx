import React from "react";
import { Sparkles, Calendar, Layers, ShieldCheck, HelpCircle, Monitor, BookOpen } from "lucide-react";
import { motion } from "motion/react";

interface ServicesSectionProps {
  isDarkMode: boolean;
}

export default function ServicesSection({ isDarkMode }: ServicesSectionProps) {
  const serviceOfferings = [
    {
      icon: <Layers className="h-5 w-5 text-gold" />,
      title: "Agile & Product Management Consulting",
      description: "Coordinating development squads, drafting detailed, comprehensive PRDs, and defining product roadmaps linked to executive financial business metrics.",
      deliverable: "Product Requirement Documents (PRDs) & Agile Roadmaps"
    },
    {
      icon: <Monitor className="h-5 w-5 text-gold" />,
      title: "UX Strategy & Accessibility Audits",
      description: "Evaluating digital applications against strict WCAG 2.1 AA accessibility guidelines, mapping customer personas, and sketching high-fidelity interfaces.",
      deliverable: "Accessibility Audit report & Interactive Prototypes"
    },
    {
      icon: <BookOpen className="h-5 w-5 text-gold" />,
      title: "Scrum Training & Change Management",
      description: "Mentoring multi-department enterprise structures and non-tech unions to adopt agile rituals, streamlining delivery speeds.",
      deliverable: "Custom Change-Management Seminar Series"
    }
  ];

  return (
    <section className={`py-20 transition-colors duration-300 ${
      isDarkMode ? "bg-slate-950 text-slate-100" : "bg-white text-slate-900"
    }`} id="services-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <p className="text-gold font-mono text-xs uppercase tracking-widest font-semibold">Strategic Value</p>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
            Consulting & Advisory Services
          </h2>
          <div className="h-1 w-12 bg-gold mx-auto rounded"></div>
        </div>

        {/* Services visual cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {serviceOfferings.map((serv, idx) => (
            <div 
              key={idx} 
              className={`p-6 rounded-2xl border flex flex-col justify-between hover:shadow-xl hover:shadow-gold/2 transition-all hover:-translate-y-1 duration-300 ${
                isDarkMode ? "bg-slate-900 border-slate-800/80" : "bg-slate-50 border-slate-150"
              }`}
            >
              <div className="space-y-4">
                <div className="p-3 bg-gold/15 border border-gold/25 text-gold rounded-xl w-fit">
                  {serv.icon}
                </div>
                <div>
                  <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white leading-snug">
                    {serv.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-2 leading-relaxed font-sans font-light">
                    {serv.description}
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800/10 space-y-1.5 text-[11px] font-mono">
                <span className="text-slate-400 uppercase tracking-widest font-bold">Standard Deliverable:</span>
                <p className="text-gold font-bold">{serv.deliverable}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Booking CTA section */}
        <div className={`p-8 rounded-2xl border text-center ${
          isDarkMode ? "bg-slate-900 border-slate-800" : "bg-slate-50 border-slate-150"
        } max-w-2xl mx-auto relative overflow-hidden`}>
          <div className="absolute top-0 left-0 w-24 h-24 bg-blue-500/5 blur-xl pointer-events-none"></div>

          <div className="space-y-5 relative z-10">
            <div className="inline-flex items-center gap-1 bg-gold/10 border border-gold/20 text-gold text-[10px] font-mono px-2.5 py-1 rounded-full uppercase font-bold">
              <Sparkles className="h-3.5 w-3.5 text-glow" />
              <span>Direct Board-level Consultations</span>
            </div>
            
            <div>
              <h4 className="font-display font-bold text-base">Schedule a Strategic Review Clinic</h4>
              <p className="text-xs text-slate-400 mt-1 max-w-md mx-auto leading-relaxed font-sans">
                Book a confidential 30-minute introductory meeting to explore PM roadmap optimization, accessibility audits, or Agile squad structure designs.
              </p>
            </div>

            <button
              onClick={() => alert("Launching Calendly scheduler for introductory consultation session...")}
              className="inline-flex items-center gap-1.5 bg-slate-900 text-gold text-xs font-bold px-6 py-3.5 rounded-xl border border-gold/15 hover:bg-slate-950 transition-colors shadow-md cursor-pointer"
            >
              <Calendar className="h-4 w-4" />
              <span>Book Appointment via Calendly</span>
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}

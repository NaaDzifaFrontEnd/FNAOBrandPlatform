import React from "react";
import { Sparkles, Calendar, BadgeCheck, FileCheck, Award, MessageSquare, Linkedin, Mail } from "lucide-react";
import { motion } from "motion/react";

interface RecruiterPageProps {
  isDarkMode: boolean;
}

export default function RecruiterPage({ isDarkMode }: RecruiterPageProps) {
  const complianceChecklist = [
    { title: "ATS Scanner Verified", desc: "Resume structure optimized with perfect parser keywords, hierarchical lists, and structured PDF formats." },
    { title: "MSc Global Product Development", desc: "MSc in Global Product Development and Management from Cranfield University, UK verified." },
    { title: "Operations Management Certified", desc: "Diploma in Operations Management and professional project management certifications." },
    { title: "ALX AI Career Essentials", desc: "ALX AI Career Essentials Program completion and system coordinator credentials verified." },
    { title: "Workplace Eligibility", desc: "Available for remote international contracts, global hybrid, or relocation arrangements." }
  ];

  return (
    <section className={`py-20 transition-colors duration-300 relative z-10`} id="recruiter-portal">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-1 bg-gold/15 border border-gold/30 text-gold text-[10px] font-mono px-3 py-1 rounded-full uppercase font-bold animate-pulse">
            <Sparkles className="h-3.5 w-3.5 text-glow" />
            <span>Recruiter Gateway</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
            Talent Acquisition & Recruiting Hub
          </h2>
          <p className="text-sm text-slate-400 font-light leading-relaxed max-w-xl mx-auto">
            Review technical compliance checklists, book interviews instantly, and evaluate Freda's core qualifications in real-time.
          </p>
          <div className="h-1 w-12 bg-gold mx-auto rounded"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left: Quick Actions & Calendly triggers */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className={`p-6 rounded-3xl transition-all duration-300 ${
              isDarkMode ? "glass-card-dark text-slate-100" : "glass-card-light text-slate-900 border"
            } space-y-5`}>
              
              <h3 className="font-display font-bold text-sm uppercase tracking-wider text-slate-900 dark:text-white pb-3 border-b border-slate-800/10">
                Direct Scheduling
              </h3>

              <p className="text-xs text-slate-400 leading-relaxed font-sans">
                Book standard candidate vetting, technical loops, or strategic executive scoping sessions directly into Freda's calendar.
              </p>

              <div className="space-y-3">
                <button
                  onClick={() => alert("Launching Calendly: 15-Minute Candidate Vetting Call...")}
                  className="w-full flex items-center justify-between bg-slate-950 border border-gold/20 text-gold text-xs font-semibold px-4 py-3 rounded-xl hover:border-gold transition-colors text-left cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    <span>15-Min Brief Candidate Vetting</span>
                  </span>
                  <span className="text-[10px] font-mono text-slate-400">Book Call</span>
                </button>

                <button
                  onClick={() => alert("Launching Calendly: 45-Minute Deep-Dive Technical Loop...")}
                  className="w-full flex items-center justify-between bg-slate-950 border border-gold/20 text-gold text-xs font-semibold px-4 py-3 rounded-xl hover:border-gold transition-colors text-left cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    <span>45-Min Deep Technical Loop</span>
                  </span>
                  <span className="text-[10px] font-mono text-slate-400">Book Call</span>
                </button>
              </div>

            </div>

            {/* Quick Contact buttons */}
            <div className={`p-6 rounded-3xl transition-all duration-300 ${
              isDarkMode ? "glass-card-dark text-slate-100" : "glass-card-light text-slate-900 border"
            } space-y-4`}>
              <h4 className="font-display font-bold text-xs uppercase tracking-wider text-slate-900 dark:text-white">
                Urgent Recruiting Outreaches
              </h4>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href="mailto:otoofredanaaayorkor@gmail.com?subject=Freda Naa Ayorkor Otoo - Recruiting Inquiry"
                  className="flex items-center justify-center gap-2 bg-slate-950 border border-gold/15 text-gold text-xs font-semibold p-3 rounded-xl hover:bg-slate-900 transition-colors"
                >
                  <Mail className="h-4 w-4" />
                  <span>Email Direct</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/fredanaaayorkorotoo/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-slate-950 border border-gold/15 text-gold text-xs font-semibold p-3 rounded-xl hover:bg-slate-900 transition-colors"
                >
                  <Linkedin className="h-4 w-4" />
                  <span>LinkedIn DM</span>
                </a>
              </div>
            </div>

          </div>

          {/* Right: Technical compliance checklist */}
          <div className="lg:col-span-7">
            <div className={`p-6 sm:p-8 rounded-3xl transition-all duration-300 ${
              isDarkMode ? "glass-card-dark text-slate-100" : "glass-card-light text-slate-900 border"
            } space-y-6`}>
              
              <h3 className="font-display font-bold text-sm uppercase tracking-wider text-slate-900 dark:text-white pb-3 border-b border-slate-800/10">
                Technical Compliance Checklist
              </h3>

              <div className="space-y-4">
                {complianceChecklist.map((item, idx) => (
                  <div key={idx} className="flex gap-4 items-start">
                    <div className="p-1 rounded-full bg-emerald-500/15 text-emerald-500 shrink-0 mt-0.5">
                      <BadgeCheck className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white">
                        {item.title}
                      </h4>
                      <p className="text-xs text-slate-400 leading-relaxed font-sans font-light mt-0.5">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Promo link to Resume Job Aligner AI tab */}
              <div className={`p-4 rounded-xl border border-dashed text-xs ${
                isDarkMode ? "bg-slate-950 border-slate-800 text-slate-300" : "bg-white border-slate-200 text-slate-700"
              } flex flex-col sm:flex-row items-center justify-between gap-4`}>
                <div className="space-y-1">
                  <span className="font-bold flex items-center gap-1 text-gold">
                    <Sparkles className="h-3.5 w-3.5 text-glow" />
                    <span>Dynamic Job Description Aligner</span>
                  </span>
                  <p className="text-[11px] text-slate-400 font-sans leading-relaxed">
                    Instantly compare your specific job posting requirements against Freda's core credentials using our local Gemini AI.
                  </p>
                </div>
                <button
                  onClick={() => {
                    const toggleBtn = document.getElementById("ai-widget-toggle");
                    if (toggleBtn) {
                      toggleBtn.click();
                      // The widget has Job Aligner tab, let's inform user
                    }
                  }}
                  className="bg-slate-900 text-gold border border-gold/10 text-[10px] font-semibold px-4 py-2 rounded-xl hover:bg-slate-950 shrink-0 transition-colors cursor-pointer"
                >
                  Match Job Requirements
                </button>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

import React, { useState, useEffect } from "react";
import { ArrowRight, Sparkles, FileDown, CheckSquare, Award, Monitor, Layers } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface HeroSectionProps {
  setCurrentPage: (page: string) => void;
  onTrackDownload: () => void;
  stats: { views: number; downloads: number; contactCount: number; blogReads: number };
  isDarkMode: boolean;
}

export default function HeroSection({ setCurrentPage, onTrackDownload, stats, isDarkMode }: HeroSectionProps) {
  const titles = [
    "Product Manager",
    "Digital Transformation Specialist",
    "Business Systems Strategist",
    "UX & Product Design Leader"
  ];

  const [titleIdx, setTitleIdx] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTitleIdx((prev) => (prev + 1) % titles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleDownloadResume = () => {
    onTrackDownload();
    // Simulate downloading an elegant professional ATS PDF
    const link = document.createElement("a");
    link.href = "#";
    // We can show an alert or trigger a custom modal
    alert("Downloading Freda Naa Ayorkor Otoo's Executive ATS Resume Package (PDF)...");
  };

  return (
    <section className={`relative overflow-hidden py-16 md:py-24 transition-colors duration-300 ${
      isDarkMode ? "bg-slate-950 text-slate-100" : "bg-white text-slate-900"
    }`} id="hero-section">
      
      {/* Background Ornaments (Elegant gradient blobs) */}
      <div className="absolute top-1/4 left-1/4 -translate-y-1/2 -translate-x-1/2 w-80 h-80 rounded-full bg-blue-500/10 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 translate-y-1/2 translate-x-1/2 w-96 h-96 rounded-full bg-gold/10 blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left: Text Contents */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Elegant Small Label */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-gold/10 text-gold border border-gold/30">
              <Sparkles className="h-3.5 w-3.5 text-glow" />
              <span>LEADERSHIP • STRATEGY • PRODUCT DESIGN</span>
            </div>

            {/* Giant Display Typography */}
            <div className="space-y-2">
              <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-none">
                I Build Digital Products That <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-amber-500 to-gold">Transform Lives</span>
              </h1>
              
              {/* Rotating headline */}
              <div className="h-10 sm:h-12 flex items-center">
                <span className="text-slate-400 font-sans text-lg sm:text-xl md:text-2xl font-medium mr-2">I am a</span>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={titleIdx}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.35 }}
                    className="font-display text-lg sm:text-xl md:text-2xl font-bold text-gold underline decoration-gold/30 decoration-2 underline-offset-4"
                  >
                    {titles[titleIdx]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>

            {/* Mission Statement */}
            <p className="text-sm sm:text-base text-slate-400 leading-relaxed max-w-xl font-sans font-light">
              "I build technology-driven solutions that improve people's lives through thoughtful product strategy, user-centred design, operational excellence, and digital innovation."
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-4">
              <button
                onClick={() => {
                  setCurrentPage("portfolio");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="flex items-center gap-2 bg-slate-900 border border-gold text-gold font-bold text-xs px-6 py-3.5 rounded-xl hover:bg-slate-950 transition-all shadow-lg hover:shadow-gold/10 hover:border-gold-hover group cursor-pointer"
              >
                <span>View Portfolio Case Studies</span>
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={handleDownloadResume}
                className={`flex items-center gap-2 font-semibold text-xs px-6 py-3.5 rounded-xl border transition-all cursor-pointer ${
                  isDarkMode 
                    ? "border-slate-800 bg-slate-900/40 text-slate-200 hover:bg-slate-900" 
                    : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                }`}
              >
                <FileDown className="h-4 w-4 text-gold" />
                <span>Download Executive CV</span>
              </button>

              <button
                onClick={() => {
                  setCurrentPage("contact");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className={`text-xs font-semibold hover:underline decoration-gold underline-offset-4 cursor-pointer ${
                  isDarkMode ? "text-slate-300" : "text-slate-600"
                }`}
              >
                Hire Me Direct
              </button>
            </div>

            {/* Micro recruiter notice bar */}
            <div className={`mt-8 p-3.5 rounded-xl border border-dashed flex items-center gap-3 max-w-lg ${
              isDarkMode ? "bg-slate-950 border-slate-800" : "bg-slate-50 border-slate-200"
            }`}>
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-500 shrink-0">
                <Sparkles className="h-4 w-4" />
              </div>
              <div className="text-xs">
                <span className="font-semibold text-slate-900 dark:text-white">Active Recruiting?</span> Check out the tailored{" "}
                <button 
                  onClick={() => setCurrentPage("recruiter")} 
                  className="text-gold font-bold underline cursor-pointer"
                >
                  Recruiters Portal
                </button>{" "}
                to book interviews and review technical alignment.
              </div>
            </div>

          </div>

          {/* Right: Premium Visual Avatar Card */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative group w-full max-w-[360px]">
              
              {/* Back Card Glow */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-blue-500 to-gold opacity-10 blur-xl group-hover:opacity-25 transition-opacity pointer-events-none"></div>

              {/* Main Card */}
              <div className={`relative rounded-3xl p-6 overflow-hidden transition-all duration-300 ${
                isDarkMode 
                  ? "glass-card-dark text-slate-100" 
                  : "glass-card-light text-slate-900 border"
              }`}>
                {/* Gold corner ornaments */}
                <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-gold/10 to-transparent pointer-events-none"></div>
                <div className="absolute bottom-0 left-0 w-16 h-16 bg-gradient-to-tr from-blue-500/5 to-transparent pointer-events-none"></div>

                {/* Abstract Premium Silhouette / Portrait Placeholder */}
                <div className={`aspect-square w-full rounded-2xl flex flex-col items-center justify-center p-4 mb-5 relative overflow-hidden group/portrait ${
                  isDarkMode ? "glass-item-dark" : "glass-item-light"
                }`}>
                  <div className={`absolute inset-0 opacity-40 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] ${
                    isDarkMode ? "from-slate-900 via-slate-950 to-black" : "from-slate-100 via-white to-slate-50"
                  }`}></div>
                  
                  {/* Subtle vector lines mapping */}
                  <svg className={`absolute inset-0 h-full w-full stroke-slate-900/40 dark:stroke-slate-800 opacity-60`} fill="none">
                    <defs>
                      <pattern id="grid-pattern-hero" width="20" height="20" patternUnits="userSpaceOnUse">
                        <path d="M 20 0 L 0 0 0 20" fill="none" strokeWidth="0.5" stroke="currentColor" />
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#grid-pattern-hero)" />
                  </svg>

                  {/* Elegant Golden Initial Logo Icon */}
                  <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-slate-900/90 border-2 border-gold text-gold shadow-lg shadow-black/40 z-10">
                    <span className="font-display font-bold text-3xl tracking-tighter text-glow">FO</span>
                  </div>

                  <div className="mt-4 text-center z-10 relative">
                    <p className={`font-display font-bold text-base tracking-tight ${isDarkMode ? "text-white" : "text-slate-900"}`}>Freda Naa Ayorkor Otoo</p>
                    <p className="text-[11px] text-slate-400 font-mono tracking-widest uppercase mt-0.5 font-medium">Digital Product Generalist</p>
                    <p className="text-[10px] text-slate-500 font-sans mt-1.5 italic">Accra, Ghana / Remote Available</p>
                  </div>

                  {/* Visual UI telemetry element */}
                  <div className={`absolute bottom-3 left-3 right-3 flex items-center justify-between border rounded px-2.5 py-1.5 text-[9px] font-mono ${
                    isDarkMode ? "border-slate-800 bg-slate-900/70 text-slate-400" : "border-slate-200 bg-white/70 text-slate-600"
                  }`}>
                    <span className="flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400"></span>ACTIVE PMO</span>
                    <span>SCRUM COMPLIANT</span>
                  </div>
                </div>

                {/* Brief bio bullets */}
                <div className="space-y-2.5 text-xs">
                  <div className="flex items-center gap-2">
                    <CheckSquare className="h-4 w-4 text-gold" />
                    <span>8+ Years of Agile Product Orchestration</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Award className="h-4 w-4 text-gold" />
                    <span>Certified Product Owner & Scrum Master</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Monitor className="h-4 w-4 text-gold" />
                    <span>Dual Literacy: Full Tech & C-Suite Business</span>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>

        {/* Stats Section Block */}
        <div className="mt-16 pt-10 border-t border-slate-800/20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            
            <div className="space-y-1">
              <p className="font-display text-3xl md:text-4xl font-extrabold text-gold tracking-tight">8+</p>
              <p className="text-[10px] md:text-xs text-slate-400 uppercase font-mono tracking-widest font-semibold">Years of Experience</p>
            </div>

            <div className="space-y-1">
              <p className="font-display text-3xl md:text-4xl font-extrabold text-gold tracking-tight">25+</p>
              <p className="text-[10px] md:text-xs text-slate-400 uppercase font-mono tracking-widest font-semibold">Completed Projects</p>
            </div>

            <div className="space-y-1">
              <p className="font-display text-3xl md:text-4xl font-extrabold text-gold tracking-tight">4+</p>
              <p className="text-[10px] md:text-xs text-slate-400 uppercase font-mono tracking-widest font-semibold">Industries Led</p>
            </div>

            <div className="space-y-1">
              <p className="font-display text-3xl md:text-4xl font-extrabold text-gold tracking-tight">310+</p>
              <p className="text-[10px] md:text-xs text-slate-400 uppercase font-mono tracking-widest font-semibold">Resume Appreciations</p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

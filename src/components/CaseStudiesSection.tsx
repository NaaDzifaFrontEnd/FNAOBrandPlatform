import React, { useState } from "react";
import { CaseStudy } from "../types";
import { ArrowRight, Filter, Star, Sparkles, Box, CheckCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface CaseStudiesSectionProps {
  caseStudies: CaseStudy[];
  onSelectCaseStudy: (cs: CaseStudy) => void;
  isDarkMode: boolean;
}

export default function CaseStudiesSection({ caseStudies, onSelectCaseStudy, isDarkMode }: CaseStudiesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = ["All", "Product Management", "UI/UX Design", "Project Management", "Strategy"];

  const filtered = activeCategory === "All"
    ? caseStudies
    : caseStudies.filter(cs => cs.category === activeCategory);

  return (
    <section className={`py-20 transition-colors duration-300 ${
      isDarkMode ? "bg-slate-950 text-slate-100" : "bg-white text-slate-900"
    }`} id="case-studies-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <p className="text-gold font-mono text-xs uppercase tracking-widest font-semibold">Portfolio Deep-Dives</p>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
            Featured Case Studies
          </h2>
          <p className="text-sm text-slate-400 font-light leading-relaxed max-w-xl mx-auto">
            Explore authentic product cycles—from contextual field inquiry and competitive wireframing to Scrum roadmap execution and business outcomes.
          </p>
          <div className="h-1 w-12 bg-gold mx-auto rounded"></div>
        </div>

        {/* Categorical Filtering Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 text-xs font-semibold rounded-xl border transition-all cursor-pointer ${
                activeCategory === cat
                  ? "bg-slate-900 border-gold text-gold shadow-md"
                  : isDarkMode
                  ? "border-slate-800 bg-slate-900/40 text-slate-300 hover:text-white"
                  : "border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Case Studies Visual Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filtered.map((cs, idx) => (
              <motion.div
                key={cs.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className={`group rounded-3xl overflow-hidden transition-all duration-300 hover:scale-[1.01] hover:shadow-xl ${
                  isDarkMode 
                    ? "glass-card-dark text-slate-100" 
                    : "glass-card-light text-slate-900 border"
                }`}
              >
                
                {/* Cover Image Block */}
                <div className="relative h-56 w-full overflow-hidden bg-slate-950">
                  <img
                    src={cs.coverImage}
                    alt={cs.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Category overlay */}
                  <div className="absolute top-4 left-4 bg-slate-950/60 backdrop-blur text-gold text-[10px] font-mono tracking-wider font-bold border border-gold/25 rounded px-2.5 py-1 uppercase">
                    {cs.category}
                  </div>
                  {cs.isFeatured && (
                    <div className="absolute top-4 right-4 bg-gold text-slate-950 text-[10px] font-mono tracking-wider font-bold rounded px-2.5 py-1 flex items-center gap-1">
                      <Star className="h-3 w-3 fill-slate-950" />
                      <span>FEATURED</span>
                    </div>
                  )}
                </div>

                {/* Content Block */}
                <div className="p-6 space-y-4">
                  <div>
                    <h3 className="font-display font-extrabold text-lg text-slate-900 dark:text-white group-hover:text-gold transition-colors">
                      {cs.title}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1.5 leading-relaxed font-light">
                      {cs.summary}
                    </p>
                  </div>

                  {/* Highlight Metrics */}
                  <div className="grid grid-cols-3 gap-2 py-3 border-y border-slate-800/10">
                    {cs.metrics.slice(0, 3).map((m, mIdx) => (
                      <div key={mIdx} className="text-center space-y-0.5">
                        <p className="font-display font-bold text-gold text-sm tracking-tight">{m.value}</p>
                        <p className="text-[9px] text-slate-400 uppercase font-mono tracking-widest leading-none font-semibold truncate" title={m.label}>{m.label}</p>
                      </div>
                    ))}
                  </div>

                  {/* Tools Row */}
                  <div className="flex flex-wrap gap-1.5 pt-1.5">
                    {cs.toolsUsed.slice(0, 4).map((tool, tIdx) => (
                      <span
                        key={tIdx}
                        className={`text-[9px] font-mono font-medium px-2 py-0.5 rounded ${
                          isDarkMode ? "bg-slate-950 border border-slate-800 text-slate-300" : "bg-slate-50 border border-slate-200 text-slate-600"
                        }`}
                      >
                        {tool}
                      </span>
                    ))}
                    {cs.toolsUsed.length > 4 && (
                      <span className="text-[9px] font-mono text-slate-400 font-medium self-center ml-1">
                        +{cs.toolsUsed.length - 4} more
                      </span>
                    )}
                  </div>

                  {/* CTA Action */}
                  <div className="pt-2">
                    <button
                      onClick={() => {
                        onSelectCaseStudy(cs);
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className="w-full flex items-center justify-center gap-1.5 bg-slate-900 text-gold text-xs font-semibold py-3 rounded-xl border border-gold/10 group-hover:border-gold/50 group-hover:bg-slate-950 transition-all cursor-pointer"
                    >
                      <span>Read Deep-Dive Case Study</span>
                      <ArrowRight className="h-4.5 w-4.5 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>

                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}

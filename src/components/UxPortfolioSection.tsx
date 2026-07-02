import React, { useState } from "react";
import { Search, Filter, Monitor, Layers, Eye, ShieldCheck, Accessibility } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface UxPortfolioSectionProps {
  isDarkMode: boolean;
}

export default function UxPortfolioSection({ isDarkMode }: UxPortfolioSectionProps) {
  const [activeTab, setActiveTab] = useState<"all" | "wireframes" | "highfi" | "process">("all");
  const [searchQuery, setSearchQuery] = useState("");

  const designStages = [
    {
      step: "01",
      title: "Contextual Empathise",
      desc: "Field interviews and observational inquiries in native dialects to identify practical friction points."
    },
    {
      step: "02",
      title: "Define Objectives",
      desc: "Drafting strict PRDs and mapping customer pain-points directly to strategic enterprise KPIs."
    },
    {
      step: "03",
      title: "Tactical Ideate",
      desc: "Laying out navigation trees, drafting quick cards hierarchies, and analyzing competitors compliance."
    },
    {
      step: "04",
      title: "Interactive Wireframe",
      desc: "Drafting screen flows in Figma with high typography readability and dyslexia-friendly contrast guides."
    }
  ];

  const artifacts = [
    {
      id: "art-1",
      title: "Soil Moisture Dial Dashboard",
      category: "wireframes",
      desc: "Early low-fidelity layout centering an industrial moisture indicator dial, optimizing visual cognitive processing for non-literate workers.",
      image: "https://images.unsplash.com/photo-1586771107445-d3ca888129ff?auto=format&fit=crop&w=600&q=80",
      ratio: "Contrast Ratio 6.2:1 AA Compliant"
    },
    {
      id: "art-2",
      title: "Educational Literature Reader View",
      category: "highfi",
      desc: "High-fidelity reader interfaces showcasing dyslexia-friendly high-contrast modes, dynamic text configurations, and voice readers.",
      image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80",
      ratio: "WCAG 2.1 AAA Contrast Ratio 9.1:1"
    },
    {
      id: "art-3",
      title: "Auditing KPI Panel",
      category: "highfi",
      desc: "Professional slate dashboard displaying teacher competencies, designed with clean data lists, filtering parameters, and secure login modules.",
      image: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=600&q=80",
      ratio: "C-Suite Optimized layout"
    },
    {
      id: "art-4",
      title: "Low-Bandwidth Mobile Payload Mapping",
      category: "process",
      desc: "Data-flow diagram modeling client-side caching sequences to handle severe EDGE connection dropping.",
      image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=600&q=80",
      ratio: "Under 15KB Sync Payload constraint"
    }
  ];

  const filtered = artifacts.filter(art => {
    const matchesTab = activeTab === "all" || art.category === activeTab;
    const matchesSearch = art.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          art.desc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  return (
    <section className={`py-20 transition-colors duration-300 relative z-10`} id="ux-portfolio-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <p className="text-gold font-mono text-xs uppercase tracking-widest font-semibold">Artifacts Gallery</p>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
            UX Design & Process Portfolio
          </h2>
          <p className="text-sm text-slate-400 font-light leading-relaxed max-w-xl mx-auto">
            Review specific UX blueprints. Freda designs with high accessibility, typographic focus, and rigorous field discovery.
          </p>
          <div className="h-1 w-12 bg-gold mx-auto rounded"></div>
        </div>

        {/* Design Thinking Section (4 Stages) */}
        <div className="mb-20">
          <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white mb-8 text-center uppercase tracking-wider">
            Freda's Design Thinking Framework
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {designStages.map((stage, idx) => (
              <div 
                key={idx} 
                className={`p-5 rounded-3xl transition-all duration-300 relative ${
                  isDarkMode ? "glass-card-dark text-slate-100" : "glass-card-light text-slate-900 border"
                }`}
              >
                <span className="absolute top-4 right-4 font-display font-extrabold text-3xl text-gold/10 dark:text-gold/5">
                  {stage.step}
                </span>
                <h4 className="font-display font-bold text-sm text-gold mb-2">{stage.title}</h4>
                <p className="text-[11px] sm:text-xs text-slate-400 leading-relaxed font-sans font-light">
                  {stage.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Search & Tabs Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10 pb-6 border-b border-slate-800/20">
          
          {/* Tabs */}
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: "all", label: "All Artifacts" },
              { id: "wireframes", label: "Wireframes" },
              { id: "highfi", label: "High-Fidelity" },
              { id: "process", label: "Flow Maps & Blueprints" }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
                  activeTab === tab.id
                    ? "bg-slate-900 text-gold border border-gold/10"
                    : isDarkMode
                    ? "text-slate-400 hover:text-white"
                    : "text-slate-600 hover:text-slate-950"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search bar */}
          <div className="relative max-w-xs w-full">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400 pointer-events-none">
              <Search className="h-4 w-4" />
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search design assets..."
              className={`w-full rounded-xl pl-9 pr-4 py-2 text-xs border focus:outline-none focus:ring-1 focus:ring-gold ${
                isDarkMode
                  ? "bg-slate-950 border-slate-850 text-slate-100"
                  : "bg-white border-slate-200 text-slate-900"
              }`}
            />
          </div>

        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filtered.map((art, idx) => (
              <motion.div
                key={art.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                className={`rounded-3xl overflow-hidden transition-all duration-300 hover:scale-[1.01] hover:shadow-lg ${
                  isDarkMode ? "glass-card-dark text-slate-100" : "glass-card-light text-slate-900 border"
                } group/card`}
              >
                <div className="relative aspect-video bg-slate-950 overflow-hidden">
                  <img src={art.image} alt={art.title} className="h-full w-full object-cover transition-transform duration-500 group-hover/card:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity flex items-end p-4">
                    <div className="flex items-center gap-1.5 text-[10px] font-mono text-gold font-semibold bg-slate-950/80 px-2.5 py-1 rounded">
                      <Accessibility className="h-3.5 w-3.5" />
                      <span>{art.ratio}</span>
                    </div>
                  </div>
                </div>

                <div className="p-5 space-y-2">
                  <h4 className="font-display font-extrabold text-sm text-slate-950 dark:text-white group-hover/card:text-gold transition-colors">
                    {art.title}
                  </h4>
                  <p className="text-xs text-slate-400 font-light font-sans leading-relaxed">
                    {art.desc}
                  </p>
                  <div className="pt-2 flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-slate-500">
                    <span>Artifact Class: {art.category}</span>
                    <span className="flex items-center gap-1 text-emerald-500 font-bold">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      <span>APPROVED</span>
                    </span>
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Live Figma embed sandbox placeholder */}
        <div className={`mt-16 p-6 rounded-2xl border text-center ${
          isDarkMode ? "bg-slate-950 border-slate-800" : "bg-white border-slate-150"
        } relative overflow-hidden`}>
          <div className="absolute top-0 right-0 w-24 h-24 bg-gold/5 blur-xl"></div>
          
          <div className="max-w-md mx-auto space-y-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gold/10 text-gold border border-gold/20 mx-auto">
              <Layers className="h-5 w-5" />
            </div>
            <div>
              <h4 className="font-display font-bold text-sm">Interactive Figma Prototypes Workspace</h4>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed font-sans">
                Freda maintains a live sandbox space featuring complex, multi-state interactive checkout forms, school superintendent dashboard boards, and crop calendar widgets.
              </p>
            </div>
            <button
              onClick={() => alert("Redirecting to Freda's secure enterprise Figma prototyping workspace...")}
              className="inline-flex items-center gap-1.5 bg-slate-900 text-gold text-xs font-semibold px-4 py-2 rounded-xl border border-gold/10 hover:bg-slate-950 transition-colors cursor-pointer"
            >
              <span>Explore Figma Prototypes Workspace</span>
              <Eye className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}

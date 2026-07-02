import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import CaseStudiesSection from "./components/CaseStudiesSection";
import CaseStudyDetail from "./components/CaseStudyDetail";
import UxPortfolioSection from "./components/UxPortfolioSection";
import ProjectManagementSection from "./components/ProjectManagementSection";
import BlogSection from "./components/BlogSection";
import ServicesSection from "./components/ServicesSection";
import ResumeSection from "./components/ResumeSection";
import ContactSection from "./components/ContactSection";
import RecruiterPage from "./components/RecruiterPage";
import AdminPanel from "./components/AdminPanel";
import AiAssistantWidget from "./components/AiAssistantWidget";
import { BlogPost, CaseStudy } from "./types";
import { Sparkles, ArrowRight, ShieldCheck } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>("home");
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<CaseStudy | null>(null);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true);

  // Dynamic database states loaded from server API
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [caseStudies, setCaseStudies] = useState<CaseStudy[]>([]);
  const [settings, setSettings] = useState<any>({});
  const [stats, setStats] = useState({
    views: 0,
    downloads: 0,
    contactCount: 0,
    blogReads: 0
  });

  // Fetch all database records from Express server on launch
  const loadContentData = async () => {
    try {
      const response = await fetch("/api/data");
      if (response.ok) {
        const data = await response.json();
        if (data.caseStudies) setCaseStudies(data.caseStudies);
        if (data.blogPosts) setBlogPosts(data.blogPosts);
        if (data.settings) setSettings(data.settings);
        if (data.stats) setStats(data.stats);
      }
    } catch (error) {
      console.error("Failed loading portfolio data from backend server:", error);
    }
  };

  useEffect(() => {
    loadContentData();
  }, []);

  // Sync dark mode style class triggers to html element
  useEffect(() => {
    const root = document.documentElement;
    if (isDarkMode) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [isDarkMode]);

  // Track CV Downloads
  const trackDownload = async () => {
    try {
      const response = await fetch("/api/track-download", { method: "POST" });
      if (response.ok) {
        const data = await response.json();
        setStats((prev) => ({ ...prev, downloads: data.downloads }));
      }
    } catch (err) {
      console.error("Error tracking resume downloads metrics", err);
    }
  };

  // Track Blog Article reads
  const trackBlogRead = async (blog: BlogPost) => {
    try {
      const response = await fetch("/api/track-blog-read", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ blogId: blog.id })
      });
      if (response.ok) {
        const data = await response.json();
        setStats((prev) => ({ ...prev, blogReads: data.blogReads }));
      }
    } catch (err) {
      console.error("Error tracking blog read metrics", err);
    }
  };

  const handleNavigateToProject = (slug: string) => {
    const cs = caseStudies.find(c => c.slug === slug || c.id === slug);
    if (cs) {
      setSelectedCaseStudy(cs);
      setCurrentPage("portfolio");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      setCurrentPage("portfolio");
    }
  };

  // Render Page Content Switcher
  const renderViewContent = () => {
    switch (currentPage) {
      case "home":
        return (
          <div className="space-y-4">
            <HeroSection 
              setCurrentPage={setCurrentPage} 
              onTrackDownload={trackDownload} 
              stats={stats} 
              isDarkMode={isDarkMode} 
            />
            
            {/* Teaser Project Carousel Section */}
            <section className={`py-16 border-y ${isDarkMode ? "bg-slate-950/40 border-slate-900/40" : "bg-slate-50/50 border-slate-100"}`}>
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div>
                    <span className="text-gold font-mono text-[10px] uppercase tracking-widest font-bold">Showcases</span>
                    <h3 className="font-display text-2xl font-extrabold mt-1 text-slate-900 dark:text-white">Teaser Showcases</h3>
                  </div>
                  <button
                    onClick={() => { setCurrentPage("portfolio"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                    className="text-xs font-semibold text-gold flex items-center gap-1 hover:underline cursor-pointer"
                  >
                    <span>Browse All Case Studies</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {caseStudies.slice(0, 2).map((cs) => (
                    <div 
                      key={cs.id}
                      className={`rounded-2xl p-5 flex flex-col sm:flex-row gap-5 items-start transition-all duration-300 hover:scale-[1.01] hover:shadow-lg ${
                        isDarkMode ? "glass-card-dark" : "glass-card-light border"
                      }`}
                    >
                      <img 
                        src={cs.coverImage} 
                        alt={cs.title} 
                        className="w-full sm:w-32 h-28 object-cover rounded-xl shrink-0" 
                      />
                      <div className="space-y-3 flex flex-col justify-between h-full">
                        <div>
                          <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block">{cs.category}</span>
                          <h4 className="font-display font-bold text-sm text-slate-950 dark:text-white leading-snug mt-1">{cs.title}</h4>
                          <p className="text-xs text-slate-400 line-clamp-2 mt-1 leading-relaxed font-sans font-light">{cs.summary}</p>
                        </div>
                        <button
                          onClick={() => {
                            setSelectedCaseStudy(cs);
                            setCurrentPage("portfolio");
                            window.scrollTo({ top: 0, behavior: "smooth" });
                          }}
                          className="text-[11px] text-gold font-bold flex items-center gap-1 hover:underline cursor-pointer"
                        >
                          <span>Explore Deep Dive</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Abbreviated career values block */}
            <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="space-y-2">
                <span className="h-1.5 w-1.5 rounded-full bg-gold inline-block"></span>
                <h4 className="font-display font-bold text-sm">Strategic Governance</h4>
                <p className="text-xs text-slate-400 leading-relaxed font-sans font-light">Freda bridges operational engineering backlogs directly with executive C-suite financial metrics.</p>
              </div>
              <div className="space-y-2">
                <span className="h-1.5 w-1.5 rounded-full bg-gold inline-block"></span>
                <h4 className="font-display font-bold text-sm">Inclusive Engineering</h4>
                <p className="text-xs text-slate-400 leading-relaxed font-sans font-light">Designing with accessible contrast scales and low-bandwidth fallback queues for extreme settings.</p>
              </div>
              <div className="space-y-2">
                <span className="h-1.5 w-1.5 rounded-full bg-gold inline-block"></span>
                <h4 className="font-display font-bold text-sm">Empathetic Co-Design</h4>
                <p className="text-xs text-slate-400 leading-relaxed font-sans font-light">Conducting field diagnostics and labor union co-design workshops to align objective weights.</p>
              </div>
            </section>
          </div>
        );
      case "about":
        return <AboutSection isDarkMode={isDarkMode} />;
      case "portfolio":
        return selectedCaseStudy ? (
          <CaseStudyDetail 
            caseStudy={selectedCaseStudy} 
            onBack={() => setSelectedCaseStudy(null)} 
            isDarkMode={isDarkMode} 
          />
        ) : (
          <CaseStudiesSection 
            caseStudies={caseStudies} 
            onSelectCaseStudy={(cs) => setSelectedCaseStudy(cs)} 
            isDarkMode={isDarkMode} 
          />
        );
      case "ux":
        return <UxPortfolioSection isDarkMode={isDarkMode} />;
      case "agile":
        return <ProjectManagementSection isDarkMode={isDarkMode} />;
      case "blog":
        return (
          <BlogSection 
            blogPosts={blogPosts} 
            onTrackBlogRead={trackBlogRead} 
            isDarkMode={isDarkMode} 
          />
        );
      case "services":
        return <ServicesSection isDarkMode={isDarkMode} />;
      case "resume":
        return <ResumeSection onTrackDownload={trackDownload} isDarkMode={isDarkMode} />;
      case "contact":
        return <ContactSection isDarkMode={isDarkMode} />;
      case "recruiter":
        return <RecruiterPage isDarkMode={isDarkMode} />;
      case "admin":
        return (
          <AdminPanel 
            isDarkMode={isDarkMode} 
            blogPosts={blogPosts} 
            caseStudies={caseStudies} 
          />
        );
      default:
        return <div className="text-center py-20 text-xs text-slate-400 font-sans">View not found.</div>;
    }
  };

  return (
    <div className={`min-h-screen flex flex-col justify-between transition-colors duration-300 font-sans relative overflow-hidden ${
      isDarkMode ? "bg-slate-950 text-slate-100" : "bg-white text-slate-900"
    }`}>
      
      {/* Ambient background accent blurs for true frosted depth */}
      <div className="fixed top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-brand-blue/10 dark:bg-brand-blue/12 blur-[120px] pointer-events-none z-0"></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-gold/5 dark:bg-gold/8 blur-[140px] pointer-events-none z-0"></div>
      <div className="fixed top-[45%] right-[10%] w-[400px] h-[400px] rounded-full bg-purple-500/5 dark:bg-purple-500/6 blur-[130px] pointer-events-none z-0"></div>

      {/* Top Navigation */}
      <Navbar 
        currentPage={currentPage} 
        setCurrentPage={(page) => {
          setCurrentPage(page);
          setSelectedCaseStudy(null); // Reset detail study if tab changes
        }} 
        isDarkMode={isDarkMode} 
        setIsDarkMode={setIsDarkMode} 
      />

      {/* Primary Layout Frame */}
      <main className="flex-grow relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage + (selectedCaseStudy ? `-${selectedCaseStudy.id}` : "")}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
          >
            {renderViewContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Floating AI Envoy Envoy Widget */}
      <AiAssistantWidget onNavigateToProject={handleNavigateToProject} isDarkMode={isDarkMode} />

      {/* Modern Footers */}
      <Footer 
        setCurrentPage={(page) => {
          setCurrentPage(page);
          setSelectedCaseStudy(null);
        }} 
        isDarkMode={isDarkMode} 
      />

    </div>
  );
}

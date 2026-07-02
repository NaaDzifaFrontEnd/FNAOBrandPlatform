import React, { useState } from "react";
import { BlogPost } from "../types";
import { Search, BookOpen, Clock, Calendar, ArrowLeft, ArrowUpRight, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface BlogSectionProps {
  blogPosts: BlogPost[];
  onTrackBlogRead: (blog: BlogPost) => void;
  isDarkMode: boolean;
}

export default function BlogSection({ blogPosts, onTrackBlogRead, isDarkMode }: BlogSectionProps) {
  const [selectedBlog, setSelectedBlog] = useState<BlogPost | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Product Management", "UI/UX Design", "Leadership", "Technology", "Career"];

  const handleReadBlog = (blog: BlogPost) => {
    setSelectedBlog(blog);
    onTrackBlogRead(blog);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const filtered = blogPosts.filter(bp => {
    const matchesCategory = selectedCategory === "All" || bp.category === selectedCategory;
    const matchesSearch = bp.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          bp.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          bp.content.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section className={`py-20 transition-colors duration-300 relative z-10`} id="blog-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <AnimatePresence mode="wait">
          {!selectedBlog ? (
            <motion.div
              key="catalog"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="space-y-12"
            >
              {/* Header Block */}
              <div className="text-center max-w-3xl mx-auto space-y-3">
                <p className="text-gold font-mono text-xs uppercase tracking-widest font-semibold">Strategic Insights</p>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
                  Product Leadership & Transformation Journal
                </h2>
                <p className="text-sm text-slate-400 font-light leading-relaxed max-w-xl mx-auto">
                  Essays on localized design constraints, union stakeholder co-design, and business-to-engineering translate loops.
                </p>
                <div className="h-1 w-12 bg-gold mx-auto rounded"></div>
              </div>

              {/* Filtering Controls */}
              <div className="flex flex-col md:flex-row items-center justify-between gap-4 border-b border-slate-800/15 pb-6">
                {/* Categories */}
                <div className="flex flex-wrap gap-1.5 justify-center md:justify-start">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg border transition-all cursor-pointer ${
                        selectedCategory === cat
                          ? "bg-slate-900 border-gold text-gold shadow-sm"
                          : isDarkMode
                          ? "border-slate-800 bg-slate-950 text-slate-400 hover:text-white"
                          : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                {/* Search Bar */}
                <div className="relative max-w-xs w-full">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                    <Search className="h-4 w-4" />
                  </span>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search articles..."
                    className={`w-full rounded-xl pl-9 pr-4 py-2 text-xs border focus:outline-none focus:ring-1 focus:ring-gold ${
                      isDarkMode
                        ? "bg-slate-950 border-slate-850 text-slate-100"
                        : "bg-white border-slate-200 text-slate-900"
                    }`}
                  />
                </div>
              </div>

              {/* Blog Catalog Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {filtered.map((bp, idx) => (
                  <article
                    key={bp.id}
                    className={`group rounded-3xl overflow-hidden flex flex-col justify-between transition-all duration-300 hover:scale-[1.01] hover:shadow-xl ${
                      isDarkMode 
                        ? "glass-card-dark text-slate-100" 
                        : "glass-card-light text-slate-900 border"
                    }`}
                  >
                    <div>
                      <div className="relative h-48 bg-slate-950 overflow-hidden">
                        <img src={bp.coverImage} alt={bp.title} referrerPolicy="no-referrer" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                        <div className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur text-gold text-[9px] font-mono tracking-wider font-bold border border-gold/15 rounded px-2 py-0.5 uppercase">
                          {bp.category}
                        </div>
                      </div>

                      <div className="p-5 space-y-2.5">
                        <div className="flex items-center gap-3 text-[10px] font-mono text-slate-400">
                          <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {bp.date}</span>
                          <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {bp.readTime}</span>
                        </div>
                        <h3 className="font-display font-extrabold text-sm text-slate-950 dark:text-white group-hover:text-gold transition-colors leading-snug">
                          {bp.title}
                        </h3>
                        <p className="text-xs text-slate-400 font-light font-sans leading-relaxed">
                          {bp.excerpt}
                        </p>
                      </div>
                    </div>

                    <div className="p-5 pt-0">
                      <button
                        onClick={() => handleReadBlog(bp)}
                        className="w-full flex items-center justify-center gap-1.5 bg-slate-900 text-gold text-xs font-semibold py-2.5 rounded-xl border border-gold/10 hover:bg-slate-950 transition-all cursor-pointer"
                      >
                        <span>Read Article</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>

              {filtered.length === 0 && (
                <div className="text-center py-12 text-slate-400 font-sans text-xs">
                  No insights match your filter parameters.
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="reader"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.3 }}
              className="max-w-3xl mx-auto space-y-8"
            >
              {/* Back CTA */}
              <button
                onClick={() => setSelectedBlog(null)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold hover:underline cursor-pointer group"
              >
                <ArrowLeft className="h-4 w-4 group-hover:-translate-x-0.5 transition-transform" />
                <span>Return to Insights Catalog</span>
              </button>

              {/* Cover Banner */}
              <div className="rounded-2xl overflow-hidden aspect-video bg-slate-950 border border-slate-800">
                <img src={selectedBlog.coverImage} alt={selectedBlog.title} referrerPolicy="no-referrer" className="h-full w-full object-cover" />
              </div>

              {/* Meta */}
              <div className="space-y-4 pb-6 border-b border-slate-800/10">
                <span className="inline-block text-[10px] font-mono font-bold tracking-widest uppercase px-2 py-0.5 rounded bg-gold/15 border border-gold/30 text-gold">
                  {selectedBlog.category}
                </span>
                <h1 className="font-display text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight">
                  {selectedBlog.title}
                </h1>
                <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-400">
                  <span>Author: {selectedBlog.author}</span>
                  <span>•</span>
                  <span>Published: {selectedBlog.date}</span>
                  <span>•</span>
                  <span>{selectedBlog.readTime}</span>
                </div>
              </div>

              {/* Body Text */}
              <div className={`text-xs sm:text-sm leading-relaxed font-sans font-light space-y-5 whitespace-pre-line ${
                isDarkMode ? "text-slate-300" : "text-slate-700"
              }`}>
                {selectedBlog.content}
              </div>

              {/* Interactive AI Blog chat promoter */}
              <div className={`p-5 rounded-2xl border border-dashed flex flex-col sm:flex-row items-center gap-4 justify-between ${
                isDarkMode ? "bg-slate-950 border-slate-850" : "bg-slate-50 border-slate-200"
              }`}>
                <div className="space-y-1">
                  <h4 className="font-display font-bold text-xs flex items-center gap-1.5">
                    <Sparkles className="h-3.5 w-3.5 text-gold text-glow" />
                    <span>Have questions about this article?</span>
                  </h4>
                  <p className="text-[11px] text-slate-400 font-sans">
                    Ask Freda's AI Assistant for instant article digests, key takeaways, or strategic applications.
                  </p>
                </div>
                <button
                  onClick={() => {
                    const toggleBtn = document.getElementById("ai-widget-toggle");
                    if (toggleBtn) {
                      toggleBtn.click();
                      // Change focus inside the ai widget (optional, standard click helps open it)
                    }
                  }}
                  className="bg-slate-900 text-gold border border-gold/10 text-[10px] font-semibold px-4 py-2 rounded-xl hover:bg-slate-950 transition-colors shrink-0 cursor-pointer"
                >
                  Ask Freda's AI Assistant
                </button>
              </div>

              {/* End Navigator */}
              <div className="pt-8 border-t border-slate-800/15 text-center">
                <button
                  onClick={() => setSelectedBlog(null)}
                  className="flex items-center gap-1.5 bg-slate-900 text-gold text-xs font-bold px-6 py-3.5 rounded-xl border border-gold/10 hover:bg-slate-950 transition-all cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Return to Catalog Directory</span>
                </button>
              </div>

            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}

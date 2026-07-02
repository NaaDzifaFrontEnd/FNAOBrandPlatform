import React from "react";
import { Sun, Moon, Sparkles, Menu, X, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface NavbarProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
  isDarkMode: boolean;
  setIsDarkMode: (dark: boolean) => void;
}

export default function Navbar({ currentPage, setCurrentPage, isDarkMode, setIsDarkMode }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "portfolio", label: "Case Studies" },
    { id: "ux", label: "UX Gallery" },
    { id: "agile", label: "Agile & PM" },
    { id: "blog", label: "Insights" },
    { id: "services", label: "Services" },
    { id: "resume", label: "Resume" },
    { id: "contact", label: "Contact" }
  ];

  return (
    <header className={`sticky top-0 z-40 transition-all duration-300 ${
      isDarkMode 
        ? "glass-nav-dark text-slate-100" 
        : "glass-nav-light text-slate-900"
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18">
          
          {/* Logo Brand */}
          <div 
            onClick={() => setCurrentPage("home")} 
            className="flex items-center gap-2 cursor-pointer group"
          >
            <div className={`flex h-9 w-9 items-center justify-center rounded-lg text-gold border shadow-sm transition-all group-hover:scale-105 ${
              isDarkMode ? "bg-slate-900/60 border-gold/40" : "bg-white/80 border-gold/30"
            }`}>
              <span className="font-display font-bold text-base tracking-tighter">FO</span>
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-sm tracking-tight leading-none group-hover:text-gold transition-colors">Freda Naa Ayorkor Otoo</span>
              <span className="text-[10px] text-slate-400 font-sans tracking-widest uppercase mt-0.5 font-medium">Product & UX Leader</span>
            </div>
          </div>

          {/* Desktop Nav Items */}
          <nav className="hidden lg:flex items-center gap-1.5">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentPage(item.id);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all duration-200 cursor-pointer ${
                  currentPage === item.id
                    ? isDarkMode 
                      ? "bg-gold/15 text-gold border border-gold/40 shadow-[0_0_15px_rgba(212,175,55,0.15)]" 
                      : "bg-gold/10 text-gold-hover border border-gold/30"
                    : isDarkMode
                    ? "text-slate-300 hover:text-white hover:bg-white/5"
                    : "text-slate-600 hover:text-slate-950 hover:bg-black/5"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right Accessories */}
          <div className="hidden sm:flex items-center gap-3">
            {/* Theme Toggle */}
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                isDarkMode 
                  ? "border-slate-800 text-slate-400 hover:text-yellow-400 hover:bg-slate-900/60" 
                  : "border-slate-200 text-slate-600 hover:text-slate-950 hover:bg-slate-50"
              }`}
              title="Toggle Theme"
            >
              {isDarkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            {/* Recruiter Page CTA */}
            <button
              onClick={() => setCurrentPage("recruiter")}
              className={`flex items-center gap-1.5 border text-gold text-xs font-semibold px-4 py-2 rounded-lg shadow-md transition-all duration-300 group cursor-pointer ${
                isDarkMode 
                  ? "bg-slate-900/80 border-gold/40 hover:bg-slate-950 hover:border-gold" 
                  : "bg-white border-gold/30 hover:bg-slate-50 hover:border-gold-hover"
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>For Recruiters</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-60 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>

            {/* Admin Dashboard Entry */}
            <button
              onClick={() => setCurrentPage("admin")}
              className={`text-[10px] uppercase font-mono px-2 py-1 rounded border tracking-wider transition-colors cursor-pointer ${
                currentPage === "admin"
                  ? "border-gold text-gold bg-slate-900"
                  : isDarkMode
                  ? "border-slate-800 text-slate-400 hover:text-slate-100"
                  : "border-slate-200 text-slate-500 hover:text-slate-950"
              }`}
            >
              Console
            </button>
          </div>

          {/* Mobile Menu & Theme buttons */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                isDarkMode 
                  ? "border-slate-800 text-slate-400 hover:text-yellow-400" 
                  : "border-slate-200 text-slate-600 hover:text-slate-950"
              }`}
            >
              {isDarkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                isDarkMode ? "border-slate-800 text-slate-300" : "border-slate-200 text-slate-700"
              }`}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className={`lg:hidden border-t ${
              isDarkMode ? "bg-slate-950 border-slate-900" : "bg-white border-slate-100"
            }`}
          >
            <div className="px-4 py-3 space-y-1.5">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setCurrentPage(item.id);
                    setMobileMenuOpen(false);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className={`w-full text-left px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                    currentPage === item.id
                      ? "bg-slate-900 text-gold"
                      : isDarkMode
                      ? "text-slate-300 hover:bg-slate-900"
                      : "text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <div className="pt-3 border-t border-slate-800/20 flex flex-col gap-2">
                <button
                  onClick={() => {
                    setCurrentPage("recruiter");
                    setMobileMenuOpen(false);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="w-full flex items-center justify-center gap-1.5 bg-slate-900 border border-gold/40 text-gold font-semibold py-2.5 rounded-lg text-xs cursor-pointer"
                >
                  <Sparkles className="h-3.5 w-3.5 animate-pulse" />
                  <span>For Recruiters Portal</span>
                </button>
                <button
                  onClick={() => {
                    setCurrentPage("admin");
                    setMobileMenuOpen(false);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="w-full text-center py-2 text-xs font-mono tracking-wider border border-slate-800 text-slate-400 hover:text-white cursor-pointer"
                >
                  Admin Console
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

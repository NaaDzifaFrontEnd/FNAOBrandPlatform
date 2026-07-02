import React from "react";
import { Linkedin, Github, Figma, Mail, ArrowUp } from "lucide-react";

interface FooterProps {
  setCurrentPage: (page: string) => void;
  isDarkMode: boolean;
}

export default function Footer({ setCurrentPage, isDarkMode }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className={`border-t transition-colors duration-300 ${
      isDarkMode 
        ? "bg-slate-950 border-slate-900 text-slate-400" 
        : "bg-slate-50 border-slate-100 text-slate-500"
    } py-12`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Col 1: Brand & Description */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => setCurrentPage("home")}>
              <div className="flex h-8 w-8 items-center justify-center rounded bg-slate-900 text-gold border border-gold/20">
                <span className="font-display font-bold text-sm tracking-tighter">FO</span>
              </div>
              <span className="font-display font-bold text-sm text-slate-900 dark:text-white">Freda Naa Ayorkor Otoo</span>
            </div>
            <p className="text-xs leading-relaxed max-w-sm">
              An elite, forward-thinking Product Leader, User Experience Strategist, and Agile Coordinator specializing in creating accessible, secure, and digitally transformative applications that bridge human constraints with robust industrial code.
            </p>
          </div>

          {/* Col 2: Shortcuts */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-white mb-4">Navigations</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => { setCurrentPage("home"); scrollToTop(); }} className="hover:text-gold transition-colors cursor-pointer">Home Overview</button>
              </li>
              <li>
                <button onClick={() => { setCurrentPage("about"); scrollToTop(); }} className="hover:text-gold transition-colors cursor-pointer">Career Biography</button>
              </li>
              <li>
                <button onClick={() => { setCurrentPage("portfolio"); scrollToTop(); }} className="hover:text-gold transition-colors cursor-pointer">Product Case Studies</button>
              </li>
              <li>
                <button onClick={() => { setCurrentPage("ux"); scrollToTop(); }} className="hover:text-gold transition-colors cursor-pointer">UX Design Portfolio</button>
              </li>
              <li>
                <button onClick={() => { setCurrentPage("agile"); scrollToTop(); }} className="hover:text-gold transition-colors cursor-pointer">Agile PMO Systems</button>
              </li>
            </ul>
          </div>

          {/* Col 3: Social/Contact */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-white mb-4">Direct Links</h4>
            <div className="flex items-center gap-3 mb-4">
              <a href="https://www.linkedin.com/in/fredanaaayorkorotoo/" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-slate-900/10 dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:text-gold transition-colors" title="LinkedIn">
                <Linkedin className="h-4 w-4" />
              </a>
              <a href="https://github.com/freda-otoo" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-slate-900/10 dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:text-gold transition-colors" title="GitHub">
                <Github className="h-4 w-4" />
              </a>
              <a href="https://figma.com/@freda-otoo" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-slate-900/10 dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:text-gold transition-colors" title="Figma">
                <Figma className="h-4 w-4" />
              </a>
              <a href="mailto:otoofredanaaayorkor@gmail.com" className="p-2 rounded-lg bg-slate-900/10 dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:text-gold transition-colors" title="Email">
                <Mail className="h-4 w-4" />
              </a>
            </div>
            <p className="text-[11px]">Accra, Ghana / Remote Available</p>
          </div>

        </div>

        {/* Bottom copyright & top trigger */}
        <div className="mt-12 pt-8 border-t border-slate-200 dark:border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>© 2026 Freda Naa Ayorkor Otoo. All rights reserved. Built with React, Vite & Gemini AI.</p>
          <button 
            onClick={scrollToTop}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-900 hover:text-gold hover:border-gold/30 transition-all cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}

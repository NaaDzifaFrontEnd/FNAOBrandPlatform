import React, { useState, useEffect } from "react";
import { Mail, ShieldCheck, Key, RefreshCw, Layers, Eye, FileSpreadsheet, Lock, Sparkles, LogOut, CheckCircle, Save, Loader2 } from "lucide-react";
import { BlogPost, CaseStudy, ContactMessage } from "../types";

interface AdminPanelProps {
  isDarkMode: boolean;
  blogPosts: BlogPost[];
  caseStudies: CaseStudy[];
}

export default function AdminPanel({ isDarkMode, blogPosts, caseStudies }: AdminPanelProps) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [analytics, setAnalytics] = useState({
    views: 0,
    downloads: 0,
    contactCount: 0,
    blogReads: 0
  });

  const [settings, setSettings] = useState({
    siteTitle: "Freda Naa Ayorkor Otoo",
    headline: "Product Manager & UX Design Leader",
    mission: "I build technology-driven solutions that improve people's lives through thoughtful product strategy, user-centred design, operational excellence, and digital innovation.",
    contactEmail: "otoofredanaaayorkor@gmail.com"
  });

  const [saveLoading, setSaveLoading] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Load Admin Data (Messages & Statistics)
  const loadAdminData = async () => {
    try {
      const response = await fetch("/api/data");
      if (response.ok) {
        const data = await response.json();
        if (data.messages) setMessages(data.messages);
        if (data.stats) setAnalytics(data.stats);
        if (data.settings) setSettings(data.settings);
      }
    } catch (err) {
      console.error("Failed loading administrative logs", err);
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === "freda-pass-2026") {
      setIsAuthenticated(true);
      setError("");
      loadAdminData();
    } else {
      setError("Incorrect management credentials.");
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaveLoading(true);
    setSaveSuccess(false);

    try {
      const response = await fetch("/api/admin/settings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": "Bearer freda-pass-2026"
        },
        body: JSON.stringify(settings)
      });
      if (response.ok) {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
      } else {
        throw new Error("Failed to update settings.");
      }
    } catch (err) {
      alert("Error persisting configurations.");
    } finally {
      setSaveLoading(false);
    }
  };

  const handleClearDatabaseMessages = async () => {
    if (!confirm("Are you sure you want to flush visitor message logs?")) return;
    try {
      const response = await fetch("/api/admin/clear-messages", {
        method: "POST",
        headers: { "Authorization": "Bearer freda-pass-2026" }
      });
      if (response.ok) {
        setMessages([]);
        alert("Visitor dispatches purged successfully.");
      }
    } catch (err) {
      alert("Error flushing logs.");
    }
  };

  if (!isAuthenticated) {
    return (
      <div className={`py-24 px-4 max-w-md mx-auto transition-colors duration-300`}>
        <div className={`p-6 sm:p-8 rounded-2xl border text-center space-y-5 ${
          isDarkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-150 shadow-md"
        }`}>
          <div className="p-3 bg-gold/10 text-gold border border-gold/20 rounded-xl w-fit mx-auto">
            <Lock className="h-6 w-6" />
          </div>
          <div>
            <h2 className="font-display font-extrabold text-base">Administrative Console</h2>
            <p className="text-[11px] text-slate-400 mt-0.5 font-sans leading-relaxed">
              Unlock system configurations, review secure visitor message logs, and track real-time analytics.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            {error && <p className="text-xs text-rose-500 font-sans font-medium">{error}</p>}
            
            <div className="space-y-1 text-left">
              <label className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block">Access Token</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                  <Key className="h-4 w-4" />
                </span>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter system access token..."
                  className={`w-full rounded-xl pl-9 pr-4 py-2.5 text-xs border focus:outline-none focus:ring-1 focus:ring-gold ${
                    isDarkMode ? "bg-slate-950 border-slate-850 text-slate-100" : "bg-slate-50 border-slate-200 text-slate-900"
                  }`}
                />
              </div>
              <span className="text-[10px] text-slate-500 block mt-1">Hint: Use <code className="bg-slate-900 px-1 py-0.5 rounded text-gold text-[9px]">freda-pass-2026</code> to authorize bypass.</span>
            </div>

            <button
              type="submit"
              className="w-full bg-slate-950 border border-gold/40 hover:border-gold text-gold font-bold py-2.5 rounded-xl text-xs transition-all cursor-pointer"
            >
              Unlock Console
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <section className={`py-12 md:py-16 transition-colors duration-300 ${
      isDarkMode ? "bg-slate-950 text-slate-100" : "bg-white text-slate-900"
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header Console controls */}
        <div className="flex items-center justify-between border-b border-slate-800/20 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <h2 className="font-display font-extrabold text-base uppercase tracking-wider text-slate-950 dark:text-white">Freda Console</h2>
            </div>
            <p className="text-[10px] text-slate-400 font-sans">Authorized Session • Security Status: Secure</p>
          </div>

          <button
            onClick={() => setIsAuthenticated(false)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-rose-500/20 bg-rose-500/10 text-rose-500 text-xs font-semibold hover:bg-rose-500/20 transition-all cursor-pointer"
          >
            <LogOut className="h-4 w-4" />
            <span>Lock Session</span>
          </button>
        </div>

        {/* Dashboard statistics meters */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className={`p-4 rounded-xl border ${isDarkMode ? "bg-slate-900 border-slate-800" : "bg-slate-50 border-slate-150"}`}>
            <span className="text-[9px] font-mono text-slate-400 uppercase font-bold tracking-widest block">Total Page Views</span>
            <span className="font-display font-bold text-xl text-slate-950 dark:text-white">{analytics.views}</span>
          </div>
          <div className={`p-4 rounded-xl border ${isDarkMode ? "bg-slate-900 border-slate-800" : "bg-slate-50 border-slate-150"}`}>
            <span className="text-[9px] font-mono text-slate-400 uppercase font-bold tracking-widest block">CV Downloads Count</span>
            <span className="font-display font-bold text-xl text-slate-950 dark:text-white">{analytics.downloads}</span>
          </div>
          <div className={`p-4 rounded-xl border ${isDarkMode ? "bg-slate-900 border-slate-800" : "bg-slate-50 border-slate-150"}`}>
            <span className="text-[9px] font-mono text-slate-400 uppercase font-bold tracking-widest block">Inbound Message Leads</span>
            <span className="font-display font-bold text-xl text-slate-950 dark:text-white">{analytics.contactCount}</span>
          </div>
          <div className={`p-4 rounded-xl border ${isDarkMode ? "bg-slate-900 border-slate-800" : "bg-slate-50 border-slate-150"}`}>
            <span className="text-[9px] font-mono text-slate-400 uppercase font-bold tracking-widest block">Blog Reads Overviews</span>
            <span className="font-display font-bold text-xl text-slate-950 dark:text-white">{analytics.blogReads}</span>
          </div>
        </div>

        {/* Configurations edit panel & Dispatches side-by-side */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* CMS Configurations Form */}
          <div className="lg:col-span-5">
            <form onSubmit={handleSaveSettings} className={`p-6 rounded-2xl border space-y-4 ${
              isDarkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-150"
            }`}>
              
              <h3 className="font-display font-bold text-sm uppercase tracking-wider text-slate-900 dark:text-white pb-2.5 border-b border-slate-850">
                Site Configurations
              </h3>

              {saveSuccess && (
                <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 text-xs flex gap-2 items-center">
                  <CheckCircle className="h-4.5 w-4.5" />
                  <span>Configurations synchronized!</span>
                </div>
              )}

              <div className="space-y-1.5">
                <label className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block">Portfolio Site Title</label>
                <input
                  type="text"
                  required
                  value={settings.siteTitle}
                  onChange={(e) => setSettings({ ...settings, siteTitle: e.target.value })}
                  className={`w-full rounded-xl px-3 py-2 text-xs border focus:outline-none focus:ring-1 focus:ring-gold ${
                    isDarkMode ? "bg-slate-950 border-slate-850 text-slate-100" : "bg-slate-50 border-slate-200 text-slate-900"
                  }`}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block">Professional Headline</label>
                <input
                  type="text"
                  required
                  value={settings.headline}
                  onChange={(e) => setSettings({ ...settings, headline: e.target.value })}
                  className={`w-full rounded-xl px-3 py-2 text-xs border focus:outline-none focus:ring-1 focus:ring-gold ${
                    isDarkMode ? "bg-slate-950 border-slate-850 text-slate-100" : "bg-slate-50 border-slate-200 text-slate-900"
                  }`}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block">Primary Mission Statement</label>
                <textarea
                  required
                  rows={4}
                  value={settings.mission}
                  onChange={(e) => setSettings({ ...settings, mission: e.target.value })}
                  className={`w-full rounded-xl p-3 text-xs border focus:outline-none focus:ring-1 focus:ring-gold resize-none ${
                    isDarkMode ? "bg-slate-950 border-slate-850 text-slate-100" : "bg-slate-50 border-slate-200 text-slate-900"
                  }`}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block">Primary Contact Target Email</label>
                <input
                  type="email"
                  required
                  value={settings.contactEmail}
                  onChange={(e) => setSettings({ ...settings, contactEmail: e.target.value })}
                  className={`w-full rounded-xl px-3 py-2 text-xs border focus:outline-none focus:ring-1 focus:ring-gold ${
                    isDarkMode ? "bg-slate-950 border-slate-850 text-slate-100" : "bg-slate-50 border-slate-200 text-slate-900"
                  }`}
                />
              </div>

              <button
                type="submit"
                disabled={saveLoading}
                className="w-full flex items-center justify-center gap-1.5 rounded-xl bg-gold hover:bg-gold-hover text-slate-950 font-bold py-2.5 text-xs transition-colors shadow cursor-pointer"
              >
                {saveLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                <span>Save Live Configurations</span>
              </button>

            </form>
          </div>

          {/* Visitor Dispatches Log Viewer */}
          <div className="lg:col-span-7 space-y-4">
            <div className={`p-6 rounded-2xl border ${
              isDarkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-150"
            }`}>
              
              <div className="flex items-center justify-between pb-3 border-b border-slate-850 mb-4">
                <h3 className="font-display font-bold text-sm uppercase tracking-wider text-slate-900 dark:text-white">
                  Visitor Dispatches logs ({messages.length})
                </h3>
                <button
                  onClick={handleClearDatabaseMessages}
                  className="text-[10px] uppercase font-mono text-rose-500 hover:underline cursor-pointer"
                >
                  Clear Dispatches
                </button>
              </div>

              <div className="space-y-3.5 max-h-[460px] overflow-y-auto pr-2 custom-scrollbar">
                {messages.map((msg, idx) => (
                  <div key={idx} className={`p-4 rounded-xl border space-y-2 ${
                    isDarkMode ? "bg-slate-950 border-slate-850" : "bg-slate-50 border-slate-200"
                  }`}>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-[10px] font-mono text-slate-400">
                      <span className="font-bold text-gold">{msg.name} ({msg.email})</span>
                      <span>{msg.date || "Just now"}</span>
                    </div>
                    <div>
                      <span className="text-[10px] font-mono text-slate-500 uppercase font-semibold">Subject: {msg.subject}</span>
                      {msg.company && <span className="text-[9px] bg-slate-900 text-slate-400 px-1.5 py-0.5 rounded ml-2 uppercase font-mono font-bold">At: {msg.company}</span>}
                    </div>
                    <p className="text-xs text-slate-400 font-sans font-light leading-relaxed">
                      {msg.message}
                    </p>
                    <div className="pt-2 text-right">
                      <a
                        href={`mailto:${msg.email}?subject=RE: ${msg.subject}`}
                        className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold text-gold hover:underline"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        <span>Direct Reply Email</span>
                      </a>
                    </div>
                  </div>
                ))}

                {messages.length === 0 && (
                  <div className="text-center py-12 text-slate-400 font-sans text-xs italic">
                    No visitor messages recorded inside database yet.
                  </div>
                )}
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

import React, { useState } from "react";
import { ClipboardList, Play, ShieldAlert, Users, Layers, AlertCircle, FileSpreadsheet, Plus, HelpCircle, CheckSquare } from "lucide-react";
import { motion } from "motion/react";

interface ProjectManagementSectionProps {
  isDarkMode: boolean;
}

export default function ProjectManagementSection({ isDarkMode }: ProjectManagementSectionProps) {
  const [tasks, setTasks] = useState([
    { id: "t1", title: "Refine Low-Bandwidth Sync PRD", status: "done", priority: "High", story: "As a farmer, I want lightweight soil sync..." },
    { id: "t2", title: "Conduct Union Onboarding Co-Design Clinics", status: "done", priority: "High", story: "As an evaluator, I want transparent voting..." },
    { id: "t3", title: "Perform WCAG 2.1 Contrast Accessibility Audit", status: "inprogress", priority: "Medium", story: "As a student, I want dyslexia adjustments..." },
    { id: "t4", title: "Construct IT-to-Business ROI Mapping Spreadsheet", status: "inprogress", priority: "High", story: "As CFO, I want IT roadmap connected directly to P&L..." },
    { id: "t5", title: "Integrate Soil Kalman Filter Outliers Firmware", status: "todo", priority: "High", story: "As an embedded eng, I want smoothed moisture plots..." },
    { id: "t6", title: "Configure SSL 443 Port Reverse Proxies", status: "todo", priority: "Medium", story: "As school admin, I want secure regional firewall passes..." }
  ]);

  const [risks, setRisks] = useState([
    {
      id: "r1",
      risk: "Local network blackout stalls device syncing during harvest seasons",
      probability: "High",
      impact: "High",
      mitigation: "Implement robust client-side SQLite/localStorage queue compiling debounced logs, with automatic background upload triggers on network stabilization.",
      status: "Mitigated"
    },
    {
      id: "r2",
      risk: "Union pushback due to scoring algorithm subjectivity concerns",
      probability: "Medium",
      impact: "High",
      mitigation: "Host cooperative workshops involving union coordinators directly in scoring weight balances and algorithm equations configurations.",
      status: "Mitigated"
    },
    {
      id: "r3",
      risk: "Outmoded school browsers fail modern CSS grids rendering",
      probability: "Low",
      impact: "Medium",
      mitigation: "Utilize strict legacy CSS fallbacks and test rendering pipelines via WCAG emulator services.",
      status: "Open"
    }
  ]);

  const moveTask = (id: string, newStatus: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, status: newStatus } : t));
  };

  return (
    <section className={`py-20 transition-colors duration-300 relative z-10`} id="project-management-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <p className="text-gold font-mono text-xs uppercase tracking-widest font-semibold">Agile Operations</p>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
            Project Management & Scrum Governance
          </h2>
          <p className="text-sm text-slate-400 font-light leading-relaxed max-w-xl mx-auto">
            Review live sprint board simulations and risk management portfolios that prove Freda's operational precision.
          </p>
          <div className="h-1 w-12 bg-gold mx-auto rounded"></div>
        </div>

        {/* Sprint Dashboard Analytics Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          <div className={`p-4 rounded-2xl ${isDarkMode ? "glass-card-dark text-slate-100" : "glass-card-light text-slate-900 border"}`}>
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block font-bold mb-1">Active Iteration</span>
            <span className="font-display font-bold text-sm text-slate-950 dark:text-white">Sprint 22 (Harvest-Diagnostics)</span>
            <div className="h-1 w-full bg-slate-800/15 dark:bg-slate-800 rounded-full overflow-hidden mt-3">
              <div className="h-full bg-gold w-3/4 rounded-full"></div>
            </div>
          </div>

          <div className={`p-4 rounded-2xl ${isDarkMode ? "glass-card-dark text-slate-100" : "glass-card-light text-slate-900 border"}`}>
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block font-bold mb-1">Current Velocity</span>
            <span className="font-display font-bold text-sm text-slate-950 dark:text-white">44 Story Points</span>
            <span className="text-[10px] text-emerald-500 font-mono block mt-1.5">+10% vs baseline average</span>
          </div>

          <div className={`p-4 rounded-2xl ${isDarkMode ? "glass-card-dark text-slate-100" : "glass-card-light text-slate-900 border"}`}>
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block font-bold mb-1">Squad Structure</span>
            <span className="font-display font-bold text-sm text-slate-950 dark:text-white">6 Cross-Functional Squads</span>
            <span className="text-[10px] text-slate-400 font-mono block mt-1.5">PMO aligned</span>
          </div>

          <div className={`p-4 rounded-2xl ${isDarkMode ? "glass-card-dark text-slate-100" : "glass-card-light text-slate-900 border"}`}>
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block font-bold mb-1">Scrum Governance</span>
            <span className="font-display font-bold text-sm text-slate-950 dark:text-white">100% Ceremony Sync</span>
            <span className="text-[10px] text-emerald-500 font-mono block mt-1.5">Agile & Scrum compliant</span>
          </div>
        </div>

        {/* Sprint Board Simulator (interactive tabs/stages) */}
        <div className="mb-20">
          <div className="flex items-center justify-between mb-6 pb-2 border-b border-slate-800/20">
            <h3 className="font-display text-base font-bold flex items-center gap-2">
              <span className="text-gold">Active Kanban Board</span>
              <span className="text-xs font-mono font-medium text-slate-400 uppercase">(Sprint Backlog Simulation)</span>
            </h3>
            <span className="text-[10px] font-mono text-emerald-500 font-bold bg-emerald-500/10 px-2.5 py-1 rounded">
              ● SPRINT CADENCE: RUNNING
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Stage 1: TO DO */}
            <div className={`rounded-2xl p-4 border ${isDarkMode ? "glass-card-dark text-slate-100" : "glass-card-light text-slate-900 border"}`}>
              <div className="flex items-center justify-between mb-4 border-b border-slate-800/10 pb-2">
                <span className="text-xs font-bold text-slate-950 dark:text-slate-200">TO DO</span>
                <span className="text-[10px] font-mono font-bold bg-slate-900 text-gold px-2 py-0.5 rounded-full">
                  {tasks.filter(t => t.status === "todo").length}
                </span>
              </div>
              <div className="space-y-3">
                {tasks.filter(t => t.status === "todo").map(t => (
                  <div key={t.id} className={`p-3.5 rounded-xl border ${isDarkMode ? "bg-slate-950/70 border-slate-800/80" : "bg-white border-slate-200"} space-y-2`}>
                    <div className="flex justify-between items-center text-[9px] font-mono">
                      <span className="text-rose-500 font-bold uppercase tracking-wider">{t.priority} Priority</span>
                      <span className="text-slate-400">ID: {t.id}</span>
                    </div>
                    <h5 className="font-semibold text-xs text-slate-950 dark:text-slate-100">{t.title}</h5>
                    <p className="text-[10px] text-slate-400 font-sans italic">"{t.story}"</p>
                    <button 
                      onClick={() => moveTask(t.id, "inprogress")}
                      className="w-full text-center text-[10px] bg-slate-900 border border-gold/10 text-gold py-1 rounded hover:bg-slate-950 transition-colors cursor-pointer font-mono font-medium"
                    >
                      Move to In Progress →
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Stage 2: IN PROGRESS */}
            <div className={`rounded-2xl p-4 border ${isDarkMode ? "glass-card-dark text-slate-100" : "glass-card-light text-slate-900 border"}`}>
              <div className="flex items-center justify-between mb-4 border-b border-slate-800/10 pb-2">
                <span className="text-xs font-bold text-slate-950 dark:text-slate-200">IN PROGRESS</span>
                <span className="text-[10px] font-mono font-bold bg-slate-900 text-gold px-2 py-0.5 rounded-full">
                  {tasks.filter(t => t.status === "inprogress").length}
                </span>
              </div>
              <div className="space-y-3">
                {tasks.filter(t => t.status === "inprogress").map(t => (
                  <div key={t.id} className={`p-3.5 rounded-xl border ${isDarkMode ? "bg-slate-950/70 border-slate-800/80" : "bg-white border-slate-200"} space-y-2`}>
                    <div className="flex justify-between items-center text-[9px] font-mono">
                      <span className="text-amber-500 font-bold uppercase tracking-wider">{t.priority} Priority</span>
                      <span className="text-slate-400">ID: {t.id}</span>
                    </div>
                    <h5 className="font-semibold text-xs text-slate-950 dark:text-slate-100">{t.title}</h5>
                    <p className="text-[10px] text-slate-400 font-sans italic">"{t.story}"</p>
                    <button 
                      onClick={() => moveTask(t.id, "done")}
                      className="w-full text-center text-[10px] bg-slate-900 border border-gold/10 text-gold py-1 rounded hover:bg-slate-950 transition-colors cursor-pointer font-mono font-medium"
                    >
                      Complete Task ✔
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Stage 3: DONE */}
            <div className={`rounded-2xl p-4 border ${isDarkMode ? "glass-card-dark text-slate-100" : "glass-card-light text-slate-900 border"}`}>
              <div className="flex items-center justify-between mb-4 border-b border-slate-800/10 pb-2">
                <span className="text-xs font-bold text-slate-950 dark:text-slate-200">DONE / VERIFIED</span>
                <span className="text-[10px] font-mono font-bold bg-slate-900 text-gold px-2 py-0.5 rounded-full">
                  {tasks.filter(t => t.status === "done").length}
                </span>
              </div>
              <div className="space-y-3">
                {tasks.filter(t => t.status === "done").map(t => (
                  <div key={t.id} className={`p-3.5 rounded-xl border opacity-75 border-slate-800/10 dark:border-slate-800/40 ${isDarkMode ? "bg-slate-950/30" : "bg-white"} space-y-2`}>
                    <div className="flex justify-between items-center text-[9px] font-mono">
                      <span className="text-emerald-500 font-bold uppercase tracking-wider">Verified</span>
                      <span className="text-slate-400">ID: {t.id}</span>
                    </div>
                    <h5 className="font-semibold text-xs text-slate-950 dark:text-slate-100 line-through">{t.title}</h5>
                    <p className="text-[10px] text-slate-400 font-sans italic">"{t.story}"</p>
                    <div className="text-[10px] text-emerald-500 font-mono flex items-center gap-1 font-semibold justify-center py-1 bg-emerald-500/10 rounded">
                      <CheckSquare className="h-3.5 w-3.5" />
                      <span>Sprint Goal Achieved</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* PMO Risk Mitigation Register (Spreadsheet representation) */}
        <div>
          <div className="flex items-center justify-between mb-6 pb-2 border-b border-slate-800/20">
            <h3 className="font-display text-base font-bold flex items-center gap-2">
              <span className="text-gold">Active PMO Risk Register</span>
              <span className="text-xs font-mono font-medium text-slate-400 uppercase">(Governance & Mitigation Model)</span>
            </h3>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 text-gold border border-gold/10">
              <FileSpreadsheet className="h-4.5 w-4.5" />
            </div>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-800/20">
            <table className="w-full text-left text-xs font-sans min-w-[720px]">
              <thead className={`${isDarkMode ? "bg-slate-950 text-slate-300" : "bg-slate-50 text-slate-700"} uppercase font-mono tracking-wider font-semibold text-[10px] border-b border-slate-800/20`}>
                <tr>
                  <th className="p-4">Identified Risk Area</th>
                  <th className="p-4">Prob</th>
                  <th className="p-4">Impact</th>
                  <th className="p-4">Scrum Mitigation Strategy</th>
                  <th className="p-4 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/10">
                {risks.map((r, idx) => (
                  <tr key={r.id} className={`${isDarkMode ? "hover:bg-slate-900/50" : "hover:bg-slate-50"} transition-colors`}>
                    <td className="p-4 font-semibold text-slate-950 dark:text-white max-w-xs">{r.risk}</td>
                    <td className="p-4">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        r.probability === "High" ? "bg-rose-500/10 text-rose-500" : "bg-amber-500/10 text-amber-500"
                      }`}>{r.probability}</span>
                    </td>
                    <td className="p-4">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        r.impact === "High" ? "bg-rose-500/10 text-rose-500" : "bg-amber-500/10 text-amber-500"
                      }`}>{r.impact}</span>
                    </td>
                    <td className="p-4 text-slate-400 font-light leading-relaxed max-w-sm">{r.mitigation}</td>
                    <td className="p-4 text-center">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-mono font-bold ${
                        r.status === "Mitigated" ? "bg-emerald-500/15 text-emerald-500" : "bg-amber-500/15 text-amber-500"
                      }`}>{r.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </section>
  );
}

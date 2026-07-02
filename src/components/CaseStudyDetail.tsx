import React from "react";
import { CaseStudy } from "../types";
import { ArrowLeft, CheckCircle2, AlertCircle, Award, Target, HelpCircle, ArrowRight, UserCircle, Smile, Frown, Meh, Users } from "lucide-react";
import { motion } from "motion/react";

interface CaseStudyDetailProps {
  caseStudy: CaseStudy;
  onBack: () => void;
  isDarkMode: boolean;
}

export default function CaseStudyDetail({ caseStudy, onBack, isDarkMode }: CaseStudyDetailProps) {
  return (
    <article className={`py-12 md:py-20 transition-colors duration-300 ${
      isDarkMode ? "bg-slate-950 text-slate-100" : "bg-white text-slate-900"
    }`} id={`case-study-detail-${caseStudy.id}`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back Button */}
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-xs font-semibold text-gold hover:underline mb-8 cursor-pointer group"
        >
          <ArrowLeft className="h-4 w-4 group-hover:-translate-x-0.5 transition-transform" />
          <span>Back to Case Studies</span>
        </button>

        {/* Header Block */}
        <div className="space-y-4 mb-10">
          <span className="inline-block text-[10px] font-mono font-bold tracking-widest uppercase px-2.5 py-1 rounded bg-gold/10 border border-gold/20 text-gold">
            {caseStudy.category}
          </span>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
            {caseStudy.title}
          </h1>
          <p className="text-sm sm:text-base text-slate-400 font-sans leading-relaxed max-w-3xl">
            {caseStudy.summary}
          </p>
        </div>

        {/* Project Metrics Block */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-6 border-y border-slate-800/20 mb-12">
          {caseStudy.metrics.map((m, idx) => (
            <div key={idx} className={`p-4 rounded-xl border text-center ${
              isDarkMode ? "bg-slate-900/60 border-slate-800/80" : "bg-slate-50 border-slate-150"
            }`}>
              <p className="font-display text-2xl md:text-3xl font-extrabold text-gold tracking-tight">{m.value}</p>
              <p className="font-semibold text-xs mt-1 text-slate-900 dark:text-slate-100">{m.label}</p>
              <p className="text-[10px] text-emerald-500 font-mono mt-0.5">{m.change}</p>
            </div>
          ))}
        </div>

        {/* Problem & Research sections */}
        <div className="space-y-12">
          
          {/* Section: Problem Statement */}
          <div className="space-y-4">
            <h2 className="font-display text-xl sm:text-2xl font-bold flex items-center gap-2 border-b border-slate-800/10 pb-2">
              <span className="text-gold">01.</span> Problem Statement
            </h2>
            <div className="text-xs sm:text-sm text-slate-400 leading-relaxed font-light font-sans space-y-3 whitespace-pre-line">
              {caseStudy.problem}
            </div>
          </div>

          {/* Section: Research & Contextual Inquiry */}
          <div className="space-y-4">
            <h2 className="font-display text-xl sm:text-2xl font-bold flex items-center gap-2 border-b border-slate-800/10 pb-2">
              <span className="text-gold">02.</span> User Research & Discovery
            </h2>
            <div className="text-xs sm:text-sm text-slate-400 leading-relaxed font-light font-sans space-y-3 whitespace-pre-line">
              {caseStudy.research}
            </div>
          </div>

          {/* Section: Competitive Auditing */}
          <div className="space-y-4">
            <h2 className="font-display text-xl sm:text-2xl font-bold flex items-center gap-2 border-b border-slate-800/10 pb-2">
              <span className="text-gold">03.</span> Competitive Landscape
            </h2>
            <div className="text-xs sm:text-sm text-slate-400 leading-relaxed font-light font-sans space-y-3 whitespace-pre-line">
              {caseStudy.competitiveAnalysis}
            </div>
          </div>

          {/* Section: User Personas (If any exists) */}
          {caseStudy.personas && caseStudy.personas.length > 0 && (
            <div className="space-y-6">
              <h2 className="font-display text-xl sm:text-2xl font-bold flex items-center gap-2 border-b border-slate-800/10 pb-2">
                <span className="text-gold">04.</span> Target Personas
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {caseStudy.personas.map((per, idx) => (
                  <div key={idx} className={`p-5 rounded-2xl border ${
                    isDarkMode ? "bg-slate-900 border-slate-800/80" : "bg-slate-50 border-slate-150"
                  } space-y-4`}>
                    <div className="flex items-center gap-3">
                      <div className="p-1 rounded-full bg-gold/15 text-gold">
                        <UserCircle className="h-10 w-10" />
                      </div>
                      <div>
                        <h4 className="font-display font-bold text-sm text-slate-950 dark:text-white">{per.name}</h4>
                        <p className="text-[10px] text-slate-400 font-mono tracking-wide mt-0.5">{per.role}</p>
                        <p className="text-[10px] text-slate-500 font-sans">{per.demographics}</p>
                      </div>
                    </div>
                    <blockquote className="text-xs italic text-slate-400 border-l-2 border-gold pl-3 py-1 bg-slate-900/10 dark:bg-slate-950/40 rounded-r">
                      "{per.quote}"
                    </blockquote>
                    <div className="space-y-2">
                      <p className="text-[10px] font-mono text-gold uppercase font-bold tracking-wider">Growth Goals</p>
                      <ul className="text-xs list-disc pl-4 space-y-1 text-slate-400 font-light">
                        {per.goals.map((g, gIdx) => <li key={gIdx}>{g}</li>)}
                      </ul>
                    </div>
                    <div className="space-y-2">
                      <p className="text-[10px] font-mono text-gold uppercase font-bold tracking-wider">Pain Points</p>
                      <ul className="text-xs list-disc pl-4 space-y-1 text-slate-400 font-light">
                        {per.painPoints.map((p, pIdx) => <li key={pIdx}>{p}</li>)}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Section: Journey Maps (If exists) */}
          {caseStudy.journeyMaps && caseStudy.journeyMaps.length > 0 && (
            <div className="space-y-6">
              <h2 className="font-display text-xl sm:text-2xl font-bold flex items-center gap-2 border-b border-slate-800/10 pb-2">
                <span className="text-gold">05.</span> Customer Journey Mapping
              </h2>
              <div className="overflow-x-auto pb-4">
                <div className="flex gap-4 min-w-[640px]">
                  {caseStudy.journeyMaps.map((step, idx) => (
                    <div key={idx} className={`w-80 p-4 rounded-xl border flex flex-col justify-between shrink-0 ${
                      isDarkMode ? "bg-slate-900 border-slate-800/60" : "bg-slate-50 border-slate-150"
                    }`}>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-mono text-slate-400 uppercase font-semibold">Stage {idx + 1}</span>
                          {step.feeling === "positive" ? (
                            <Smile className="h-4 w-4 text-emerald-500" />
                          ) : step.feeling === "negative" ? (
                            <Frown className="h-4 w-4 text-rose-500" />
                          ) : (
                            <Meh className="h-4 w-4 text-amber-500" />
                          )}
                        </div>
                        <h4 className="font-display font-bold text-xs text-slate-950 dark:text-white">{step.stage}</h4>
                        <p className="text-[11px] text-slate-400 font-sans"><span className="font-semibold text-slate-950 dark:text-slate-200">Action:</span> {step.action}</p>
                        <p className="text-[11px] text-slate-400 font-sans italic"><span className="font-semibold text-slate-950 dark:text-slate-200">Mindset:</span> "{step.thinking}"</p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-slate-800/10 space-y-2 text-[11px]">
                        <p className="text-rose-500 font-sans"><span className="font-semibold">Friction:</span> {step.painPoint}</p>
                        <p className="text-emerald-500 font-sans"><span className="font-semibold">Opportunity:</span> {step.opportunity}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Section: Requirements & Stories */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="font-display font-bold text-sm text-gold uppercase tracking-wider">
                User Stories
              </h3>
              <div className="space-y-2.5">
                {caseStudy.userStories.map((story, idx) => (
                  <div key={idx} className={`p-3.5 rounded-xl border text-xs leading-relaxed font-light ${
                    isDarkMode ? "bg-slate-900/60 border-slate-800/40" : "bg-slate-50 border-slate-150"
                  }`}>
                    {story}
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-display font-bold text-sm text-gold uppercase tracking-wider">
                Product Requirements (PRD)
              </h3>
              <div className="space-y-2.5">
                {caseStudy.requirements.map((req, idx) => (
                  <div key={idx} className="flex gap-2 text-xs text-slate-400 font-sans font-light items-start">
                    <CheckCircle2 className="h-4.5 w-4.5 text-gold shrink-0 mt-0.5" />
                    <span>{req}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Section: Designs/Galleries */}
          {caseStudy.gallery && caseStudy.gallery.length > 0 && (
            <div className="space-y-4">
              <h2 className="font-display text-xl sm:text-2xl font-bold flex items-center gap-2 border-b border-slate-800/10 pb-2">
                <span className="text-gold">06.</span> Visual Blueprints & Prototypes
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {caseStudy.gallery.map((img, idx) => (
                  <div key={idx} className="relative rounded-xl overflow-hidden aspect-video bg-slate-950 border border-slate-800">
                    <img src={img} alt={`Mockup ${idx + 1}`} referrerPolicy="no-referrer" className="h-full w-full object-cover" />
                    <div className="absolute bottom-3 left-3 bg-slate-950/80 backdrop-blur px-2 py-1 rounded text-[10px] font-mono text-slate-400">
                      High-Fidelity Interface Blueprint {idx + 1}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Section: Development & Challenges */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-3">
              <h3 className="font-display font-bold text-sm text-gold uppercase tracking-wider">
                Development Orchestration
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 font-light font-sans leading-relaxed">
                {caseStudy.development}
              </p>
            </div>
            <div className="space-y-3">
              <h3 className="font-display font-bold text-sm text-rose-500 uppercase tracking-wider">
                Critical Implementation Challenge
              </h3>
              <div className={`p-4 rounded-xl border border-dashed text-xs sm:text-sm text-slate-400 font-light font-sans leading-relaxed ${
                isDarkMode ? "bg-rose-950/10 border-rose-900/30 text-rose-300" : "bg-rose-50/50 border-rose-200 text-rose-700"
              }`}>
                {caseStudy.challenges}
              </div>
            </div>
          </div>

          {/* Section: Results & Lessons */}
          <div className="space-y-4 border-t border-slate-800/20 pt-8">
            <h2 className="font-display text-xl sm:text-2xl font-bold flex items-center gap-2 border-b border-slate-800/10 pb-2">
              <span className="text-gold">07.</span> Business Results & Key Metrics
            </h2>
            <div className="text-xs sm:text-sm text-slate-400 leading-relaxed font-light font-sans space-y-3 whitespace-pre-line">
              {caseStudy.results}
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-display font-bold text-sm text-gold uppercase tracking-wider">
              Lessons Learned
            </h3>
            <div className={`p-5 rounded-2xl border ${
              isDarkMode ? "bg-slate-900 border-slate-800/80" : "bg-slate-50 border-slate-150"
            } text-xs sm:text-sm text-slate-400 font-sans font-light leading-relaxed whitespace-pre-line`}>
              {caseStudy.lessonsLearned}
            </div>
          </div>

        </div>

        {/* Back navigation footer */}
        <div className="mt-16 pt-8 border-t border-slate-800/20 text-center">
          <button
            onClick={onBack}
            className="flex items-center gap-2 bg-slate-900 border border-gold text-gold font-bold text-xs px-6 py-3.5 rounded-xl hover:bg-slate-950 mx-auto transition-all cursor-pointer"
          >
            <ArrowLeft className="h-4.5 w-4.5" />
            <span>Return to Portfolio Catalog</span>
          </button>
        </div>

      </div>
    </article>
  );
}

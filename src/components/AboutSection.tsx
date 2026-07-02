import React from "react";
import { Check, Star, Award, BookOpen, Clock, Heart, Users, Compass } from "lucide-react";
import { motion } from "motion/react";

interface AboutSectionProps {
  isDarkMode: boolean;
}

export default function AboutSection({ isDarkMode }: AboutSectionProps) {
  const values = [
    {
      icon: <Compass className="h-5 w-5 text-gold" />,
      title: "Strategic Alignment",
      description: "Bridging the code backlogs directly to commercial and operational C-suite metrics, aligning business ROI to engineering efforts."
    },
    {
      icon: <Users className="h-5 w-5 text-gold" />,
      title: "Empathetic Co-Design",
      description: "Conducting hands-on field research with non-tech users and teacher unions to ensure products are intuitive and universally adopted."
    },
    {
      icon: <Award className="h-5 w-5 text-gold" />,
      title: "Inclusive Architecture",
      description: "Championing strict WCAG 2.1 compliance and optimizing local databases to function gracefully in low-bandwidth rural environments."
    }
  ];

  const skillCategories = [
    {
      title: "Product Strategy & Management",
      skills: [
        { name: "Agile & Scrum Roadmap Design", level: 95 },
        { name: "Competitor Audits & Positioning", level: 90 },
        { name: "Requirements Drafting (PRDs)", level: 92 },
        { name: "C-Suite Stakeholder Reporting", level: 94 }
      ]
    },
    {
      title: "UI/UX & Interactive Design",
      skills: [
        { name: "Design Thinking & Workshops", level: 88 },
        { name: "User Personas & Journey Mapping", level: 90 },
        { name: "Figma High-Fidelity Mockups", level: 85 },
        { name: "WCAG 2.1 AA Accessibility Standards", level: 92 }
      ]
    },
    {
      title: "Project Management & Operations",
      skills: [
        { name: "PMO Dashboards & Risk Registers", level: 92 },
        { name: "Scrum Master Facilitation", level: 95 },
        { name: "Cross-Functional Squad Leadership", level: 90 },
        { name: "Change Management Training", level: 85 }
      ]
    }
  ];

  const credentials = [
    {
      year: "2024 - 2025",
      title: "MS. Global Product Development and Management",
      institution: "Cranfield University, UK",
      desc: "Key focus: Operations Management, Digital Engineering, Design Technology and Prototyping, Supply Chain Management, Lean Product Management, Design Driven Innovation Process, Enterprise Modelling."
    },
    {
      year: "2017 - 2022",
      title: "BSc. Management Information System",
      institution: "Ashesi University, Ghana",
      desc: "Graduated on the Dean's Honors List. Key focus: Project Management, Database Management, Systems Analysis and Design, Statistics, Finance for Non-Finance, IT Infrastructure, Foundations of Design and Entrepreneurship, Calculus."
    },
    {
      year: "2020",
      title: "BSc. Management Information System (Study Abroad)",
      institution: "Connecticut College, USA",
      desc: "Key focus: Corporate Finance, Data Structures and Algorithms, French, Africana Studies."
    },
    {
      year: "2025",
      title: "Diploma in Operations Management",
      institution: "Cranfield, UK",
      desc: "Comprehensive operational diagnostics, strategic logistics flow optimization, and process management."
    }
  ];

  return (
    <section className={`py-20 transition-colors duration-300 relative z-10`} id="about-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <p className="text-gold font-mono text-xs uppercase tracking-widest font-semibold">About Freda</p>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
            The Intersection of Technology, Strategy & Design
          </h2>
          <div className="h-1 w-12 bg-gold mx-auto rounded"></div>
        </div>

        {/* Narrative & Values Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
          
          {/* Col 1: Bio Narrative */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              Professional Biography
            </h3>
            
            <div className="space-y-4 text-sm text-slate-400 font-sans font-light leading-relaxed">
              <p>
                Freda Naa Ayorkor Otoo is a strategic product visionary based in Accra, Ghana, with a global reach. Possessing a unique dual-literacy in advanced business governance and technological implementation, she coordinates agile development squads to construct inclusive, high-contrast, and deeply beneficial applications.
              </p>
              <p>
                With a rigorous educational foundation spanning a MSc. in Global Product Development and Management from Cranfield University, a BSc. in Management Information Systems from Ashesi University, and ALX AI credentials, Freda is recognized for her tactical approach to constraints. She turns operational bottlenecking and complex organizational frictions into catalysts for highly streamlined digital transformation.
              </p>
              <p>
                Her leadership style rejects top-down directives. Instead, she utilizes co-design workshops to align labor unions, executive boards, and junior programmers around unified project goals, producing technology and processes that users genuinely advocate for.
              </p>
            </div>

            {/* Micro credentials badges */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <span className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border text-xs font-mono font-medium ${
                isDarkMode ? "bg-slate-950 border-slate-800 text-slate-300" : "bg-white border-slate-200 text-slate-700"
              }`}>
                <Star className="h-3.5 w-3.5 text-gold" />
                <span>Cranfield MSc Alumna</span>
              </span>
              <span className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border text-xs font-mono font-medium ${
                isDarkMode ? "bg-slate-950 border-slate-800 text-slate-300" : "bg-white border-slate-200 text-slate-700"
              }`}>
                <Award className="h-3.5 w-3.5 text-gold" />
                <span>Ashesi MIS Alumna</span>
              </span>
              <span className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border text-xs font-mono font-medium ${
                isDarkMode ? "bg-slate-950 border-slate-800 text-slate-300" : "bg-white border-slate-200 text-slate-700"
              }`}>
                <BookOpen className="h-3.5 w-3.5 text-gold" />
                <span>ALX AI Fellow</span>
              </span>
            </div>
          </div>

          {/* Col 2: Core Leadership Values */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              Leadership Philosophy
            </h3>
            
            <div className="grid grid-cols-1 gap-5">
              {values.map((v, idx) => (
                <div 
                  key={idx} 
                  className={`p-5 rounded-3xl transition-all hover:scale-[1.01] hover:-translate-y-1 duration-300 ${
                    isDarkMode ? "glass-card-dark text-slate-100" : "glass-card-light text-slate-900 border"
                  }`}
                >
                  <div className="flex gap-4 items-start">
                    <div className="p-2.5 rounded-xl bg-gold/10 border border-gold/20 shrink-0">
                      {v.icon}
                    </div>
                    <div>
                      <h4 className="font-display font-semibold text-sm text-slate-900 dark:text-white mb-1">{v.title}</h4>
                      <p className="text-xs text-slate-400 leading-relaxed font-light font-sans">{v.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Skills Visualization (Sleek custom sliders) */}
        <div className="border-t border-slate-800/20 pt-16 mb-20">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
            <p className="text-gold font-mono text-xs uppercase tracking-widest font-semibold">Technical Matrix</p>
            <h3 className="font-display text-2xl font-bold">Skills Visualization</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {skillCategories.map((cat, idx) => (
              <div 
                key={idx} 
                className={`p-6 rounded-3xl transition-all duration-300 hover:shadow-lg ${
                  isDarkMode ? "glass-card-dark" : "glass-card-light border"
                }`}
              >
                <h4 className="font-display font-bold text-sm text-gold mb-5 border-b border-slate-800/15 pb-2.5">
                  {cat.title}
                </h4>
                <div className="space-y-4">
                  {cat.skills.map((skill, sIdx) => (
                    <div key={sIdx} className="space-y-1.5">
                      <div className="flex justify-between text-xs">
                        <span className="font-medium text-slate-950 dark:text-slate-200">{skill.name}</span>
                        <span className="font-mono text-slate-400">{skill.level}%</span>
                      </div>
                      <div className="h-1.5 w-full bg-slate-900/15 dark:bg-slate-800 rounded-full overflow-hidden">
                        <motion.div 
                          className="h-full bg-gradient-to-r from-blue-500 to-gold rounded-full"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: sIdx * 0.1 }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Education & Credential Timeline (Sleek linear design) */}
        <div className="border-t border-slate-800/20 pt-16">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
            <p className="text-gold font-mono text-xs uppercase tracking-widest font-semibold">Milestones</p>
            <h3 className="font-display text-2xl font-bold">Credentials & Career Journey</h3>
          </div>

          <div className="max-w-3xl mx-auto relative pl-6 border-l-2 border-gold/25 space-y-10">
            {credentials.map((cred, idx) => (
              <div key={idx} className="relative">
                {/* Visual marker dot */}
                <div className="absolute -left-[31px] top-1 h-4.5 w-4.5 rounded-full bg-slate-950 dark:bg-slate-900 border-2 border-gold flex items-center justify-center">
                  <div className="h-1.5 w-1.5 rounded-full bg-gold"></div>
                </div>

                <div className={`p-5 rounded-3xl transition-all hover:scale-[1.01] duration-300 ${
                  isDarkMode ? "glass-card-dark" : "glass-card-light border"
                }`}>
                  <span className="inline-block text-[10px] font-mono font-bold text-gold bg-gold/10 px-2 py-0.5 rounded-full mb-2">
                    {cred.year}
                  </span>
                  <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white">{cred.title}</h4>
                  <p className="text-[11px] font-mono text-slate-400 mt-0.5">{cred.institution}</p>
                  <p className="text-xs text-slate-400 mt-2 leading-relaxed font-light font-sans">{cred.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

import React from "react";
import { Briefcase, Calendar, GraduationCap, Star, FileDown, Copy, CheckCircle } from "lucide-react";
import { motion } from "motion/react";

interface ResumeSectionProps {
  onTrackDownload: () => void;
  isDarkMode: boolean;
}

export default function ResumeSection({ onTrackDownload, isDarkMode }: ResumeSectionProps) {
  const [copied, setCopied] = React.useState(false);

  const workExperience = [
    {
      role: "General Manager (Remote)",
      company: "Obeng Ltd, London, UK",
      duration: "Oct 2025 - Present",
      bullets: [
        "Oversee daily business operations, budget management, and ensure smooth coordination across departments.",
        "Manage HR-related responsibilities including recruitment support, payroll coordination, employee onboarding, and performance monitoring.",
        "Develop operational policies, visual reports, and systems using Canva to improve company efficiency and organizational effectiveness.",
        "Coordinate staff communication, scheduling, workflow management, and operational planning while ensuring organizational compliance with internal standards."
      ]
    },
    {
      role: "Systems Coordinator and Executive Officer",
      company: "Kina Group, NIA, Accra",
      duration: "Sep 2022 - Apr 2024",
      bullets: [
        "Coordinated operational systems and administrative processes across multiple departments to optimize workflows.",
        "Worked closely with executive leadership to design strategic presentations and visual documentation supporting executive decision-making.",
        "Trained over 50 employees on operational systems and digital tools, facilitating project coordination, corporate events, and team initiatives.",
        "Managed scheduling, event coordination, and internal communications to strengthen organizational visibility."
      ]
    },
    {
      role: "Quality Assurance Tester and Market Support Executive",
      company: "HarTet Technologies Ltd, East Legon Hills, Accra",
      duration: "Jun 2021 - Sep 2022",
      bullets: [
        "Led User Acceptance Testing (UAT) for ERP platforms and collaborated with cross-functional teams to resolve issues, reducing response times by 30%.",
        "Provided administrative and customer support, managing client communications and documentation processes.",
        "Created engaging Canva-based digital content and marketing materials to improve company visibility and brand awareness.",
        "Produced user guides, reports, and onboarding manuals to streamline new hire training and customer onboarding workflows."
      ]
    }
  ];

  const handleDownload = () => {
    onTrackDownload();
    alert("Downloading Freda Naa Ayorkor Otoo's Executive ATS Resume Package (PDF)...");
  };

  const handleCopyATS = () => {
    const text = `
FREDA NAA AYORKOR OTOO
otoofredanaaayorkor@gmail.com | +233 24 928 5528 / +44 7555 817298 | Accra, Ghana
LinkedIn: https://www.linkedin.com/in/fredanaaayorkorotoo/

MISSION
Organized and detail-oriented Administrative and Operations professional with experience supporting business operations, staff coordination, documentation, customer support, and process management across cross-functional teams. Passionate about delivering administrative excellence with professionalism and accuracy.

EDUCATION
- MS. Global Product Development and Management | Cranfield University, UK (Oct 2024 - Sep 2025)
- BSc. Management Information System | Ashesi University, Ghana (Sep 2017 - May 2022)
- BSc. Management Information System (Study Abroad) | Connecticut College, USA (Jan 2020 - May 2020)

EXPERIENCE
General Manager (Remote) | Obeng Ltd, London, UK (Oct 2025 - Present)
- Oversees daily administrative and operational activities across the organization.
- Supports recruitment, onboarding, payroll coordination, and employee management.
- Coordinates staff communication, scheduling, and workflow management.

Systems Coordinator and Executive Officer | Kina Group, NIA, Accra (Sep 2022 - Apr 2024)
- Coordinated operational systems and administrative processes across multiple departments.
- Worked closely with executive leadership to prepare reports, presentations, and documentation.
- Trained over 50 employees on operational systems and digital tools to improve workflow.

Quality Assurance Tester and Market Support Executive | HarTet Technologies Ltd, East Legon Hills, Accra (Jun 2021 - Sep 2022)
- Led User Acceptance Testing (UAT) for ERP systems to improve operational functionality.
- Provided client support and created engaging Canva-based marketing and onboarding content.
`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className={`py-20 transition-colors duration-300 relative z-10`} id="resume-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <p className="text-gold font-mono text-xs uppercase tracking-widest font-semibold">Executive CV</p>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
            Curriculum Vitae
          </h2>
          <div className="h-1 w-12 bg-gold mx-auto rounded"></div>
        </div>

        {/* Action downloads block */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-16">
          <button
            onClick={handleDownload}
            className="flex items-center gap-2 bg-slate-900 text-gold font-bold text-xs px-6 py-3.5 rounded-xl border border-gold hover:bg-slate-950 transition-all shadow-md cursor-pointer"
          >
            <FileDown className="h-4.5 w-4.5" />
            <span>Download Executive PDF (ATS-Compliant)</span>
          </button>
          
          <button
            onClick={handleCopyATS}
            className={`flex items-center gap-2 text-xs font-semibold px-6 py-3.5 rounded-xl border transition-all cursor-pointer ${
              isDarkMode ? "border-slate-800 bg-slate-900 text-slate-200" : "border-slate-250 bg-white text-slate-700"
            }`}
          >
            {copied ? <CheckCircle className="h-4.5 w-4.5 text-emerald-500" /> : <Copy className="h-4.5 w-4.5 text-gold" />}
            <span>{copied ? "Copied Raw ATS CV!" : "Copy Raw CV for ATS Scanner"}</span>
          </button>
        </div>

        {/* Timeline Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Work Track */}
          <div className="lg:col-span-8 space-y-8">
            <h3 className="font-display text-lg font-bold flex items-center gap-2 text-slate-900 dark:text-white border-b border-slate-800/10 pb-2">
              <Briefcase className="h-5 w-5 text-gold" />
              <span>Professional Experience</span>
            </h3>

            <div className="space-y-8 relative pl-5 border-l-2 border-gold/25">
              {workExperience.map((work, idx) => (
                <div key={idx} className="relative">
                  {/* Dot */}
                  <div className="absolute -left-[30px] top-1 h-4 w-4 rounded-full bg-slate-950 dark:bg-slate-900 border-2 border-gold flex items-center justify-center">
                    <div className="h-1 w-1 rounded-full bg-gold"></div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white">{work.role}</h4>
                      <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold text-gold bg-gold/10 px-2 py-0.5 rounded-full self-start sm:self-center">
                        <Calendar className="h-3 w-3" /> {work.duration}
                      </span>
                    </div>
                    <p className="text-[11px] font-mono text-slate-400 font-semibold">{work.company}</p>
                    <ul className="text-xs list-disc pl-4 space-y-1.5 text-slate-400 font-light font-sans leading-relaxed">
                      {work.bullets.map((b, bIdx) => <li key={bIdx}>{b}</li>)}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education & Credentials sidebar */}
          <div className="lg:col-span-4 space-y-8">
            <h3 className="font-display text-lg font-bold flex items-center gap-2 text-slate-900 dark:text-white border-b border-slate-800/10 pb-2">
              <GraduationCap className="h-5 w-5 text-gold" />
              <span>Academic Foundation</span>
            </h3>

            <div className="space-y-6">
              <div className={`p-5 rounded-3xl transition-all duration-300 ${
                isDarkMode ? "glass-card-dark text-slate-100" : "glass-card-light text-slate-900 border"
              } space-y-2`}>
                <span className="text-[10px] font-mono font-bold text-gold bg-gold/10 px-2 py-0.5 rounded-full">
                  Oct 2024 - Sep 2025
                </span>
                <h4 className="font-display font-bold text-sm text-slate-950 dark:text-white">MSc. Global Product Development and Management</h4>
                <p className="text-[10px] font-mono text-slate-400">Cranfield University, UK</p>
                <p className="text-xs text-slate-400 leading-relaxed font-light font-sans">
                  Key Courses: Operations Management, Digital Engineering, Design Technology and Prototyping, Supply Chain Management, Lean Product Management, Design Driven Innovation Process, Enterprise Modelling.
                </p>
              </div>

              <div className={`p-5 rounded-3xl transition-all duration-300 ${
                isDarkMode ? "glass-card-dark text-slate-100" : "glass-card-light text-slate-900 border"
              } space-y-2`}>
                <span className="text-[10px] font-mono font-bold text-gold bg-gold/10 px-2 py-0.5 rounded-full">
                  Sep 2017 - May 2022
                </span>
                <h4 className="font-display font-bold text-sm text-slate-950 dark:text-white">BSc. Management Information System</h4>
                <p className="text-[10px] font-mono text-slate-400">Ashesi University, Ghana</p>
                <p className="text-xs text-slate-400 leading-relaxed font-light font-sans">
                  Key Courses: Project Management, Database Management, Systems Analysis and Design, Statistics, Finance for Non-Finance, IT Infrastructure, Foundations of Design and Entrepreneurship, Calculus.
                </p>
              </div>

              <div className={`p-5 rounded-3xl transition-all duration-300 ${
                isDarkMode ? "glass-card-dark text-slate-100" : "glass-card-light text-slate-900 border"
              } space-y-2`}>
                <span className="text-[10px] font-mono font-bold text-gold bg-gold/10 px-2 py-0.5 rounded-full">
                  Jan 2020 - May 2020
                </span>
                <h4 className="font-display font-bold text-sm text-slate-950 dark:text-white">BSc. Management Information System (Study Abroad)</h4>
                <p className="text-[10px] font-mono text-slate-400">Connecticut College, USA</p>
                <p className="text-xs text-slate-400 leading-relaxed font-light font-sans">
                  Key Courses: Corporate Finance, Data Structures and Algorithms, French, Africana Studies.
                </p>
              </div>

              <div className={`p-5 rounded-3xl transition-all duration-300 ${
                isDarkMode ? "glass-card-dark text-slate-100" : "glass-card-light text-slate-900 border"
              } space-y-3`}>
                <h4 className="font-display font-bold text-xs uppercase tracking-wider text-slate-900 dark:text-white">
                  Key Achievements & Certifications
                </h4>
                <div className="space-y-2.5">
                  <div className="flex gap-2 items-start text-xs text-slate-400 font-sans font-light">
                    <Star className="h-4.5 w-4.5 text-gold shrink-0" />
                    <div>
                      <p className="font-semibold text-slate-950 dark:text-slate-100">Diploma in Operations Management</p>
                      <p className="text-[10px] font-mono text-slate-400">2025</p>
                    </div>
                  </div>
                  <div className="flex gap-2 items-start text-xs text-slate-400 font-sans font-light">
                    <Star className="h-4.5 w-4.5 text-gold shrink-0" />
                    <div>
                      <p className="font-semibold text-slate-950 dark:text-slate-100">ALX AI Career Essentials Certificate</p>
                      <p className="text-[10px] font-mono text-slate-400">ALX Academy</p>
                    </div>
                  </div>
                  <div className="flex gap-2 items-start text-xs text-slate-400 font-sans font-light">
                    <Star className="h-4.5 w-4.5 text-gold shrink-0" />
                    <div>
                      <p className="font-semibold text-slate-950 dark:text-slate-100">User Experience Design - Complete Guide</p>
                    </div>
                  </div>
                  <div className="flex gap-2 items-start text-xs text-slate-400 font-sans font-light">
                    <Star className="h-4.5 w-4.5 text-gold shrink-0" />
                    <div>
                      <p className="font-semibold text-slate-950 dark:text-slate-100">Understanding Systems Analysis Certificate</p>
                    </div>
                  </div>
                  <div className="flex gap-2 items-start text-xs text-slate-400 font-sans font-light">
                    <Star className="h-4.5 w-4.5 text-gold shrink-0" />
                    <div>
                      <p className="font-semibold text-slate-950 dark:text-slate-100">Diplôme d'études en Langue Française</p>
                      <p className="text-[10px] font-mono text-slate-400">DELF B1/B2 French - Ghana Institute of France</p>
                    </div>
                  </div>
                  <div className="flex gap-2 items-start text-xs text-slate-400 font-sans font-light">
                    <Star className="h-4.5 w-4.5 text-gold shrink-0" />
                    <div>
                      <p className="font-semibold text-slate-950 dark:text-slate-100">Dean's Honors List</p>
                      <p className="text-[10px] font-mono text-slate-400">Ashesi University</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

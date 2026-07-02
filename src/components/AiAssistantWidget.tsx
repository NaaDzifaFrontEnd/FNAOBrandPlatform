import React, { useState, useRef, useEffect } from "react";
import { Sparkles, MessageSquare, X, Send, Briefcase, Compass, FileText, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

interface AiAssistantWidgetProps {
  onNavigateToProject: (slug: string) => void;
  isDarkMode: boolean;
}

export default function AiAssistantWidget({ onNavigateToProject, isDarkMode }: AiAssistantWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"chat" | "aligner" | "recommender" | "resume">("chat");
  
  // Tab 1: Chat State
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hello! I am Freda's Executive AI Envoy. Ask me anything about her background, Agile leadership, UX methodology, or strategic achievements. How can I assist you today?"
    }
  ]);
  const [isChatLoading, setIsChatLoading] = useState(false);
  
  // Tab 2: Aligner State
  const [jobDescription, setJobDescription] = useState("");
  const [alignerResult, setAlignerResult] = useState("");
  const [isAlignerLoading, setIsAlignerLoading] = useState(false);
  
  // Tab 3: Project Recommender State
  const [interestInput, setInterestInput] = useState("");
  const [recommenderResult, setRecommenderResult] = useState("");
  const [isRecommenderLoading, setIsRecommenderLoading] = useState(false);
  
  // Tab 4: Resume Assistant State
  const [companyName, setCompanyName] = useState("");
  const [targetRole, setTargetRole] = useState("");
  const [resumeResult, setResumeResult] = useState("");
  const [isResumeLoading, setIsResumeLoading] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [chatMessages, isChatLoading]);

  // Handler: Send General Chat Message
  const handleSendChatMessage = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!chatInput.trim() || isChatLoading) return;

    const userMsg = chatInput.trim();
    setChatInput("");
    setChatMessages((prev) => [...prev, { role: "user", content: userMsg }]);
    setIsChatLoading(true);

    try {
      const response = await fetch("/api/gemini/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userMsg,
          history: chatMessages.slice(-8) // Send recent 8 messages context
        })
      });
      const data = await response.json();
      if (data.reply) {
        setChatMessages((prev) => [...prev, { role: "assistant", content: data.reply }]);
      } else {
        throw new Error(data.error || "Failed to get reply");
      }
    } catch (err: any) {
      setChatMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "I apologize, but I encountered a communication hiccup. Please ensure the server is active, or review your API configurations."
        }
      ]);
    } finally {
      setIsChatLoading(false);
    }
  };

  // Handler: Run Job Aligner
  const handleRunAligner = async () => {
    if (!jobDescription.trim() || isAlignerLoading) return;
    setIsAlignerLoading(true);
    setAlignerResult("");

    try {
      const response = await fetch("/api/gemini/career-advisor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jobDescription })
      });
      const data = await response.json();
      if (data.matchAnalysis) {
        setAlignerResult(data.matchAnalysis);
      } else {
        throw new Error(data.error || "Failed to get analysis");
      }
    } catch (err) {
      setAlignerResult("### Error\nFailed to calculate fit. Please make sure the Gemini API key is configured.");
    } finally {
      setIsAlignerLoading(false);
    }
  };

  // Handler: Run Project Recommender
  const handleRunRecommender = async () => {
    if (!interestInput.trim() || isRecommenderLoading) return;
    setIsRecommenderLoading(true);
    setRecommenderResult("");

    try {
      const response = await fetch("/api/gemini/project-recommendation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ readerInterest: interestInput })
      });
      const data = await response.json();
      if (data.recommendation) {
        setRecommenderResult(data.recommendation);
      } else {
        throw new Error(data.error || "Failed to get recommendations");
      }
    } catch (err) {
      setRecommenderResult("Error loading recommendations. Please try again.");
    } finally {
      setIsRecommenderLoading(false);
    }
  };

  // Handler: Run Cover Letter Generator
  const handleRunResumeAssistant = async () => {
    if (!companyName.trim() || !targetRole.trim() || isResumeLoading) return;
    setIsResumeLoading(true);
    setResumeResult("");

    try {
      const response = await fetch("/api/gemini/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: `Write a highly compelling, elegant, and persuasive personal pitch and introductory letter for Freda Naa Ayorkor Otoo targeting the role of "${targetRole}" at "${companyName}". Base it on her background in Agile product management, system strategy, and UX design leadership. Highlight specific metrics from her Smart Farming or Teachers Evaluation project. Keep it professional, and output a beautifully formatted letter.`
        })
      });
      const data = await response.json();
      if (data.reply) {
        setResumeResult(data.reply);
      } else {
        throw new Error(data.error);
      }
    } catch (err) {
      setResumeResult("Failed to generate introductory letter. Please verify server status.");
    } finally {
      setIsResumeLoading(false);
    }
  };

  return (
    <>
      {/* Floating launcher bubble */}
      <div className="fixed bottom-6 right-6 z-50">
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          className={`flex h-14 w-14 items-center justify-center rounded-full shadow-lg shadow-black/30 hover:scale-105 active:scale-95 transition-transform border border-gold/40 cursor-pointer ${
            isDarkMode ? "bg-slate-900/90 text-gold hover:bg-slate-950/90" : "bg-white/95 text-gold hover:bg-slate-50/95"
          }`}
          whileHover={{ rotate: [0, -10, 10, -10, 0], transition: { duration: 0.5 } }}
          id="ai-widget-toggle"
        >
          {isOpen ? <X className="h-6 w-6" /> : <Sparkles className="h-6 w-6 text-glow" />}
        </motion.button>
      </div>

      {/* Main Drawer Container */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            className={`fixed right-6 bottom-24 z-50 flex h-[620px] w-full max-w-md flex-col overflow-hidden rounded-3xl ${
              isDarkMode 
                ? "glass-card-dark text-slate-100" 
                : "glass-card-light text-slate-900 border"
            }`}
            id="ai-assistant-panel"
          >
            {/* Header */}
            <div className={`flex items-center justify-between border-b border-slate-850/30 px-5 py-4 text-white ${
              isDarkMode ? "bg-slate-950/80" : "bg-slate-900/95"
            }`}>
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gold/15 border border-gold text-gold">
                  <Sparkles className="h-4.5 w-4.5" />
                </div>
                <div>
                  <h3 className="font-display text-sm font-semibold tracking-tight">Freda AI Agent</h3>
                  <div className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                    <span className="text-[10px] text-slate-400 font-mono">EMPATHY CORE ONLINE</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-850 hover:text-white transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Navigation Tabs */}
            <div className={`grid grid-cols-4 gap-1 px-2 py-1.5 text-center text-xs border-b border-slate-800/10 ${
              isDarkMode ? "bg-slate-950/40" : "bg-slate-900/80 text-white"
            }`}>
              <button
                onClick={() => setActiveTab("chat")}
                className={`flex flex-col items-center gap-1 py-1.5 rounded-lg font-medium transition-colors cursor-pointer ${
                  activeTab === "chat" ? "bg-slate-800 text-gold" : "text-slate-400 hover:text-white"
                }`}
              >
                <MessageSquare className="h-3.5 w-3.5" />
                <span>Chat</span>
              </button>
              <button
                onClick={() => setActiveTab("aligner")}
                className={`flex flex-col items-center gap-1 py-1.5 rounded-lg font-medium transition-colors cursor-pointer ${
                  activeTab === "aligner" ? "bg-slate-800 text-gold" : "text-slate-400 hover:text-white"
                }`}
              >
                <Briefcase className="h-3.5 w-3.5" />
                <span>Aligner</span>
              </button>
              <button
                onClick={() => setActiveTab("recommender")}
                className={`flex flex-col items-center gap-1 py-1.5 rounded-lg font-medium transition-colors cursor-pointer ${
                  activeTab === "recommender" ? "bg-slate-800 text-gold" : "text-slate-400 hover:text-white"
                }`}
              >
                <Compass className="h-3.5 w-3.5" />
                <span>Advisor</span>
              </button>
              <button
                onClick={() => setActiveTab("resume")}
                className={`flex flex-col items-center gap-1 py-1.5 rounded-lg font-medium transition-colors cursor-pointer ${
                  activeTab === "resume" ? "bg-slate-800 text-gold" : "text-slate-400 hover:text-white"
                }`}
              >
                <FileText className="h-3.5 w-3.5" />
                <span>Pitch</span>
              </button>
            </div>

            {/* Panel Body */}
            <div className="flex-1 overflow-y-auto p-4 font-sans text-sm">
              <AnimatePresence mode="wait">
                {/* TAB 1: EXECUTIVE CHAT */}
                {activeTab === "chat" && (
                  <motion.div
                    key="chat"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    className="flex h-full flex-col"
                  >
                    <div className="flex-1 space-y-3.5 overflow-y-auto pr-1">
                      {chatMessages.map((msg, idx) => (
                        <div
                          key={idx}
                          className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                        >
                          <div
                            className={`max-w-[85%] rounded-xl px-3.5 py-2.5 text-xs shadow-sm leading-relaxed ${
                              msg.role === "user"
                                ? "bg-slate-900 text-white rounded-tr-none"
                                : isDarkMode
                                ? "bg-slate-800 text-slate-100 rounded-tl-none border border-slate-700/50"
                                : "bg-slate-100 text-slate-800 rounded-tl-none"
                            }`}
                          >
                            <div className="whitespace-pre-line prose prose-invert max-w-none">
                              {msg.content}
                            </div>
                          </div>
                        </div>
                      ))}
                      {isChatLoading && (
                        <div className="flex justify-start">
                          <div className={`flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-xs ${isDarkMode ? 'bg-slate-800' : 'bg-slate-100'}`}>
                            <Loader2 className="h-3 w-3 animate-spin text-gold" />
                            <span className="text-slate-400 font-mono">Freda AI is formulating...</span>
                          </div>
                        </div>
                      )}
                      <div ref={messagesEndRef} />
                    </div>

                    {/* Chat Input */}
                    <form onSubmit={handleSendChatMessage} className="mt-4 flex gap-2">
                      <input
                        type="text"
                        value={chatInput}
                        onChange={(e) => setChatInput(e.target.value)}
                        placeholder="e.g. Tell me about her Agile leadership"
                        className={`flex-1 rounded-xl px-3.5 py-2.5 text-xs border focus:outline-none focus:ring-1 focus:ring-gold ${
                          isDarkMode
                            ? "bg-slate-800 border-slate-700 text-slate-100 focus:border-slate-600"
                            : "bg-white border-slate-200 text-slate-900 focus:border-slate-300"
                        }`}
                      />
                      <button
                        type="submit"
                        disabled={isChatLoading || !chatInput.trim()}
                        className="flex items-center justify-center rounded-xl bg-gold text-slate-950 px-3.5 hover:bg-gold-hover transition-colors disabled:opacity-50 cursor-pointer"
                      >
                        <Send className="h-3.5 w-3.5" />
                      </button>
                    </form>
                  </motion.div>
                )}

                {/* TAB 2: JOB ALIGNER */}
                {activeTab === "aligner" && (
                  <motion.div
                    key="aligner"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    className="space-y-4"
                  >
                    <div>
                      <h4 className="font-semibold text-xs text-gold uppercase tracking-wider mb-1">Tailor Freda to your Job</h4>
                      <p className="text-slate-400 text-[11px] leading-relaxed">
                        Paste any job listing, required competencies, or key responsibilities. Our AI will analyze strategic fits and suggest targeted interview questions.
                      </p>
                    </div>

                    <textarea
                      value={jobDescription}
                      onChange={(e) => setJobDescription(e.target.value)}
                      placeholder="e.g. We are looking for a Senior Product Manager to coordinate low-connectivity platforms, champion agile sprint cadences, and design robust data-driven diagnostics boards..."
                      className={`w-full h-32 rounded-xl p-3 text-xs border focus:outline-none focus:ring-1 focus:ring-gold resize-none ${
                        isDarkMode
                          ? "bg-slate-800 border-slate-700 text-slate-100 focus:border-slate-600"
                          : "bg-white border-slate-200 text-slate-900 focus:border-slate-300"
                      }`}
                    />

                    <button
                      onClick={handleRunAligner}
                      disabled={isAlignerLoading || !jobDescription.trim()}
                      className="w-full flex items-center justify-center gap-2 rounded-xl bg-gold hover:bg-gold-hover text-slate-950 font-semibold py-2.5 text-xs transition-all disabled:opacity-50 shadow-md cursor-pointer"
                    >
                      {isAlignerLoading ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>Auditing Alignment Fit...</span>
                        </>
                      ) : (
                        <>
                          <Briefcase className="h-4 w-4" />
                          <span>Generate Executive Alignment Analysis</span>
                        </>
                      )}
                    </button>

                    {alignerResult && (
                      <div
                        className={`rounded-xl p-3.5 border text-xs max-h-[220px] overflow-y-auto leading-relaxed prose prose-sm ${
                          isDarkMode ? "bg-slate-950 border-slate-800 prose-invert" : "bg-slate-50 border-slate-100 prose-slate"
                        }`}
                      >
                        <div className="whitespace-pre-line font-sans text-[11px]">{alignerResult}</div>
                      </div>
                    )}
                  </motion.div>
                )}

                {/* TAB 3: PROJECT RECOMMENDER */}
                {activeTab === "recommender" && (
                  <motion.div
                    key="recommender"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    className="space-y-4"
                  >
                    <div>
                      <h4 className="font-semibold text-xs text-gold uppercase tracking-wider mb-1">Portfolio Navigator</h4>
                      <p className="text-slate-400 text-[11px] leading-relaxed">
                        What are your strategic concerns? Type an interest (e.g., "climate tech", "accessibility", "stakeholder alignment") and our AI will retrieve and justify Freda's most relevant case study.
                      </p>
                    </div>

                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={interestInput}
                        onChange={(e) => setInterestInput(e.target.value)}
                        placeholder="e.g. IoT agricultural sensors, scrum risk boards"
                        className={`flex-1 rounded-xl px-3.5 py-2.5 text-xs border focus:outline-none focus:ring-1 focus:ring-gold ${
                          isDarkMode
                            ? "bg-slate-800 border-slate-700 text-slate-100 focus:border-slate-600"
                            : "bg-white border-slate-200 text-slate-900 focus:border-slate-300"
                        }`}
                      />
                      <button
                        onClick={handleRunRecommender}
                        disabled={isRecommenderLoading || !interestInput.trim()}
                        className="flex items-center justify-center rounded-xl bg-gold text-slate-950 px-4 hover:bg-gold-hover transition-colors disabled:opacity-50 cursor-pointer"
                      >
                        <Compass className="h-4 w-4" />
                      </button>
                    </div>

                    {recommenderResult && (
                      <div
                        className={`rounded-xl p-3.5 border text-xs max-h-[300px] overflow-y-auto leading-relaxed prose prose-sm ${
                          isDarkMode ? "bg-slate-950 border-slate-800 prose-invert" : "bg-slate-50 border-slate-100 prose-slate"
                        }`}
                      >
                        <div className="whitespace-pre-line font-sans text-[11px]">{recommenderResult}</div>
                        {/* Interactive Link helper */}
                        <div className="mt-3 pt-2 border-t border-slate-800/10 flex flex-wrap gap-2">
                          <button
                            onClick={() => {
                              onNavigateToProject("smart-farming-system");
                              setIsOpen(false);
                            }}
                            className="bg-slate-900 text-gold text-[10px] px-2.5 py-1 rounded hover:bg-slate-800 transition-colors border border-gold/10 cursor-pointer"
                          >
                            Go to Smart Farming
                          </button>
                          <button
                            onClick={() => {
                              onNavigateToProject("publishing-platform");
                              setIsOpen(false);
                            }}
                            className="bg-slate-900 text-gold text-[10px] px-2.5 py-1 rounded hover:bg-slate-800 transition-colors border border-gold/10 cursor-pointer"
                          >
                            Go to Anaya Publishing
                          </button>
                        </div>
                      </div>
                    )}
                  </motion.div>
                )}

                {/* TAB 4: PITCH GENERATOR */}
                {activeTab === "resume" && (
                  <motion.div
                    key="resume"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    className="space-y-4"
                  >
                    <div>
                      <h4 className="font-semibold text-xs text-gold uppercase tracking-wider mb-1">Tailor-Made Introductory Letter</h4>
                      <p className="text-slate-400 text-[11px] leading-relaxed">
                        Input the company name and your target job title. The AI will synthesize an elegant personal brand introduction and pitch showcasing Freda's strategic fit.
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="text-[10px] text-slate-400 font-medium block mb-1">Company Name</label>
                        <input
                          type="text"
                          value={companyName}
                          onChange={(e) => setCompanyName(e.target.value)}
                          placeholder="Google, Deloitte"
                          className={`w-full rounded-xl px-3 py-2 text-xs border focus:outline-none focus:ring-1 focus:ring-gold ${
                            isDarkMode
                              ? "bg-slate-800 border-slate-700 text-slate-100"
                              : "bg-white border-slate-200 text-slate-900"
                          }`}
                        />
                      </div>
                      <div>
                        <label className="text-[10px] text-slate-400 font-medium block mb-1">Target Role</label>
                        <input
                          type="text"
                          value={targetRole}
                          onChange={(e) => setTargetRole(e.target.value)}
                          placeholder="Senior Product Owner"
                          className={`w-full rounded-xl px-3 py-2 text-xs border focus:outline-none focus:ring-1 focus:ring-gold ${
                            isDarkMode
                              ? "bg-slate-800 border-slate-700 text-slate-100"
                              : "bg-white border-slate-200 text-slate-900"
                          }`}
                        />
                      </div>
                    </div>

                    <button
                      onClick={handleRunResumeAssistant}
                      disabled={isResumeLoading || !companyName.trim() || !targetRole.trim()}
                      className="w-full flex items-center justify-center gap-2 rounded-xl bg-gold hover:bg-gold-hover text-slate-950 font-semibold py-2.5 text-xs transition-all disabled:opacity-50 shadow-md cursor-pointer"
                    >
                      {isResumeLoading ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>Synthesizing Personal Pitch...</span>
                        </>
                      ) : (
                        <>
                          <FileText className="h-4 w-4" />
                          <span>Generate Bespoke Cover Letter</span>
                        </>
                      )}
                    </button>

                    {resumeResult && (
                      <div
                        className={`rounded-xl p-3.5 border text-[11px] max-h-[220px] overflow-y-auto leading-relaxed font-sans ${
                          isDarkMode ? "bg-slate-950 border-slate-800 text-slate-200" : "bg-slate-50 border-slate-100 text-slate-700"
                        }`}
                      >
                        <div className="whitespace-pre-line prose prose-sm max-w-none">{resumeResult}</div>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Footer status */}
            <div className="bg-slate-950/90 border-t border-slate-800/20 px-5 py-2.5 text-center text-[10px] text-slate-400 font-mono">
              SECURE TLS-ENCRYPTED DIRECT CHANNEL
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

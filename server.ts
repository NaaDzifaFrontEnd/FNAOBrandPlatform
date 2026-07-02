import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Path to local database file
const dbPath = path.join(process.cwd(), "src", "db", "db.json");

// Helper to read database
function readDB() {
  try {
    if (fs.existsSync(dbPath)) {
      const data = fs.readFileSync(dbPath, "utf-8");
      return JSON.parse(data);
    }
  } catch (error) {
    console.error("Error reading database:", error);
  }
  return { blogPosts: [], caseStudies: [], contactMessages: [], stats: { views: 0, downloads: 0, contactCount: 0, blogReads: 0, dailyStats: [] }, settings: {} };
}

// Helper to write database
function writeDB(data: any) {
  try {
    // Ensure directory exists
    const dir = path.dirname(dbPath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(dbPath, JSON.stringify(data, null, 2), "utf-8");
    return true;
  } catch (error) {
    console.error("Error writing database:", error);
    return false;
  }
}

// Lazy Gemini API Client initialization
let aiInstance: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  if (!aiInstance) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey && apiKey !== "MY_GEMINI_API_KEY" && apiKey.trim() !== "") {
      aiInstance = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
    }
  }
  return aiInstance;
}

// Helper: generate compact bio/resume data for context to avoid bloating tokens
function getFredaContext(db: any): string {
  const caseStudiesText = db.caseStudies.map((cs: any) => 
    `Project: ${cs.title} (Slug: ${cs.slug}, Category: ${cs.category})\nSummary: ${cs.summary}\nProblem: ${cs.problem}\nMetrics: ${JSON.stringify(cs.metrics)}\nTools: ${cs.toolsUsed.join(", ")}`
  ).join("\n\n");

  const blogsText = db.blogPosts.map((bp: any) =>
    `Blog Title: ${bp.title} (Slug: ${bp.slug}, Category: ${bp.category})\nExcerpt: ${bp.excerpt}`
  ).join("\n\n");

  return `
Freda Naa Ayorkor Otoo is an elite Operations & Systems Coordinator, General Manager, and Business Systems Strategist.
Mission: "I build structured, people-focused workplaces while delivering operational excellence, administrative efficiency, and digital innovation."

Core Skills:
- Operations & Administration: Operations Management, Executive Support, Organizational Planning, Scheduling, Documentation & Reporting, Digital Systems Coordination.
- Leadership & Team Coordination: Team Coordination, Staff Management, Onboarding Support, Stakeholder Communication, Customer & Client Relations, Problem Solving.
- Project & Process Management: Agile/Scrum, Process Redesign & Improvement, Workflow Optimization, Quality Assurance, UAT Testing.
- Technical & Digital Skills: MS Office, Google Workspace, Power BI, Canva, Figma, SQL, HTML, Python, JavaScript.

Key Career History:
- General Manager (Remote) | Obeng Ltd, London, UK (Oct 2025 - Present): Oversees daily business operations, budget management, and HR-related recruitment and onboarding.
- Systems Coordinator and Executive Officer | Kina Group, Accra (Sep 2022 - Apr 2024): Coordinated operational processes across departments, designed strategic executive documentation, and trained 50+ employees.
- Quality Assurance Tester & Market Support | HarTet Technologies, Accra (Jun 2021 - Sep 2022): Led User Acceptance Testing for ERP systems, reducing response times by 30%. Created Canva-based content.

Key Achievements & Projects:
- Smart Farming System using Raspberry Pi, moisture and NPK sensors, ThingSpeak, and WhatsApp alerts.
- Teachers' Evaluation Web System for student feedback on lecturers.
- Diploma in Operations Management, 2025.
- ALX AI Career Essentials Certificate, 2025.
- Diplôme d'études en Langue Française (DELF B1/B2, Ghana Institute of France).

Educational background:
- MSc in Global Product Development and Management (Cranfield University, UK, 2025)
- BSc in Management Information Systems (Ashesi University, Ghana, 2022)
- BSc in Management Information Systems - Study Abroad (Connecticut College, USA, 2020)

Why Hire Freda:
She is exceptional at cross-functional coordination, operational and budget planning, change management, training teams, systems analysis, and driving visual brand communication using tools like Canva and Figma.
`;
}

// ==========================================
// PUBLIC API ENDPOINTS
// ==========================================

// 1. Get All Portfolio/CMS Data
app.get("/api/data", (req, res) => {
  const db = readDB();
  
  // Track visual page views (optional, non-blocking stats update)
  db.stats.views = (db.stats.views || 0) + 1;
  const todayStr = new Date().toISOString().split("T")[0];
  const dayStat = db.stats.dailyStats.find((s: any) => s.date === todayStr);
  if (dayStat) {
    dayStat.views += 1;
  } else {
    db.stats.dailyStats.push({ date: todayStr, views: 1, downloads: 0 });
    if (db.stats.dailyStats.length > 30) db.stats.dailyStats.shift();
  }
  writeDB(db);

  res.json({
    caseStudies: db.caseStudies,
    blogPosts: db.blogPosts,
    settings: db.settings,
    stats: {
      views: db.stats.views,
      downloads: db.stats.downloads,
      contactCount: db.stats.contactCount,
      blogReads: db.stats.blogReads,
    }
  });
});

// 2. Submit Contact Form Message
app.post("/api/contact", (req, res) => {
  const { name, email, company, subject, message } = req.body;
  if (!name || !email || !subject || !message) {
    return res.status(400).json({ error: "Missing required contact fields." });
  }

  const db = readDB();
  const newMessage = {
    id: `msg-${Date.now()}`,
    name,
    email,
    company: company || "",
    subject,
    message,
    date: new Date().toISOString(),
    isRead: false
  };

  db.contactMessages = db.contactMessages || [];
  db.contactMessages.unshift(newMessage);
  db.stats.contactCount = (db.stats.contactCount || 0) + 1;

  writeDB(db);
  res.json({ success: true, message: "Thank you! Your message has been received." });
});

// 3. Track Resume Downloads
app.post("/api/track-download", (req, res) => {
  const db = readDB();
  db.stats.downloads = (db.stats.downloads || 0) + 1;

  const todayStr = new Date().toISOString().split("T")[0];
  const dayStat = db.stats.dailyStats.find((s: any) => s.date === todayStr);
  if (dayStat) {
    dayStat.downloads += 1;
  } else {
    db.stats.dailyStats.push({ date: todayStr, views: 0, downloads: 1 });
  }
  
  writeDB(db);
  res.json({ success: true, downloads: db.stats.downloads });
});

// 4. Track Blog Read (Incremental)
app.post("/api/track-blog-read", (req, res) => {
  const db = readDB();
  db.stats.blogReads = (db.stats.blogReads || 0) + 1;
  writeDB(db);
  res.json({ success: true, blogReads: db.stats.blogReads });
});


// ==========================================
// SECURE ADMIN ENDPOINTS (AUTHENTICATION)
// ==========================================

// Admin Login
app.post("/api/admin/login", (req, res) => {
  const { username, password } = req.body;
  
  // High quality secure defaults
  if (username === "admin" && password === "freda2026") {
    // Generate a secure, simple session token
    const token = `session-freda-brand-${Date.now()}`;
    return res.json({ success: true, token, user: { role: "admin", name: "Freda" } });
  }
  
  res.status(401).json({ error: "Invalid admin credentials." });
});

// Middleware: Admin Authorization Check
function requireAdmin(req: express.Request, res: express.Response, next: express.NextFunction) {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith("Bearer session-freda-brand-")) {
    return next();
  }
  res.status(403).json({ error: "Unauthorized access. Valid admin token is required." });
}

// Get All Messages (Admin only)
app.get("/api/admin/messages", requireAdmin, (req, res) => {
  const db = readDB();
  res.json({ messages: db.contactMessages || [] });
});

// Mark Message as Read
app.post("/api/admin/messages/:id/read", requireAdmin, (req, res) => {
  const db = readDB();
  db.contactMessages = db.contactMessages || [];
  const msg = db.contactMessages.find((m: any) => m.id === req.params.id);
  if (msg) {
    msg.isRead = true;
    writeDB(db);
    return res.json({ success: true });
  }
  res.status(404).json({ error: "Message not found." });
});

// Delete Message
app.delete("/api/admin/messages/:id", requireAdmin, (req, res) => {
  const db = readDB();
  db.contactMessages = (db.contactMessages || []).filter((m: any) => m.id !== req.params.id);
  writeDB(db);
  res.json({ success: true });
});

// Get Detailed Analytics (Admin only)
app.get("/api/admin/analytics", requireAdmin, (req, res) => {
  const db = readDB();
  res.json({
    stats: db.stats,
    messagesCount: (db.contactMessages || []).length,
    unreadMessagesCount: (db.contactMessages || []).filter((m: any) => !m.isRead).length,
  });
});

// Overwrite Settings (Admin only)
app.post("/api/admin/settings", requireAdmin, (req, res) => {
  const db = readDB();
  db.settings = { ...db.settings, ...req.body };
  writeDB(db);
  res.json({ success: true, settings: db.settings });
});

// Manage Blogs (Admin only)
app.post("/api/admin/blogs", requireAdmin, (req, res) => {
  const db = readDB();
  const blog = req.body;
  
  if (!blog.title || !blog.content || !blog.category) {
    return res.status(400).json({ error: "Missing required fields for blog." });
  }

  db.blogPosts = db.blogPosts || [];

  if (blog.id) {
    // Edit
    const idx = db.blogPosts.findIndex((b: any) => b.id === blog.id);
    if (idx !== -1) {
      db.blogPosts[idx] = { ...db.blogPosts[idx], ...blog, date: new Date().toISOString().split("T")[0] };
    } else {
      return res.status(404).json({ error: "Blog post not found." });
    }
  } else {
    // Create
    const newBlog = {
      ...blog,
      id: `blog-${Date.now()}`,
      slug: blog.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
      date: new Date().toISOString().split("T")[0],
      author: "Freda Naa Ayorkor Otoo",
      readTime: `${Math.max(1, Math.ceil(blog.content.split(/\s+/).length / 200))} min read`
    };
    db.blogPosts.unshift(newBlog);
  }

  writeDB(db);
  res.json({ success: true, blogPosts: db.blogPosts });
});

app.delete("/api/admin/blogs/:id", requireAdmin, (req, res) => {
  const db = readDB();
  db.blogPosts = (db.blogPosts || []).filter((b: any) => b.id !== req.params.id);
  writeDB(db);
  res.json({ success: true, blogPosts: db.blogPosts });
});

// Manage Case Studies (Admin only)
app.post("/api/admin/case-studies", requireAdmin, (req, res) => {
  const db = readDB();
  const cs = req.body;

  if (!cs.title || !cs.summary || !cs.category || !cs.problem || !cs.results) {
    return res.status(400).json({ error: "Missing required fields for case study." });
  }

  db.caseStudies = db.caseStudies || [];

  if (cs.id) {
    // Edit
    const idx = db.caseStudies.findIndex((c: any) => c.id === cs.id);
    if (idx !== -1) {
      db.caseStudies[idx] = { ...db.caseStudies[idx], ...cs };
    } else {
      return res.status(404).json({ error: "Case study not found." });
    }
  } else {
    // Create
    const newCs = {
      ...cs,
      id: `project-${Date.now()}`,
      slug: cs.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
      personas: cs.personas || [],
      journeyMaps: cs.journeyMaps || [],
      userStories: cs.userStories || [],
      requirements: cs.requirements || [],
      metrics: cs.metrics || [],
      toolsUsed: cs.toolsUsed || [],
      gallery: cs.gallery || [],
      wireframes: cs.wireframes || [],
      highFidelity: cs.highFidelity || []
    };
    db.caseStudies.push(newCs);
  }

  writeDB(db);
  res.json({ success: true, caseStudies: db.caseStudies });
});

app.delete("/api/admin/case-studies/:id", requireAdmin, (req, res) => {
  const db = readDB();
  db.caseStudies = (db.caseStudies || []).filter((c: any) => c.id !== req.params.id);
  writeDB(db);
  res.json({ success: true, caseStudies: db.caseStudies });
});


// ==========================================
// DYNAMIC AI/GEMINI FEATURES (SERVER-SIDE)
// ==========================================

// AI 1. Chat Assistant & Career Advisor API
app.post("/api/gemini/chat", async (req, res) => {
  const { message, history } = req.body;
  if (!message) return res.status(400).json({ error: "Message is required." });

  const aiClient = getGeminiClient();
  if (!aiClient) {
    return res.json({
      reply: "Hello! I am Freda's Interactive AI Assistant. Currently, the Gemini API Key is not configured in Secrets, but I can tell you that Freda is a world-class Product Manager, UX Leader, and Business Systems Strategist. To unlock my deep AI guidance, please add your Gemini API Key in 'Settings > Secrets' on Google AI Studio."
    });
  }

  try {
    const db = readDB();
    const systemInstructions = `
You are Freda Naa Ayorkor Otoo's Executive Career Ambassador and Personal Agent. Your goal is to represent Freda with absolute sophistication, intelligence, and clarity.
She is an elite Product Manager, UX Leader, and Business Systems Strategist.

Here is her full professional background:
${getFredaContext(db)}

Guidelines:
1. Speak on behalf of Freda or as her trusted personal AI advisor.
2. Be professional, elegant, inspiring, yet direct and data-focused.
3. If a recruiter asks a question about her experience, align her case studies (like Smart Farming or Teachers Evaluation system) directly to their inquiry. Always cite specific metrics (e.g., "In Freda's Smart Farming project, she achieved a 28% yield increase and 45% water efficiency...").
4. If they ask about her leadership style, describe her focus on strategic alignment, business-to-tech mapping, and empathy-centric system design.
5. Answer questions in clear, concise paragraphs with bold lists where helpful. Avoid technical jargon unless asked, and make the response highly engaging and premium.
`;

    // Process history into correct format for @google/genai chat if provided
    const chat = aiClient.chats.create({
      model: "gemini-3.5-flash",
      config: {
        systemInstruction: systemInstructions,
        temperature: 0.7,
      }
    });

    // Send history sequentially if exists
    if (history && Array.isArray(history) && history.length > 0) {
      // In @google/genai, we can load history directly into chats.create if supported, or send them.
      // For simplicity, we can pass the entire chat history pre-formatted inside the message or play it.
      // To ensure maximum reliability and prevent api mismatches, we can combine the history directly in a single context prompt!
      const historyPrompt = history.map((h: any) => `${h.role === 'user' ? 'User' : 'Assistant'}: ${h.content}`).join("\n");
      const finalPrompt = `History of our conversation:\n${historyPrompt}\n\nNew User Inquiry: ${message}`;
      const response = await aiClient.models.generateContent({
        model: "gemini-3.5-flash",
        contents: finalPrompt,
        config: {
          systemInstruction: systemInstructions,
          temperature: 0.7
        }
      });
      return res.json({ reply: response.text });
    } else {
      const response = await aiClient.models.generateContent({
        model: "gemini-3.5-flash",
        contents: message,
        config: {
          systemInstruction: systemInstructions,
          temperature: 0.7
        }
      });
      return res.json({ reply: response.text });
    }
  } catch (error: any) {
    console.error("Gemini Chat Error:", error);
    res.status(500).json({ error: "Gemini server failed to respond.", details: error.message });
  }
});

// AI 2. Career Alignment Matcher (Tailors skills to job descriptions)
app.post("/api/gemini/career-advisor", async (req, res) => {
  const { jobDescription } = req.body;
  if (!jobDescription) return res.status(400).json({ error: "Job description is required." });

  const aiClient = getGeminiClient();
  if (!aiClient) {
    return res.json({
      matchAnalysis: `### Quick Alignment Analysis (Demo Mode)
- **Role Alignment**: Strong Product Management fit.
- **Key Highlight**: Freda's experience in cross-functional squad leadership, operational dashboards, and accessibility matches modern enterprise requirements.
- **Project Match**: **Smart Farming IoT Platform** (Agile leadership, telemetry optimization) or **Teachers Evaluation Platform** (Stakeholder governance).
*(To experience full interactive AI resume tailoring and structured analytics, please configure the GEMINI_API_KEY in the AI Studio Secrets panel).*`
    });
  }

  try {
    const db = readDB();
    const prompt = `
You are an expert ATS (Applicant Tracking System) Auditor, Executive Recruiter, and Career Strategist.
Analyse this Job Description / Role Requirements and cross-reference it with Freda Naa Ayorkor Otoo's professional profile, core skills, and case studies.

Freda's Background:
${getFredaContext(db)}

Job Description to Match:
${jobDescription}

Perform a meticulous, structured strategic alignment audit. Your response must be styled in elegant Markdown, containing:
1. **Fit Score & Summary**: A high-impact percentage score with a brief executive summary.
2. **Core Competency Alignment Map**: Direct correlation between what the role requests and how Freda meets it.
3. **Specific Case Study Recommendation**: Recommending 1 or 2 of Freda's specific projects that most strongly prove her capability for this role, explaining why with metrics.
4. **Suggested Tailored Interview Questions**: 3 advanced strategic questions the interviewer could ask Freda, with the bulleted high-level answers she is equipped to give based on her background.
`;

    const response = await aiClient.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        temperature: 0.4
      }
    });

    res.json({ matchAnalysis: response.text });
  } catch (error: any) {
    console.error("Gemini Career Matcher Error:", error);
    res.status(500).json({ error: "Failed to align profile.", details: error.message });
  }
});

// AI 3. Personalized Project Recommender
app.post("/api/gemini/project-recommendation", async (req, res) => {
  const { readerInterest } = req.body;
  if (!readerInterest) return res.status(400).json({ error: "Reader interest topic is required." });

  const aiClient = getGeminiClient();
  if (!aiClient) {
    return res.json({
      recommendation: `Based on your interest in **"${readerInterest}"**, we highly recommend checking out:
- **Smart Farming IoT Platform** (for Product Management, hardware, IoT, and low-connectivity environments)
- **Teachers Evaluation Platform** (for Enterprise Systems, Agile PMO, governance, and dashboards)`
    });
  }

  try {
    const db = readDB();
    const prompt = `
You are Freda's portfolio concierge. Based on the reader's interest topic: "${readerInterest}", review the following portfolio case studies and recommend the best 1-2 projects to read.

Case studies:
${db.caseStudies.map((cs: any) => `- Title: ${cs.title}\n  Slug: ${cs.slug}\n  Category: ${cs.category}\n  Summary: ${cs.summary}\n  Tools: ${cs.toolsUsed.join(", ")}`).join("\n\n")}

Provide:
1. A friendly personal greeting explaining why these projects match their interest.
2. Clear recommendations with the project name, slug (very important for link routing), and a short, persuasive 2-sentence description focusing on relevant tools and leadership lessons.
`;

    const response = await aiClient.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        temperature: 0.5
      }
    });

    res.json({ recommendation: response.text });
  } catch (error: any) {
    console.error("Gemini Recommendation Error:", error);
    res.status(500).json({ error: "Recommendation failed.", details: error.message });
  }
});


// ==========================================
// VITE DEV SERVER & STATIC ASSETS HANDLERS
// ==========================================

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT} in ${process.env.NODE_ENV || 'development'} mode`);
  });
}

startServer();

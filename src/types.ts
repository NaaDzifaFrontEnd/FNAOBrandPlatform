export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  tags: string[];
  coverImage: string;
  author: string;
  date: string;
  readTime: string;
  isFeatured?: boolean;
}

export interface Persona {
  name: string;
  role: string;
  demographics: string;
  quote: string;
  goals: string[];
  painPoints: string[];
}

export interface JourneyMapStep {
  stage: string;
  action: string;
  thinking: string;
  feeling: 'positive' | 'neutral' | 'negative';
  painPoint: string;
  opportunity: string;
}

export interface Metric {
  label: string;
  value: string;
  change: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  slug: string;
  category: 'Product Management' | 'UI/UX Design' | 'Project Management' | 'Strategy';
  summary: string;
  problem: string;
  research: string;
  competitiveAnalysis: string;
  personas: Persona[];
  journeyMaps: JourneyMapStep[];
  userStories: string[];
  requirements: string[];
  wireframes: string[]; // url or descriptions
  highFidelity: string[]; // url or descriptions
  development: string;
  challenges: string;
  results: string;
  lessonsLearned: string;
  metrics: Metric[];
  toolsUsed: string[];
  gallery: string[];
  coverImage: string;
  isFeatured?: boolean;
}

export interface ProjectDashboardItem {
  id: string;
  title: string;
  status: 'planning' | 'in-progress' | 'completed' | 'on-hold';
  progress: number; // 0-100
  owner: string;
  timeline: string;
  tasksCount: { total: number; completed: number };
  risksCount: number;
}

export interface RiskItem {
  id: string;
  description: string;
  impact: 'Low' | 'Medium' | 'High';
  probability: 'Low' | 'Medium' | 'High';
  mitigation: string;
  status: 'Open' | 'Mitigated' | 'Closed';
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  company?: string;
  subject: string;
  message: string;
  date: string;
  isRead: boolean;
}

export interface VisitorStats {
  views: number;
  downloads: number;
  contactCount: number;
  blogReads: number;
  dailyStats: { date: string; views: number; downloads: number }[];
}

export interface AdminSettings {
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  github: string;
  behance: string;
  figma: string;
  calendly: string;
  resumeUrl: string;
  bioSummary: string;
}

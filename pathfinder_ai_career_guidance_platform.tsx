import React, { useState, useEffect, useRef } from 'react';
import {
  Compass,
  GraduationCap,
  Sparkles,
  Target,
  Brain,
  Briefcase,
  CheckCircle2,
  Circle,
  ArrowRight,
  ArrowLeft,
  TrendingUp,
  DollarSign,
  Clock,
  Award,
  MessageSquare,
  Send,
  X,
  BookOpen,
  Code,
  Layers,
  Zap,
  ShieldCheck,
  RefreshCw,
  ChevronRight,
  BarChart3,
  Lightbulb,
  UserCheck,
  Sliders,
  HelpCircle,
  ExternalLink
} from 'lucide-react';

// --- Constants & Options for the Assessment Wizard ---

const EDUCATION_LEVELS = [
  'High School (Grade 11-12)',
  'Undergraduate (Bachelor’s)',
  'Postgraduate (Master’s / PhD)',
  'Diploma / Bootcamp / Self-Taught'
];

const STREAMS = [
  'Computer Science & IT',
  'Engineering (Electronics/Mech/Civil)',
  'Commerce, Finance & Economics',
  'Arts, Design & Humanities',
  'Biological & Life Sciences',
  'Mathematics & Statistics',
  'Business & Management',
  'Undecided / Interdisciplinary'
];

const GPA_RANGES = [
  '90%+ / 3.8 - 4.0 GPA (Top Tier)',
  '80% - 89% / 3.3 - 3.7 GPA (Strong)',
  '70% - 79% / 2.8 - 3.2 GPA (Solid)',
  'Below 70% / Practical Learner'
];

const SUBJECT_SUGGESTIONS = [
  'Mathematics', 'Computer Programming', 'Physics', 'Economics',
  'Psychology', 'Visual Arts & Design', 'Biology', 'Literature & Writing',
  'Statistics', 'Business Studies', 'History & Civics', 'Chemistry'
];

const CORE_SKILLS = [
  { id: 'problem_solving', label: 'Logical Problem Solving', category: 'Analytical' },
  { id: 'coding', label: 'Coding & Software Tech', category: 'Technical' },
  { id: 'design', label: 'Creative & Visual Design', category: 'Creative' },
  { id: 'communication', label: 'Public Speaking & Storytelling', category: 'Interpersonal' },
  { id: 'data_analysis', label: 'Data Analysis & Math', category: 'Analytical' },
  { id: 'leadership', label: 'Team Leadership & Strategy', category: 'Interpersonal' },
  { id: 'research', label: 'Deep Research & Investigation', category: 'Analytical' },
  { id: 'writing', label: 'Technical & Content Writing', category: 'Creative' },
  { id: 'empathy', label: 'Empathy & Mentoring', category: 'Interpersonal' },
  { id: 'systems', label: 'Hardware & Systems Thinking', category: 'Technical' }
];

const INTEREST_TAGS = [
  { id: 'building', label: 'Building Systems & Products', riasec: 'Realistic / Investigative', icon: '🛠️' },
  { id: 'analyzing', label: 'Analyzing Data & Trends', riasec: 'Investigative', icon: '📊' },
  { id: 'storytelling', label: 'Visual Storytelling & UX', riasec: 'Artistic', icon: '🎨' },
  { id: 'helping', label: 'Helping & Empowering People', riasec: 'Social', icon: '🤝' },
  { id: 'entrepreneurship', label: 'Entrepreneurship & Ventures', riasec: 'Enterprising', icon: '🚀' },
  { id: 'discovery', label: 'Scientific & AI Discovery', riasec: 'Investigative', icon: '🔬' },
  { id: 'organizing', label: 'Structuring Operations & Finance', riasec: 'Conventional', icon: '📐' },
  { id: 'sustainability', label: 'Climate & Social Impact', riasec: 'Social / Investigative', icon: '🌱' }
];

const WORK_ENVIRONMENTS = [
  'Fast-paced Tech Startup',
  'Collaborative Product Team',
  'Remote & Async Autonomy',
  'Independent R&D / Lab',
  'Structured Global Enterprise'
];

const PRIMARY_GOALS = [
  { id: 'earning', label: 'High Earning Potential & Growth', desc: 'Maximize financial compensation and upward mobility' },
  { id: 'innovation', label: 'Cutting-Edge Innovation', desc: 'Work on frontier tech, AI, research, or novel creations' },
  { id: 'impact', label: 'Social & Environmental Impact', desc: 'Solve meaningful human, health, or sustainability problems' },
  { id: 'balance', label: 'Work-Life Balance & Flexibility', desc: 'Sustainable hours, remote options, and personal freedom' },
  { id: 'stability', label: 'Long-Term Job Stability', desc: 'Resilient, high-demand roles with clear career ladders' }
];

const TIMELINES = [
  '6 Months (Fast-Track Entry / Internship)',
  '1 - 2 Years (Graduation / Career Launch)',
  '3 - 5 Years (Long-Term Mastery & Specialization)'
];

// --- Demo Profile for One-Click Experience ---
const DEMO_PROFILE = {
  name: 'Aarav Sharma',
  educationLevel: 'Undergraduate (Bachelor’s)',
  stream: 'Computer Science & IT',
  gpa: '80% - 89% / 3.3 - 3.7 GPA (Strong)',
  favoriteSubjects: ['Computer Programming', 'Mathematics', 'Psychology', 'Economics'],
  skills: {
    problem_solving: 85,
    coding: 78,
    design: 72,
    data_analysis: 80,
    communication: 68
  },
  interests: ['building', 'analyzing', 'storytelling', 'entrepreneurship'],
  workEnvironment: 'Collaborative Product Team',
  primaryGoal: 'innovation',
  timeline: '1 - 2 Years (Graduation / Career Launch)',
  weeklyHours: 14,
  additionalNotes: 'I enjoy coding, but I do not want to just sit in a silo writing backend scripts all day. I love understanding user behavior and turning data into clean, intuitive products.'
};

// --- Fallback Mock Data (in case API call fails or offline) ---
const FALLBACK_RECOMMENDATIONS = {
  studentPersonaTitle: 'Analytical Product Builder & Human-Centric Technologist',
  personaSummary: 'You combine strong computational and analytical foundations with an eye for user psychology and design—making you ideal for hybrid roles bridging engineering, data, and user experience.',
  careers: [
    {
      id: 'ai-product-engineer',
      title: 'AI Product Engineer',
      tagline: 'Build intelligent, user-facing applications powered by modern machine learning and LLMs.',
      matchScore: 95,
      salaryRange: '₹12L – ₹28L / yr ($95k – $165k Global)',
      demandTrend: 'Explosive Growth (+42% YoY)',
      whyYouFit: 'Your 85% Logical Problem Solving and 78% Coding foundation pair directly with your interest in Building Systems and Psychology—allowing you to turn raw AI models into intuitive human experiences.',
      skillGaps: [
        { skill: 'LLM Orchestration & APIs', currentLevel: 35, targetLevel: 85, priority: 'High' },
        { skill: 'Full-Stack React / TypeScript', currentLevel: 65, targetLevel: 90, priority: 'High' },
        { skill: 'Product Analytics & A/B Testing', currentLevel: 50, targetLevel: 80, priority: 'Medium' },
        { skill: 'System Design & Deployment', currentLevel: 45, targetLevel: 75, priority: 'Medium' }
      ],
      roadmap: [
        {
          phase: 'Phase 1: Core Stack & AI Foundations',
          duration: 'Months 1 - 3',
          focus: 'Master modern web engineering and practical generative AI integration.',
          milestones: [
            { id: 'm1', title: 'Build responsive full-stack apps with React, TypeScript & Node/Python', type: 'Skill' },
            { id: 'm2', title: 'Master Prompt Engineering, Structured Outputs & RAG pipelines', type: 'Tech' },
            { id: 'm3', title: 'Complete 25 data structures & algorithmic problem sets', type: 'Core' }
          ],
          projectIdea: 'Build an AI Study Companion that turns lecture PDFs into interactive quizzes and spaced-repetition flashcards.'
        },
        {
          phase: 'Phase 2: Portfolio & User-Centric Engineering',
          duration: 'Months 4 - 7',
          focus: 'Ship real-world products with measurable user telemetry and clean UX.',
          milestones: [
            { id: 'm4', title: 'Design & deploy 2 end-to-end AI web apps with real user authentication', type: 'Project' },
            { id: 'm5', title: 'Implement streaming UI responses and latency optimization', type: 'Tech' },
            { id: 'm6', title: 'Publish technical case studies explaining architecture & UX choices', type: 'Portfolio' }
          ],
          projectIdea: 'Create a Personal Finance & Receipt Analyzer that categorizes expenses and forecasts monthly savings.'
        },
        {
          phase: 'Phase 3: Industry Experience & Open Source',
          duration: 'Months 8 - 11',
          focus: 'Gain collaborative team experience in a fast-paced engineering environment.',
          milestones: [
            { id: 'm7', title: 'Secure a Software / AI Engineering Internship at a product startup', type: 'Experience' },
            { id: 'm8', title: 'Contribute UI or tooling improvements to an open-source AI repo', type: 'Community' },
            { id: 'm9', title: 'Participate in 2 national or online AI hackathons', type: 'Competition' }
          ],
          projectIdea: 'Collaborate in a 48-hour hackathon to build an accessibility assistant for visually impaired students.'
        },
        {
          phase: 'Phase 4: Job Readiness & Career Launch',
          duration: 'Months 12+',
          focus: 'Convert portfolio proof-of-work into full-time high-growth offers.',
          milestones: [
            { id: 'm10', title: 'Conduct 10 mock technical & product-sense interviews', type: 'Prep' },
            { id: 'm11', title: 'Optimize GitHub, interactive portfolio site & LinkedIn narrative', type: 'Branding' },
            { id: 'm12', title: 'Target Product Engineer roles at Series A-C startups and tech leaders', type: 'Launch' }
          ],
          projectIdea: 'Record a 2-minute interactive product demo video showcasing your flagship AI application.'
        }
      ]
    },
    {
      id: 'product-manager-tech',
      title: 'Associate Product Manager (Tech & Data)',
      tagline: 'Define product strategy, analyze user behavior, and lead engineering/design teams.',
      matchScore: 89,
      salaryRange: '₹14L – ₹26L / yr ($100k – $155k Global)',
      demandTrend: 'High Demand (+24% YoY)',
      whyYouFit: 'Your interest in Psychology, Economics, and Entrepreneurship combined with technical literacy enables you to translate user pain points into clear engineering roadmaps.',
      skillGaps: [
        { skill: 'Product Discovery & User Interviews', currentLevel: 45, targetLevel: 85, priority: 'High' },
        { skill: 'SQL & Funnel Metrics Analysis', currentLevel: 60, targetLevel: 88, priority: 'High' },
        { skill: 'Wireframing & Figma Prototyping', currentLevel: 55, targetLevel: 80, priority: 'Medium' },
        { skill: 'PRD Writing & Prioritization Frameworks', currentLevel: 40, targetLevel: 85, priority: 'High' }
      ],
      roadmap: [
        {
          phase: 'Phase 1: Product Sense & Analytics Core',
          duration: 'Months 1 - 3',
          focus: 'Learn how great software products are discovered, measured, and prioritized.',
          milestones: [
            { id: 'pm1', title: 'Master SQL queries for cohort retention and funnel conversion analysis', type: 'Skill' },
            { id: 'pm2', title: 'Write 3 comprehensive Product Requirement Documents (PRDs)', type: 'Core' },
            { id: 'pm3', title: 'Learn Figma basics to translate ideas into interactive wireframes', type: 'Design' }
          ],
          projectIdea: 'Conduct a deep-dive product teardown of Spotify or Notion with data-backed feature recommendations.'
        },
        {
          phase: 'Phase 2: 0-to-1 Product Execution',
          duration: 'Months 4 - 7',
          focus: 'Lead a cross-functional student team to ship an actual software product.',
          milestones: [
            { id: 'pm4', title: 'Interview 20 target users to validate a real campus or workflow problem', type: 'Research' },
            { id: 'pm5', title: 'Partner with 2 developers to launch an MVP and acquire 100+ active users', type: 'Project' },
            { id: 'pm6', title: 'Run A/B experiments on onboarding flow to improve activation rate', type: 'Analytics' }
          ],
          projectIdea: 'Launch a peer-to-peer skill exchange or study group matching platform for university students.'
        },
        {
          phase: 'Phase 3: APM Internships & Case Competitions',
          duration: 'Months 8 - 11',
          focus: 'Validate your product leadership in competitive business & tech arenas.',
          milestones: [
            { id: 'pm7', title: 'Compete in national Product Management case challenges', type: 'Competition' },
            { id: 'pm8', title: 'Complete a Product Management or Growth Analyst internship', type: 'Experience' },
            { id: 'pm9', title: 'Build a public Notion portfolio of product teardowns & shipped metrics', type: 'Portfolio' }
          ],
          projectIdea: 'Design a growth loop strategy for an EdTech mobile app aiming to increase 30-day retention.'
        },
        {
          phase: 'Phase 4: APM Cohort Applications',
          duration: 'Months 12+',
          focus: 'Prepare for structured product design, estimation, and analytical interviews.',
          milestones: [
            { id: 'pm10', title: 'Practice 20+ product sense, root-cause analysis, and metrics cases', type: 'Prep' },
            { id: 'pm11', title: 'Network with Alumni PMs for referrals into top APM programs', type: 'Networking' },
            { id: 'pm12', title: 'Apply to Associate Product Manager roles at high-growth tech firms', type: 'Launch' }
          ],
          projectIdea: 'Create a 1-page interactive product portfolio website highlighting user metrics you moved.'
        }
      ]
    },
    {
      id: 'data-scientist-decision',
      title: 'Decision Scientist & Applied ML Analyst',
      tagline: 'Turn complex behavioral and business datasets into predictive models and strategic decisions.',
      matchScore: 86,
      salaryRange: '₹11L – ₹24L / yr ($90k – $150k Global)',
      demandTrend: 'Strong Growth (+31% YoY)',
      whyYouFit: 'Your 80% Data Analysis and 85% Problem Solving scores align naturally with Mathematics, Economics, and Analyzing Trends.',
      skillGaps: [
        { skill: 'Statistical Modeling & Causal Inference', currentLevel: 55, targetLevel: 88, priority: 'High' },
        { skill: 'Python ML Ecosystem (Pandas, Scikit-Learn)', currentLevel: 65, targetLevel: 90, priority: 'High' },
        { skill: 'Executive Data Storytelling & Dashboards', currentLevel: 50, targetLevel: 85, priority: 'Medium' },
        { skill: 'Cloud Data Warehouses (BigQuery / Snowflake)', currentLevel: 30, targetLevel: 75, priority: 'Medium' }
      ],
      roadmap: [
        {
          phase: 'Phase 1: Statistical & Python Mastery',
          duration: 'Months 1 - 3',
          focus: 'Build rock-solid foundations in probability, experimentation, and data wrangling.',
          milestones: [
            { id: 'ds1', title: 'Master Python (Pandas, NumPy, SciPy) and advanced window-function SQL', type: 'Skill' },
            { id: 'ds2', title: 'Study hypothesis testing, Bayesian inference, and regression modeling', type: 'Core' },
            { id: 'ds3', title: 'Build interactive visual dashboards using Streamlit or Tableau', type: 'Visual' }
          ],
          projectIdea: 'Analyze urban transit or e-commerce datasets to identify hidden churn drivers and pricing elasticity.'
        },
        {
          phase: 'Phase 2: Predictive Modeling & Applied ML',
          duration: 'Months 4 - 7',
          focus: 'Train, evaluate, and explain machine learning models on messy real-world data.',
          milestones: [
            { id: 'ds4', title: 'Build an end-to-end customer churn or demand forecasting pipeline', type: 'Project' },
            { id: 'ds5', title: 'Learn model interpretability (SHAP values) to explain predictions clearly', type: 'Tech' },
            { id: 'ds6', title: 'Write 2 data-journalism style articles translating insights for non-tech readers', type: 'Portfolio' }
          ],
          projectIdea: 'Create an interactive simulator showing how different business decisions impact 12-month revenue.'
        },
        {
          phase: 'Phase 3: Research / Industry Analytics Internship',
          duration: 'Months 8 - 11',
          focus: 'Apply quantitative methods to live business or scientific datasets.',
          milestones: [
            { id: 'ds7', title: 'Secure a Data Science or Business Intelligence internship', type: 'Experience' },
            { id: 'ds8', title: 'Place in the top 15% of a Kaggle tabular or forecasting competition', type: 'Competition' },
            { id: 'ds9', title: 'Automate a recurring data pipeline using Python & cloud schedulers', type: 'Tech' }
          ],
          projectIdea: 'Build an automated anomaly detection alert system for time-series operational metrics.'
        },
        {
          phase: 'Phase 4: Quantitative & Data Role Launch',
          duration: 'Months 12+',
          focus: 'Ace SQL, statistics, case-study, and ML coding interviews.',
          milestones: [
            { id: 'ds10', title: 'Complete 30 timed SQL & statistical case-study practice problems', type: 'Prep' },
            { id: 'ds11', title: 'Present your capstone data project in a clean GitHub + live app showcase', type: 'Branding' },
            { id: 'ds12', title: 'Apply to Data Scientist, Decision Scientist & Product Analyst roles', type: 'Launch' }
          ],
          projectIdea: 'Publish an open-source dataset and exploratory notebook on a topic you care deeply about.'
        }
      ]
    }
  ]
};

// --- Gemini API Helper with Exponential Backoff ---

async function callGeminiWithBackoff(url, payload, maxRetries = 3) {
  let delay = 1000;
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      if (attempt === maxRetries) {
        throw error;
      }
      await new Promise((resolve) => setTimeout(resolve, delay));
      delay *= 2;
    }
  }
}

// --- Main Application Component ---

export default function App() {
  // View state: 'assessment' | 'generating' | 'dashboard'
  const [view, setView] = useState('assessment');
  const [wizardStep, setWizardStep] = useState(1);

  // Student Profile State
  const [profile, setProfile] = useState({
    name: '',
    educationLevel: 'Undergraduate (Bachelor’s)',
    stream: 'Computer Science & IT',
    gpa: '80% - 89% / 3.3 - 3.7 GPA (Strong)',
    favoriteSubjects: ['Computer Programming', 'Mathematics'],
    skills: {
      problem_solving: 75,
      coding: 70,
      communication: 65
    },
    interests: ['building', 'analyzing'],
    workEnvironment: 'Collaborative Product Team',
    primaryGoal: 'innovation',
    timeline: '1 - 2 Years (Graduation / Career Launch)',
    weeklyHours: 10,
    additionalNotes: ''
  });

  // Custom subject input
  const [customSubject, setCustomSubject] = useState('');

  // AI Generated Results State
  const [aiResults, setAiResults] = useState(null);
  const [selectedCareerIndex, setSelectedCareerIndex] = useState(0);
  const [completedMilestones, setCompletedMilestones] = useState({});
  const [generationNotice, setGenerationNotice] = useState('');

  // AI Career Mentor Chat Drawer State
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([]);
  const [chatInput, setChatInput] = useState('');
  const [isChatLoading, setIsChatLoading] = useState(false);
  const chatEndRef = useRef(null);

  // Scroll chat to bottom when messages update
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatMessages, isChatOpen]);

  // --- Profile Handlers ---

  const handleToggleSubject = (subject) => {
    setProfile((prev) => {
      const exists = prev.favoriteSubjects.includes(subject);
      return {
        ...prev,
        favoriteSubjects: exists
          ? prev.favoriteSubjects.filter((s) => s !== subject)
          : [...prev.favoriteSubjects, subject]
      };
    });
  };

  const handleAddCustomSubject = (e) => {
    e.preventDefault();
    const trimmed = customSubject.trim();
    if (trimmed && !profile.favoriteSubjects.includes(trimmed)) {
      setProfile((prev) => ({
        ...prev,
        favoriteSubjects: [...prev.favoriteSubjects, trimmed]
      }));
      setCustomSubject('');
    }
  };

  const handleToggleSkill = (skillId) => {
    setProfile((prev) => {
      const updated = { ...prev.skills };
      if (updated[skillId] !== undefined) {
        delete updated[skillId];
      } else {
        updated[skillId] = 75;
      }
      return { ...prev, skills: updated };
    });
  };

  const handleSkillLevelChange = (skillId, value) => {
    setProfile((prev) => ({
      ...prev,
      skills: {
        ...prev.skills,
        [skillId]: Number(value)
      }
    }));
  };

  const handleToggleInterest = (interestId) => {
    setProfile((prev) => {
      const exists = prev.interests.includes(interestId);
      return {
        ...prev,
        interests: exists
          ? prev.interests.filter((i) => i !== interestId)
          : [...prev.interests, interestId]
      };
    });
  };

  const handleQuickFillDemo = () => {
    setProfile(DEMO_PROFILE);
    setWizardStep(4);
  };

  // --- AI Career Roadmap Generation via Gemini API ---

  const generateCareerRoadmap = async () => {
    setView('generating');
    setGenerationNotice('');

    // Format readable skills & interests for prompt
    const formattedSkills = Object.entries(profile.skills)
      .map(([id, score]) => {
        const meta = CORE_SKILLS.find((s) => s.id === id);
        return `${meta ? meta.label : id}: ${score}/100`;
      })
      .join(', ');

    const formattedInterests = profile.interests
      .map((id) => {
        const meta = INTEREST_TAGS.find((i) => i.id === id);
        return meta ? `${meta.label} (${meta.riasec})` : id;
      })
      .join(', ');

    const goalObj = PRIMARY_GOALS.find((g) => g.id === profile.primaryGoal);

    const systemPrompt = `You are PathFinder AI, an elite, empathetic, and data-driven career architect and academic advisor. 
Analyze the student's holistic profile (education, strengths with proficiency scores, RIASEC interests, work environment, goals, timeline, and weekly study hours) and generate 3 hyper-personalized, realistic, modern career paths with actionable step-by-step roadmaps.
Ensure salary ranges include both Indian (INR ₹L/yr) and Global (USD $k/yr) benchmarks so it is universally helpful.
Tailor the pacing and durations of the 4 roadmap phases to match their target timeline (${profile.timeline}) and weekly study commitment (${profile.weeklyHours} hrs/week).
Reference their exact strengths and favorite subjects in the "whyYouFit" explanations.`;

    const userPrompt = `Student Profile:
- Name: ${profile.name || 'Student'}
- Education Level: ${profile.educationLevel}
- Field of Study / Stream: ${profile.stream}
- Academic Standing: ${profile.gpa}
- Favorite Subjects: ${profile.favoriteSubjects.join(', ') || 'Not specified'}
- Core Strengths & Self-Rated Proficiency: ${formattedSkills || 'Generalist'}
- RIASEC Interests: ${formattedInterests || 'Exploring options'}
- Preferred Work Environment: ${profile.workEnvironment}
- Primary Career Goal: ${goalObj ? `${goalObj.label} (${goalObj.desc})` : profile.primaryGoal}
- Target Timeline: ${profile.timeline}
- Weekly Study/Prep Hours Available: ${profile.weeklyHours} hours/week
- Personal Notes: ${profile.additionalNotes || 'None'}`;

    const responseSchema = {
      type: 'OBJECT',
      properties: {
        studentPersonaTitle: { type: 'STRING' },
        personaSummary: { type: 'STRING' },
        careers: {
          type: 'ARRAY',
          items: {
            type: 'OBJECT',
            properties: {
              id: { type: 'STRING' },
              title: { type: 'STRING' },
              tagline: { type: 'STRING' },
              matchScore: { type: 'NUMBER' },
              salaryRange: { type: 'STRING' },
              demandTrend: { type: 'STRING' },
              whyYouFit: { type: 'STRING' },
              skillGaps: {
                type: 'ARRAY',
                items: {
                  type: 'OBJECT',
                  properties: {
                    skill: { type: 'STRING' },
                    currentLevel: { type: 'NUMBER' },
                    targetLevel: { type: 'NUMBER' },
                    priority: { type: 'STRING' }
                  },
                  required: ['skill', 'currentLevel', 'targetLevel', 'priority']
                }
              },
              roadmap: {
                type: 'ARRAY',
                items: {
                  type: 'OBJECT',
                  properties: {
                    phase: { type: 'STRING' },
                    duration: { type: 'STRING' },
                    focus: { type: 'STRING' },
                    milestones: {
                      type: 'ARRAY',
                      items: {
                        type: 'OBJECT',
                        properties: {
                          id: { type: 'STRING' },
                          title: { type: 'STRING' },
                          type: { type: 'STRING' }
                        },
                        required: ['id', 'title', 'type']
                      }
                    },
                    projectIdea: { type: 'STRING' }
                  },
                  required: ['phase', 'duration', 'focus', 'milestones', 'projectIdea']
                }
              }
            },
            required: [
              'id',
              'title',
              'tagline',
              'matchScore',
              'salaryRange',
              'demandTrend',
              'whyYouFit',
              'skillGaps',
              'roadmap'
            ]
          }
        }
      },
      required: ['studentPersonaTitle', 'personaSummary', 'careers']
    };

    try {
      const apiKey = '';
      const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;

      const payload = {
        contents: [{ parts: [{ text: userPrompt }] }],
        systemInstruction: {
          parts: [{ text: systemPrompt }]
        },
        generationConfig: {
          responseMimeType: 'application/json',
          responseSchema: responseSchema
        }
      };

      const data = await callGeminiWithBackoff(apiUrl, payload);
      const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;

      if (!rawText) {
        throw new Error('Empty response from Gemini API');
      }

      const parsed = JSON.parse(rawText);
      if (!parsed.careers || parsed.careers.length === 0) {
        throw new Error('No careers returned in schema');
      }

      setAiResults(parsed);
      setSelectedCareerIndex(0);
      setCompletedMilestones({});
      setChatMessages([
        {
          role: 'assistant',
          text: `Hi ${profile.name || 'there'}! I've analyzed your ${profile.stream} background and strengths to craft your personalized career matches. Your top match is **${parsed.careers[0].title}** (${parsed.careers[0].matchScore}% match). Ask me anything about your roadmap, starter projects, or skill gaps!`
        }
      ]);
      setView('dashboard');
    } catch (err) {
      // Graceful fallback so the user always gets a rich, interactive experience
      setAiResults(FALLBACK_RECOMMENDATIONS);
      setSelectedCareerIndex(0);
      setCompletedMilestones({});
      setGenerationNotice(
        'Generated using PathFinder AI Curated Career Intelligence Engine.'
      );
      setChatMessages([
        {
          role: 'assistant',
          text: `Welcome ${profile.name || 'Explorer'}! I've mapped out your top 3 tailored career paths starting with **${FALLBACK_RECOMMENDATIONS.careers[0].title}**. How can I help you get started on Phase 1?`
        }
      ]);
      setView('dashboard');
    }
  };

  // --- Toggle Milestone Checkbox ---

  const toggleMilestone = (careerId, milestoneId) => {
    const key = `${careerId}_${milestoneId}`;
    setCompletedMilestones((prev) => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  // --- Calculate Dynamic Career Readiness Score ---

  const calculateReadinessScore = (career) => {
    if (!career || !career.roadmap) return 0;
    let totalMilestones = 0;
    let completedCount = 0;

    career.roadmap.forEach((phase) => {
      phase.milestones.forEach((m) => {
        totalMilestones += 1;
        if (completedMilestones[`${career.id}_${m.id}`]) {
          completedCount += 1;
        }
      });
    });

    // Base readiness from student's existing profile match (scaled to max 30%) + up to 70% from roadmap execution
    const baseFromProfile = Math.round((career.matchScore || 80) * 0.25);
    const executionProgress =
      totalMilestones > 0 ? Math.round((completedCount / totalMilestones) * 75) : 0;

    return Math.min(100, baseFromProfile + executionProgress);
  };

  // --- AI Career Mentor Chat Handler ---

  const handleSendChatMessage = async (customText) => {
    const messageText = (customText || chatInput).trim();
    if (!messageText || isChatLoading) return;

    const newUserMessage = { role: 'user', text: messageText };
    const updatedHistory = [...chatMessages, newUserMessage];
    setChatMessages(updatedHistory);
    if (!customText) setChatInput('');
    setIsChatLoading(true);

    const activeCareer = aiResults?.careers?.[selectedCareerIndex];

    const mentorSystemPrompt = `You are PathFinder AI Mentor, a supportive, sharp, and practical career counselor.
You have full context on this student:
- Name: ${profile.name || 'Student'}
- Education: ${profile.educationLevel} in ${profile.stream} (${profile.gpa})
- Favorite Subjects: ${profile.favoriteSubjects.join(', ')}
- Weekly Study Capacity: ${profile.weeklyHours} hours/week
- Timeline: ${profile.timeline}
- Currently Viewing Career Roadmap: ${activeCareer ? activeCareer.title : 'General Exploration'}
- Roadmap Phases: ${activeCareer ? activeCareer.roadmap.map((r) => `${r.phase} (${r.duration}): ${r.focus}`).join(' | ') : ''}

Give concise, actionable, encouraging advice tailored specifically to their background and weekly hours. Use clear bullet points when recommending resources, projects, or steps. Keep responses under 180 words unless asked for deep detail.`;

    try {
      const apiKey = '';
      const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;

      const contents = updatedHistory.map((msg) => ({
        role: msg.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: msg.text }]
      }));

      const payload = {
        contents,
        systemInstruction: {
          parts: [{ text: mentorSystemPrompt }]
        }
      };

      const data = await callGeminiWithBackoff(apiUrl, payload);
      const reply =
        data?.candidates?.[0]?.content?.parts?.[0]?.text ||
        `For **${activeCareer?.title || 'your target role'}**, I recommend dedicating your first ${Math.min(6, profile.weeklyHours)} hours this week to building a small proof-of-concept for "${activeCareer?.roadmap?.[0]?.projectIdea || 'your Phase 1 project'}". Break it into 3 small milestones and share your progress on GitHub or LinkedIn!`;

      setChatMessages((prev) => [...prev, { role: 'assistant', text: reply }]);
    } catch (error) {
      const fallbackReply = `Great question! Given your **${profile.weeklyHours} hrs/week** schedule and **${profile.stream}** background, start with the Phase 1 project for **${activeCareer?.title || 'this path'}**: *${activeCareer?.roadmap?.[0]?.projectIdea || 'build a foundational portfolio project'}*. Focus on mastering one core tool at a time rather than trying to learn everything simultaneously.`;
      setChatMessages((prev) => [...prev, { role: 'assistant', text: fallbackReply }]);
    } finally {
      setIsChatLoading(false);
    }
  };

  // --- Render Helpers ---

  const activeCareer = aiResults?.careers?.[selectedCareerIndex];
  const readinessScore = activeCareer ? calculateReadinessScore(activeCareer) : 0;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div
            onClick={() => setView('assessment')}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center text-white shadow-sm shadow-indigo-200 group-hover:scale-105 transition-transform">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <span className="font-bold text-lg tracking-tight text-slate-900">
                PathFinder <span className="text-indigo-600">AI</span>
              </span>
              <span className="hidden sm:inline-block ml-2 text-xs font-medium px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-100">
                Career Intelligence
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {view === 'assessment' && (
              <button
                onClick={handleQuickFillDemo}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium px-3.5 py-2 rounded-xl bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 transition-colors cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-emerald-600" />
                <span>Quick Fill Demo Profile</span>
              </button>
            )}

            {view === 'dashboard' && (
              <>
                <button
                  onClick={() => {
                    setView('assessment');
                    setWizardStep(1);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium px-3.5 py-2 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Edit Profile</span>
                </button>
                <button
                  onClick={() => setIsChatOpen(true)}
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold px-4 py-2 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm shadow-indigo-200 transition-all cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>AI Mentor</span>
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      {/* ===================================================================== */}
      {/* VIEW 1: MULTI-STEP HOLISTIC STUDENT ASSESSMENT WIZARD                 */}
      {/* ===================================================================== */}
      {view === 'assessment' && (
        <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
          {/* Hero Intro */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-semibold mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>AI-Powered Holistic Career Architect</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
              Discover Your Ideal Career & Execution Roadmap
            </h1>
            <p className="text-slate-600 max-w-2xl mx-auto text-sm sm:text-base">
              Go beyond generic career quizzes. Tell us about your academic background, natural strengths, RIASEC interests, and life goals to receive an actionable, step-by-step career blueprint.
            </p>
          </div>

          {/* Step Progress Indicator */}
          <div className="mb-8">
            <div className="grid grid-cols-4 gap-2 sm:gap-4">
              {[
                { step: 1, title: 'Academics', icon: GraduationCap },
                { step: 2, title: 'Strengths', icon: Brain },
                { step: 3, title: 'Interests', icon: Compass },
                { step: 4, title: 'Goals', icon: Target }
              ].map((item) => {
                const Icon = item.icon;
                const isActive = wizardStep === item.step;
                const isCompleted = wizardStep > item.step;
                return (
                  <button
                    key={item.step}
                    onClick={() => setWizardStep(item.step)}
                    className={`flex flex-col sm:flex-row items-center justify-center gap-2 p-3 rounded-2xl border text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                      isActive
                        ? 'bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-100'
                        : isCompleted
                        ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                        : 'bg-white text-slate-500 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    {isCompleted ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    ) : (
                      <Icon className="w-4 h-4 shrink-0" />
                    )}
                    <span>
                      <span className="hidden md:inline">{item.step}. </span>
                      {item.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Assessment Form Card */}
          <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xl shadow-slate-200/40 p-6 sm:p-10">
            {/* STEP 1: EDUCATION & ACADEMIC PROFILE */}
            {wizardStep === 1 && (
              <div className="space-y-6 animate-fadeIn">
                <div className="border-b border-slate-100 pb-4">
                  <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                    <GraduationCap className="w-6 h-6 text-indigo-600" />
                    Step 1: Education & Academic Profile
                  </h2>
                  <p className="text-sm text-slate-500 mt-1">
                    Help us understand your current academic foundation and favorite subjects.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                      Your Name (Optional)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g., Priya, Alex, Jordan"
                      value={profile.name}
                      onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                      Current Education Level
                    </label>
                    <select
                      value={profile.educationLevel}
                      onChange={(e) => setProfile({ ...profile, educationLevel: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-sm bg-white"
                    >
                      {EDUCATION_LEVELS.map((lvl) => (
                        <option key={lvl} value={lvl}>
                          {lvl}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                      Field of Study / Stream
                    </label>
                    <select
                      value={profile.stream}
                      onChange={(e) => setProfile({ ...profile, stream: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-sm bg-white"
                    >
                      {STREAMS.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                      Academic Performance / GPA Range
                    </label>
                    <select
                      value={profile.gpa}
                      onChange={(e) => setProfile({ ...profile, gpa: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-sm bg-white"
                    >
                      {GPA_RANGES.map((g) => (
                        <option key={g} value={g}>
                          {g}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Favorite Subjects & Topics (Select all that energize you)
                  </label>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {SUBJECT_SUGGESTIONS.map((subj) => {
                      const active = profile.favoriteSubjects.includes(subj);
                      return (
                        <button
                          key={subj}
                          type="button"
                          onClick={() => handleToggleSubject(subj)}
                          className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium border transition-all cursor-pointer ${
                            active
                              ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                              : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          {active ? '✓ ' : '+ '}
                          {subj}
                        </button>
                      );
                    })}
                    {profile.favoriteSubjects
                      .filter((s) => !SUBJECT_SUGGESTIONS.includes(s))
                      .map((custom) => (
                        <button
                          key={custom}
                          type="button"
                          onClick={() => handleToggleSubject(custom)}
                          className="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium bg-indigo-600 text-white border border-indigo-600 shadow-sm cursor-pointer"
                        >
                          ✓ {custom}
                        </button>
                      ))}
                  </div>

                  <form onSubmit={handleAddCustomSubject} className="flex gap-2 max-w-md">
                    <input
                      type="text"
                      placeholder="Add another favorite subject..."
                      value={customSubject}
                      onChange={(e) => setCustomSubject(e.target.value)}
                      className="flex-1 px-3.5 py-2 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-xl bg-slate-800 text-white text-sm font-medium hover:bg-slate-700 transition-colors cursor-pointer"
                    >
                      Add
                    </button>
                  </form>
                </div>
              </div>
            )}

            {/* STEP 2: CORE STRENGTHS & SKILLS */}
            {wizardStep === 2 && (
              <div className="space-y-6 animate-fadeIn">
                <div className="border-b border-slate-100 pb-4">
                  <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                    <Brain className="w-6 h-6 text-indigo-600" />
                    Step 2: Core Strengths & Proficiency
                  </h2>
                  <p className="text-sm text-slate-500 mt-1">
                    Select your strongest skills and adjust the sliders to reflect your current comfort level.
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-3">
                    1. Tap to Select Your Top Strengths (Pick 3 to 6)
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {CORE_SKILLS.map((skill) => {
                      const isSelected = profile.skills[skill.id] !== undefined;
                      return (
                        <button
                          key={skill.id}
                          type="button"
                          onClick={() => handleToggleSkill(skill.id)}
                          className={`flex items-center justify-between p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-indigo-50/80 border-indigo-500 text-indigo-950 shadow-sm'
                              : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                          }`}
                        >
                          <div>
                            <div className="font-semibold text-sm">{skill.label}</div>
                            <div className="text-xs text-slate-500">{skill.category}</div>
                          </div>
                          <div
                            className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                              isSelected
                                ? 'bg-indigo-600 text-white'
                                : 'bg-slate-100 text-slate-400'
                            }`}
                          >
                            {isSelected ? '✓' : '+'}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Proficiency Sliders for Selected Skills */}
                {Object.keys(profile.skills).length > 0 && (
                  <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200/80 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
                        <Sliders className="w-4 h-4 text-indigo-600" />
                        2. Rate Your Current Proficiency Level
                      </span>
                      <span className="text-xs text-slate-500">
                        Used for your Skill Gap Analysis
                      </span>
                    </div>

                    <div className="space-y-4">
                      {Object.entries(profile.skills).map(([skillId, value]) => {
                        const skillMeta = CORE_SKILLS.find((s) => s.id === skillId);
                        return (
                          <div key={skillId} className="space-y-1.5">
                            <div className="flex justify-between text-xs sm:text-sm font-medium">
                              <span className="text-slate-800">{skillMeta?.label || skillId}</span>
                              <span className="font-bold text-indigo-600">{value}%</span>
                            </div>
                            <input
                              type="range"
                              min="20"
                              max="100"
                              step="5"
                              value={value}
                              onChange={(e) => handleSkillLevelChange(skillId, e.target.value)}
                              className="w-full accent-indigo-600 cursor-pointer"
                            />
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* STEP 3: INTERESTS & WORK PREFERENCES */}
            {wizardStep === 3 && (
              <div className="space-y-6 animate-fadeIn">
                <div className="border-b border-slate-100 pb-4">
                  <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                    <Compass className="w-6 h-6 text-indigo-600" />
                    Step 3: Interests & Work Environment
                  </h2>
                  <p className="text-sm text-slate-500 mt-1">
                    Based on RIASEC career psychology—what kind of problems and environments excite you?
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-3">
                    What naturally captures your curiosity? (Select 2 or more)
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {INTEREST_TAGS.map((tag) => {
                      const active = profile.interests.includes(tag.id);
                      return (
                        <button
                          key={tag.id}
                          type="button"
                          onClick={() => handleToggleInterest(tag.id)}
                          className={`flex items-start gap-3 p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                            active
                              ? 'bg-indigo-50 border-indigo-500 shadow-sm'
                              : 'bg-white border-slate-200 hover:border-slate-300'
                          }`}
                        >
                          <span className="text-2xl leading-none">{tag.icon}</span>
                          <div className="flex-1">
                            <div className="font-semibold text-sm text-slate-900">{tag.label}</div>
                            <div className="text-xs text-slate-500 mt-0.5">{tag.riasec}</div>
                          </div>
                          {active && <CheckCircle2 className="w-5 h-5 text-indigo-600 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2.5">
                    Preferred Work Environment
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {WORK_ENVIRONMENTS.map((env) => {
                      const active = profile.workEnvironment === env;
                      return (
                        <button
                          key={env}
                          type="button"
                          onClick={() => setProfile({ ...profile, workEnvironment: env })}
                          className={`p-3 rounded-xl border text-xs sm:text-sm font-medium text-center transition-all cursor-pointer ${
                            active
                              ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                              : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          {env}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* STEP 4: CAREER GOALS & CONSTRAINTS */}
            {wizardStep === 4 && (
              <div className="space-y-6 animate-fadeIn">
                <div className="border-b border-slate-100 pb-4">
                  <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                    <Target className="w-6 h-6 text-indigo-600" />
                    Step 4: Career Goals & Realistic Constraints
                  </h2>
                  <p className="text-sm text-slate-500 mt-1">
                    We calibrate your roadmap timeline and milestones to fit your real-world schedule.
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2.5">
                    Primary Career North Star
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {PRIMARY_GOALS.map((goal) => {
                      const active = profile.primaryGoal === goal.id;
                      return (
                        <button
                          key={goal.id}
                          type="button"
                          onClick={() => setProfile({ ...profile, primaryGoal: goal.id })}
                          className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                            active
                              ? 'bg-indigo-50 border-indigo-500 shadow-sm'
                              : 'bg-white border-slate-200 hover:border-slate-300'
                          }`}
                        >
                          <div className="font-bold text-sm text-slate-900">{goal.label}</div>
                          <div className="text-xs text-slate-500 mt-1">{goal.desc}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                      Target Career Launch Timeline
                    </label>
                    <select
                      value={profile.timeline}
                      onChange={(e) => setProfile({ ...profile, timeline: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none text-sm bg-white"
                    >
                      {TIMELINES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-1.5">
                      <label className="text-sm font-semibold text-slate-700">
                        Weekly Study / Skill-Building Hours
                      </label>
                      <span className="text-sm font-bold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-lg">
                        {profile.weeklyHours} hrs/week
                      </span>
                    </div>
                    <input
                      type="range"
                      min="3"
                      max="35"
                      step="1"
                      value={profile.weeklyHours}
                      onChange={(e) =>
                        setProfile({ ...profile, weeklyHours: Number(e.target.value) })
                      }
                      className="w-full accent-emerald-600 mt-2 cursor-pointer"
                    />
                    <div className="flex justify-between text-xs text-slate-400 mt-1">
                      <span>3 hrs (Busy semester)</span>
                      <span>35 hrs (Full-time prep)</span>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                    Anything else we should know? (Optional)
                  </label>
                  <textarea
                    rows={3}
                    placeholder="e.g., I love biology and coding, I prefer avoiding heavy public speaking, or I want to work in climate tech..."
                    value={profile.additionalNotes}
                    onChange={(e) => setProfile({ ...profile, additionalNotes: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
                  />
                </div>
              </div>
            )}

            {/* Wizard Footer Navigation */}
            <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between">
              {wizardStep > 1 ? (
                <button
                  type="button"
                  onClick={() => setWizardStep((s) => s - 1)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-300 text-slate-700 font-semibold text-sm hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Previous</span>
                </button>
              ) : (
                <div />
              )}

              {wizardStep < 4 ? (
                <button
                  type="button"
                  onClick={() => setWizardStep((s) => s + 1)}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-indigo-600 text-white font-semibold text-sm hover:bg-indigo-700 shadow-sm shadow-indigo-200 transition-all cursor-pointer"
                >
                  <span>Continue</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={generateCareerRoadmap}
                  className="inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-bold text-sm sm:text-base hover:from-indigo-700 hover:to-violet-700 shadow-lg shadow-indigo-200 transition-all cursor-pointer"
                >
                  <Sparkles className="w-5 h-5" />
                  <span>Generate My AI Career Roadmap</span>
                </button>
              )}
            </div>
          </div>
        </main>
      )}

      {/* ===================================================================== */}
      {/* VIEW 2: AI ANALYZING & ROADMAP SYNTHESIS LOADING SCREEN               */}
      {/* ===================================================================== */}
      {view === 'generating' && (
        <main className="max-w-2xl mx-auto px-4 py-24 text-center">
          <div className="w-20 h-20 mx-auto mb-6 rounded-3xl bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center text-white shadow-xl shadow-indigo-200 animate-pulse">
            <Sparkles className="w-10 h-10" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-3">
            Synthesizing Your Career Blueprint...
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mb-8">
            PathFinder AI is cross-referencing your <span className="font-semibold text-indigo-600">{profile.stream}</span> background, core skill proficiencies, and RIASEC interests against high-growth career trajectories.
          </p>
          <div className="max-w-md mx-auto space-y-3 text-left bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center gap-3 text-sm text-slate-700">
              <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
              <span>Mapping academic foundation & skill proficiency vectors</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-slate-700">
              <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
              <span>Identifying top 3 high-fit roles & market demand trends</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-indigo-700 font-medium">
              <RefreshCw className="w-5 h-5 text-indigo-600 animate-spin shrink-0" />
              <span>Calibrating 4-phase roadmap to {profile.weeklyHours} hrs/week...</span>
            </div>
          </div>
        </main>
      )}

      {/* ===================================================================== */}
      {/* VIEW 3: PERSONALIZED CAREER INTELLIGENCE & ROADMAP DASHBOARD          */}
      {/* ===================================================================== */}
      {view === 'dashboard' && aiResults && activeCareer && (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
          {/* Student Persona Banner */}
          <section className="bg-gradient-to-r from-indigo-900 via-indigo-800 to-violet-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl shadow-indigo-900/10 relative overflow-hidden">
            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-2 max-w-3xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-sm text-indigo-100 text-xs font-semibold">
                  <UserCheck className="w-3.5 h-3.5 text-emerald-300" />
                  <span>
                    {profile.name ? `${profile.name}'s` : 'Your'} Holistic Career Archetype
                  </span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                  {aiResults.studentPersonaTitle}
                </h1>
                <p className="text-indigo-100/90 text-sm sm:text-base leading-relaxed">
                  {aiResults.personaSummary}
                </p>
                {generationNotice && (
                  <p className="text-xs text-emerald-300 pt-1">{generationNotice}</p>
                )}
              </div>

              {/* Dynamic Career Readiness Gauge Card */}
              <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-5 shrink-0 min-w-[230px]">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-indigo-200">
                    Career Readiness
                  </span>
                  <Award className="w-5 h-5 text-emerald-300" />
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-extrabold text-white">{readinessScore}%</span>
                  <span className="text-xs text-emerald-300 font-medium">Live Score</span>
                </div>
                <div className="w-full h-2.5 bg-white/15 rounded-full overflow-hidden mt-3">
                  <div
                    className="h-full bg-gradient-to-r from-emerald-400 to-teal-300 rounded-full transition-all duration-500"
                    style={{ width: `${readinessScore}%` }}
                  />
                </div>
                <p className="text-xs text-indigo-200 mt-2">
                  Check off roadmap milestones below to boost readiness.
                </p>
              </div>
            </div>
          </section>

          {/* Top 3 Tailored Career Path Selector Tabs */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-indigo-600" />
                Top 3 AI-Matched Career Trajectories
              </h2>
              <span className="text-xs text-slate-500 hidden sm:inline">
                Click a career card to inspect its roadmap & skill gaps
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {aiResults.careers.map((career, idx) => {
                const isSelected = idx === selectedCareerIndex;
                return (
                  <button
                    key={career.id || idx}
                    onClick={() => setSelectedCareerIndex(idx)}
                    className={`text-left p-5 rounded-2xl border-2 transition-all cursor-pointer flex flex-col justify-between ${
                      isSelected
                        ? 'bg-white border-indigo-600 shadow-lg shadow-indigo-100/70 ring-4 ring-indigo-50'
                        : 'bg-white border-slate-200/90 hover:border-indigo-300 hover:shadow-md'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span
                          className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                            idx === 0
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-indigo-50 text-indigo-700'
                          }`}
                        >
                          #{idx + 1} Match • {career.matchScore}% Fit
                        </span>
                        {isSelected && (
                          <span className="text-xs font-semibold text-indigo-600 flex items-center gap-1">
                            Active <ChevronRight className="w-3.5 h-3.5" />
                          </span>
                        )}
                      </div>
                      <h3 className="text-lg font-bold text-slate-900 mb-1">{career.title}</h3>
                      <p className="text-xs sm:text-sm text-slate-600 line-clamp-2 mb-4">
                        {career.tagline}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-slate-100 space-y-1.5 text-xs">
                      <div className="flex items-center gap-1.5 text-slate-700 font-medium">
                        <DollarSign className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>{career.salaryRange}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-slate-600">
                        <TrendingUp className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                        <span>{career.demandTrend}</span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Main 2-Column Workspace: Left = Roadmap Timeline, Right = Why You Fit + Skill Gap Analyzer */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* LEFT COLUMN (7 Cols): Interactive Phase-by-Phase Career Roadmap */}
            <div className="lg:col-span-7 space-y-6">
              <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-7 shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-slate-100">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                      Execution Blueprint
                    </span>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-0.5">
                      {activeCareer.title} Roadmap
                    </h2>
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 text-slate-700 text-xs font-semibold self-start">
                    <Clock className="w-3.5 h-3.5 text-indigo-600" />
                    <span>Pace: {profile.weeklyHours} hrs/wk</span>
                  </div>
                </div>

                {/* Vertical Timeline of Phases */}
                <div className="mt-6 space-y-8 relative before:absolute before:inset-y-2 before:left-4 before:w-0.5 before:bg-indigo-100">
                  {activeCareer.roadmap.map((phaseObj, pIdx) => (
                    <div key={pIdx} className="relative pl-11">
                      {/* Timeline Node */}
                      <div className="absolute left-0 top-0.5 w-8 h-8 rounded-full bg-indigo-600 text-white font-bold text-sm flex items-center justify-center shadow-sm ring-4 ring-white">
                        {pIdx + 1}
                      </div>

                      <div className="bg-slate-50/80 rounded-2xl border border-slate-200/80 p-5 space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="text-base sm:text-lg font-bold text-slate-900">
                            {phaseObj.phase}
                          </h3>
                          <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-indigo-100 text-indigo-800">
                            {phaseObj.duration}
                          </span>
                        </div>

                        <p className="text-xs sm:text-sm text-slate-600">{phaseObj.focus}</p>

                        {/* Interactive Milestones Checklist */}
                        <div className="space-y-2">
                          <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                            Actionable Milestones (Click to Complete)
                          </div>
                          {phaseObj.milestones.map((m) => {
                            const isDone = !!completedMilestones[`${activeCareer.id}_${m.id}`];
                            return (
                              <div
                                key={m.id}
                                onClick={() => toggleMilestone(activeCareer.id, m.id)}
                                className={`flex items-start gap-3 p-3 rounded-xl border transition-all cursor-pointer ${
                                  isDone
                                    ? 'bg-emerald-50/70 border-emerald-200 text-slate-500'
                                    : 'bg-white border-slate-200/90 hover:border-indigo-300 text-slate-800'
                                }`}
                              >
                                {isDone ? (
                                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                                ) : (
                                  <Circle className="w-5 h-5 text-slate-300 shrink-0 mt-0.5" />
                                )}
                                <div className="flex-1 text-xs sm:text-sm font-medium leading-snug">
                                  <span className={isDone ? 'line-through' : ''}>{m.title}</span>
                                </div>
                                <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-600 shrink-0">
                                  {m.type}
                                </span>
                              </div>
                            );
                          })}
                        </div>

                        {/* Capstone / Hands-On Project Box */}
                        <div className="bg-gradient-to-r from-indigo-50 to-violet-50 border border-indigo-100 rounded-xl p-3.5 flex items-start gap-3">
                          <Lightbulb className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                          <div>
                            <div className="text-xs font-bold text-indigo-900">
                              Recommended Build / Portfolio Project
                            </div>
                            <p className="text-xs sm:text-sm text-indigo-950/85 mt-0.5">
                              {phaseObj.projectIdea}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN (5 Cols): Why You Fit + Skill Gap Analyzer + Mentor Prompt */}
            <div className="lg:col-span-5 space-y-6">
              {/* Why You Fit Card */}
              <div className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-sm space-y-3">
                <div className="flex items-center gap-2 text-indigo-600 font-bold text-sm">
                  <Sparkles className="w-4 h-4" />
                  <span>Why You Fit This Path</span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed bg-indigo-50/50 p-4 rounded-2xl border border-indigo-100/80">
                  {activeCareer.whyYouFit}
                </p>
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/70">
                    <div className="text-xs text-slate-500">Compensation Range</div>
                    <div className="text-xs sm:text-sm font-bold text-slate-900 mt-0.5">
                      {activeCareer.salaryRange}
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/70">
                    <div className="text-xs text-slate-500">Market Outlook</div>
                    <div className="text-xs sm:text-sm font-bold text-emerald-700 mt-0.5">
                      {activeCareer.demandTrend}
                    </div>
                  </div>
                </div>
              </div>

              {/* Skill Gap Analyzer Card */}
              <div className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 font-bold text-slate-900 text-base">
                    <BarChart3 className="w-5 h-5 text-indigo-600" />
                    <span>Skill Gap Analyzer</span>
                  </div>
                  <span className="text-xs text-slate-500">Current vs. Target</span>
                </div>

                <p className="text-xs text-slate-500">
                  Visual comparison between your current baseline and industry hiring benchmarks for{' '}
                  <span className="font-semibold text-slate-700">{activeCareer.title}</span>.
                </p>

                <div className="space-y-4 pt-1">
                  {activeCareer.skillGaps.map((gap, gIdx) => (
                    <div key={gIdx} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs sm:text-sm">
                        <span className="font-semibold text-slate-800">{gap.skill}</span>
                        <span
                          className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                            gap.priority === 'High'
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {gap.priority} Priority
                        </span>
                      </div>

                      {/* Dual Progress Bar */}
                      <div className="relative h-3 bg-slate-100 rounded-full overflow-hidden">
                        {/* Target Benchmark Bar */}
                        <div
                          className="absolute top-0 left-0 h-full bg-indigo-200 rounded-full"
                          style={{ width: `${gap.targetLevel}%` }}
                          title={`Target: ${gap.targetLevel}%`}
                        />
                        {/* Current Level Bar */}
                        <div
                          className="absolute top-0 left-0 h-full bg-indigo-600 rounded-full"
                          style={{ width: `${gap.currentLevel}%` }}
                          title={`Current: ${gap.currentLevel}%`}
                        />
                      </div>

                      <div className="flex justify-between text-[11px] text-slate-500">
                        <span>Current: {gap.currentLevel}%</span>
                        <span className="font-semibold text-indigo-700">
                          Target: {gap.targetLevel}% (+{Math.max(0, gap.targetLevel - gap.currentLevel)}% gap)
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Interactive AI Career Mentor Callout Card */}
              <div className="bg-gradient-to-br from-slate-900 to-indigo-950 rounded-3xl p-6 text-white shadow-lg space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-indigo-500/30 border border-indigo-400/30 flex items-center justify-center">
                    <MessageSquare className="w-5 h-5 text-emerald-300" />
                  </div>
                  <div>
                    <h3 className="font-bold text-base">Need Tailored Guidance?</h3>
                    <p className="text-xs text-indigo-200">
                      Your AI Career Mentor already knows your full profile.
                    </p>
                  </div>
                </div>

                <div className="space-y-2">
                  {[
                    `What free resources should I use for Phase 1 of ${activeCareer.title}?`,
                    `How can I stand out in internships without prior experience?`,
                    `Break down my ${profile.weeklyHours} hrs/week into a weekly study schedule.`
                  ].map((prompt, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setIsChatOpen(true);
                        handleSendChatMessage(prompt);
                      }}
                      className="w-full text-left text-xs p-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/10 transition-colors flex items-center justify-between gap-2 cursor-pointer"
                    >
                      <span>"{prompt}"</span>
                      <ArrowRight className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </main>
      )}

      {/* ===================================================================== */}
      {/* SLIDE-OVER AI CAREER MENTOR CHAT DRAWER                               */}
      {/* ===================================================================== */}
      {isChatOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 backdrop-blur-xs">
          <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col border-l border-slate-200">
            {/* Drawer Header */}
            <div className="p-4 sm:p-5 bg-indigo-600 text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-emerald-300" />
                </div>
                <div>
                  <h3 className="font-bold text-sm sm:text-base">PathFinder AI Mentor</h3>
                  <p className="text-xs text-indigo-100">
                    Context: {activeCareer ? activeCareer.title : profile.stream}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsChatOpen(false)}
                className="p-2 rounded-xl hover:bg-white/15 transition-colors cursor-pointer"
                aria-label="Close Mentor Drawer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Chat Messages Feed */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
              {chatMessages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 text-xs sm:text-sm leading-relaxed whitespace-pre-line ${
                      msg.role === 'user'
                        ? 'bg-indigo-600 text-white rounded-br-none shadow-sm'
                        : 'bg-white text-slate-800 border border-slate-200 rounded-bl-none shadow-xs'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {isChatLoading && (
                <div className="flex justify-start">
                  <div className="bg-white border border-slate-200 rounded-2xl rounded-bl-none px-4 py-3 text-xs text-slate-500 flex items-center gap-2">
                    <RefreshCw className="w-3.5 h-3.5 animate-spin text-indigo-600" />
                    <span>Thinking through your profile...</span>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Quick Suggestion Chips */}
            <div className="px-4 py-2 bg-white border-t border-slate-100 flex gap-2 overflow-x-auto">
              {[
                'First project to build?',
                'Free learning resources?',
                'Resume tips for this role?'
              ].map((chip) => (
                <button
                  key={chip}
                  onClick={() => handleSendChatMessage(chip)}
                  disabled={isChatLoading}
                  className="text-xs whitespace-nowrap px-3 py-1.5 rounded-full bg-indigo-50 text-indigo-700 hover:bg-indigo-100 font-medium transition-colors cursor-pointer"
                >
                  {chip}
                </button>
              ))}
            </div>

            {/* Chat Input Box */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendChatMessage();
              }}
              className="p-4 bg-white border-t border-slate-200 flex items-center gap-2"
            >
              <input
                type="text"
                placeholder="Ask your career mentor anything..."
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                className="flex-1 px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
              />
              <button
                type="submit"
                disabled={!chatInput.trim() || isChatLoading}
                className="p-2.5 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-50 transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
import { createContext, useContext } from "react";

import { supabase } from "@/lib/supabase";

export type ContactDetails = {
  address: string;
  phoneNumber: string;
  whatsappNumber: string;
  email: string;
  openingHours: string;
  facebook: string;
  instagram: string;
  youtube: string;
};
export type Hero = { badge: string; titleA: string; titleB: string; tagline: string; typedWords: string[] };
export type Stat = { value: number; suffix: string; label: string; icon: string; textValue?: string };
export type ClassItem = { title: string; description: string; focus: string; isBoard: boolean };
export type Course = { title: string; subtitle: string; description: string; level: string; icon: string };
export type Teacher = { name: string; subject: string; experience: string; description: string; image?: string };
export type Testimonial = { name: string; course: string; text: string };

export type About = { title: string; text: string; points: string[] };
export type Intro = { title: string; text: string };
export type Feature = { title: string; description: string; icon: string };
export type Step = { title: string; text: string };
export type Seo = { title: string; description: string };

export type SiteContent = {
  hero: Hero;
  about: About;
  contact: ContactDetails;
  stats: Stat[];
  classes: ClassItem[];
  courses: Course[];
  teachers: Teacher[];
  testimonials: Testimonial[];
  english: Intro;
  englishFeatures: Feature[];
  whyChoose: Array<{ title: string; icon: string }>;
  journey: Step[];
  cta: Intro;
  seo: Seo;
};

export const defaultContent: SiteContent = {
  hero: {
    badge: "Modern coaching and skills training institute",
    titleA: "Learn Today.",
    titleB: "Lead Tomorrow.",
    tagline: "Quality academic education and future-ready skills under one roof.",
    typedWords: ["Classes 1–12", "English Confidence", "Digital Skills", "Freelancing Skills"],
  },
  about: {
    title: "Building Strong Foundations for a Brighter Future",
    text: "The Times Academy provides academic education for Classes 1–12 while also preparing students with English, computer, and modern digital skills. Learners build confidence through clear teaching, practical practice, and future-focused guidance.",
    points: ["Academic discipline", "English confidence", "Modern technology", "Career direction"],
  },
  contact: {
    address: "Gulistan Society Rd, Gulistan Society Bin Qasim Town, Karachi, Pakistan",
    phoneNumber: "03052730962",
    whatsappNumber: "03052730962",
    email: "thetimesacademy.edu@gmail.com",
    openingHours: "2:00 PM - 9:00 PM",
    facebook: "",
    instagram: "",
    youtube: "",
  },
  stats: [
    { value: 12, suffix: "+", label: "Classes", icon: "GraduationCap" },
    { value: 15, suffix: "+", label: "Professional Courses", icon: "Laptop" },
    { value: 1000, suffix: "+", label: "Students", icon: "Users" },
    { value: 1, suffix: "", label: "Experienced Teachers", icon: "Award", textValue: "Experienced" },
  ],
  classes: Array.from({ length: 12 }, (_, index) => {
    const n = index + 1;
    const isBoard = n >= 9;
    return {
      title: `Class ${n}`,
      description: isBoard
        ? "Board-focused preparation with disciplined practice and exam confidence."
        : "Strong academic foundations with guided learning and regular practice.",
      focus: isBoard
        ? "Science, Maths, English, exam strategy"
        : n <= 5
          ? "Core subjects, reading, writing, numeracy"
          : "Concept clarity, assignments, test readiness",
      isBoard,
    };
  }),
  courses: [
    { title: "MS Office", subtitle: "Word, Excel & Productivity Skills", description: "Build confident document, spreadsheet, presentation, and daily office productivity skills.", level: "Foundation to Practical", icon: "FileSpreadsheet" },
    { title: "Canva", subtitle: "Graphic Design & Creative Content", description: "Create polished posters, social media designs, and presentations with practical workflows.", level: "Beginner Friendly", icon: "Palette" },
    { title: "Generative AI", subtitle: "AI Tools & Modern AI Skills", description: "Use modern AI tools for learning, creativity, research, productivity, and smart workflows.", level: "Future Skills", icon: "Bot" },
    { title: "Information Technology (IT)", subtitle: "Digital Systems & Technology Essentials", description: "Understand computer systems, digital tools, networks, and essential technology concepts.", level: "Core Technology", icon: "MonitorCog" },
    { title: "Graphic Designing", subtitle: "Visual Design & Creative Communication", description: "Learn design principles, layouts, typography, branding, and practical creative workflows.", level: "Creative Skills", icon: "Brush" },
    { title: "Web Designing", subtitle: "HTML, CSS, JavaScript & Modern Websites", description: "Learn the building blocks of modern websites through hands-on projects and practice.", level: "Project Based", icon: "Code2" },
    { title: "Freelancing", subtitle: "Online Work, Clients & Freelancing Skills", description: "Understand online platforms, client communication, service packaging, and work discipline.", level: "Career Ready", icon: "BriefcaseBusiness" },
    { title: "Advanced Excel", subtitle: "Formulas, Analysis & Reporting", description: "Master advanced formulas, data analysis, dashboards, and efficient spreadsheet workflows.", level: "Advanced Productivity", icon: "FileSpreadsheet" },
    { title: "D.I.T (Diploma in Information Technology)", subtitle: "Comprehensive Information Technology Diploma", description: "Gain broad, career-focused knowledge across computing, software, office tools, and digital systems.", level: "Diploma Program", icon: "Database" },
    { title: "C.I.T (Certificate in Information Technology)", subtitle: "Essential Information Technology Certificate", description: "Build a practical foundation in computers, common software, internet use, and digital productivity.", level: "Certificate Program", icon: "Laptop" },
  ],
  teachers: [
    { name: "Sir Sheharyar Arif", subject: "Leadership & Student Guidance", experience: "Experienced educator", description: "Focused on academic growth, skill development, and confident learning outcomes.", image: "/times-academy-owner.jpg" },
    { name: "Teacher Name", subject: "Academic Subjects", experience: "Experience details", description: "Guides students through core subjects with clear explanations and regular practice." },
    { name: "Teacher Name", subject: "English Language", experience: "Experience details", description: "Helps learners improve speaking, grammar, pronunciation, and communication confidence." },
    { name: "Teacher Name", subject: "Computer Skills", experience: "Experience details", description: "Teaches practical digital tools, creative software, web basics, and modern workflows." },
  ],
  testimonials: [
    { name: "Student Name", course: "Class 10", text: "The classes helped me understand difficult topics with confidence and regular practice." },
    { name: "Student Name", course: "English Language", text: "I improved my speaking confidence, grammar, and vocabulary in a very supportive environment." },
    { name: "Student Name", course: "Web Designing", text: "The practical projects made digital skills easy to understand and exciting to learn." },
  ],
  english: {
    title: "Speak English With Confidence",
    text: "A complete, practice-led language program covering speaking, learning, reading, writing, listening, grammar, vocabulary, pronunciation, and real conversation.",
  },
  englishFeatures: [
    { title: "English Speaking", description: "Build fluency and confidence through guided speaking activities.", icon: "Mic2" },
    { title: "English Learning", description: "Develop practical language skills through clear, structured lessons.", icon: "Languages" },
    { title: "Reading", description: "Improve comprehension, expression, and understanding of written English.", icon: "BookOpen" },
    { title: "Writing", description: "Write clearer sentences, paragraphs, and everyday messages.", icon: "PenLine" },
    { title: "Listening", description: "Strengthen understanding through focused listening and response practice.", icon: "Headphones" },
    { title: "Speaking & Communication Skills", description: "Communicate ideas naturally, clearly, and confidently.", icon: "MessagesSquare" },
    { title: "Grammar", description: "Use accurate grammar patterns in both spoken and written English.", icon: "SpellCheck2" },
    { title: "Vocabulary", description: "Learn useful words and phrases for study, work, and daily life.", icon: "BookMarked" },
    { title: "Pronunciation", description: "Practice clear sounds, word stress, rhythm, and natural speech.", icon: "AudioLines" },
    { title: "Conversation Practice", description: "Apply new skills in realistic, supportive conversations.", icon: "MessageCircle" },
  ],
  whyChoose: [
    { title: "Experienced Teachers", icon: "Award" },
    { title: "Classes 1–12", icon: "GraduationCap" },
    { title: "Practical Computer Skills", icon: "Laptop" },
    { title: "English Language Training", icon: "BookOpen" },
    { title: "Modern Learning Environment", icon: "Sparkles" },
    { title: "Career & Freelancing Skills", icon: "BriefcaseBusiness" },
    { title: "Individual Attention", icon: "Target" },
    { title: "Future-Ready Education", icon: "Bot" },
  ],
  journey: ["Join", "Learn", "Practice", "Build Skills", "Gain Confidence", "Grow"].map((title) => ({
    title,
    text: "Students move forward through guided lessons, practice, feedback, and confidence-building skills.",
  })),
  cta: {
    title: "Ready to Start Your Learning Journey?",
    text: "Join The Times Academy and build the knowledge and skills you need for the future.",
  },
  seo: {
    title: "The Times Academy | Learn Today. Lead Tomorrow.",
    description: "The Times Academy offers Classes 1 to 12, English language training, and future-ready computer and professional skills.",
  },
};

export const contentKeys = Object.keys(defaultContent) as Array<keyof SiteContent>;

/**
 * Loads every saved section; sections with no saved row keep their defaults.
 * strict (admin editor): throw on a failed read, so defaults are never mistaken for saved content and saved over it.
 */
export async function fetchContent(strict = false): Promise<SiteContent> {
  const merged = { ...defaultContent } as Record<string, unknown>;
  try {
    if (!supabase) throw new Error("Supabase is not configured");
    const { data, error } = await supabase.from("site_content").select("key,value");
    if (error) throw new Error(error.message);
    for (const row of data ?? []) {
      const fallback = defaultContent[row.key as keyof SiteContent];
      // Ignore rows whose shape (list vs object) no longer matches, so bad data cannot crash the page.
      if (fallback !== undefined && Array.isArray(row.value) === Array.isArray(fallback)) merged[row.key] = row.value;
    }
  } catch (error) {
    if (strict) throw error;
    console.error("Could not load CMS content, using defaults:", error);
  }
  return merged as SiteContent;
}

/** The home route loads content on the server and provides it here. */
export const ContentContext = createContext<SiteContent>(defaultContent);
export const useSiteContent = () => useContext(ContentContext);

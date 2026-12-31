import { useEffect, useState } from "react";

import ownerAsset from "@/assets/times-academy-owner.jpg";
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

export type SiteContent = {
  hero: Hero;
  contact: ContactDetails;
  stats: Stat[];
  classes: ClassItem[];
  courses: Course[];
  teachers: Teacher[];
  testimonials: Testimonial[];
};

export const defaultContent: SiteContent = {
  hero: {
    badge: "Modern coaching and skills training institute",
    titleA: "Learn Today.",
    titleB: "Lead Tomorrow.",
    tagline: "Quality academic education and future-ready skills under one roof.",
    typedWords: ["Classes 1–12", "English Confidence", "Digital Skills", "Freelancing Skills"],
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
    { name: "Sir Sheharyar Arif", subject: "Leadership & Student Guidance", experience: "Experienced educator", description: "Focused on academic growth, skill development, and confident learning outcomes.", image: ownerAsset },
    { name: "Teacher Name", subject: "Academic Subjects", experience: "Experience details", description: "Guides students through core subjects with clear explanations and regular practice." },
    { name: "Teacher Name", subject: "English Language", experience: "Experience details", description: "Helps learners improve speaking, grammar, pronunciation, and communication confidence." },
    { name: "Teacher Name", subject: "Computer Skills", experience: "Experience details", description: "Teaches practical digital tools, creative software, web basics, and modern workflows." },
  ],
  testimonials: [
    { name: "Student Name", course: "Class 10", text: "The classes helped me understand difficult topics with confidence and regular practice." },
    { name: "Student Name", course: "English Language", text: "I improved my speaking confidence, grammar, and vocabulary in a very supportive environment." },
    { name: "Student Name", course: "Web Designing", text: "The practical projects made digital skills easy to understand and exciting to learn." },
  ],
};

export const contentKeys = Object.keys(defaultContent) as Array<keyof SiteContent>;

/** Fetches every saved section; sections missing from the DB keep their defaults. */
export async function fetchContent(): Promise<SiteContent> {
  const merged = { ...defaultContent } as Record<string, unknown>;
  if (!supabase) return merged as SiteContent;
  const { data } = await supabase.from("site_content").select("key,value");
  for (const row of data ?? []) if (row.key in defaultContent) merged[row.key] = row.value;
  return merged as SiteContent;
}

let cached: Promise<SiteContent> | undefined;

/** Call after the CMS saves so the public site refetches instead of reusing stale content. */
export const invalidateContent = () => {
  cached = undefined;
};

/** Defaults on first paint (SSR-safe), then the CMS content once loaded. */
export function useSiteContent(): SiteContent {
  const [content, setContent] = useState(defaultContent);
  useEffect(() => {
    cached ??= fetchContent();
    let live = true;
    cached.then((value) => live && setContent(value)).catch(() => {});
    return () => {
      live = false;
    };
  }, []);
  return content;
}

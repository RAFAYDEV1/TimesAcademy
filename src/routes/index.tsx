import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  AudioLines,
  Award,
  BookMarked,
  BookOpen,
  Bot,
  BriefcaseBusiness,
  Brush,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  Database,
  Facebook,
  FileSpreadsheet,
  GraduationCap,
  Headphones,
  Instagram,
  Laptop,
  Languages,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  MessagesSquare,
  Mic2,
  MonitorCog,
  MousePointer2,
  Palette,
  PenLine,
  Phone,
  Quote,
  Send,
  Sparkles,
  SpellCheck2,
  Star,
  Target,
  Users,
  X,
  Youtube,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState, type CSSProperties, type FormEvent, type MouseEvent, type ReactNode, type RefObject } from "react";
import { z } from "zod";

import academyImage from "@/assets/academy-learning-studio.jpg";
import logoAsset from "@/assets/times-academy-logo.jpg.asset.json";
import ownerAsset from "@/assets/times-academy-owner.jpg.asset.json";
import { Button, type ButtonProps } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Times Academy | Learn Today. Lead Tomorrow." },
      {
        name: "description",
        content:
          "The Times Academy offers Classes 1 to 12, English language training, and future-ready computer and professional skills.",
      },
      { property: "og:title", content: "The Times Academy | Learn Today. Lead Tomorrow." },
      {
        property: "og:description",
        content:
          "Quality academic education and modern skills training under one roof for confident, future-ready learners.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Classes", href: "#classes" },
  { label: "Courses", href: "#courses" },
  { label: "Why Us", href: "#why-us" },
  { label: "Teachers", href: "#teachers" },
  { label: "Contact", href: "#contact" },
];

// CONTACT DETAILS — replace these placeholder values when your details are ready.
const contactDetails = {
  address: "[YOUR ADDRESS]",
  phoneNumber: "[YOUR PHONE NUMBER]",
  whatsappNumber: "[YOUR WHATSAPP NUMBER]",
  email: "[YOUR EMAIL]",
  openingHours: "[YOUR OPENING HOURS]",
};

const stats = [
  { value: 12, suffix: "+", label: "Classes", icon: GraduationCap },
  { value: 15, suffix: "+", label: "Professional Courses", icon: Laptop },
  { value: 1000, suffix: "+", label: "Students", icon: Users },
  { value: 1, suffix: "", label: "Experienced Teachers", icon: Award, textValue: "Experienced" },
];

const academicClasses = Array.from({ length: 12 }, (_, index) => {
  const classNumber = index + 1;
  const isBoard = classNumber >= 9;
  return {
    classNumber,
    title: `Class ${classNumber}`,
    description: isBoard
      ? "Board-focused preparation with disciplined practice and exam confidence."
      : "Strong academic foundations with guided learning and regular practice.",
    focus: isBoard
      ? "Science, Maths, English, exam strategy"
      : classNumber <= 5
        ? "Core subjects, reading, writing, numeracy"
        : "Concept clarity, assignments, test readiness",
    isBoard,
  };
});

const englishFeatures: Array<{ title: string; description: string; icon: LucideIcon }> = [
  { title: "English Speaking", description: "Build fluency and confidence through guided speaking activities.", icon: Mic2 },
  { title: "English Learning", description: "Develop practical language skills through clear, structured lessons.", icon: Languages },
  { title: "Reading", description: "Improve comprehension, expression, and understanding of written English.", icon: BookOpen },
  { title: "Writing", description: "Write clearer sentences, paragraphs, and everyday messages.", icon: PenLine },
  { title: "Listening", description: "Strengthen understanding through focused listening and response practice.", icon: Headphones },
  { title: "Speaking & Communication Skills", description: "Communicate ideas naturally, clearly, and confidently.", icon: MessagesSquare },
  { title: "Grammar", description: "Use accurate grammar patterns in both spoken and written English.", icon: SpellCheck2 },
  { title: "Vocabulary", description: "Learn useful words and phrases for study, work, and daily life.", icon: BookMarked },
  { title: "Pronunciation", description: "Practice clear sounds, word stress, rhythm, and natural speech.", icon: AudioLines },
  { title: "Conversation Practice", description: "Apply new skills in realistic, supportive conversations.", icon: MessageCircle },
];

const professionalCourses: Array<{
  title: string;
  subtitle: string;
  description: string;
  level: string;
  icon: LucideIcon;
}> = [
  {
    title: "MS Office",
    subtitle: "Word, Excel & Productivity Skills",
    description: "Build confident document, spreadsheet, presentation, and daily office productivity skills.",
    level: "Foundation to Practical",
    icon: FileSpreadsheet,
  },
  {
    title: "Canva",
    subtitle: "Graphic Design & Creative Content",
    description: "Create polished posters, social media designs, and presentations with practical workflows.",
    level: "Beginner Friendly",
    icon: Palette,
  },
  {
    title: "Generative AI",
    subtitle: "AI Tools & Modern AI Skills",
    description: "Use modern AI tools for learning, creativity, research, productivity, and smart workflows.",
    level: "Future Skills",
    icon: Bot,
  },
  {
    title: "Information Technology (IT)",
    subtitle: "Digital Systems & Technology Essentials",
    description: "Understand computer systems, digital tools, networks, and essential technology concepts.",
    level: "Core Technology",
    icon: MonitorCog,
  },
  {
    title: "Graphic Designing",
    subtitle: "Visual Design & Creative Communication",
    description: "Learn design principles, layouts, typography, branding, and practical creative workflows.",
    level: "Creative Skills",
    icon: Brush,
  },
  {
    title: "Web Designing",
    subtitle: "HTML, CSS, JavaScript & Modern Websites",
    description: "Learn the building blocks of modern websites through hands-on projects and practice.",
    level: "Project Based",
    icon: Code2,
  },
  {
    title: "Freelancing",
    subtitle: "Online Work, Clients & Freelancing Skills",
    description: "Understand online platforms, client communication, service packaging, and work discipline.",
    level: "Career Ready",
    icon: BriefcaseBusiness,
  },
  {
    title: "Advanced Excel",
    subtitle: "Formulas, Analysis & Reporting",
    description: "Master advanced formulas, data analysis, dashboards, and efficient spreadsheet workflows.",
    level: "Advanced Productivity",
    icon: FileSpreadsheet,
  },
  {
    title: "D.I.T (Diploma in Information Technology)",
    subtitle: "Comprehensive Information Technology Diploma",
    description: "Gain broad, career-focused knowledge across computing, software, office tools, and digital systems.",
    level: "Diploma Program",
    icon: Database,
  },
  {
    title: "C.I.T (Certificate in Information Technology)",
    subtitle: "Essential Information Technology Certificate",
    description: "Build a practical foundation in computers, common software, internet use, and digital productivity.",
    level: "Certificate Program",
    icon: Laptop,
  },
];

const whyChoose = [
  { title: "Experienced Teachers", icon: Award },
  { title: "Classes 1–12", icon: GraduationCap },
  { title: "Practical Computer Skills", icon: Laptop },
  { title: "English Language Training", icon: BookOpen },
  { title: "Modern Learning Environment", icon: Sparkles },
  { title: "Career & Freelancing Skills", icon: BriefcaseBusiness },
  { title: "Individual Attention", icon: Target },
  { title: "Future-Ready Education", icon: Bot },
];

const journey = ["Join", "Learn", "Practice", "Build Skills", "Gain Confidence", "Grow"];
const horizontalHighlights = ["Academic", "English", ...professionalCourses.map((course) => course.title)];

const teachers = [
  {
    name: "Academy Owner",
    subject: "Leadership & Student Guidance",
    experience: "Experienced educator",
    description: "Focused on academic growth, skill development, and confident learning outcomes.",
    image: ownerAsset.url,
  },
  {
    name: "Teacher Name",
    subject: "Academic Subjects",
    experience: "Experience details",
    description: "Guides students through core subjects with clear explanations and regular practice.",
  },
  {
    name: "Teacher Name",
    subject: "English Language",
    experience: "Experience details",
    description: "Helps learners improve speaking, grammar, pronunciation, and communication confidence.",
  },
  {
    name: "Teacher Name",
    subject: "Computer Skills",
    experience: "Experience details",
    description: "Teaches practical digital tools, creative software, web basics, and modern workflows.",
  },
];

const testimonials = [
  {
    name: "Student Name",
    course: "Class 10",
    text: "The classes helped me understand difficult topics with confidence and regular practice.",
  },
  {
    name: "Student Name",
    course: "English Language",
    text: "I improved my speaking confidence, grammar, and vocabulary in a very supportive environment.",
  },
  {
    name: "Student Name",
    course: "Web Designing",
    text: "The practical projects made digital skills easy to understand and exciting to learn.",
  },
];

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80, "Name is too long"),
  phone: z.string().trim().regex(/^[+\d\s()-]{7,20}$/, "Please enter a valid phone number"),
  email: z.string().trim().email("Please enter a valid email").max(120, "Email is too long"),
  course: z.string().trim().min(1, "Please select a class or course"),
  message: z.string().trim().min(10, "Please write a short message").max(600, "Message is too long"),
});

type ContactForm = z.infer<typeof contactSchema>;
type FormErrors = Partial<Record<keyof ContactForm, string>>;

function Index() {
  const activeSection = useActiveSection(navItems.map((item) => item.href.replace("#", "")));
  const scrollProgress = useScrollProgress();

  return (
    <main className="min-h-screen overflow-x-clip bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
      <ScrollProgress progress={scrollProgress} />
      <CustomCursor />
      <Navbar activeSection={activeSection} />
      <HeroSection />
      <StatsSection />
      <AboutSection />
      <ClassesSection />
      <EnglishSection />
      <ProfessionalCoursesSection />
      <WhyChooseSection />
      <JourneySection />
      <HorizontalScrollSection />
      <TeachersSection />
      <TestimonialsSection />
      <MarqueeSection />
      <CtaSection />
      <ContactSection />
      <Footer />
    </main>
  );
}

function ScrollProgress({ progress }: { progress: number }) {
  return (
    <div className="fixed left-0 top-0 z-[70] h-1 w-full bg-transparent">
      <div className="h-full bg-primary shadow-lg shadow-primary/40" style={{ width: `${progress}%` }} />
    </div>
  );
}

function Navbar({ activeSection }: { activeSection: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-all duration-300",
        scrolled ? "border-border/80 bg-background/80 shadow-sm backdrop-blur-xl" : "border-transparent bg-background/70 backdrop-blur-sm",
      )}
    >
      <nav className="academy-container grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-3 lg:flex lg:justify-between">
        <a href="#home" className="flex min-w-0 items-center gap-3" aria-label="The Times Academy home">
          <span className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-2xl border border-border bg-paper shadow-sm">
            <img src={logoAsset.url} alt="The Times Academy logo" className="h-full w-full object-contain" />
          </span>
          <span className="min-w-0">
            <span className="block truncate font-display text-base font-extrabold text-foreground sm:text-lg">
              The Times Academy
            </span>
            <span className="block truncate text-xs font-semibold uppercase tracking-normal text-primary">
              Coaching Center
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const id = item.href.replace("#", "");
            const active = activeSection === id;
            return (
              <a
                key={item.href}
                href={item.href}
                className={cn(
                  "relative rounded-full px-4 py-2 text-sm font-bold text-muted-foreground transition-all duration-300 hover:text-foreground",
                  active && "text-foreground",
                )}
              >
                {item.label}
                <span
                  className={cn(
                    "absolute inset-x-4 -bottom-1 h-0.5 origin-left rounded-full bg-primary transition-transform duration-300",
                    active ? "scale-x-100" : "scale-x-0",
                  )}
                />
              </a>
            );
          })}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <MagneticButton asChild variant="academy" size="default">
            <a href="#contact">Enroll Now</a>
          </MagneticButton>
        </div>

        <Button
          type="button"
          variant="academyOutline"
          size="icon"
          className="justify-self-end lg:hidden"
          onClick={() => setIsOpen((value) => !value)}
          aria-label="Open navigation menu"
        >
          {isOpen ? <X /> : <Menu />}
        </Button>
      </nav>

      <div
        className={cn(
          "overflow-hidden border-t border-border bg-background/95 backdrop-blur-xl transition-[max-height,opacity] duration-300 lg:hidden",
          isOpen ? "max-h-[32rem] opacity-100" : "max-h-0 opacity-0",
        )}
      >
        <div className="academy-container flex flex-col gap-2 py-4">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="rounded-2xl px-4 py-3 text-sm font-bold text-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              {item.label}
            </a>
          ))}
          <MagneticButton asChild variant="academy" size="lg" className="mt-2">
            <a href="#contact" onClick={() => setIsOpen(false)}>
              Enroll Now
            </a>
          </MagneticButton>
        </div>
      </div>
    </header>
  );
}

function HeroSection() {
  const typed = useTypingLoop(["Classes 1–12", "English Confidence", "Digital Skills", "Freelancing Skills"]);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  const onPointerMove = (event: MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setPointer({ x: (event.clientX - rect.left - rect.width / 2) / 28, y: (event.clientY - rect.top - rect.height / 2) / 28 });
  };

  return (
    <section
      id="home"
      onMouseMove={onPointerMove}
      className="relative flex min-h-[92vh] items-center overflow-hidden bg-background pt-24 sm:pt-28"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,color-mix(in_oklab,var(--brand)_14%,transparent),transparent_28%),radial-gradient(circle_at_78%_18%,color-mix(in_oklab,var(--ink)_7%,transparent),transparent_25%),linear-gradient(180deg,var(--background),var(--surface))]" />
      <Particles />
      <div className="academy-container relative z-10 grid items-center gap-12 py-16 lg:grid-cols-[minmax(0,1.02fr)_minmax(360px,0.98fr)] lg:py-20">
        <Reveal className="max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-brand-muted px-4 py-2 text-sm font-extrabold text-primary shadow-sm">
            <Sparkles className="size-4" />
            Modern coaching and skills training institute
          </div>
          <h1 className="text-balance font-display text-5xl font-extrabold leading-[1.02] text-foreground sm:text-6xl lg:text-7xl">
            Learn Today. <span className="text-primary">Lead Tomorrow.</span>
          </h1>
          <div className="mt-5 flex min-h-12 flex-wrap items-center gap-3 text-xl font-extrabold text-foreground sm:text-2xl">
            <span>Start with</span>
            <span className="relative inline-flex min-w-64 rounded-full border border-primary/20 bg-paper px-5 py-2 text-primary shadow-sm">
              {typed}
              <span className="ml-1 animate-pulse">|</span>
            </span>
          </div>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground sm:text-xl">
            Quality academic education and future-ready skills under one roof.
          </p>
          <FlipWords />
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <MagneticButton asChild variant="academy" size="xl">
              <a href="#courses">
                Explore Courses <ArrowRight />
              </a>
            </MagneticButton>
            <MagneticButton asChild variant="academyOutline" size="xl">
              <a href="#contact">Enroll Now</a>
            </MagneticButton>
          </div>
          <p className="mt-6 text-sm font-extrabold uppercase tracking-normal text-muted-foreground">
            Classes 1–12 | English Language | Computer & Professional Skills
          </p>
        </Reveal>

        <Reveal delay={140} className="relative mx-auto w-full max-w-xl lg:max-w-none">
          <div
            className="relative rounded-[2rem] border border-border bg-paper p-4 shadow-2xl transition-transform duration-300 red-glow"
            style={{ transform: `perspective(900px) rotateY(${pointer.x * 0.35}deg) rotateX(${-pointer.y * 0.35}deg)` }}
          >
            <div className="aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-surface">
              <img src={academyImage} alt="Modern academy classroom" className="h-full w-full object-cover" width={1600} height={1000} />
            </div>
            <div className="absolute -left-5 top-10 hidden rounded-2xl border border-border bg-paper p-4 shadow-xl sm:block animate-float-soft">
              <BookOpen className="mb-3 size-6 text-primary" />
              <p className="text-sm font-extrabold text-foreground">Academic strength</p>
              <p className="text-xs text-muted-foreground">Class 1 to Class 12</p>
            </div>
            <div className="absolute -right-4 bottom-10 rounded-2xl border border-primary/25 bg-secondary p-4 text-secondary-foreground shadow-xl animate-float-soft [animation-delay:1s]">
              <Code2 className="mb-3 size-6 text-primary" />
              <p className="text-sm font-extrabold">Digital skills</p>
              <p className="text-xs text-secondary-foreground/75">AI, Web & Freelancing</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Particles() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {Array.from({ length: 18 }, (_, index) => (
        <span
          key={index}
          className="absolute size-2 rounded-full bg-primary/30"
          style={{
            left: `${(index * 17) % 100}%`,
            top: `${10 + ((index * 23) % 78)}%`,
            animation: `particle-drift ${5 + (index % 5)}s ease-in-out infinite`,
            animationDelay: `${index * 0.22}s`,
          }}
        />
      ))}
    </div>
  );
}

function FlipWords() {
  const words = ["Learn", "Create", "Grow", "Succeed"];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => setIndex((value) => (value + 1) % words.length), 1800);
    return () => window.clearInterval(interval);
  }, [words.length]);

  return (
    <div className="mt-6 flex flex-wrap items-center gap-3 text-base font-bold text-muted-foreground sm:text-lg">
      <span>Your pathway to</span>
      <span className="inline-grid h-10 min-w-32 place-items-center rounded-full bg-secondary px-5 text-secondary-foreground [perspective:900px]">
        <span key={words[index]} className="text-primary animate-scale-in">
          {words[index]}
        </span>
      </span>
    </div>
  );
}

function StatsSection() {
  return (
    <section className="relative bg-secondary py-10 text-secondary-foreground sm:py-12">
      <div className="academy-container grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <StatCard key={stat.label} stat={stat} delay={index * 80} />
        ))}
      </div>
    </section>
  );
}

function StatCard({ stat, delay }: { stat: (typeof stats)[number]; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useInView(ref);
  const value = useCounter(isVisible ? stat.value : 0, stat.value, 1300 + delay);
  const Icon = stat.icon;
  return (
    <div ref={ref} className="rounded-3xl border border-secondary-foreground/10 bg-secondary-foreground/5 p-6 transition-transform duration-300 hover:-translate-y-1">
      <Icon className="mb-5 size-7 text-primary" />
      <div className="font-display text-4xl font-extrabold text-secondary-foreground">
        {stat.textValue ?? value.toLocaleString()}
        {!stat.textValue && stat.suffix}
      </div>
      <p className="mt-2 text-sm font-bold text-secondary-foreground/70">{stat.label}</p>
    </div>
  );
}

function AboutSection() {
  return (
    <section id="about" className="bg-background py-20 sm:py-28">
      <div className="academy-container grid items-center gap-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
        <Reveal className="relative">
          <div className="overflow-hidden rounded-[2rem] border border-border bg-paper shadow-2xl">
            <img src={academyImage} alt="Students learning in a modern academy" loading="lazy" width={1600} height={1000} className="aspect-[5/4] w-full object-cover" />
          </div>
          <div className="absolute -bottom-6 right-5 max-w-64 rounded-3xl border border-primary/20 bg-paper p-5 shadow-xl red-glow">
            <img src={logoAsset.url} alt="The Times Academy" className="mb-3 h-16 w-full object-contain" loading="lazy" />
            <p className="text-sm font-bold text-muted-foreground">Education • Skills • Future</p>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <SectionEyebrow>About The Times Academy</SectionEyebrow>
          <h2 className="text-balance font-display text-4xl font-extrabold leading-tight text-foreground sm:text-5xl">
            Building Strong Foundations for a Brighter Future
          </h2>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            The Times Academy provides academic education for Classes 1–12 while also preparing students with English, computer, and modern digital skills. Learners build confidence through clear teaching, practical practice, and future-focused guidance.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {["Academic discipline", "English confidence", "Modern technology", "Career direction"].map((item) => (
              <div key={item} className="flex items-center gap-3 rounded-2xl border border-border bg-paper p-4 shadow-sm">
                <CheckCircle2 className="size-5 shrink-0 text-primary" />
                <span className="font-bold text-foreground">{item}</span>
              </div>
            ))}
          </div>
          <MagneticButton asChild variant="academy" size="xl" className="mt-8">
            <a href="#why-us">Learn More</a>
          </MagneticButton>
        </Reveal>
      </div>
    </section>
  );
}

function ClassesSection() {
  return (
    <section id="classes" className="bg-surface py-20 sm:py-28">
      <div className="academy-container">
        <Reveal className="mx-auto max-w-3xl text-center">
          <SectionEyebrow>Academic Classes</SectionEyebrow>
          <h2 className="text-balance font-display text-4xl font-extrabold text-foreground sm:text-5xl">Classes 1–12 with confidence-focused learning</h2>
          <p className="mt-5 text-lg leading-8 text-muted-foreground">Interactive class cards highlight the learning path from strong basics to board-exam preparation.</p>
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {academicClasses.map((item, index) => (
            <TiltCard key={item.title} className={cn("group min-h-72 p-6", item.isBoard && "border-primary/40 bg-brand-muted red-glow", index % 3 === 0 && "lg:translate-y-8", index % 3 === 1 && "lg:-translate-y-2")}>
              <div className="flex items-start justify-between gap-3">
                <div className="grid size-14 place-items-center rounded-2xl bg-secondary text-2xl font-extrabold text-secondary-foreground transition-transform duration-300 group-hover:scale-110">
                  {item.classNumber}
                </div>
                {item.isBoard && <span className="rounded-full bg-primary px-3 py-1 text-xs font-extrabold text-primary-foreground">Board Prep</span>}
              </div>
              <h3 className="mt-6 font-display text-xl font-extrabold text-foreground">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">{item.description}</p>
              <p className="mt-4 text-sm font-extrabold text-foreground">{item.focus}</p>
              <Button asChild variant="academyOutline" size="sm" className="mt-6 opacity-100 transition-all duration-300 sm:translate-y-2 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100">
                <a href="#contact">View Details</a>
              </Button>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}

function EnglishSection() {
  return (
    <section className="relative overflow-hidden bg-background py-20 sm:py-28">
      <div className="absolute inset-y-0 right-0 w-1/2 bg-[radial-gradient(circle_at_center,color-mix(in_oklab,var(--brand)_10%,transparent),transparent_55%)]" />
      <div className="academy-container relative grid items-center gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <Reveal>
          <SectionEyebrow>English Language Course</SectionEyebrow>
          <h2 className="text-balance font-display text-4xl font-extrabold text-foreground sm:text-5xl">Speak English With Confidence</h2>
          <p className="mt-5 text-lg leading-8 text-muted-foreground">A complete, practice-led language program covering speaking, learning, reading, writing, listening, grammar, vocabulary, pronunciation, and real conversation.</p>
          <MagneticButton asChild variant="academy" size="xl" className="mt-8">
            <a href="#contact">Course Details <ArrowRight /></a>
          </MagneticButton>
        </Reveal>
        <Reveal delay={120} className="grid gap-4 sm:grid-cols-2">
          {englishFeatures.map((feature) => {
            const Icon = feature.icon;
            return (
            <div key={feature.title} className="group rounded-3xl border border-border bg-paper p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl">
              <div className="mb-5 flex size-12 items-center justify-center rounded-2xl bg-brand-muted text-primary transition-transform duration-300 group-hover:rotate-3 group-hover:scale-110">
                <Icon className="size-6" />
              </div>
              <h3 className="font-display text-xl font-extrabold text-foreground">{feature.title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">{feature.description}</p>
            </div>
          );
          })}
        </Reveal>
      </div>
    </section>
  );
}

function ProfessionalCoursesSection() {
  return (
    <section id="courses" className="bg-secondary py-20 text-secondary-foreground sm:py-28">
      <div className="academy-container">
        <Reveal className="mx-auto max-w-3xl text-center">
          <SectionEyebrow className="bg-secondary-foreground/10 text-primary">Computer & Professional Courses</SectionEyebrow>
          <h2 className="text-balance font-display text-4xl font-extrabold sm:text-5xl">Future-Ready Digital Skills</h2>
          <p className="mt-5 text-lg leading-8 text-secondary-foreground/70">Practical courses that connect technology, creativity, communication, and career confidence.</p>
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-5">
          {professionalCourses.map((course) => (
            <CourseCard key={course.title} course={course} />
          ))}
        </div>
      </div>
    </section>
  );
}

function CourseCard({ course }: { course: (typeof professionalCourses)[number] }) {
  const [style, setStyle] = useState<CSSProperties>({});
  const Icon = course.icon;

  const onMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const rotateX = ((y - rect.height / 2) / rect.height) * -7;
    const rotateY = ((x - rect.width / 2) / rect.width) * 7;
    setStyle({ transform: `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)` });
  };

  return (
    <div
      onMouseMove={onMove}
      onMouseLeave={() => setStyle({})}
      style={style}
      className="group relative min-h-96 overflow-hidden rounded-3xl border border-secondary-foreground/10 bg-secondary-foreground/[0.04] p-6 transition-all duration-300 hover:border-primary/60 hover:bg-secondary-foreground/[0.07] hover:shadow-2xl hover:shadow-primary/20"
    >
      <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-primary transition-transform duration-500 group-hover:scale-x-100" />
      <div className="grid size-14 place-items-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/20 transition-transform duration-300 group-hover:scale-110">
        <Icon className="size-7" />
      </div>
      <p className="mt-6 text-xs font-extrabold uppercase tracking-normal text-primary">{course.level}</p>
      <h3 className="mt-2 font-display text-2xl font-extrabold text-secondary-foreground">{course.title}</h3>
      <p className="mt-2 text-sm font-bold text-secondary-foreground/80">{course.subtitle}</p>
      <p className="mt-5 translate-y-3 text-sm leading-6 text-secondary-foreground/65 opacity-90 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">{course.description}</p>
      <Button asChild variant="academy" size="sm" className="absolute bottom-6 left-6 translate-y-3 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
        <a href="#contact">Explore Course</a>
      </Button>
    </div>
  );
}

function WhyChooseSection() {
  return (
    <section id="why-us" className="bg-background py-20 sm:py-28">
      <div className="academy-container">
        <Reveal className="max-w-3xl">
          <SectionEyebrow>Why Choose The Times Academy</SectionEyebrow>
          <h2 className="text-balance font-display text-4xl font-extrabold text-foreground sm:text-5xl">Complete learning support for school, language, and career skills</h2>
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {whyChoose.map((item, index) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={index * 45} className="group rounded-3xl border border-border bg-paper p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-xl">
                <div className="mb-5 grid size-12 place-items-center rounded-2xl bg-brand-muted text-primary transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
                  <Icon className="size-6" />
                </div>
                <h3 className="font-display text-lg font-extrabold text-foreground">{item.title}</h3>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function JourneySection() {
  const ref = useRef<HTMLElement>(null);
  const progress = useElementScrollProgress(ref);
  return (
    <section ref={ref} className="relative bg-surface py-20 sm:py-28">
      <div className="academy-container">
        <Reveal className="mx-auto max-w-3xl text-center">
          <SectionEyebrow>Learning Journey</SectionEyebrow>
          <h2 className="text-balance font-display text-4xl font-extrabold text-foreground sm:text-5xl">From joining to growing with confidence</h2>
        </Reveal>
        <div className="relative mx-auto mt-14 max-w-4xl">
          <div className="absolute left-6 top-0 h-full w-1 rounded-full bg-border sm:left-1/2 sm:-translate-x-1/2" />
          <div className="absolute left-6 top-0 w-1 rounded-full bg-primary sm:left-1/2 sm:-translate-x-1/2" style={{ height: `${progress}%` }} />
          <div className="space-y-8">
            {journey.map((step, index) => (
              <Reveal key={step} className={cn("relative grid gap-5 pl-16 sm:grid-cols-2 sm:pl-0", index % 2 === 1 && "sm:[&>div:first-child]:col-start-2")}>
                <div className="rounded-3xl border border-border bg-paper p-6 shadow-sm">
                  <span className="absolute left-[0.85rem] top-6 grid size-10 place-items-center rounded-full border-4 border-surface bg-primary text-sm font-extrabold text-primary-foreground sm:left-1/2 sm:-translate-x-1/2" style={{ animation: "pulse-line 2.4s ease-in-out infinite" }}>
                    {index + 1}
                  </span>
                  <h3 className="font-display text-2xl font-extrabold text-foreground">{step}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">Students move forward through guided lessons, practice, feedback, and confidence-building skills.</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function HorizontalScrollSection() {
  const ref = useRef<HTMLElement>(null);
  const progress = useElementScrollProgress(ref);
  const translate = Math.min(0, -progress * 5.2);

  return (
    <section ref={ref} className="bg-background py-16 sm:h-[240vh] sm:py-0">
      <div className="sm:sticky sm:top-20 sm:flex sm:min-h-screen sm:items-center sm:overflow-hidden">
        <div className="academy-container">
          <SectionEyebrow>Academy Highlights</SectionEyebrow>
          <h2 className="text-balance font-display text-4xl font-extrabold text-foreground sm:text-5xl">One academy, many growth paths</h2>
          <div className="mt-10 flex gap-5 overflow-x-auto pb-4 sm:overflow-visible" style={{ transform: `translateX(${translate}%)` }}>
            {horizontalHighlights.map((item, index) => (
              <div key={item} className="min-w-72 rounded-3xl border border-border bg-paper p-7 shadow-sm sm:min-w-96">
                <span className="text-sm font-extrabold text-primary">0{index + 1}</span>
                <h3 className="mt-4 font-display text-3xl font-extrabold text-foreground">{item}</h3>
                <p className="mt-4 text-sm leading-6 text-muted-foreground">A focused learning track designed to help students build practical confidence step by step.</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TeachersSection() {
  return (
    <section id="teachers" className="bg-surface py-20 sm:py-28">
      <div className="academy-container">
        <Reveal className="mx-auto max-w-3xl text-center">
          <SectionEyebrow>Our Teachers</SectionEyebrow>
          <h2 className="text-balance font-display text-4xl font-extrabold text-foreground sm:text-5xl">Professional guidance for every learner</h2>
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {teachers.map((teacher) => (
            <div key={`${teacher.name}-${teacher.subject}`} className="group overflow-hidden rounded-3xl border border-border bg-paper shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
              <div className="relative aspect-square bg-secondary">
                {teacher.image ? (
                  <img src={teacher.image} alt="Academy owner" loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_center,color-mix(in_oklab,var(--brand)_18%,transparent),var(--secondary))]">
                    <Users className="size-20 text-secondary-foreground/70" />
                  </div>
                )}
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl font-extrabold text-foreground">{teacher.name}</h3>
                <p className="mt-1 text-sm font-extrabold text-primary">{teacher.subject}</p>
                <p className="mt-2 text-xs font-bold text-muted-foreground">{teacher.experience}</p>
                <p className="mt-4 text-sm leading-6 text-muted-foreground">{teacher.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const active = testimonials[index] ?? testimonials[0];

  useEffect(() => {
    const interval = window.setInterval(() => setIndex((value) => (value + 1) % testimonials.length), 4200);
    return () => window.clearInterval(interval);
  }, []);

  if (!active) return null;

  return (
    <section className="bg-background py-20 sm:py-28">
      <div className="academy-container grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <SectionEyebrow>Student Testimonials</SectionEyebrow>
          <h2 className="text-balance font-display text-4xl font-extrabold text-foreground sm:text-5xl">Stories from learners</h2>
          <div className="mt-8 flex gap-3">
            <Button type="button" variant="academyOutline" size="icon" onClick={() => setIndex((value) => (value - 1 + testimonials.length) % testimonials.length)} aria-label="Previous testimonial">
              <ChevronLeft />
            </Button>
            <Button type="button" variant="academy" size="icon" onClick={() => setIndex((value) => (value + 1) % testimonials.length)} aria-label="Next testimonial">
              <ChevronRight />
            </Button>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className="relative rounded-[2rem] border border-border bg-paper p-8 shadow-2xl">
            <Quote className="size-10 text-primary" />
            <p className="mt-6 text-2xl font-bold leading-10 text-foreground">“{active.text}”</p>
            <div className="mt-8 flex items-center gap-4">
              <div className="grid size-16 place-items-center rounded-full bg-brand-muted text-primary">
                <Users className="size-7" />
              </div>
              <div>
                <h3 className="font-display text-lg font-extrabold text-foreground">{active.name}</h3>
                <p className="text-sm font-bold text-muted-foreground">{active.course}</p>
                <div className="mt-2 flex gap-1 text-primary">
                  {Array.from({ length: 5 }, (_, star) => <Star key={star} className="size-4 fill-current" />)}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function MarqueeSection() {
  const text = "THE TIMES ACADEMY • QUALITY EDUCATION • DIGITAL SKILLS • ENGLISH LANGUAGE • FUTURE READY • ";
  return (
    <section className="overflow-hidden border-y border-border bg-secondary py-5 text-secondary-foreground">
      <div className="flex w-max animate-marquee whitespace-nowrap font-display text-2xl font-extrabold uppercase tracking-normal text-secondary-foreground/90 sm:text-4xl">
        <span>{text.repeat(2)}</span>
        <span>{text.repeat(2)}</span>
      </div>
    </section>
  );
}

function CtaSection() {
  return (
    <section className="relative overflow-hidden bg-secondary py-20 text-secondary-foreground sm:py-28">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,color-mix(in_oklab,var(--brand)_30%,transparent),transparent_30%),radial-gradient(circle_at_85%_75%,color-mix(in_oklab,var(--brand)_20%,transparent),transparent_30%)]" />
      <div className="academy-container relative text-center">
        <Reveal>
          <h2 className="text-balance font-display text-4xl font-extrabold sm:text-5xl">Ready to Start Your Learning Journey?</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-secondary-foreground/75">Join The Times Academy and build the knowledge and skills you need for the future.</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <MagneticButton asChild variant="academy" size="xl">
              <a href="#contact">Enroll Now</a>
            </MagneticButton>
            <MagneticButton asChild variant="academyOutline" size="xl" className="border-secondary-foreground/25 bg-secondary-foreground/10 text-secondary-foreground hover:bg-secondary-foreground/15 hover:text-secondary-foreground">
              <a href="#contact">Contact Us</a>
            </MagneticButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ContactSection() {
  const [form, setForm] = useState<ContactForm>({ name: "", phone: "", email: "", course: "", message: "" });
  const [errors, setErrors] = useState<FormErrors>({});
  const [sent, setSent] = useState(false);

  const updateField = (field: keyof ContactForm, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = contactSchema.safeParse(form);
    if (!result.success) {
      const nextErrors: FormErrors = {};
      result.error.issues.forEach((issue) => {
        const field = issue.path[0];
        if (typeof field === "string" && field in form) {
          nextErrors[field as keyof ContactForm] = issue.message;
        }
      });
      setErrors(nextErrors);
      setSent(false);
      return;
    }
    setErrors({});
    setSent(true);
  };

  return (
    <section id="contact" className="bg-surface py-20 sm:py-28">
      <div className="academy-container grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
        <Reveal>
          <SectionEyebrow>Contact</SectionEyebrow>
          <h2 className="text-balance font-display text-4xl font-extrabold text-foreground sm:text-5xl">Visit or message The Times Academy</h2>
          <div className="mt-8 space-y-4">
            <ContactInfo icon={MapPin} label="Address" value={contactDetails.address} />
            <ContactInfo icon={Phone} label="Phone" value={contactDetails.phoneNumber} />
            <ContactInfo icon={MessageCircle} label="WhatsApp" value={contactDetails.whatsappNumber} />
            <ContactInfo icon={Mail} label="Email" value={contactDetails.email} />
            <ContactInfo icon={BookOpen} label="Opening Hours" value={contactDetails.openingHours} />
          </div>
          <div className="mt-6 grid h-64 place-items-center rounded-3xl border border-dashed border-primary/35 bg-paper p-6 text-center shadow-sm">
            <div>
              <MapPin className="mx-auto mb-3 size-9 text-primary" />
              <p className="font-display text-xl font-extrabold text-foreground">Google Maps Placeholder</p>
              <p className="mt-2 text-sm text-muted-foreground">The academy map can be connected when the real address is provided.</p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <form onSubmit={onSubmit} className="rounded-[2rem] border border-border bg-paper p-6 shadow-2xl sm:p-8" noValidate>
            <div className="grid gap-5 sm:grid-cols-2">
              <FormField label="Name" error={errors.name}>
                <Input value={form.name} onChange={(event) => updateField("name", event.target.value)} placeholder="Your name" className="h-12 rounded-2xl bg-surface px-4" />
              </FormField>
              <FormField label="Phone Number" error={errors.phone}>
                <Input value={form.phone} onChange={(event) => updateField("phone", event.target.value)} placeholder="Your phone number" className="h-12 rounded-2xl bg-surface px-4" />
              </FormField>
              <FormField label="Email" error={errors.email}>
                <Input type="email" value={form.email} onChange={(event) => updateField("email", event.target.value)} placeholder="Your email" className="h-12 rounded-2xl bg-surface px-4" />
              </FormField>
              <FormField label="Select Class/Course" error={errors.course}>
                <select
                  value={form.course}
                  onChange={(event) => updateField("course", event.target.value)}
                  className="h-12 w-full rounded-2xl border border-input bg-surface px-4 text-sm font-medium text-foreground outline-none transition-colors focus:border-primary focus:ring-1 focus:ring-ring"
                >
                  <option value="">Choose an option</option>
                  {academicClasses.map((item) => <option key={item.title} value={item.title}>{item.title}</option>)}
                  {englishFeatures.map((item) => <option key={item.title} value={item.title}>{item.title}</option>)}
                  {professionalCourses.map((item) => <option key={item.title} value={item.title}>{item.title}</option>)}
                </select>
              </FormField>
              <FormField label="Message" error={errors.message} className="sm:col-span-2">
                <Textarea value={form.message} onChange={(event) => updateField("message", event.target.value)} placeholder="Tell us what you want to learn" className="min-h-32 rounded-2xl bg-surface px-4 py-3" />
              </FormField>
            </div>
            {sent && <p className="mt-5 rounded-2xl bg-brand-muted px-4 py-3 text-sm font-bold text-primary">Thank you. Your message is ready to be connected to the academy contact system.</p>}
            <MagneticButton type="submit" variant="academy" size="xl" className="mt-6 w-full sm:w-auto">
              Submit <Send />
            </MagneticButton>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-secondary py-12 text-secondary-foreground">
      <div className="academy-container grid gap-10 md:grid-cols-[1.2fr_0.8fr_0.8fr_0.8fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid size-14 place-items-center overflow-hidden rounded-2xl border border-secondary-foreground/10 bg-paper">
              <img src={logoAsset.url} alt="The Times Academy logo" loading="lazy" className="h-full w-full object-contain" />
            </span>
            <div>
              <h3 className="font-display text-xl font-extrabold">The Times Academy</h3>
              <p className="text-sm text-secondary-foreground/70">Education • Skills • Future</p>
            </div>
          </div>
          <p className="mt-6 text-sm text-secondary-foreground/60">© 2026 The Times Academy. All Rights Reserved.</p>
        </div>
        <FooterLinks title="Quick Links" links={["Home", "About", "Classes", "Courses", "Teachers", "Contact"]} />
        <FooterLinks title="Courses" links={["Classes 1–12", "English Language", ...professionalCourses.map((course) => course.title)]} />
        <div>
          <h4 className="font-display text-lg font-extrabold">Social</h4>
          <div className="mt-4 flex gap-3">
            {[Facebook, Instagram, Youtube, MessageCircle].map((Icon, index) => (
              <a key={index} href="#contact" className="grid size-11 place-items-center rounded-full border border-secondary-foreground/15 text-secondary-foreground/75 transition-colors hover:border-primary hover:text-primary" aria-label="Social media link">
                <Icon className="size-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

function ContactInfo({ icon: Icon, label, value }: { icon: LucideIcon; label: string; value: string }) {
  return (
    <div className="flex gap-4 rounded-3xl border border-border bg-paper p-4 shadow-sm">
      <div className="grid size-11 shrink-0 place-items-center rounded-2xl bg-brand-muted text-primary">
        <Icon className="size-5" />
      </div>
      <div>
        <p className="text-sm font-extrabold text-foreground">{label}</p>
        <p className="mt-1 text-sm text-muted-foreground">{value}</p>
      </div>
    </div>
  );
}

function FormField({ label, error, className, children }: { label: string; error?: string | undefined; className?: string | undefined; children: ReactNode }) {
  return (
    <label className={cn("block", className)}>
      <span className="mb-2 block text-sm font-extrabold text-foreground">{label}</span>
      {children}
      {error && <span className="mt-2 block text-xs font-bold text-primary">{error}</span>}
    </label>
  );
}

function FooterLinks({ title, links }: { title: string; links: string[] }) {
  return (
    <div>
      <h4 className="font-display text-lg font-extrabold">{title}</h4>
      <div className="mt-4 space-y-3">
        {links.map((link) => (
          <a key={link} href={link === "Home" ? "#home" : `#${link.toLowerCase().split(" ")[0]}`} className="block text-sm text-secondary-foreground/65 transition-colors hover:text-primary">
            {link}
          </a>
        ))}
      </div>
    </div>
  );
}

function SectionEyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn("mb-4 inline-flex rounded-full bg-brand-muted px-4 py-2 text-sm font-extrabold uppercase tracking-normal text-primary", className)}>{children}</p>;
}

function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref);
  return (
    <div ref={ref} className={cn("reveal-ready", visible && "reveal-visible", className)} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

function TiltCard({ children, className }: { children: ReactNode; className?: string }) {
  const [style, setStyle] = useState<CSSProperties>({});
  const onMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const rotateX = ((y - rect.height / 2) / rect.height) * -5;
    const rotateY = ((x - rect.width / 2) / rect.width) * 5;
    setStyle({ transform: `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)` });
  };
  return (
    <div onMouseMove={onMove} onMouseLeave={() => setStyle({})} style={style} className={cn("premium-card rounded-3xl transition-all duration-300 hover:border-primary/45", className)}>
      {children}
    </div>
  );
}

function MagneticButton({ children, className, onClick, ...props }: ButtonProps) {
  const [style, setStyle] = useState<CSSProperties>({});
  const [ripples, setRipples] = useState<Array<{ id: number; x: number; y: number }>>([]);

  const onMove = (event: MouseEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setStyle({ transform: `translate(${(event.clientX - rect.left - rect.width / 2) * 0.08}px, ${(event.clientY - rect.top - rect.height / 2) * 0.08}px)` });
  };

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const id = Date.now();
    setRipples((current) => [...current.slice(-2), { id, x: event.clientX - rect.left, y: event.clientY - rect.top }]);
    window.setTimeout(() => setRipples((current) => current.filter((ripple) => ripple.id !== id)), 620);
    onClick?.(event);
  };

  if (props.asChild) {
    return (
      <Button
        {...props}
        onMouseMove={onMove}
        onMouseLeave={() => setStyle({})}
        onClick={handleClick}
        style={style}
        className={cn("transition-transform duration-200", className)}
      >
        {children}
      </Button>
    );
  }

  return (
    <Button {...props} onMouseMove={onMove} onMouseLeave={() => setStyle({})} onClick={handleClick} style={style} className={cn("relative transition-transform duration-200", className)}>
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
      {ripples.map((ripple) => (
        <span key={ripple.id} className="pointer-events-none absolute size-10 -translate-x-1/2 -translate-y-1/2 animate-ping rounded-full bg-primary-foreground/30" style={{ left: ripple.x, top: ripple.y }} />
      ))}
    </Button>
  );
}

function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [active, setActive] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    setEnabled(canHover);
    if (!canHover) return;
    const onMove = (event: PointerEvent) => setPosition({ x: event.clientX, y: event.clientY });
    const onOver = (event: PointerEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      setActive(Boolean(target?.closest("a, button, input, textarea, select, .premium-card, [data-cursor-active]")));
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerover", onOver);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
    };
  }, []);

  if (!enabled) return null;
  return (
    <div
      className={cn("pointer-events-none fixed left-0 top-0 z-[80] hidden size-6 -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary transition-[width,height,background-color] duration-200 md:block", active && "size-12 bg-primary/10")}
      style={{ transform: `translate(${position.x}px, ${position.y}px) translate(-50%, -50%)` }}
    />
  );
}

function useScrollProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return progress;
}

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0] ?? "home");
  useEffect(() => {
    const sections = ids.map((id) => document.getElementById(id)).filter((element): element is HTMLElement => Boolean(element));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: [0.08, 0.18, 0.35] },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [ids]);
  return active;
}

function useInView<T extends Element>(ref: RefObject<T | null>) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) setVisible(true);
    }, { threshold: 0.15 });
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref]);
  return visible;
}

function useCounter(active: boolean | number, target: number, duration = 1200) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!active) return;
    let frame = 0;
    const start = performance.now();
    const tick = (time: number) => {
      const progress = Math.min(1, (time - start) / duration);
      setValue(Math.floor(target * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, duration, target]);
  return value;
}

function useElementScrollProgress(ref: RefObject<HTMLElement | null>) {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const update = () => {
      const element = ref.current;
      if (!element) return;
      const rect = element.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const passed = Math.min(Math.max(-rect.top, 0), Math.max(total, 1));
      setProgress(Math.round((passed / Math.max(total, 1)) * 100));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [ref]);
  return progress;
}

function useTypingLoop(words: string[]) {
  const [wordIndex, setWordIndex] = useState(0);
  const [characterIndex, setCharacterIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex] ?? "";
    const delay = deleting ? 38 : 72;
    const timeout = window.setTimeout(() => {
      if (!deleting && characterIndex < current.length) {
        setCharacterIndex((value) => value + 1);
        return;
      }
      if (!deleting && characterIndex === current.length) {
        window.setTimeout(() => setDeleting(true), 900);
        return;
      }
      if (deleting && characterIndex > 0) {
        setCharacterIndex((value) => value - 1);
        return;
      }
      setDeleting(false);
      setWordIndex((value) => (value + 1) % words.length);
    }, delay);
    return () => window.clearTimeout(timeout);
  }, [characterIndex, deleting, wordIndex, words]);

  return useMemo(() => (words[wordIndex] ?? "").slice(0, characterIndex), [characterIndex, wordIndex, words]);
}
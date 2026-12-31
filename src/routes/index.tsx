import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  Facebook,
  GraduationCap,
  Instagram,
  Laptop,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Quote,
  Send,
  Sparkles,
  Star,
  Users,
  X,
  Youtube,
  type LucideIcon,
} from "lucide-react";
import { createContext, useContext, useEffect, useMemo, useRef, useState, type CSSProperties, type FormEvent, type MouseEvent, type ReactNode, type RefObject } from "react";

import academyImage from "@/assets/academy-learning-studio.jpg";
import logoAsset from "@/assets/times-academy-logo.jpg"
import { Button, type ButtonProps } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { type ClassItem, ContentContext, type Course, fetchContent, type Stat, type Teacher, useSiteContent } from "@/lib/content";
import { type ContactForm, contactSchema } from "@/lib/enquiry";
import { iconMap } from "@/lib/icons";
import { supabase } from "@/lib/supabase";
import { cn } from "@/lib/utils";

// Optional absolute site URL (e.g. https://yourdomain.com): share previews need an absolute image link.
const siteUrl = (import.meta.env["VITE_SITE_URL"] as string | undefined)?.replace(/\/$/, "") ?? "";

export const Route = createFileRoute("/")({
  loader: () => fetchContent(),
  head: ({ loaderData }) => {
    const seo = loaderData?.seo;
    const title = seo?.title ?? "The Times Academy | Learn Today. Lead Tomorrow.";
    const description = seo?.description ?? "";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { property: "og:image", content: `${siteUrl}/og-image.jpg` },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:image", content: `${siteUrl}/og-image.jpg` },
      ],
    };
  },
  component: Index,
});

const navItems = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Classes", id: "classes" },
  { label: "Language", id: "english" },
  { label: "Courses", id: "courses" },
  { label: "Why Us", id: "why-us" },
  { label: "Teachers", id: "teachers" },
  { label: "Contact", id: "contact" },
];

// Every section, top to bottom: drives the navbar highlight.
const sectionIds = ["home", "about", "classes", "english", "courses", "why-us", "journey", "teachers", "testimonials", "contact"];

/** The navbar item to highlight: the nearest nav entry at or above the current section. */
function navActiveFor(current: string) {
  let result = navItems[0]!.id;
  for (const id of sectionIds) {
    if (navItems.some((item) => item.id === id)) result = id;
    if (id === current) break;
  }
  return result;
}

// Pakistani local number 03xx... -> international 923xx...
const whatsappUrl = (number: string, text = "") =>
  `https://wa.me/92${number.replace(/^0/, "")}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

const EnrollContext = createContext<(course?: string) => void>(() => {});
const useEnroll = () => useContext(EnrollContext);

function EnrollProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState({ open: false, course: "" });
  return (
    <EnrollContext.Provider value={(course = "") => setState({ open: true, course })}>
      {children}
      <Dialog open={state.open} onOpenChange={(open) => setState((current) => ({ ...current, open }))}>
        <DialogContent className="max-h-[92vh] overflow-y-auto rounded-3xl sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle className="font-display text-2xl font-extrabold">Enroll at The Times Academy</DialogTitle>
            <DialogDescription>Fill in your details and our team will contact you shortly.</DialogDescription>
          </DialogHeader>
          <EnquiryForm initialCourse={state.course} onDone={() => setState((current) => ({ ...current, open: false }))} />
        </DialogContent>
      </Dialog>
    </EnrollContext.Provider>
  );
}

type FormErrors = Partial<Record<keyof ContactForm, string>>;

function Index() {
  const current = useActiveSection(sectionIds);
  const content = Route.useLoaderData();

  return (
    <ContentContext.Provider value={content}>
    <EnrollProvider>
      <SplashScreen />
    <main className="min-h-screen overflow-x-clip bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
      <ScrollProgress />
      <ScrollWaves />
      <CustomCursor />
      <Navbar activeSection={navActiveFor(current)} />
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
    </EnrollProvider>
    </ContentContext.Provider>
  );
}

function SplashScreen() {
  const [phase, setPhase] = useState<"show" | "hide" | "gone">("show");

  useEffect(() => {
    document.body.style.overflow = "hidden";
    // Show for at least ~1.6s after navigation start, wait for the page to finish loading, but never longer than 4s.
    const hide = () => window.setTimeout(() => setPhase("hide"), Math.max(0, 1600 - performance.now()));
    const timers = [window.setTimeout(() => setPhase("hide"), 4000)];
    if (document.readyState === "complete") timers.push(hide());
    else window.addEventListener("load", () => timers.push(hide()), { once: true });
    return () => {
      timers.forEach(window.clearTimeout);
      document.body.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    if (phase !== "hide") return;
    document.body.style.overflow = "";
    const timer = window.setTimeout(() => setPhase("gone"), 600);
    return () => window.clearTimeout(timer);
  }, [phase]);

  if (phase === "gone") return null;
  return (
    <div
      role="status"
      aria-label="Loading The Times Academy"
      className={cn("fixed inset-0 z-[100] grid place-items-center bg-background transition-opacity duration-500", phase === "hide" && "pointer-events-none opacity-0")}
    >
      <div className="flex flex-col items-center gap-5 px-6 text-center" style={{ animation: "splash-pop 600ms ease-out both" }}>
        <div className="relative grid size-32 place-items-center">
          <span className="absolute inset-0 animate-spin rounded-full border-4 border-primary/15 border-t-primary" />
          <span className="grid size-24 place-items-center overflow-hidden rounded-3xl border border-border bg-paper shadow-xl red-glow">
            <img src={logoAsset} alt="" className="h-full w-full object-contain" />
          </span>
        </div>
        <p className="font-display text-2xl font-extrabold text-foreground">The Times Academy</p>
        <p className="text-sm font-extrabold uppercase text-primary">Learn Today. Lead Tomorrow.</p>
        <div className="h-1.5 w-52 overflow-hidden rounded-full bg-border">
          <div className="h-full rounded-full bg-primary" style={{ animation: "splash-bar 1.5s ease-out forwards" }} />
        </div>
      </div>
    </div>
  );
}

// Light decorative layer fixed over the page: glowing orbs and outlined study icons that float past at different
// speeds (parallax) and spin as you scroll, so something is always drifting until the end of the page.
const FLOATERS: Array<{ icon: LucideIcon; left: string; size: number; speed: number; spin: number; start: number }> = [
  { icon: GraduationCap, left: "6%", size: 46, speed: 0.35, spin: 0.05, start: 0.1 },
  { icon: BookOpen, left: "90%", size: 40, speed: 0.55, spin: -0.06, start: 0.45 },
  { icon: Code2, left: "14%", size: 36, speed: 0.8, spin: 0.04, start: 0.75 },
  { icon: Laptop, left: "82%", size: 44, speed: 0.28, spin: -0.04, start: 0.9 },
  { icon: Star, left: "48%", size: 24, speed: 0.65, spin: 0.1, start: 0.3 },
  { icon: Sparkles, left: "70%", size: 28, speed: 0.45, spin: -0.08, start: 0.6 },
];
const ORBS = [
  { left: "-6%", top: "10%", size: 360, speed: 0.12, color: "var(--brand)" },
  { left: "86%", top: "55%", size: 420, speed: -0.1, color: "var(--ink)" },
];
function ScrollWaves() {
  const floaters = useRef<Array<HTMLDivElement | null>>([]);
  const orbs = useRef<Array<HTMLDivElement | null>>([]);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const span = window.innerHeight + 200;
      FLOATERS.forEach((fl, i) => {
        const el = floaters.current[i];
        const pos = ((((fl.start * span - y * fl.speed) % span) + span) % span) - 100;
        if (el) el.style.transform = `translateY(${pos}px) rotate(${y * fl.spin}deg)`;
      });
      ORBS.forEach((o, i) => {
        const el = orbs.current[i];
        if (el) el.style.transform = `translateY(${Math.sin(y / 700 + i * 3) * 120 - y * o.speed * 0.2}px)`;
      });
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(frame); };
  }, []);
  return (
    <div className="pointer-events-none fixed inset-0 z-[5] hidden overflow-hidden md:block" aria-hidden="true">
      {ORBS.map((o, i) => (
        <div key={i} ref={(el) => { orbs.current[i] = el; }} className="absolute rounded-full blur-3xl will-change-transform" style={{ left: o.left, top: o.top, width: o.size, height: o.size, background: o.color, opacity: 0.07 }} />
      ))}
      {FLOATERS.map((fl, i) => (
        <div key={i} ref={(el) => { floaters.current[i] = el; }} className="absolute top-0 will-change-transform" style={{ left: fl.left }}>
          <fl.icon width={fl.size} height={fl.size} strokeWidth={1.25} className={i % 2 ? "text-ink/15" : "text-primary/25"} />
        </div>
      ))}
    </div>
  );
}

function ScrollProgress() {
  // Owned here (not by Index) so scrolling only re-renders this 1px bar, not the whole page.
  const progress = useScrollProgress();
  return (
    <div className="fixed left-0 top-0 z-[70] h-1 w-full bg-transparent">
      <div className="h-full bg-primary shadow-lg shadow-primary/40" style={{ width: `${progress}%` }} />
    </div>
  );
}

/**
 * Scrolls to a section without putting a #hash in the address bar or in the link preview, then re-aims once,
 * because images and fonts loading mid-scroll can leave a smooth scroll short.
 */
let scrollFrame = 0;

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  cancelAnimationFrame(scrollFrame);
  // Land exactly under the fixed header (overlapping by 1px so no strip of the previous section shows).
  // Re-read every frame, so images/fonts loading mid-scroll cannot leave it short.
  const targetTop = () => {
    const header = document.querySelector("header")?.getBoundingClientRect().height ?? 0;
    return Math.max(0, el.getBoundingClientRect().top + window.scrollY - (id === "home" ? 0 : header - 1));
  };
  const from = window.scrollY;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const duration = reduce ? 0 : Math.min(1000, 350 + Math.abs(targetTop() - from) * 0.08);
  const start = performance.now();
  const takeOver = ["wheel", "touchstart", "keydown"] as const;
  const stop = () => {
    cancelAnimationFrame(scrollFrame);
    takeOver.forEach((type) => window.removeEventListener(type, stop));
  };
  takeOver.forEach((type) => window.addEventListener(type, stop, { passive: true }));
  const step = (now: number) => {
    const p = duration ? Math.min(1, (now - start) / duration) : 1;
    // "instant" overrides the page's CSS smooth scrolling, which would otherwise fight this animation.
    window.scrollTo({ top: from + (targetTop() - from) * (1 - (1 - p) ** 3), behavior: "instant" });
    if (p < 1) scrollFrame = requestAnimationFrame(step);
    else stop();
  };
  scrollFrame = requestAnimationFrame(step);
}

function Navbar({ activeSection }: { activeSection: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const openEnroll = useEnroll();

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setIsOpen(false);
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onChange = () => desktop.matches && setIsOpen(false);
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onChange);
    return () => {
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onChange);
    };
  }, []);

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
        <button type="button" onClick={() => scrollToSection("home")} className="flex min-w-0 items-center gap-3 text-left lg:shrink-0" aria-label="The Times Academy home">
          <span className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-2xl border border-border bg-paper shadow-sm">
            <img src={logoAsset} alt="The Times Academy logo" className="h-full w-full object-contain" />
          </span>
          <span className="min-w-0">
            <span className="block truncate font-display text-base font-extrabold text-foreground sm:text-lg">
              The Times Academy
            </span>
            <span className="block truncate text-xs font-semibold uppercase tracking-normal text-primary">
              Coaching Center
            </span>
          </span>
        </button>

        <div className="hidden items-center lg:flex xl:gap-1">
          {navItems.map((item) => {
            const active = activeSection === item.id;
            return (
              <button
                type="button"
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                aria-current={active ? "location" : undefined}
                className={cn(
                  "relative whitespace-nowrap rounded-full px-3 py-2 text-sm font-bold text-muted-foreground transition-all duration-300 hover:text-foreground xl:px-4",
                  active && "text-foreground",
                )}
              >
                {item.label}
                <span
                  className={cn(
                    "absolute inset-x-3 -bottom-1 h-0.5 xl:inset-x-4 origin-left rounded-full bg-primary transition-transform duration-300",
                    active ? "scale-x-100" : "scale-x-0",
                  )}
                />
              </button>
            );
          })}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <MagneticButton variant="academy" size="default" onClick={() => openEnroll()}>
            Enroll Now
          </MagneticButton>
        </div>

        <Button
          type="button"
          variant="academyOutline"
          size="icon"
          className="justify-self-end lg:hidden"
          onClick={() => setIsOpen((value) => !value)}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
        >
          {isOpen ? <X /> : <Menu />}
        </Button>
      </nav>

      <div
        id="mobile-menu"
        inert={!isOpen}
        className={cn(
          "border-t border-border bg-background/95 backdrop-blur-xl transition-[max-height,opacity] duration-300 lg:hidden",
          isOpen ? "max-h-[calc(100dvh-4.5rem)] overflow-y-auto opacity-100" : "max-h-0 overflow-hidden opacity-0",
        )}
      >
        <div className="academy-container flex flex-col gap-2 py-4">
          {navItems.map((item) => (
            <button
              type="button"
              key={item.id}
              onClick={() => {
                setIsOpen(false);
                scrollToSection(item.id);
              }}
              aria-current={activeSection === item.id ? "location" : undefined}
              className={cn(
                "rounded-2xl px-4 py-3 text-left text-sm font-bold text-foreground transition-colors hover:bg-accent hover:text-accent-foreground",
                activeSection === item.id && "bg-brand-muted text-primary",
              )}
            >
              {item.label}
            </button>
          ))}
          <MagneticButton
            variant="academy"
            size="lg"
            className="mt-2"
            onClick={() => {
              setIsOpen(false);
              openEnroll();
            }}
          >
            Enroll Now
          </MagneticButton>
        </div>
      </div>
    </header>
  );
}

function HeroSection() {
  const { hero } = useSiteContent();
  const openEnroll = useEnroll();
  const typed = useTypingLoop(hero.typedWords);
  return (
    <section
      id="home"
      className="relative flex min-h-[92vh] items-center overflow-hidden bg-background pt-24 sm:pt-28"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,color-mix(in_oklab,var(--brand)_14%,transparent),transparent_28%),radial-gradient(circle_at_78%_18%,color-mix(in_oklab,var(--ink)_7%,transparent),transparent_25%),linear-gradient(180deg,var(--background),var(--surface))]" />
      <Particles />
      <div className="academy-container relative z-10 grid items-center gap-12 py-16 lg:grid-cols-[minmax(0,1.02fr)_minmax(360px,0.98fr)] lg:py-20">
        <Reveal className="max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-brand-muted px-4 py-2 text-sm font-extrabold text-primary shadow-sm">
            <Sparkles className="size-4" />
            {hero.badge}
          </div>
          <h1 className="text-balance font-display text-5xl font-extrabold leading-[1.02] text-foreground sm:text-6xl lg:text-7xl">
            {hero.titleA} <span className="text-primary">{hero.titleB}</span>
          </h1>
          <div className="mt-5 flex min-h-12 flex-wrap items-center gap-3 text-xl font-extrabold text-foreground sm:text-2xl">
            <span>Start with</span>
            <span className="relative inline-flex min-w-64 rounded-full border border-primary/20 bg-paper px-5 py-2 text-primary shadow-sm">
              {typed}
              <span className="ml-1 animate-pulse">|</span>
            </span>
          </div>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground sm:text-xl">
            {hero.tagline}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <MagneticButton variant="academy" size="xl" onClick={() => scrollToSection("courses")}>
              Explore Courses <ArrowRight />
            </MagneticButton>
            <MagneticButton variant="academyOutline" size="xl" onClick={() => openEnroll()}>
              Enroll Now
            </MagneticButton>
          </div>
          <p className="mt-6 text-sm font-extrabold uppercase tracking-normal text-muted-foreground">
            Classes 1–12 | English Language | Computer & Professional Skills
          </p>
        </Reveal>

        <Reveal delay={140} className="relative mx-auto w-full max-w-xl lg:max-w-none">
          <HeroTilt className="relative rounded-[2rem] border border-border bg-paper p-4 shadow-2xl red-glow">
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
          </HeroTilt>
        </Reveal>
      </div>
    </section>
  );
}

// Tilts toward the cursor only while it is near the card; eased per frame, no React re-renders.
function HeroTilt({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(hover: hover) and (pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const reach = 120;
    const target = { x: 0, y: 0 };
    const cur = { x: 0, y: 0 };
    let frame = 0;
    const tick = () => {
      cur.x += (target.x - cur.x) * 0.12;
      cur.y += (target.y - cur.y) * 0.12;
      el.style.transform = `perspective(900px) rotateY(${cur.x.toFixed(2)}deg) rotateX(${cur.y.toFixed(2)}deg)`;
      frame = Math.abs(target.x - cur.x) + Math.abs(target.y - cur.y) > 0.01 ? requestAnimationFrame(tick) : 0;
    };
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const near = e.clientX > r.left - reach && e.clientX < r.right + reach && e.clientY > r.top - reach && e.clientY < r.bottom + reach;
      const clamp = (v: number) => Math.max(-1, Math.min(1, v));
      target.x = near ? clamp((e.clientX - r.left - r.width / 2) / (r.width / 2)) * 9 : 0;
      target.y = near ? -clamp((e.clientY - r.top - r.height / 2) / (r.height / 2)) * 9 : 0;
      if (!frame) frame = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => { window.removeEventListener("pointermove", onMove); cancelAnimationFrame(frame); };
  }, []);
  return <div ref={ref} className={className} style={{ willChange: "transform" }}>{children}</div>;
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

function StatsSection() {
  const { stats } = useSiteContent();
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

function StatCard({ stat, delay }: { stat: Stat; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useInView(ref);
  const value = useCounter(isVisible ? stat.value : 0, stat.value, 1300 + delay);
  const Icon = iconMap[stat.icon] ?? Users;
  return (
    <div ref={ref} className="rounded-3xl border border-secondary-foreground/10 bg-secondary-foreground/5 p-6 transition-transform duration-300 hover:-translate-y-1">
      <Icon className="mb-5 size-7 text-primary" />
      <div className="font-display text-4xl font-extrabold text-secondary-foreground">
        {stat.textValue || value.toLocaleString()}
        {!stat.textValue && stat.suffix}
      </div>
      <p className="mt-2 text-sm font-bold text-secondary-foreground/70">{stat.label}</p>
    </div>
  );
}

function AboutSection() {
  const { about } = useSiteContent();
  return (
    <section id="about" className="fit-screen bg-background py-20 sm:py-28 lg:py-8">
      <div className="academy-container grid items-center gap-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
        <Reveal className="relative">
          <div className="overflow-hidden rounded-[2rem] border border-border bg-paper shadow-2xl">
            <img src={academyImage} alt="Students learning in a modern academy" loading="lazy" width={1600} height={1000} className="aspect-[5/4] w-full object-cover" />
          </div>
          <div className="absolute -bottom-6 right-5 max-w-64 rounded-3xl border border-primary/20 bg-paper p-5 shadow-xl red-glow">
            <img src={logoAsset} alt="The Times Academy" className="mb-3 h-16 w-full object-contain" loading="lazy" />
            <p className="text-sm font-bold text-muted-foreground">Education • Skills • Future</p>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <SectionEyebrow>About The Times Academy</SectionEyebrow>
          <h2 className="text-balance font-display text-4xl font-extrabold leading-tight text-foreground sm:text-5xl lg:text-4xl">
            {about.title}
          </h2>
          <p className="mt-6 text-lg leading-8 text-muted-foreground lg:mt-4 lg:text-base lg:leading-7">
            {about.text}
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:mt-5 lg:gap-3">
            {about.points.map((item) => (
              <div key={item} className="flex items-center gap-3 rounded-2xl border border-border bg-paper p-4 shadow-sm lg:p-3">
                <CheckCircle2 className="size-5 shrink-0 text-primary" />
                <span className="font-bold text-foreground">{item}</span>
              </div>
            ))}
          </div>
          <MagneticButton variant="academy" size="xl" className="mt-8 lg:mt-5" onClick={() => scrollToSection("why-us")}>
            Learn More
          </MagneticButton>
        </Reveal>
      </div>
    </section>
  );
}

function ClassesSection() {
  const { classes } = useSiteContent();
  const openEnroll = useEnroll();
  return (
    <section id="classes" className="fit-screen bg-surface py-20 sm:py-28 lg:py-8">
      <div className="academy-container">
        <Reveal className="mx-auto max-w-3xl text-center lg:max-w-5xl">
          <SectionEyebrow>Academic Classes</SectionEyebrow>
          <h2 className="text-balance font-display text-4xl font-extrabold text-foreground sm:text-5xl lg:text-4xl">Classes 1–12 with confidence-focused learning</h2>
          <p className="mt-5 text-lg leading-8 text-muted-foreground lg:mt-2 lg:text-base lg:leading-7">Interactive class cards highlight the learning path from strong basics to board-exam preparation.</p>
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-6 lg:grid-cols-6 lg:gap-3">
          {classes.map((item: ClassItem) => (
            <TiltCard key={item.title} className={cn("group min-h-72 p-6 lg:min-h-0 lg:p-4", item.isBoard && "border-primary/40 bg-brand-muted red-glow",)}>
              <div className="flex items-start justify-between gap-3">
                <div className="grid size-14 place-items-center rounded-2xl bg-secondary text-2xl font-extrabold text-secondary-foreground transition-transform duration-300 group-hover:scale-110 lg:size-10 lg:rounded-xl lg:text-lg">
                  {item.title.match(/\d+/)?.[0] ?? item.title.charAt(0)}
                </div>
                {item.isBoard && <span className="rounded-full bg-primary px-3 py-1 text-xs font-extrabold text-primary-foreground lg:px-2 lg:text-[0.6rem]">Board Prep</span>}
              </div>
              <h3 className="mt-6 font-display text-xl font-extrabold text-foreground lg:mt-3 lg:text-base">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted-foreground lg:mt-1 lg:line-clamp-2 lg:text-xs lg:leading-5">{item.description}</p>
              <p className="mt-4 text-sm font-extrabold text-foreground lg:mt-2 lg:line-clamp-2 lg:text-xs">{item.focus}</p>
              <Button type="button" onClick={() => openEnroll(item.title)} variant="academyOutline" size="sm" className="mt-6 opacity-100 lg:mt-3 transition-all duration-300 sm:translate-y-2 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100">
                Enroll Now
              </Button>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}

function EnglishSection() {
  const { english, englishFeatures } = useSiteContent();
  const openEnroll = useEnroll();
  return (
    <section id="english" className="fit-screen relative overflow-hidden bg-background py-20 sm:py-28 lg:py-8">
      <div className="absolute inset-y-0 right-0 w-1/2 bg-[radial-gradient(circle_at_center,color-mix(in_oklab,var(--brand)_10%,transparent),transparent_55%)]" />
      <div className="academy-container relative grid items-center gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <Reveal>
          <SectionEyebrow>English Language Course</SectionEyebrow>
          <h2 className="text-balance font-display text-4xl font-extrabold text-foreground sm:text-5xl lg:text-4xl">{english.title}</h2>
          <p className="mt-5 text-lg leading-8 text-muted-foreground lg:mt-3 lg:text-base lg:leading-7">{english.text}</p>
          <MagneticButton variant="academy" size="xl" className="mt-8 lg:mt-5" onClick={() => openEnroll("English Language")}>
            Enroll in English <ArrowRight />
          </MagneticButton>
        </Reveal>
        <Reveal delay={120} className="grid gap-4 sm:grid-cols-2 lg:gap-3">
          {englishFeatures.map((feature) => {
            const Icon = iconMap[feature.icon] ?? BookOpen;
            return (
              <div key={feature.title} className="group rounded-3xl border border-border bg-paper p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl lg:flex lg:items-start lg:gap-3 lg:p-4">
                <div className="mb-5 flex size-12 items-center justify-center rounded-2xl bg-brand-muted text-primary transition-transform duration-300 group-hover:rotate-3 group-hover:scale-110 lg:mb-0 lg:size-10 lg:shrink-0 lg:rounded-xl">
                  <Icon className="size-6 lg:size-5" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-extrabold text-foreground lg:text-base">{feature.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground lg:mt-1 lg:text-xs lg:leading-5">{feature.description}</p>
                </div>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}

function ProfessionalCoursesSection() {
  const { courses } = useSiteContent();
  return (
    <section id="courses" className="fit-screen bg-secondary py-20 text-secondary-foreground sm:py-28 lg:py-6">
      <div className="academy-container">
        <Reveal className="mx-auto max-w-3xl text-center lg:max-w-5xl">
          <SectionEyebrow className="bg-secondary-foreground/10 text-primary">Computer & Professional Courses</SectionEyebrow>
          <h2 className="text-balance font-display text-4xl font-extrabold sm:text-5xl lg:text-4xl">Future-Ready Digital Skills</h2>
          <p className="mt-5 text-lg leading-8 text-secondary-foreground/70 lg:mt-2 lg:text-base lg:leading-7">Practical courses that connect technology, creativity, communication, and career confidence.</p>
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:mt-5 lg:grid-cols-5 lg:gap-3">
          {courses.map((course) => (
            <CourseCard key={course.title} course={course} />
          ))}
        </div>
      </div>
    </section>
  );
}

function CourseCard({ course }: { course: Course }) {
  const [style, setStyle] = useState<CSSProperties>({});
  const Icon = iconMap[course.icon] ?? Laptop;
  const openEnroll = useEnroll();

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
      className="group relative min-h-80 overflow-hidden sm:min-h-96 rounded-3xl border border-secondary-foreground/10 bg-secondary-foreground/[0.04] p-6 lg:min-h-0 lg:p-4 lg:pb-14 transition-all duration-300 hover:border-primary/60 hover:bg-secondary-foreground/[0.07] hover:shadow-2xl hover:shadow-primary/20"
    >
      <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-primary transition-transform duration-500 group-hover:scale-x-100" />
      <div className="grid size-14 place-items-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/20 transition-transform duration-300 group-hover:scale-110 lg:size-10 lg:rounded-xl">
        <Icon className="size-7 lg:size-5" />
      </div>
      <p className="mt-6 text-xs font-extrabold uppercase tracking-normal text-primary lg:mt-3 lg:text-[0.65rem]">{course.level}</p>
      <h3 className="mt-2 font-display text-2xl font-extrabold text-secondary-foreground lg:mt-1 lg:text-base lg:leading-5">{course.title}</h3>
      <p className="mt-2 text-sm font-bold text-secondary-foreground/80 lg:hidden">{course.subtitle}</p>
      <p className="mt-5 translate-y-3 text-sm leading-6 text-secondary-foreground/65 lg:mt-2 lg:line-clamp-3 lg:text-xs lg:leading-5 opacity-90 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">{course.description}</p>
      <Button type="button" onClick={() => openEnroll(course.title)} variant="academy" size="sm" className="mt-6 transition-all duration-300 sm:absolute sm:bottom-6 sm:left-6 sm:mt-0 lg:bottom-4 lg:left-4 sm:translate-y-3 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100">
        Enroll Now
      </Button>
    </div>
  );
}

function WhyChooseSection() {
  const { whyChoose } = useSiteContent();
  return (
    <section id="why-us" className="fit-screen bg-background py-20 sm:py-28 lg:py-8">
      <div className="academy-container">
        <Reveal className="max-w-3xl">
          <SectionEyebrow>Why Choose The Times Academy</SectionEyebrow>
          <h2 className="text-balance font-display text-4xl font-extrabold text-foreground sm:text-5xl lg:text-4xl">Complete learning support for school, language, and career skills</h2>
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-6 lg:grid-cols-4 lg:gap-3">
          {whyChoose.map((item, index) => {
            const Icon = iconMap[item.icon] ?? Award;
            return (
              <Reveal key={item.title} delay={index * 45} className="group rounded-3xl border border-border bg-paper p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-xl lg:p-4">
                <div className="mb-5 lg:mb-3 grid size-12 place-items-center rounded-2xl bg-brand-muted text-primary transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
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
  const { journey } = useSiteContent();
  const ref = useRef<HTMLElement>(null);
  const progress = useElementScrollProgress(ref);
  return (
    <section id="journey" ref={ref} className="fit-screen relative bg-surface py-20 sm:py-28 lg:py-8">
      <div className="academy-container">
        <Reveal className="mx-auto max-w-3xl text-center">
          <SectionEyebrow>Learning Journey</SectionEyebrow>
          <h2 className="text-balance font-display text-4xl font-extrabold text-foreground sm:text-5xl lg:text-4xl">From joining to growing with confidence</h2>
        </Reveal>
        <div className="relative mx-auto mt-14 max-w-4xl lg:hidden">
          <div className="absolute left-6 top-0 h-full w-1 rounded-full bg-border sm:left-1/2 sm:-translate-x-1/2" />
          <div className="absolute left-6 top-0 w-1 rounded-full bg-primary sm:left-1/2 sm:-translate-x-1/2" style={{ height: `${progress}%` }} />
          <div className="space-y-8">
            {journey.map((entry, index) => (
              <Reveal key={`${entry.title}-${index}`} className={cn("relative grid gap-5 pl-16 sm:grid-cols-2 sm:pl-0", index % 2 === 1 && "sm:[&>div:first-child]:col-start-2")}>
                <div className="rounded-3xl border border-border bg-paper p-6 shadow-sm">
                  <span className="absolute left-[0.85rem] top-6 grid size-10 place-items-center rounded-full border-4 border-surface bg-primary text-sm font-extrabold text-primary-foreground sm:left-1/2 sm:-translate-x-1/2" style={{ animation: "pulse-line 2.4s ease-in-out infinite" }}>
                    {index + 1}
                  </span>
                  <h3 className="font-display text-2xl font-extrabold text-foreground">{entry.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">{entry.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        <div className="relative mt-10 hidden gap-3 lg:grid" style={{ gridTemplateColumns: `repeat(${Math.max(journey.length, 1)}, minmax(0, 1fr))` }}>
          <div className="absolute inset-x-[6%] top-5 h-0.5 rounded-full bg-border" />
          {journey.map((entry, index) => (
            <Reveal key={`${entry.title}-${index}`} delay={index * 60} className="relative text-center">
              <span className="relative z-10 mx-auto grid size-10 place-items-center rounded-full border-4 border-surface bg-primary text-sm font-extrabold text-primary-foreground" style={{ animation: "pulse-line 2.4s ease-in-out infinite" }}>
                {index + 1}
              </span>
              <div className="mt-4 h-[calc(100%-3.5rem)] rounded-2xl border border-border bg-paper p-4 shadow-sm">
                <h3 className="font-display text-lg font-extrabold text-foreground">{entry.title}</h3>
                <p className="mt-2 text-xs leading-5 text-muted-foreground">{entry.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function HorizontalScrollSection() {
  const ref = useRef<HTMLElement>(null);
  const progress = useElementScrollProgress(ref);
  const horizontalHighlights = ["Academic", "English", ...useSiteContent().courses.map((course) => course.title)];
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

function TeacherAvatar({ teacher, className, rounded = "rounded-full" }: { teacher: Teacher; className?: string; rounded?: string }) {
  const initials = teacher.name.split(/\s+/).filter(Boolean).slice(0, 2).map((word) => word.charAt(0)).join("").toUpperCase();
  const isPlaceholder = /^teacher name$/i.test(teacher.name.trim());
  return (
    <div className={cn("grid place-items-center overflow-hidden bg-[radial-gradient(circle_at_30%_20%,color-mix(in_oklab,var(--brand)_55%,var(--secondary)),var(--secondary))] text-secondary-foreground", rounded, className)}>
      {teacher.image ? (
        <img src={teacher.image} alt={teacher.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
      ) : isPlaceholder || !initials ? (
        <Users className="size-1/2 opacity-80" />
      ) : (
        <span className="font-display text-3xl font-extrabold">{initials}</span>
      )}
    </div>
  );
}

function TeachersSection() {
  const { teachers } = useSiteContent();
  const openEnroll = useEnroll();
  return (
    <section id="teachers" className="fit-screen relative overflow-hidden bg-surface py-20 sm:py-28 lg:py-8">
      <div className="pointer-events-none absolute -left-32 top-24 size-96 rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-10 size-96 rounded-full bg-secondary/10 blur-3xl" />
      <div className="academy-container relative">
        <Reveal className="mx-auto max-w-3xl text-center">
          <SectionEyebrow>Our Teachers</SectionEyebrow>
          <h2 className="text-balance font-display text-4xl font-extrabold text-foreground sm:text-5xl lg:text-4xl">Professional guidance for every learner</h2>
          <p className="mt-5 text-lg leading-8 text-muted-foreground lg:mt-2 lg:text-base lg:leading-7">Dedicated educators who combine clear teaching, personal attention, and real-world skills.</p>
        </Reveal>

        <div className="relative mt-10 space-y-4 overflow-hidden py-2 lg:mt-6 lg:space-y-3 lg:[mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
          {[0, 1].map((row) => {
            const items = teachers.filter((_, i) => i % 2 === row);
            return (
              <div key={row} className={cn("grid gap-3 sm:grid-cols-2 lg:mx-auto lg:flex lg:w-full lg:justify-center", row === 1 && "lg:translate-x-16")}>
                {items.map((teacher, index) => (
                  <Reveal key={`${teacher.name}-${index}`} delay={index * 80}>
                    <article className="group flex w-full items-center gap-5 rounded-full border border-border bg-paper/80 p-2 pr-6 shadow-sm backdrop-blur lg:pr-10 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl lg:min-w-[19rem]">
                      <TeacherAvatar teacher={teacher} className="size-24 shrink-0 ring-4 ring-paper lg:size-[5.5rem]" />
                      <div className="min-w-0">
                        <h3 className="truncate font-display text-xl font-extrabold text-foreground">{teacher.name}</h3>
                        <p className="mt-1 text-sm font-semibold text-muted-foreground">{teacher.subject}</p>
                        <p className="mt-0.5 flex items-center gap-1.5 text-xs font-bold text-primary"><Award className="size-3.5 shrink-0" /> {teacher.experience}</p>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            );
          })}
        </div>

        <div className="mt-4 lg:mt-5">
          <Reveal>
            <div className="relative flex h-full flex-col items-start justify-between gap-5 overflow-hidden rounded-3xl bg-primary p-7 text-primary-foreground shadow-xl red-glow sm:flex-row sm:items-center sm:p-9 lg:p-5">
              <div className="pointer-events-none absolute -right-10 -top-16 size-56 rounded-full bg-primary-foreground/10" />
              <div className="relative">
                <h3 className="font-display text-2xl font-extrabold sm:text-3xl">Learn with teachers who care</h3>
                <p className="mt-2 max-w-xl text-sm text-primary-foreground/85">Join The Times Academy and get the guidance, practice, and confidence to move forward.</p>
              </div>
              <Button type="button" variant="secondary" size="lg" className="relative shrink-0 rounded-full" onClick={() => openEnroll()}>
                Enroll Now <ArrowRight />
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  const { testimonials } = useSiteContent();
  const [index, setIndex] = useState(0);
  const active = testimonials[index % testimonials.length];

  useEffect(() => {
    const interval = window.setInterval(() => setIndex((value) => (value + 1) % testimonials.length), 4200);
    return () => window.clearInterval(interval);
  }, [testimonials.length]);

  if (!active) return null;

  return (
    <section id="testimonials" className="fit-screen bg-background py-20 sm:py-28 lg:py-8">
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
  const { cta } = useSiteContent();
  const openEnroll = useEnroll();
  return (
    <section className="relative overflow-hidden bg-secondary py-20 text-secondary-foreground sm:py-28">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,color-mix(in_oklab,var(--brand)_30%,transparent),transparent_30%),radial-gradient(circle_at_85%_75%,color-mix(in_oklab,var(--brand)_20%,transparent),transparent_30%)]" />
      <div className="academy-container relative text-center">
        <Reveal>
          <h2 className="text-balance font-display text-4xl font-extrabold sm:text-5xl">{cta.title}</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-secondary-foreground/75">{cta.text}</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <MagneticButton variant="academy" size="xl" onClick={() => openEnroll()}>
              Enroll Now
            </MagneticButton>
            <MagneticButton variant="academyOutline" size="xl" className="border-secondary-foreground/25 bg-secondary-foreground/10 text-secondary-foreground hover:bg-secondary-foreground/15 hover:text-secondary-foreground" onClick={() => scrollToSection("contact")}>
              Contact Us
            </MagneticButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const invalid = "border-destructive focus-visible:ring-destructive";

function EnquiryForm({ initialCourse = "", onDone }: { initialCourse?: string; onDone?: () => void }) {
  const { classes, courses, contact } = useSiteContent();
  const [form, setForm] = useState<ContactForm>({ name: "", phone: "", email: "", course: initialCourse, message: "" });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "saved" | "failed">("idle");
  const formRef = useRef<HTMLFormElement>(null);

  const updateField = (field: keyof ContactForm, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // Hidden honeypot: real users never fill it, bots do. Pretend success and drop it.
    if (new FormData(event.currentTarget).get("website")) return setStatus("saved");
    const result = contactSchema.safeParse(form);
    if (!result.success) {
      const nextErrors: FormErrors = {};
      result.error.issues.forEach((issue) => {
        const field = issue.path[0];
        if (typeof field === "string" && field in form) nextErrors[field as keyof ContactForm] = issue.message;
      });
      setErrors(nextErrors);
      requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>("[aria-invalid=true]")?.focus());
      return;
    }
    setErrors({});
    const { name, phone, email, course, message } = result.data;
    if (!supabase) {
      // No backend configured: hand the enquiry over via WhatsApp so it is never lost.
      window.open(whatsappUrl(contact.whatsappNumber, `Hello, I am ${name} (${phone}, ${email}). Interested in: ${course}. ${message}`), "_blank", "noopener");
      setStatus("saved");
      return;
    }
    setStatus("sending");
    const { error } = await supabase.from("enrollments").insert(result.data);
    if (error) console.error(error);
    setStatus(error ? "failed" : "saved");
  };

  if (status === "saved") {
    return (
      <div className="rounded-2xl bg-brand-muted p-6 text-center">
        <CheckCircle2 className="mx-auto mb-3 size-10 text-primary" />
        <p className="font-display text-xl font-extrabold text-foreground">Thank you!</p>
        <p className="mt-2 text-sm font-bold text-muted-foreground">We have received your details and will contact you soon.</p>
        {onDone && <Button type="button" variant="academy" className="mt-5" onClick={onDone}>Close</Button>}
      </div>
    );
  }

  const options = [...classes.map((item) => item.title), "English Language", ...courses.map((item) => item.title)];
  if (initialCourse && !options.includes(initialCourse)) options.push(initialCourse);

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField label="Name" error={errors.name}>
          <Input value={form.name} onChange={(event) => updateField("name", event.target.value)} placeholder="Your full name" autoComplete="name" maxLength={80} aria-invalid={!!errors.name} className={cn("h-12 rounded-2xl bg-surface px-4", errors.name && invalid)} />
        </FormField>
        <FormField label="Phone Number" error={errors.phone}>
          <Input type="tel" inputMode="tel" value={form.phone} onChange={(event) => updateField("phone", event.target.value.replace(/[^\d+\s-]/g, ""))} placeholder="03XX XXXXXXX" autoComplete="tel" maxLength={16} aria-invalid={!!errors.phone} className={cn("h-12 rounded-2xl bg-surface px-4", errors.phone && invalid)} />
        </FormField>
        <FormField label="Email" error={errors.email}>
          <Input type="email" inputMode="email" value={form.email} onChange={(event) => updateField("email", event.target.value)} placeholder="you@example.com" autoComplete="email" maxLength={120} aria-invalid={!!errors.email} className={cn("h-12 rounded-2xl bg-surface px-4", errors.email && invalid)} />
        </FormField>
        <FormField label="Select Class/Course" error={errors.course}>
          <select
            value={form.course}
            onChange={(event) => updateField("course", event.target.value)}
            aria-invalid={!!errors.course}
            className={cn("h-12 w-full rounded-2xl border border-input bg-surface px-4 text-sm font-medium text-foreground outline-none transition-colors focus:border-primary focus:ring-1 focus:ring-ring", errors.course && invalid)}
          >
            <option value="">Choose an option</option>
            {options.map((option) => <option key={option} value={option}>{option}</option>)}
          </select>
        </FormField>
        <FormField label="Message (optional)" error={errors.message} className="sm:col-span-2">
          <Textarea value={form.message} onChange={(event) => updateField("message", event.target.value)} placeholder="Tell us what you want to learn" maxLength={600} aria-invalid={!!errors.message} className={cn("min-h-28 rounded-2xl bg-surface px-4 py-3 lg:min-h-20", errors.message && invalid)} />
          <span className="mt-1 block text-right text-xs text-muted-foreground">{form.message.length}/600</span>
        </FormField>
      </div>
      {status === "failed" && (
        <p className="mt-5 rounded-2xl bg-destructive/10 px-4 py-3 text-sm font-bold text-destructive">
          Sorry, we could not send your details. Please try again or{" "}
          <a className="underline" href={whatsappUrl(contact.whatsappNumber)} target="_blank" rel="noreferrer">message us on WhatsApp</a>.
        </p>
      )}
      <MagneticButton type="submit" variant="academy" size="xl" className="mt-6 w-full sm:w-auto" disabled={status === "sending"}>
        {status === "sending" ? "Sending..." : "Submit"} <Send />
      </MagneticButton>
    </form>
  );
}

function ContactSection() {
  const { contact } = useSiteContent();
  return (
    <section id="contact" className="fit-screen bg-surface py-20 sm:py-28 lg:py-8">
      <div className="academy-container grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
        <Reveal>
          <SectionEyebrow>Contact</SectionEyebrow>
          <h2 className="text-balance font-display text-4xl font-extrabold text-foreground sm:text-5xl lg:text-4xl">Visit or message The Times Academy</h2>
          <div className="mt-8 space-y-4 lg:mt-5 lg:grid lg:grid-cols-2 lg:gap-3 lg:space-y-0">
            <ContactInfo icon={MapPin} label="Address" value={contact.address} className="lg:col-span-2" />
            <ContactInfo icon={Phone} label="Phone" value={contact.phoneNumber} href={`tel:${contact.phoneNumber}`} />
            <ContactInfo icon={MessageCircle} label="WhatsApp" value={contact.whatsappNumber} href={whatsappUrl(contact.whatsappNumber)} />
            <ContactInfo icon={Mail} label="Email" value={contact.email} href={`mailto:${contact.email}`} />
            <ContactInfo icon={BookOpen} label="Opening Hours" value={contact.openingHours} />
          </div>
          <iframe
            key={contact.address}
            title="The Times Academy location"
            src={`https://maps.google.com/maps?q=${encodeURIComponent(contact.address)}&z=16&output=embed`}
            loading="lazy"
            className="mt-6 h-64 w-full rounded-3xl border border-border shadow-sm lg:mt-3 lg:h-36"
          />
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.address)}`}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex items-center gap-2 text-sm font-extrabold text-primary hover:underline"
          >
            <MapPin className="size-4" /> Open in Google Maps
          </a>
        </Reveal>
        <Reveal delay={120}>
          <div className="rounded-[2rem] border border-border bg-paper p-6 shadow-2xl sm:p-8 lg:p-6">
            <EnquiryForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  const { contact, courses } = useSiteContent();
  const socials = [
    { Icon: Facebook, href: contact.facebook, label: "Facebook" },
    { Icon: Instagram, href: contact.instagram, label: "Instagram" },
    { Icon: Youtube, href: contact.youtube, label: "YouTube" },
    { Icon: MessageCircle, href: whatsappUrl(contact.whatsappNumber), label: "WhatsApp" },
  ].filter((item) => /^https?:\/\//.test(item.href));
  return (
    <footer className="bg-secondary py-12 text-secondary-foreground">
      <div className="academy-container grid gap-10 md:grid-cols-[1.2fr_0.8fr_0.8fr_0.8fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid size-14 place-items-center overflow-hidden rounded-2xl border border-secondary-foreground/10 bg-paper">
              <img src={logoAsset} alt="The Times Academy logo" loading="lazy" className="h-full w-full object-contain" />
            </span>
            <div>
              <h3 className="font-display text-xl font-extrabold">The Times Academy</h3>
              <p className="text-sm text-secondary-foreground/70">Education • Skills • Future</p>
            </div>
          </div>
          <p className="mt-6 text-sm text-secondary-foreground/60">© 2026 The Times Academy. All Rights Reserved.</p>
        </div>
        <FooterLinks title="Quick Links" links={[["Home", "#home"], ["About", "#about"], ["Classes", "#classes"], ["Courses", "#courses"], ["Teachers", "#teachers"], ["Contact", "#contact"]]} />
        <FooterLinks title="Courses" links={[["Classes 1–12", "#classes"], ["English Language", "#english"], ...courses.map((course): [string, string] => [course.title, "#courses"])]} />
        <div>
          <h4 className="font-display text-lg font-extrabold">Social</h4>
          <div className="mt-4 flex gap-3">
            {socials.map(({ Icon, href, label }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" className="grid size-11 place-items-center rounded-full border border-secondary-foreground/15 text-secondary-foreground/75 transition-colors hover:border-primary hover:text-primary" aria-label={label}>
                <Icon className="size-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

function ContactInfo({ icon: Icon, label, value, href, className }: { icon: LucideIcon; label: string; value: string; href?: string; className?: string }) {
  return (
    <div className={cn("flex gap-4 rounded-3xl border border-border bg-paper p-4 shadow-sm lg:gap-3 lg:p-3", className)}>
      <div className="grid size-11 shrink-0 place-items-center rounded-2xl bg-brand-muted text-primary">
        <Icon className="size-5" />
      </div>
      <div>
        <p className="text-sm font-extrabold text-foreground">{label}</p>
        {href ? <a href={href} className="mt-1 block text-sm text-muted-foreground hover:text-primary" {...(href.startsWith("http") && { target: "_blank", rel: "noreferrer" })}>{value}</a> : <p className="mt-1 text-sm text-muted-foreground">{value}</p>}
      </div>
    </div>
  );
}

function FormField({ label, error, className, children }: { label: string; error?: string | undefined; className?: string | undefined; children: ReactNode }) {
  return (
    <label className={cn("block", className)}>
      <span className="mb-2 block text-sm font-extrabold text-foreground">{label}</span>
      {children}
      {error && <span role="alert" className="mt-2 block text-xs font-bold text-destructive">{error}</span>}
    </label>
  );
}

function FooterLinks({ title, links }: { title: string; links: Array<[string, string]> }) {
  return (
    <div>
      <h4 className="font-display text-lg font-extrabold">{title}</h4>
      <div className="mt-4 space-y-3">
        {links.map(([label, href]) => (
          <button type="button" key={label} onClick={() => scrollToSection(href.slice(1))} className="block text-left text-sm text-secondary-foreground/65 transition-colors hover:text-primary">
            {label}
          </button>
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
    // Active = the last section whose top has passed 35% of the viewport. (An IntersectionObserver with a
    // thin band never fired for tall sections, which left the highlight stuck on "About".)
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.35;
      let current = ids[0] ?? "home";
      for (const id of ids) {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        if (top !== undefined && top <= line) current = id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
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
    if (!words.length) return;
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
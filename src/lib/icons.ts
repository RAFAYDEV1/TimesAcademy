import {
  Award, Bot, BriefcaseBusiness, Brush, Code2, Database, FileSpreadsheet, GraduationCap, Laptop,
  MonitorCog, Palette, Sparkles, Target, Users, BookOpen, Mic2, Languages, PenLine, Headphones, MessagesSquare,
  SpellCheck2, BookMarked, AudioLines, MessageCircle, type LucideIcon,
} from "lucide-react";

/** Icons the CMS can pick by name. */
export const iconMap: Record<string, LucideIcon> = {
  Award, Bot, BriefcaseBusiness, Brush, Code2, Database, FileSpreadsheet, GraduationCap, Laptop,
  MonitorCog, Palette, Sparkles, Target, Users, BookOpen, Mic2, Languages, PenLine, Headphones, MessagesSquare,
  SpellCheck2, BookMarked, AudioLines, MessageCircle,
};
export const iconNames = Object.keys(iconMap);

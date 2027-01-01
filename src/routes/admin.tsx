import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowUp, ExternalLink, Globe, GraduationCap, Inbox, Languages, KeyRound, Laptop, LogOut, Menu, MessageSquareQuote, Plus, RefreshCw, Save, Sparkles, Trash2, UserPlus, Users, X, type LucideIcon } from "lucide-react";
import { useCallback, useEffect, useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import { fetchContent, type SiteContent } from "@/lib/content";
import { iconNames } from "@/lib/icons";
import { signupClient, supabase } from "@/lib/supabase";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Admin | The Times Academy" }, { name: "robots", content: "noindex" }] }),
  component: Admin,
});

type AuthState = "loading" | "out" | "denied" | "in";

function Admin() {
  const [auth, setAuth] = useState<AuthState>("loading");

  useEffect(() => {
    if (!supabase) return;
    const db = supabase;
    // Fires INITIAL_SESSION on mount, then on every login/logout. Defer the DB call: awaiting inside this callback can deadlock auth.
    const { data } = db.auth.onAuthStateChange((_event, session) => {
      setTimeout(async () => {
        if (!session) return setAuth("out");
        const { data: isAdmin } = await db.rpc("is_admin");
        setAuth(isAdmin ? "in" : "denied");
      }, 0);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  if (!supabase) {
    return (
      <Shell>
        <Card>
          <h1 className="font-display text-2xl font-extrabold">CMS setup needed</h1>
          <p className="mt-3 text-sm text-muted-foreground">
            Add <b>VITE_SUPABASE_URL</b> and <b>VITE_SUPABASE_PUBLISHABLE_KEY</b> to a <code>.env</code> file, run <code>supabase/schema.sql</code> in your Supabase SQL editor, then restart the dev server.
          </p>
        </Card>
      </Shell>
    );
  }
  if (auth === "loading") return <Shell><p className="text-center text-muted-foreground">Loading…</p></Shell>;
  if (auth === "out") return <Shell><Login /></Shell>;
  if (auth === "denied") {
    return (
      <Shell>
        <Card>
          <h1 className="font-display text-2xl font-extrabold">Not an admin</h1>
          <p className="mt-3 text-sm text-muted-foreground">This account is not in the admins table. Add it in Supabase (see the last line of schema.sql).</p>
          <Button variant="academyOutline" className="mt-5" onClick={() => supabase?.auth.signOut()}>Sign out</Button>
        </Card>
      </Shell>
    );
  }
  return <Dashboard />;
}

function Shell({ children }: { children: React.ReactNode }) {
  return <main className="grid min-h-screen place-items-center bg-[radial-gradient(circle_at_20%_10%,color-mix(in_oklab,var(--brand)_16%,transparent),transparent_40%),var(--surface)] p-4">{children}</main>;
}

function Card({ children }: { children: React.ReactNode }) {
  return <div className="w-full max-w-md rounded-3xl border border-border bg-paper p-8 shadow-xl">{children}</div>;
}

function Login() {
  const [mode, setMode] = useState<"password" | "code">("password");
  const [step, setStep] = useState<"email" | "token">("email");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [token, setToken] = useState("");
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [busy, setBusy] = useState(false);

  const run = async (task: () => Promise<{ message: string } | null>, done?: () => void) => {
    setBusy(true);
    setError("");
    const failure = await task();
    setBusy(false);
    if (failure) setError(failure.message);
    else done?.();
  };
  const sendCode = () => run(
    async () => (await supabase!.auth.signInWithOtp({ email: email.trim(), options: { shouldCreateUser: false, emailRedirectTo: `${window.location.origin}/admin` } })).error,
    () => { setStep("token"); setInfo(`We emailed ${email.trim()}. Enter the 6-digit code, or just click the sign-in link in that email.`); },
  );
  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (mode === "password") return void run(async () => (await supabase!.auth.signInWithPassword({ email, password })).error);
    if (step === "email") return void sendCode();
    void run(async () => (await supabase!.auth.verifyOtp({ email: email.trim(), token: token.trim(), type: "email" })).error);
  };

  return (
    <Card>
      <div className="mb-2 grid size-12 place-items-center rounded-2xl bg-primary text-primary-foreground shadow-lg"><GraduationCap className="size-6" /></div>
      <h1 className="font-display text-2xl font-extrabold">Welcome back</h1>
      <p className="mt-1 text-sm text-muted-foreground">Sign in to manage The Times Academy website.</p>
      <form onSubmit={onSubmit} className="mt-6 space-y-4">
        <Input type="email" required autoComplete="username" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} disabled={mode === "code" && step === "token"} className="h-12 rounded-2xl" />
        {mode === "password" && <Input type="password" required autoComplete="current-password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className="h-12 rounded-2xl" />}
        {mode === "code" && step === "token" && (
          <>
            <Input inputMode="numeric" autoComplete="one-time-code" required pattern="\d{6,8}" maxLength={8} placeholder="Enter the code from your email" value={token} onChange={(e) => setToken(e.target.value.replace(/\D/g, ""))} className={cn("h-12 rounded-2xl text-center font-extrabold", token ? "text-lg tracking-[0.4em]" : "text-sm")} />
            {info && <p className="text-sm text-muted-foreground">{info}</p>}
          </>
        )}
        {error && <p className="text-sm font-bold text-destructive">{error}</p>}
        <Button type="submit" variant="academy" size="lg" className="w-full" disabled={busy}>
          {busy ? "Please wait…" : mode === "password" ? "Sign in" : step === "email" ? "Email me a code" : "Verify & sign in"}
        </Button>
      </form>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-sm font-bold text-primary">
        <button type="button" onClick={() => { setMode(mode === "password" ? "code" : "password"); setStep("email"); setToken(""); setError(""); setInfo(""); }}>
          {mode === "password" ? "Sign in with an email code" : "Use password instead"}
        </button>
        {mode === "code" && step === "token" && <button type="button" disabled={busy} onClick={() => void sendCode()}>Resend code</button>}
      </div>
    </Card>
  );
}

type Field = { key: string; label: string; type?: "text" | "textarea" | "number" | "bool" | "image" | "icon" | "lines"; wide?: boolean };

const sections = {
  hero: { title: "Hero (top of home page)", list: false, fields: [
    { key: "badge", label: "Badge text" }, { key: "titleA", label: "Headline, first part" }, { key: "titleB", label: "Headline, red part" },
    { key: "tagline", label: "Tagline", type: "textarea", wide: true }, { key: "typedWords", label: "Typing animation words (one per line)", type: "lines", wide: true },
  ] },
  about: { title: "About section", list: false, fields: [
    { key: "title", label: "Heading", wide: true }, { key: "text", label: "Paragraph", type: "textarea", wide: true },
    { key: "points", label: "Highlights (one per line)", type: "lines", wide: true },
  ] },
  english: { title: "English course intro", list: false, fields: [
    { key: "title", label: "Heading", wide: true }, { key: "text", label: "Paragraph", type: "textarea", wide: true },
  ] },
  cta: { title: "Call-to-action banner", list: false, fields: [
    { key: "title", label: "Heading", wide: true }, { key: "text", label: "Paragraph", type: "textarea", wide: true },
  ] },
  seo: { title: "Search & share (page title and description)", list: false, fields: [
    { key: "title", label: "Page title", wide: true }, { key: "description", label: "Description", type: "textarea", wide: true },
  ] },
  contact: { title: "Contact details & social links", list: false, fields: [
    { key: "address", label: "Address (also drives the map)", type: "textarea", wide: true }, { key: "phoneNumber", label: "Phone" }, { key: "whatsappNumber", label: "WhatsApp (03xx format)" },
    { key: "email", label: "Email" }, { key: "openingHours", label: "Opening hours" }, { key: "facebook", label: "Facebook URL" }, { key: "instagram", label: "Instagram URL" }, { key: "youtube", label: "YouTube URL" },
  ] },
  stats: { title: "Counters", list: true, blank: { value: 0, suffix: "+", label: "New stat", icon: "Award" }, fields: [
    { key: "label", label: "Label" }, { key: "value", label: "Number", type: "number" }, { key: "suffix", label: "Suffix (e.g. +)" },
    { key: "textValue", label: "Text instead of number (optional)" }, { key: "icon", label: "Icon", type: "icon" },
  ] },
  classes: { title: "Classes", list: true, blank: { title: "Class", description: "", focus: "", isBoard: false }, fields: [
    { key: "title", label: "Title" }, { key: "focus", label: "Focus subjects" }, { key: "description", label: "Description", type: "textarea", wide: true }, { key: "isBoard", label: "Board class (shows “Board Prep”)", type: "bool" },
  ] },
  courses: { title: "Professional courses", list: true, blank: { title: "New course", subtitle: "", description: "", level: "", icon: "Laptop" }, fields: [
    { key: "title", label: "Title" }, { key: "subtitle", label: "Subtitle" }, { key: "level", label: "Level tag" }, { key: "icon", label: "Icon", type: "icon" }, { key: "description", label: "Description", type: "textarea", wide: true },
  ] },
  englishFeatures: { title: "English course topics", list: true, blank: { title: "New topic", description: "", icon: "BookOpen" }, fields: [
    { key: "title", label: "Title" }, { key: "icon", label: "Icon", type: "icon" }, { key: "description", label: "Description", type: "textarea", wide: true },
  ] },
  whyChoose: { title: "Why choose us (cards)", list: true, blank: { title: "New reason", icon: "Award" }, fields: [
    { key: "title", label: "Title" }, { key: "icon", label: "Icon", type: "icon" },
  ] },
  journey: { title: "Learning journey (steps)", list: true, blank: { title: "New step", text: "" }, fields: [
    { key: "title", label: "Step name" }, { key: "text", label: "Description", type: "textarea", wide: true },
  ] },
  teachers: { title: "Teachers", list: true, blank: { name: "Teacher Name", subject: "", experience: "", description: "" }, fields: [
    { key: "name", label: "Name" }, { key: "subject", label: "Subject / role" }, { key: "experience", label: "Experience" }, { key: "image", label: "Photo", type: "image" }, { key: "description", label: "Description", type: "textarea", wide: true },
  ] },
  testimonials: { title: "Testimonials", list: true, blank: { name: "Student Name", course: "", text: "" }, fields: [
    { key: "name", label: "Name" }, { key: "course", label: "Class / course" }, { key: "text", label: "Quote", type: "textarea", wide: true },
  ] },
} satisfies Record<keyof SiteContent, { title: string; list: boolean; blank?: Item; fields: Field[] }>;

type Item = Record<string, unknown>;

const tabs: Array<[string, string, LucideIcon]> = [
  ["queries", "Queries", Inbox], ["site", "Site info", Globe], ["classes", "Classes", GraduationCap], ["courses", "Courses", Laptop],
  ["english", "English", Languages], ["why", "Why us & journey", Sparkles], ["teachers", "Teachers", Users], ["testimonials", "Testimonials", MessageSquareQuote], ["team", "Admin users", UserPlus],
];
const tabPanels: Array<[string, Array<keyof SiteContent>]> = [
  ["site", ["hero", "about", "cta", "contact", "stats", "seo"]], ["classes", ["classes"]], ["courses", ["courses"]],
  ["english", ["english", "englishFeatures"]], ["why", ["whyChoose", "journey"]], ["teachers", ["teachers"]], ["testimonials", ["testimonials"]],
];

function Dashboard() {
  const [tab, setTab] = useState("queries");
  const [open, setOpen] = useState(false);
  const [pwOpen, setPwOpen] = useState(false);
  const current = tabs.find(([value]) => value === tab)!;
  const choose = (value: string) => { setTab(value); setOpen(false); window.scrollTo({ top: 0 }); };
  const ghost = "justify-start text-secondary-foreground hover:bg-secondary-foreground/10 hover:text-secondary-foreground";
  return (
    <div className="min-h-screen bg-surface lg:grid lg:grid-cols-[16rem_1fr]">
      {/* Phone/tablet top bar with the menu button; the sidebar below slides over the page. */}
      <header className="sticky top-0 z-30 flex items-center gap-3 border-b border-border bg-paper/95 px-4 py-3 backdrop-blur lg:hidden">
        <Button variant="academyOutline" size="icon" aria-label="Open menu" onClick={() => setOpen(true)}><Menu /></Button>
        <h1 className="mr-auto font-display text-lg font-extrabold">{current[1]}</h1>
        <div className="grid size-9 place-items-center rounded-xl bg-primary text-primary-foreground"><GraduationCap className="size-5" /></div>
      </header>
      {open && <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={() => setOpen(false)} aria-hidden="true" />}
      <aside className={cn("fixed inset-y-0 left-0 z-50 flex w-72 max-w-[85vw] flex-col bg-secondary text-secondary-foreground transition-transform duration-300 lg:sticky lg:top-0 lg:z-auto lg:h-screen lg:w-auto lg:max-w-none lg:translate-x-0 ", open ? "translate-x-0 shadow-2xl lg:shadow-none" : "-translate-x-full")}>
        <div className="flex items-center justify-between gap-3 p-5 lg:p-6">
          <div className="flex items-center gap-3">
            <div className="grid size-10 place-items-center rounded-xl bg-primary text-primary-foreground"><GraduationCap className="size-5" /></div>
            <div><p className="font-display text-base font-extrabold leading-tight">Times Academy</p><p className="text-xs text-secondary-foreground/60">Content manager</p></div>
          </div>
          <Button variant="ghost" size="icon" aria-label="Close menu" className={cn(ghost, "lg:hidden")} onClick={() => setOpen(false)}><X /></Button>
        </div>
        <nav className="flex flex-1 flex-col gap-1 overflow-y-auto px-3">
          {tabs.map(([value, label, Icon]) => (
            <button key={value} type="button" onClick={() => choose(value)} className={cn("flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold transition-colors", tab === value ? "bg-primary text-primary-foreground shadow-lg" : "text-secondary-foreground/75 hover:bg-secondary-foreground/10 hover:text-secondary-foreground")}>
              <Icon className="size-4" /> {label}
            </button>
          ))}
        </nav>
        <div className="flex flex-col gap-1 border-t border-secondary-foreground/10 p-3">
          <Button asChild variant="ghost" size="sm" className={ghost}><Link to="/"><ExternalLink /> View site</Link></Button>
          <Button variant="ghost" size="sm" className={ghost} onClick={() => { setOpen(false); setPwOpen(true); }}><KeyRound /> Change password</Button>
          <Button variant="ghost" size="sm" className={ghost} onClick={() => supabase?.auth.signOut()}><LogOut /> Sign out</Button>
        </div>
      </aside>
      <ChangePassword open={pwOpen} onOpenChange={setPwOpen} />
      <main className="min-w-0 p-4 sm:p-8">
        <h1 className="mb-6 hidden font-display text-3xl font-extrabold lg:block">{current[1]}</h1>
        {tab === "queries" && <Queries />}
        {tab === "team" && <Team />}
        {/* Kept mounted (just hidden) so unsaved edits survive switching tabs. */}
        {tabPanels.map(([value, names]) => (
          <div key={value} className={cn("space-y-6", tab !== value && "hidden")}>
            {names.map((name) => <Editor key={name} name={name} />)}
          </div>
        ))}
      </main>
    </div>
  );
}

function ChangePassword({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  const close = (next: boolean) => {
    onOpenChange(next);
    if (!next) { setOldPassword(""); setNewPassword(""); setConfirm(""); setError(""); setDone(false); }
  };
  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setError("");
    if (newPassword.length < 8) return setError("New password must be at least 8 characters.");
    if (newPassword !== confirm) return setError("New passwords do not match.");
    if (newPassword === oldPassword) return setError("New password must be different from the old one.");
    setBusy(true);
    const { data: { user } } = await supabase!.auth.getUser();
    // Verify the old password on a separate client so the current session is untouched.
    const { error: wrong } = await signupClient!.auth.signInWithPassword({ email: user?.email ?? "", password: oldPassword });
    if (wrong) { setBusy(false); return setError("Old password is incorrect."); }
    const { error: failure } = await supabase!.auth.updateUser({ password: newPassword });
    setBusy(false);
    if (failure) return setError(failure.message);
    setDone(true);
  };

  return (
    <Dialog open={open} onOpenChange={close}>
      <DialogContent className="rounded-3xl sm:max-w-md">
        {done ? (
          <div className="py-4 text-center">
            <div className="mx-auto mb-4 grid size-14 place-items-center rounded-full bg-emerald-100 text-emerald-600"><KeyRound className="size-7" /></div>
            <DialogTitle className="font-display text-2xl font-extrabold">Password updated</DialogTitle>
            <DialogDescription className="mt-2">Your password has been changed. Use it the next time you sign in.</DialogDescription>
            <Button variant="academy" className="mt-6 w-full" onClick={() => close(false)}>Done</Button>
          </div>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle className="font-display text-2xl font-extrabold">Change password</DialogTitle>
              <DialogDescription>Enter your current password first, then choose a new one.</DialogDescription>
            </DialogHeader>
            <form onSubmit={submit} className="space-y-3">
              <Input type="password" required autoComplete="current-password" placeholder="Old password" value={oldPassword} onChange={(e) => setOldPassword(e.target.value)} className="rounded-xl" />
              <Input type="password" required minLength={8} autoComplete="new-password" placeholder="New password (min 8)" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} className="rounded-xl" />
              <Input type="password" required autoComplete="new-password" placeholder="Confirm new password" value={confirm} onChange={(e) => setConfirm(e.target.value)} className="rounded-xl" />
              {error && <p className="text-sm font-bold text-destructive">{error}</p>}
              <Button type="submit" variant="academy" className="w-full" disabled={busy}>{busy ? "Updating…" : "Update password"}</Button>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

type Admin = { user_id: string; email: string };

function Team() {
  const [admins, setAdmins] = useState<Admin[] | null>(null);
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);

  const load = useCallback(async () => {
    const { data, error } = await supabase!.rpc("list_admins");
    if (error) setMessage({ ok: false, text: `${error.message} (run supabase/admin-team.sql in Supabase first)` });
    else setAdmins(data as Admin[]);
  }, []);
  useEffect(() => { void load(); }, [load]);

  const add = async (event: FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setMessage(null);
    const address = email.trim().toLowerCase();
    // Sends a one-time code to the new admin (creating their account if needed) on a separate client, so this admin stays signed in.
    const { error: otpError } = await signupClient!.auth.signInWithOtp({ email: address, options: { shouldCreateUser: true, emailRedirectTo: `${window.location.origin}/admin` } });
    if (otpError) { setBusy(false); return setMessage({ ok: false, text: otpError.message }); }
    const { error } = await supabase!.rpc("add_admin", { p_email: address });
    setBusy(false);
    if (error) return setMessage({ ok: false, text: error.message });
    setEmail("");
    setMessage({ ok: true, text: `Admin added. A verification email was sent to ${address}. They click the link in it (or enter the code on the login page if your template shows one).` });
    void load();
  };
  const remove = async (admin: Admin) => {
    if (!window.confirm(`Remove admin access for ${admin.email}?`)) return;
    const { error } = await supabase!.rpc("remove_admin", { p_user_id: admin.user_id });
    if (error) setMessage({ ok: false, text: error.message });
    else setAdmins((current) => current?.filter((row) => row.user_id !== admin.user_id) ?? null);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_24rem]">
      <section className="rounded-3xl border border-border bg-paper p-4 shadow-sm sm:p-6">
        <h2 className="mb-4 font-display text-xl font-extrabold">People with CMS access {admins && <span className="text-muted-foreground">({admins.length})</span>}</h2>
        {admins === null ? <p className="text-muted-foreground">Loading…</p> : (
          <ul className="divide-y divide-border">
            {admins.map((admin) => (
              <li key={admin.user_id} className="flex items-center gap-3 py-3">
                <span className="grid size-9 place-items-center rounded-full bg-primary/10 text-sm font-extrabold uppercase text-primary">{admin.email.charAt(0)}</span>
                <span className="mr-auto truncate font-bold">{admin.email}</span>
                <Button variant="ghost" size="icon" aria-label={`Remove ${admin.email}`} onClick={() => void remove(admin)}><Trash2 className="text-destructive" /></Button>
              </li>
            ))}
          </ul>
        )}
      </section>
      <form onSubmit={add} className="space-y-3 self-start rounded-3xl border border-border bg-paper p-4 shadow-sm sm:p-6">
        <h2 className="font-display text-xl font-extrabold">Add an admin</h2>
        <Input type="email" required placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="rounded-xl bg-surface" />
        <p className="text-xs text-muted-foreground">We email them a verification link (and a code, if your email template includes one) that signs them in.</p>
        {message && <p className={cn("rounded-xl px-4 py-2 text-sm font-bold", message.ok ? "bg-emerald-50 text-emerald-700" : "bg-destructive/10 text-destructive")}>{message.text}</p>}
        <Button type="submit" variant="academy" className="w-full" disabled={busy}><UserPlus /> {busy ? "Sending code…" : "Add admin & send code"}</Button>
      </form>
    </div>
  );
}

type Enquiry = { id: string; name: string; phone: string; email: string; course: string; message: string; status: string; created_at: string };
const statuses = ["new", "contacted", "enrolled", "closed"];
const statusStyle: Record<string, string> = {
  new: "border-primary/30 bg-primary/10 text-primary",
  contacted: "border-amber-300 bg-amber-50 text-amber-700",
  enrolled: "border-emerald-300 bg-emerald-50 text-emerald-700",
  closed: "border-border bg-muted text-muted-foreground",
};

function Queries() {
  const [rows, setRows] = useState<Enquiry[] | null>(null);
  const [filter, setFilter] = useState("all");
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    const { data, error: failure } = await supabase!.from("enrollments").select("*").order("created_at", { ascending: false });
    if (failure) setError(failure.message);
    else setRows(data as Enquiry[]);
  }, []);
  useEffect(() => { void load(); }, [load]);

  const setStatus = async (id: string, status: string) => {
    const { error: failure } = await supabase!.from("enrollments").update({ status }).eq("id", id);
    if (failure) setError(failure.message);
    else setRows((current) => current?.map((row) => (row.id === id ? { ...row, status } : row)) ?? null);
  };
  const remove = async (id: string) => {
    if (!window.confirm("Delete this enquiry permanently?")) return;
    const { error: failure } = await supabase!.from("enrollments").delete().eq("id", id);
    if (failure) setError(failure.message);
    else setRows((current) => current?.filter((row) => row.id !== id) ?? null);
  };

  const shown = rows?.filter((row) => filter === "all" || row.status === filter) ?? [];
  return (
    <div className="space-y-5">
    {rows && (
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {statuses.map((status) => (
          <button key={status} type="button" onClick={() => setFilter(filter === status ? "all" : status)} className={cn("rounded-2xl border bg-paper p-4 text-left shadow-sm transition-all hover:-translate-y-0.5", filter === status ? "border-primary ring-2 ring-primary/30" : "border-border")}>
            <p className="text-xs font-extrabold uppercase text-muted-foreground">{status}</p>
            <p className="mt-1 font-display text-3xl font-extrabold">{rows.filter((row) => row.status === status).length}</p>
          </button>
        ))}
      </div>
    )}
    <div className="rounded-3xl border border-border bg-paper p-4 shadow-sm sm:p-6">
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <h2 className="mr-auto font-display text-xl font-extrabold">Enrollment queries {rows && <span className="text-muted-foreground">({shown.length})</span>}</h2>
        <select value={filter} onChange={(e) => setFilter(e.target.value)} className="h-10 rounded-xl border border-input bg-surface px-3 text-sm font-bold">
          <option value="all">All</option>
          {statuses.map((status) => <option key={status} value={status}>{status}</option>)}
        </select>
        <Button variant="academyOutline" size="sm" onClick={() => void load()}><RefreshCw /> Refresh</Button>
      </div>
      {error && <p className="mb-3 text-sm font-bold text-destructive">{error}</p>}
      {rows === null ? <p className="text-muted-foreground">Loading…</p> : shown.length === 0 ? <p className="text-muted-foreground">No queries yet.</p> : (
        <>
        <ul className="space-y-3 md:hidden">
          {shown.map((row) => (
            <li key={row.id} className="rounded-2xl border border-border bg-surface p-4">
              <div className="flex items-start gap-2">
                <div className="mr-auto min-w-0">
                  <p className="truncate font-bold">{row.name}</p>
                  <p className="text-xs text-muted-foreground">{new Date(row.created_at).toLocaleString()}</p>
                </div>
                <Button variant="ghost" size="icon" aria-label="Delete" onClick={() => void remove(row.id)}><Trash2 className="text-destructive" /></Button>
              </div>
              <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                <a className="font-bold text-primary" href={`tel:${row.phone}`}>{row.phone}</a>
                <a className="min-w-0 truncate text-muted-foreground" href={`mailto:${row.email}`}>{row.email}</a>
              </div>
              <p className="mt-2 text-sm font-bold">{row.course}</p>
              {row.message && <p className="mt-1 whitespace-pre-wrap text-sm text-muted-foreground">{row.message}</p>}
              <select value={row.status} onChange={(e) => void setStatus(row.id, e.target.value)} className={cn("mt-3 h-9 rounded-full border px-3 text-xs font-extrabold uppercase", statusStyle[row.status] ?? statusStyle["closed"])}>
                {statuses.map((status) => <option key={status} value={status}>{status}</option>)}
              </select>
            </li>
          ))}
        </ul>
        <div className="hidden overflow-x-auto md:block">
          <Table>
            <TableHeader>
              <TableRow><TableHead>Date</TableHead><TableHead>Name</TableHead><TableHead>Contact</TableHead><TableHead>Class / course</TableHead><TableHead>Message</TableHead><TableHead>Status</TableHead><TableHead /></TableRow>
            </TableHeader>
            <TableBody>
              {shown.map((row) => (
                <TableRow key={row.id}>
                  <TableCell className="whitespace-nowrap text-xs">{new Date(row.created_at).toLocaleString()}</TableCell>
                  <TableCell className="font-bold">{row.name}</TableCell>
                  <TableCell className="text-sm">
                    <a className="block text-primary" href={`tel:${row.phone}`}>{row.phone}</a>
                    <a className="block text-muted-foreground" href={`mailto:${row.email}`}>{row.email}</a>
                  </TableCell>
                  <TableCell>{row.course}</TableCell>
                  <TableCell className="max-w-xs whitespace-pre-wrap text-sm text-muted-foreground">{row.message}</TableCell>
                  <TableCell>
                    <select value={row.status} onChange={(e) => void setStatus(row.id, e.target.value)} className={cn("h-9 rounded-full border px-3 text-xs font-extrabold uppercase", statusStyle[row.status] ?? statusStyle["closed"])}>
                      {statuses.map((status) => <option key={status} value={status}>{status}</option>)}
                    </select>
                  </TableCell>
                  <TableCell><Button variant="ghost" size="icon" aria-label="Delete" onClick={() => void remove(row.id)}><Trash2 className="text-destructive" /></Button></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        </>
      )}
    </div>
    </div>
  );
}

function Editor({ name }: { name: keyof SiteContent }) {
  const { title, list, ...rest } = sections[name];
  const fields: Field[] = rest.fields;
  const blank = "blank" in rest ? (rest.blank as Item) : undefined;
  const [data, setData] = useState<Item[] | null>(null);
  const [message, setMessage] = useState("");
  const [loadError, setLoadError] = useState("");
  const [saved, setSaved] = useState("");

  useEffect(() => {
    // strict: a failed read must not show defaults, or the next Save would overwrite real content with them.
    fetchContent(true)
      .then((content) => {
        const value = content[name] as unknown as Item | Item[];
        const loaded = structuredClone(Array.isArray(value) ? value : [value]);
        setData(loaded);
        setSaved(JSON.stringify(loaded));
      })
      .catch((error: Error) => setLoadError(error.message));
  }, [name]);

  if (loadError) return <p className="rounded-2xl bg-destructive/10 p-4 text-sm font-bold text-destructive">Could not load “{title}”: {loadError}. Reload the page before editing.</p>;
  if (data === null) return <p className="text-muted-foreground">Loading…</p>;

  const dirty = JSON.stringify(data) !== saved;
  const edit = (index: number, key: string, value: unknown) => setData(data.map((item, i) => (i === index ? { ...item, [key]: value } : item)));
  const move = (index: number, by: number) => {
    const next = [...data];
    const [item] = next.splice(index, 1);
    next.splice(index + by, 0, item!);
    setData(next);
  };

  const save = async () => {
    const clean = data.map((item) => {
      const copy = { ...item };
      for (const field of fields) if (field.type === "lines") copy[field.key] = (copy[field.key] as string[]).map((line) => line.trim()).filter(Boolean);
      return copy;
    });
    const { error } = await supabase!.from("site_content").upsert({ key: name, value: list ? clean : clean[0], updated_at: new Date().toISOString() });
    if (!error) setSaved(JSON.stringify(data));
    setMessage(error ? `Error: ${error.message}` : "Saved. The live site shows it on its next load.");
  };

  return (
    <section className="rounded-3xl border border-border bg-paper p-4 shadow-sm sm:p-6">
      <div className="sticky top-0 z-10 -mx-4 -mt-4 mb-4 flex flex-wrap items-center gap-3 rounded-t-3xl border-b border-border bg-paper/90 px-4 py-3 backdrop-blur sm:-mx-6 sm:-mt-6 sm:px-6">
        <h2 className="font-display text-xl font-extrabold">{title}</h2>
        {dirty && <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-extrabold text-amber-700">Unsaved changes</span>}
        <span className="mr-auto" />
        {list && <Button variant="academyOutline" size="sm" onClick={() => setData([...data, { ...blank }])}><Plus /> Add</Button>}
        <Button variant="academy" size="sm" disabled={!dirty} onClick={() => void save()}><Save /> Save changes</Button>
      </div>
      {message && <p className={cn("mb-3 rounded-xl px-4 py-2 text-sm font-bold", message.startsWith("Error") ? "bg-destructive/10 text-destructive" : "bg-emerald-50 text-emerald-700")}>{message}</p>}
      <div className="space-y-3">
        {data.map((item, index) => (
          <details key={index} open={!list} className="rounded-2xl border border-border bg-surface p-4">
            {list && (
              <summary className="flex cursor-pointer items-center gap-2 font-bold">
                <span className="grid size-7 place-items-center rounded-full bg-primary/10 text-xs font-extrabold text-primary">{index + 1}</span>
                <span className="mr-auto truncate">{String(item[fields[0]!.key] ?? "") || `Item ${index + 1}`}</span>
                <span onClick={(e) => e.preventDefault()} className="flex gap-1">
                  <Button type="button" variant="ghost" size="icon" aria-label="Move up" disabled={index === 0} onClick={() => move(index, -1)}><ArrowUp /></Button>
                  <Button type="button" variant="ghost" size="icon" aria-label="Move down" disabled={index === data.length - 1} onClick={() => move(index, 1)}><ArrowDown /></Button>
                  <Button type="button" variant="ghost" size="icon" aria-label="Delete item" onClick={() => window.confirm("Remove this item?") && setData(data.filter((_, i) => i !== index))}><Trash2 className="text-destructive" /></Button>
                </span>
              </summary>
            )}
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {fields.map((field) => (
                <label key={field.key} className={field.wide ? "block sm:col-span-2" : "block"}>
                  <span className="mb-1 block text-sm font-bold">{field.label}</span>
                  <FieldInput field={field} value={item[field.key]} onChange={(value) => edit(index, field.key, value)} />
                </label>
              ))}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}

function FieldInput({ field, value, onChange }: { field: Field; value: unknown; onChange: (value: unknown) => void }) {
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");

  switch (field.type) {
    case "textarea":
      return <Textarea value={String(value ?? "")} onChange={(e) => onChange(e.target.value)} className="min-h-24 rounded-xl bg-paper" />;
    case "lines":
      return <Textarea value={((value as string[]) ?? []).join("\n")} onChange={(e) => onChange(e.target.value.split("\n"))} className="min-h-24 rounded-xl bg-paper" />;
    case "number":
      return <Input type="number" value={Number(value ?? 0)} onChange={(e) => onChange(Number(e.target.value))} className="rounded-xl bg-paper" />;
    case "bool":
      return <input type="checkbox" checked={Boolean(value)} onChange={(e) => onChange(e.target.checked)} className="size-5 accent-[var(--brand)]" />;
    case "icon":
      return (
        <select value={String(value ?? "")} onChange={(e) => onChange(e.target.value)} className="h-10 w-full rounded-xl border border-input bg-paper px-3 text-sm">
          {iconNames.map((icon) => <option key={icon} value={icon}>{icon}</option>)}
        </select>
      );
    case "image": {
      const upload = async (file: File | undefined) => {
        if (!file) return;
        if (!file.type.startsWith("image/") || file.size > 5 * 1024 * 1024) return setUploadError("Choose an image under 5 MB.");
        setUploading(true);
        setUploadError("");
        const path = `${Date.now()}-${file.name.replace(/[^\w.-]/g, "_")}`;
        const { error } = await supabase!.storage.from("media").upload(path, file);
        if (error) setUploadError(error.message);
        else onChange(supabase!.storage.from("media").getPublicUrl(path).data.publicUrl);
        setUploading(false);
      };
      return (
        <div className="flex items-center gap-3">
          {value ? <img src={String(value)} alt="" className="size-16 rounded-xl object-cover" /> : <div className="grid size-16 place-items-center rounded-xl bg-muted text-xs text-muted-foreground">No photo</div>}
          <div className="space-y-1">
            <input type="file" accept="image/*" disabled={uploading} onChange={(e) => void upload(e.target.files?.[0])} className="text-sm" />
            {value ? <button type="button" className="block text-xs font-bold text-destructive" onClick={() => onChange("")}>Remove photo</button> : null}
            {uploading && <p className="text-xs text-muted-foreground">Uploading…</p>}
            {uploadError && <p className="text-xs font-bold text-destructive">{uploadError}</p>}
          </div>
        </div>
      );
    }
    default:
      return <Input value={String(value ?? "")} onChange={(e) => onChange(e.target.value)} className="rounded-xl bg-paper" />;
  }
}

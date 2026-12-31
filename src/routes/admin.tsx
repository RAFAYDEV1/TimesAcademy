import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowUp, ExternalLink, LogOut, Plus, RefreshCw, Trash2 } from "lucide-react";
import { useCallback, useEffect, useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { fetchContent, type SiteContent } from "@/lib/content";
import { iconNames } from "@/lib/icons";
import { supabase } from "@/lib/supabase";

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
  return <main className="grid min-h-screen place-items-center bg-surface p-4">{children}</main>;
}

function Card({ children }: { children: React.ReactNode }) {
  return <div className="w-full max-w-md rounded-3xl border border-border bg-paper p-8 shadow-xl">{children}</div>;
}

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setError("");
    const { error: failure } = await supabase!.auth.signInWithPassword({ email, password });
    if (failure) setError(failure.message);
    setBusy(false);
  };

  return (
    <Card>
      <h1 className="font-display text-2xl font-extrabold">Admin login</h1>
      <p className="mt-1 text-sm text-muted-foreground">The Times Academy CMS</p>
      <form onSubmit={onSubmit} className="mt-6 space-y-4">
        <Input type="email" required autoComplete="username" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="h-12 rounded-2xl" />
        <Input type="password" required autoComplete="current-password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className="h-12 rounded-2xl" />
        {error && <p className="text-sm font-bold text-destructive">{error}</p>}
        <Button type="submit" variant="academy" size="lg" className="w-full" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</Button>
      </form>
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

const tabs: Array<[string, string]> = [
  ["queries", "Queries"], ["site", "Site info"], ["classes", "Classes"], ["courses", "Courses"],
  ["english", "English"], ["why", "Why us & journey"], ["teachers", "Teachers"], ["testimonials", "Testimonials"],
];
const tabPanels: Array<[string, Array<keyof SiteContent>]> = [
  ["site", ["hero", "about", "cta", "contact", "stats", "seo"]], ["classes", ["classes"]], ["courses", ["courses"]],
  ["english", ["english", "englishFeatures"]], ["why", ["whyChoose", "journey"]], ["teachers", ["teachers"]], ["testimonials", ["testimonials"]],
];

function Dashboard() {
  return (
    <main className="min-h-screen bg-surface">
      <header className="border-b border-border bg-paper">
        <div className="academy-container flex items-center justify-between py-4">
          <h1 className="font-display text-xl font-extrabold">Times Academy CMS</h1>
          <div className="flex gap-2">
            <Button asChild variant="academyOutline" size="sm"><Link to="/"><ExternalLink /> View site</Link></Button>
            <Button variant="academyOutline" size="sm" onClick={() => supabase?.auth.signOut()}><LogOut /> Sign out</Button>
          </div>
        </div>
      </header>
      <div className="academy-container py-8">
        <Tabs defaultValue="queries">
          <TabsList className="h-auto flex-wrap">
            {tabs.map(([value, label]) => <TabsTrigger key={value} value={value}>{label}</TabsTrigger>)}
          </TabsList>
          {/* forceMount keeps each editor alive while hidden, so unsaved edits are not lost when switching tabs. */}
          <TabsContent value="queries"><Queries /></TabsContent>
          {tabPanels.map(([value, names]) => (
            <TabsContent key={value} value={value} forceMount className="space-y-6 data-[state=inactive]:hidden">
              {names.map((name) => <Editor key={name} name={name} />)}
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </main>
  );
}

type Enquiry = { id: string; name: string; phone: string; email: string; course: string; message: string; status: string; created_at: string };
const statuses = ["new", "contacted", "enrolled", "closed"];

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
        <div className="overflow-x-auto">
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
                    <select value={row.status} onChange={(e) => void setStatus(row.id, e.target.value)} className="h-9 rounded-lg border border-input bg-surface px-2 text-sm font-bold">
                      {statuses.map((status) => <option key={status} value={status}>{status}</option>)}
                    </select>
                  </TableCell>
                  <TableCell><Button variant="ghost" size="icon" aria-label="Delete" onClick={() => void remove(row.id)}><Trash2 className="text-destructive" /></Button></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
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

  useEffect(() => {
    // strict: a failed read must not show defaults, or the next Save would overwrite real content with them.
    fetchContent(true)
      .then((content) => {
        const value = content[name] as unknown as Item | Item[];
        setData(structuredClone(Array.isArray(value) ? value : [value]));
      })
      .catch((error: Error) => setLoadError(error.message));
  }, [name]);

  if (loadError) return <p className="rounded-2xl bg-destructive/10 p-4 text-sm font-bold text-destructive">Could not load “{title}”: {loadError}. Reload the page before editing.</p>;
  if (data === null) return <p className="text-muted-foreground">Loading…</p>;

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
    setMessage(error ? `Error: ${error.message}` : "Saved. The live site shows it on its next load.");
  };

  return (
    <section className="rounded-3xl border border-border bg-paper p-4 shadow-sm sm:p-6">
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <h2 className="mr-auto font-display text-xl font-extrabold">{title}</h2>
        {list && <Button variant="academyOutline" size="sm" onClick={() => setData([...data, { ...blank }])}><Plus /> Add</Button>}
        <Button variant="academy" size="sm" onClick={() => void save()}>Save changes</Button>
      </div>
      {message && <p className="mb-3 text-sm font-bold text-primary">{message}</p>}
      <div className="space-y-3">
        {data.map((item, index) => (
          <details key={index} open={!list} className="rounded-2xl border border-border bg-surface p-4">
            {list && (
              <summary className="flex cursor-pointer items-center gap-2 font-bold">
                <span className="mr-auto">{String(item[fields[0]!.key] ?? "") || `Item ${index + 1}`}</span>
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

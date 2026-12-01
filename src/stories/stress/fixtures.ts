import type { BadgeVariant } from "../../components";
import type { Fixture } from "./StressKit";

/**
 * Worst-case fixtures for the "Stress test/*" stories.
 * Every value is something a real user, import or translation could produce —
 * no "aaaa…" strings. No length limits exist anywhere in /contracts, so the
 * long values are "long but believable" rather than schema maximums.
 * Emails and URLs use example.com / .test only.
 */

/* ---------------------------------------------------------------- people */

export type Member = { name: string; email: string; role?: string; status: { label: string; variant: BadgeVariant }; avatar?: string };

const active = { label: "Active", variant: "success" as const };

export const members: Fixture<Member[]> = {
  demo: [
    { name: "Ava Chen", email: "ava@acme.com", role: "Designer", status: active },
    { name: "Liam Park", email: "liam@acme.com", role: "Engineer", status: active },
    { name: "Mia Lopez", email: "mia@acme.com", role: "PM", status: { label: "Invited", variant: "info" } },
  ],
  worst: [
    { name: "Aleksandra Wiśniewska-Kowalczyk", email: "aleksandra.wisniewska-kowalczyk@example.com", role: "Senior Product Design Engineer, Platform Infrastructure", status: { label: "Invitation expired 12 days ago", variant: "danger" } },
    { name: "Bartholomew Fitzgerald", email: "bartholomew.fitzgerald@northwind-industries-holdings.example.com", role: "Engineer", status: active },
    { name: "Christopher Alexander Montgomery III", email: "c.montgomery@example.com", status: { label: "Suspended", variant: "warning" } },
    { name: "Jo", email: "a@b.test", role: "Intern", status: active },
    { name: "🦊 Fox", email: "fox@example.com", status: { label: "Invited", variant: "info" } },
    { name: "Đặng Thị Ngọc Hân", email: "han.dang@example.com", role: "Kế toán", status: active, avatar: "https://example.com/avatars/404.png" },
    { name: "王秀英", email: "wang.xiuying@example.com", role: "设计师", status: active },
    { name: "", email: "first.last+billing-notifications@example.com", status: { label: "Invited", variant: "info" } },
  ],
  empty: [],
  one: [{ name: "Ava Chen", email: "ava@acme.com", role: "Designer", status: active }],
};

export const memberCount: Fixture<number> = { demo: 12, worst: 1284, empty: 0, one: 1 };

/* -------------------------------------------------------------- projects */

export type Project = { title: string; meta: string; body: string; status: { label: string; variant: BadgeVariant }; action: string };

export const projects: Fixture<Project[]> = {
  demo: [
    { title: "Website redesign", meta: "Marketing site · Updated 2 days ago", body: "New home page, pricing and docs, built on the Yo Design tokens.", status: { label: "On track", variant: "success" }, action: "Open" },
    { title: "Mobile onboarding", meta: "iOS · Updated today", body: "Three-step sign-up with social login.", status: { label: "At risk", variant: "warning" }, action: "Open" },
  ],
  worst: [
    {
      title: "Q3 Board Deck — FINAL (revised) v12 [approved by legal].pdf",
      meta: "https://example.com/workspaces/acme/projects/q3-launch/docs/9f8e7d6c5b4a?tab=comments&filter=unresolved",
      body: "Benachrichtigungseinstellungen für alle Arbeitsbereiche überprüfen. ".repeat(6).trim(),
      status: { label: "Waiting for approval from legal", variant: "warning" },
      action: "Paramètres de confidentialité et de sécurité",
    },
    { title: "Benachrichtigungseinstellungen", meta: "Updated 3 years ago", body: "", status: { label: "Blocked", variant: "danger" }, action: "Öffnen" },
    { title: "<script>alert(1)</script> &amp; **bold**", meta: "", body: "Line one\nLine two", status: { label: "On track", variant: "success" }, action: "Open" },
  ],
  empty: [],
  one: [{ title: "Website redesign", meta: "Marketing site · Updated 2 days ago", body: "New home page, pricing and docs.", status: { label: "On track", variant: "success" }, action: "Open" }],
};

/* --------------------------------------------------------------- labels */

/** Button / action labels that arrive from data or translation. */
export const actions: Fixture<{ primary: string; secondary: string; danger: string; cta: string }> = {
  demo: { primary: "Save", secondary: "Cancel", danger: "Delete", cta: "Continue" },
  worst: {
    primary: "Änderungen speichern und Benachrichtigungseinstellungen übernehmen",
    secondary: "Paramètres de confidentialité et de sécurité",
    danger: "Supprimer définitivement",
    cta: "Benachrichtigungseinstellungen",
  },
  one: { primary: "OK", secondary: "X", danger: "–", cta: "Go" },
};

/** Settings rows: checkbox / switch / radio labels. */
export type Setting = { id: string; label: string; hint?: string };

export const settings: Fixture<Setting[]> = {
  demo: [
    { id: "mentions", label: "Mentions", hint: "When someone @mentions you" },
    { id: "comments", label: "Comments" },
    { id: "digest", label: "Weekly digest" },
  ],
  worst: [
    { id: "mentions", label: "Benachrichtigungseinstellungen", hint: "Sent to bartholomew.fitzgerald@northwind-industries-holdings.example.com" },
    { id: "comments", label: "Email me when someone replies to a thread I started, mentions me, or reacts to a comment I left on any document in this workspace" },
    { id: "x", label: "X" },
    { id: "rtl", label: "نور الهدى عبد الرحمن" },
    { id: "viet", label: "Thông báo đặc biệt cho Đặng Thị Ngọc Hân" },
  ],
  empty: [],
  one: [{ id: "mentions", label: "Mentions" }],
};

export const plans: Fixture<{ id: string; label: string }[]> = {
  demo: [
    { id: "free", label: "Free" },
    { id: "pro", label: "Pro · $12/mo" },
    { id: "team", label: "Team · $30/mo" },
  ],
  worst: [
    { id: "free", label: "Kostenlos" },
    { id: "pro", label: "Professionell · 12.345.678,90 € pro Jahr, zzgl. MwSt." },
    { id: "ent", label: "Enterprise (contact sales@northwind-industries-holdings.example.com)" },
    { id: "x", label: "X" },
  ],
  empty: [],
  one: [{ id: "free", label: "Free" }],
};

/* ---------------------------------------------------------- menu/select */

export type Option = { id: string; label: string; shortcut?: string; danger?: boolean };

export const workspaces: Fixture<Option[]> = {
  demo: [
    { id: "acme", label: "Acme", shortcut: "⌘1" },
    { id: "globex", label: "Globex", shortcut: "⌘2" },
    { id: "leave", label: "Leave workspace", danger: true },
  ],
  worst: [
    { id: "nw", label: "Northwind Industries Holdings — Platform Infrastructure (EMEA)", shortcut: "⌘⇧⌥1" },
    { id: "de", label: "Benachrichtigungseinstellungen", shortcut: "⌘2" },
    { id: "url", label: "northwind-industries-holdings.example.com/workspaces/platform", shortcut: "⌘3" },
    { id: "zh", label: "王秀英的工作区" },
    { id: "j", label: "J" },
    { id: "leave", label: "Arbeitsbereich endgültig verlassen und alle Daten löschen", danger: true },
  ],
  empty: [],
  one: [{ id: "acme", label: "Acme", shortcut: "⌘1" }],
};

/* --------------------------------------------------------------- tabs */

export type TabDef = { id: string; label: string; count?: number };

export const tabs: Fixture<TabDef[]> = {
  demo: [
    { id: "overview", label: "Overview" },
    { id: "activity", label: "Activity", count: 4 },
    { id: "settings", label: "Settings" },
  ],
  worst: [
    { id: "overview", label: "Übersicht" },
    { id: "activity", label: "Aktivitäten", count: 1284 },
    { id: "comments", label: "Kommentare", count: 1000000 },
    { id: "members", label: "Mitglieder", count: 1 },
    { id: "settings", label: "Benachrichtigungseinstellungen" },
    { id: "privacy", label: "Paramètres de confidentialité et de sécurité" },
    { id: "integrations", label: "Integrationen" },
  ],
  one: [{ id: "overview", label: "Overview" }],
};

/* ------------------------------------------------------------ progress */

export type Upload = { name: string; value: number; max: number };

export const uploads: Fixture<Upload[]> = {
  demo: [
    { name: "brand-guide.pdf", value: 64, max: 100 },
    { name: "hero.png", value: 100, max: 100 },
  ],
  worst: [
    { name: "IMG_20250914_183022_HDR_portrait_edited_edited.HEIC", value: 142, max: 100 },
    { name: "Q3 Board Deck — FINAL (revised) v12 [approved by legal].pdf", value: 0, max: 100 },
    { name: "Seats used", value: 1284, max: 1000 },
    { name: "Storage", value: 0.1 + 0.2, max: 1 },
    { name: "x.csv", value: -3, max: 100 },
  ],
  empty: [],
  one: [{ name: "brand-guide.pdf", value: 1, max: 100 }],
};

/* ------------------------------------------------------------ forms */

export const profile: Fixture<{ name: string; email: string; bio: string; description: string; error?: string }> = {
  demo: { name: "Ava Chen", email: "ava@acme.com", bio: "Designer at Acme.", description: "Shown on your profile." },
  worst: {
    name: "Christopher Alexander Montgomery III",
    email: "bartholomew.fitzgerald@northwind-industries-holdings.example.com",
    bio: "Senior Product Design Engineer, Platform Infrastructure. ".repeat(30).trim(),
    description: "Visible to https://example.com/workspaces/acme/projects/q3-launch/docs/9f8e7d6c5b4a?tab=comments&filter=unresolved",
    error: "Diese E-Mail-Adresse wird bereits von einem anderen Konto im Arbeitsbereich northwind-industries-holdings.example.com verwendet.",
  },
  empty: { name: "", email: "", bio: "", description: "" },
};

/* ------------------------------------------------------------ dialog */

export const deletion: Fixture<{ title: string; body: string; confirm: string; cancel: string }> = {
  demo: { title: "Delete project?", body: "“Website redesign” and its 12 files will be deleted.", confirm: "Delete", cancel: "Cancel" },
  worst: {
    title: "Delete “Q3_Board_Deck_FINAL_revised_v12_approved_by_legal_northwind-industries-holdings.pdf”?",
    body: "This permanently removes the file, 1,284 comments and every shared link. ".repeat(25).trim(),
    confirm: "Supprimer définitivement",
    cancel: "Paramètres de confidentialité et de sécurité",
  },
  one: { title: "Delete?", body: "", confirm: "OK", cancel: "No" },
};

/* ------------------------------------------------------- links/tooltips */

export const links: Fixture<{ text: string; href: string }[]> = {
  demo: [
    { text: "Read the docs", href: "https://example.com/docs" },
    { text: "Pricing", href: "https://example.com/pricing" },
  ],
  worst: [
    { text: "https://example.com/workspaces/acme/projects/q3-launch/docs/9f8e7d6c5b4a?tab=comments&filter=unresolved", href: "https://example.com/" },
    { text: "Benachrichtigungseinstellungen", href: "https://example.com/" },
    { text: "x", href: "https://example.com/" },
  ],
  one: [{ text: "Docs", href: "https://example.com/docs" }],
};

export const tooltips: Fixture<string[]> = {
  demo: ["Edit", "Duplicate", "Delete"],
  worst: [
    "bartholomew.fitzgerald@northwind-industries-holdings.example.com",
    "Benachrichtigungseinstellungen für alle Arbeitsbereiche, Projekte und Dokumente in Northwind Industries Holdings ändern",
    "⌫",
  ],
  one: ["Edit"],
};

import type { Journey } from "../../components";

/** Yo/Tech company website — the four journeys a visitor actually takes. */
export const yoTechJourneys: Journey[] = [
  {
    id: "workshop",
    title: "Book a discovery workshop",
    goal: "An IT manager finds a fit and books time with an architect.",
    steps: [
      { id: "w1", kind: "landing", title: "Home", description: "Lands from search, reads the hero." },
      { id: "w2", kind: "list", title: "Services", description: "Compares Cloud, DevSecOps, Security." },
      { id: "w3", kind: "form", title: "Workshop form", description: "Name, work email, company, topic." },
      { id: "w4", kind: "picker", title: "Pick a date", description: "Chooses an open 60-min slot." },
      { id: "w5", kind: "success", title: "Booked", description: "Confirmation + calendar invite." },
    ],
    branches: [
      { id: "w3x", from: "w3", kind: "error", title: "Form has errors", description: "Personal email or missing company.", recoverTo: "w3", recoverLabel: "Fix fields, keep input" },
      { id: "w4x", from: "w4", kind: "error", title: "No slots left", description: "Every slot this week is taken.", recoverTo: "w4", recoverLabel: "Next week / join waitlist" },
      { id: "w5x", from: "w5", kind: "email", title: "Invite bounced", description: "Calendar email not delivered.", recoverTo: "w5", recoverLabel: "Resend to new address" },
    ],
  },
  {
    id: "profile",
    title: "Download the company profile",
    goal: "A procurement officer needs the PDF for a vendor shortlist.",
    steps: [
      { id: "p1", kind: "landing", title: "Home", description: "Clicks “Download profile”." },
      { id: "p2", kind: "form", title: "Email gate", description: "Work email + organisation." },
      { id: "p3", kind: "email", title: "Verify email", description: "Opens the link we sent." },
      { id: "p4", kind: "success", title: "Download", description: "PDF starts; link saved for 7 days." },
    ],
    branches: [
      { id: "p2x", from: "p2", kind: "error", title: "Email rejected", description: "Free-mail domain not accepted.", recoverTo: "p2", recoverLabel: "Use work email" },
      { id: "p3x", from: "p3", kind: "error", title: "Link expired", description: "Opened after 24 hours.", recoverTo: "p3", recoverLabel: "Send a fresh link" },
      { id: "p4x", from: "p4", kind: "error", title: "Download failed", description: "Network dropped mid-file.", recoverTo: "p4", recoverLabel: "Retry from saved link" },
    ],
  },
  {
    id: "case",
    title: "Read a case study, then contact sales",
    goal: "A CTO checks proof before talking to anyone.",
    steps: [
      { id: "c1", kind: "landing", title: "Home", description: "Scrolls to Selected work." },
      { id: "c2", kind: "list", title: "Work", description: "Filters by industry: Government." },
      { id: "c3", kind: "detail", title: "Case study", description: "Reads challenge, solution, result." },
      { id: "c4", kind: "form", title: "Contact sales", description: "Prefilled with the case topic." },
      { id: "c5", kind: "success", title: "Message sent", description: "Reply promised in 1 business day." },
    ],
    branches: [
      { id: "c2x", from: "c2", kind: "error", title: "No matching cases", description: "Filter returns zero results.", recoverTo: "c2", recoverLabel: "Clear filter" },
      { id: "c3x", from: "c3", kind: "error", title: "Case not found", description: "Old link, page removed (404).", recoverTo: "c2", recoverLabel: "Back to all work" },
      { id: "c5x", from: "c5", kind: "error", title: "Send failed", description: "Server error on submit.", recoverTo: "c4", recoverLabel: "Retry, draft kept" },
    ],
  },
  {
    id: "careers",
    title: "Apply for a job",
    goal: "An engineer applies for an open DevSecOps role.",
    steps: [
      { id: "j1", kind: "list", title: "Careers", description: "Browses open roles." },
      { id: "j2", kind: "detail", title: "Role detail", description: "Reads requirements and benefits." },
      { id: "j3", kind: "form", title: "Application", description: "Contact info and portfolio link." },
      { id: "j4", kind: "upload", title: "Upload CV", description: "PDF up to 10 MB." },
      { id: "j5", kind: "success", title: "Applied", description: "Status page + email receipt." },
    ],
    branches: [
      { id: "j2x", from: "j2", kind: "error", title: "Role closed", description: "Filled while the tab was open.", recoverTo: "j1", recoverLabel: "See similar roles" },
      { id: "j4x", from: "j4", kind: "error", title: "File too large", description: "CV is 24 MB or not a PDF.", recoverTo: "j4", recoverLabel: "Upload smaller PDF" },
      { id: "j5x", from: "j5", kind: "error", title: "Already applied", description: "Same email applied last month.", recoverTo: "j5", recoverLabel: "Open existing status" },
    ],
  },
];

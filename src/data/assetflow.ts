import type { DayDate } from "./types";
import { formatDayDate } from "../lib/period";
import home from "../assets/projects/assetflow-home.png";

const released: DayDate = { year: 2026, month: 12, day: 24 };

/** Copy for the AssetFlow project card and case study. Professional is unreleased: keep it "Coming soon". */
export const assetflow = {
  name: "AssetFlow",
  tagline: "Keep assets moving. Keep work organised.",
  href: "/projects/assetflow/",
  description:
    "AssetFlow is a free, open source desktop app that turns an equipment spreadsheet into a record of what you have, where it is and who borrowed it.",
  links: {
    website: "https://penyululz.github.io",
    source: "https://github.com/penyululz/AssetFlow",
  },
  screenshot: {
    src: home,
    alt: "AssetFlow home screen with a weekly inspection at 15 of 16 units checked, 10 assets grouped by status, and shortcuts to find, inspect and lend equipment.",
  },
  card: "A free, open source desktop app that turns an equipment spreadsheet into a full tracking system with loans, QR labels, inspections and reports. Works offline. Built with TypeScript, Next.js, Electron and PostgreSQL.",
  summary:
    "AssetFlow is a free, open source program that turns an equipment spreadsheet into a proper record of what you have, where it is, what condition it is in and who borrowed it. It runs on one computer, works offline and needs no account.",
  facts: [
    { label: "Type", value: "Desktop app for tracking equipment, tools and supplies" },
    { label: "Current version", value: `Community 3.5.0, ${formatDayDate(released)}` },
    { label: "Runs on", value: "Windows 10 and 11, 64-bit" },
    { label: "Licence", value: "MIT, free and open source" },
  ],
  problem: [
    "Small teams often track equipment in a spreadsheet. It doesn't show who has an item, when it was last checked, or what happened to it.",
    "Shared tracking systems can need a server, accounts and an internet connection.",
  ],
  solution: [
    "AssetFlow imports the existing Excel or CSV list, suggests what each column means, and shows what will be added before saving. An import can be undone.",
    "After that, items can be labelled, checked, lent, repaired and reported on from one program.",
  ],
  featuresIntro: "There is no telemetry, no analytics and no account. The program has light and dark themes.",
  features: [
    {
      title: "Records",
      items: [
        "Import an Excel or CSV list, with a preview and undo",
        "Assets and stock across several sites and rooms",
        "Serial numbers, photos, documents and custom fields",
      ],
    },
    {
      title: "Checks and repairs",
      items: [
        "QR labels and room-by-room audits with a scanner",
        "Weekly inspections with checklists",
        "Issues, work orders and repairs",
      ],
    },
    {
      title: "Loans and purchases",
      items: [
        "Loans, due dates and transfers between sites",
        "Purchases, suppliers, warranties and licences",
        "Valuation and replacement budgets",
      ],
    },
    {
      title: "Reports and backups",
      items: [
        "Excel and PDF reports",
        "Automatic backups, with tested restore",
        "Optional password-locked backup to the user's own Google Drive (Windows)",
      ],
    },
  ],
  howItWorks: [
    "The Electron window starts a small local engine. The engine starts a private PostgreSQL database and the Next.js application, both reachable only from the same computer. Closing the window stops everything.",
    "Community is also available as a package for Ubuntu and Debian, and as a Docker image for Linux. There it opens in the user's own browser.",
  ],
  technology: [
    { label: "Languages", value: "TypeScript, CSS, SQL (PL/pgSQL), JavaScript" },
    { label: "Interface", value: "Next.js 16, React 19" },
    { label: "Desktop", value: "Electron 45" },
    { label: "Database", value: "PostgreSQL 17, bundled with the program, with Drizzle ORM" },
    { label: "Validation", value: "Zod" },
    { label: "Files", value: "ExcelJS for Excel, PDFKit for PDF" },
    { label: "Testing", value: "Vitest, Playwright, axe-core" },
    { label: "Packaging", value: "electron-builder and NSIS for the Windows installer" },
    { label: "Website", value: "Next.js static export on GitHub Pages, with visuals made in Blender" },
  ],
  challenges: [
    {
      title: "A database nobody has to manage",
      items: [
        "The user never has to install or manage the full PostgreSQL database inside the program.",
        "The application's database role cannot change the database structure.",
        "Records are backed up before a database upgrade.",
        "Backups carry SHA-256 checksums and are tested in a separate workspace before a restore.",
      ],
    },
    {
      title: "Saving changes safely",
      items: [
        "Each change has its own request ID, so a retry never does the work twice.",
        "Saving over a newer version is refused instead of silently overwriting it.",
        "Large imports and exports run in the background with progress and cancel.",
      ],
    },
    {
      title: "Smooth scrolling on the website",
      items: [
        "The website has a product shelf made in Blender, with a camera flight that follows the scroll.",
        "Animation stutter was found and fixed by measuring lost frames. The flight went from about 23 to about 70 different pictures a second.",
        "The site respects the visitor's reduced-motion setting.",
      ],
    },
  ],
  testing: "Version 3.5.0 passed 828 unit and API tests and 228 browser tests, with 1 skipped by design.",
  editions: [
    {
      name: "Community",
      status: "Released",
      facts: [
        { label: "For", value: "One person on one computer" },
        { label: "Licence", value: "Free, MIT licence" },
        { label: "Source code", value: "Public on GitHub" },
        { label: "Runs on", value: "Windows 10 and 11, 64-bit. Also Ubuntu, Debian and Docker on Linux" },
      ],
    },
    {
      name: "Professional",
      status: "Coming soon",
      facts: [
        { label: "For", value: "A team sharing one set of records" },
        { label: "Licence", value: "Paid" },
        { label: "Source code", value: "Private" },
        { label: "Planned to run on", value: "Windows, Linux or Docker, self-hosted" },
      ],
      note: "In development, with no release date.",
      planned: [
        "Each person has their own sign-in and permissions",
        "Opens in a web browser",
        "People see only the sites and jobs they are allowed to",
        "Someone else must approve a request or confirm a repaired item",
        "Reservations, planned maintenance, support requests and an inbox",
        "Internet access stays off until it is turned on",
      ],
    },
  ],
  timeline: [
    { date: { year: 2026, month: 10, day: 8 }, text: 'First versions, as "LabReport v3"' },
    { date: { year: 2026, month: 10, day: 14 }, text: "Renamed AssetFlow, with a new design" },
    { date: { year: 2026, month: 12, day: 14 }, text: "Version 3.2: automatic and Google Drive backups" },
    { date: { year: 2026, month: 12, day: 23 }, text: "Version 3.4: QR labels, audits, valuation and backup history" },
    { date: released, text: "Version 3.5: spreadsheet import with undo, and faster lending" },
  ] satisfies { date: DayDate; text: string }[],
  limits: [
    "Community is for one person on one computer.",
    "The Windows installer is not code-signed yet, so Windows shows a warning.",
    "There is no Mac version.",
  ],
};

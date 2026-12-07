import type { EducationItem } from "./types";

export const education: EducationItem[] = [
  {
    id: "msu",
    title: "Bachelor in Computer Science",
    institution: "Management & Science University (MSU)",
    status: "2025 – Present · Part-time, weekend classes",
    current: true,
  },
  {
    id: "dkm",
    title: "Diploma Kemahiran Malaysia (DKM) Level 4 — Computer Systems Administration",
    institution: "Department of Skills Development (JPK), assessed at YP Advanced Skills, Pahang",
    status: "Completed",
    current: false,
  },
  {
    id: "skm",
    title: "Sijil Kemahiran Malaysia (SKM) Level 3 — Computer System Operation",
    institution: "Department of Skills Development (JPK), assessed at Kolej Yayasan Pahang Advanced Skills",
    status: "Completed",
    current: false,
  },
  {
    id: "spm",
    title: "Sijil Pelajaran Malaysia (SPM)",
    institution: "Malaysian Examinations Syndicate",
    status: "Completed (2020 examination)",
    current: false,
  },
];

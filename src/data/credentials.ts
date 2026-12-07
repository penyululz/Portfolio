import type { Credential } from "./types";

const AIHQ = "AIHQ Training and Consultancy";

export const credentials: Credential[] = [
  {
    id: "integrity",
    title: "Cultivating Integrity in the Workplace",
    issuer: "HRD Corp e-LATiH",
    date: { year: 2026, month: 8, day: 20 },
    kind: "course",
  },
  {
    id: "wayground-innovator",
    title: "Professional Development Innovator",
    issuer: "Wayground",
    date: { year: 2026, month: 8, day: 18 },
    kind: "badge",
    note: "30 PD minutes",
  },
  {
    id: "wayground-game-changer",
    title: "Certified Game Changer",
    issuer: "Wayground",
    date: { year: 2026, month: 8, day: 18 },
    kind: "badge",
  },
  {
    id: "aihq-storytelling",
    title: "Digital Storytelling in the AI Era for Educators",
    issuer: AIHQ,
    date: { year: 2026, month: 7, day: 23 },
    kind: "course",
  },
  {
    id: "ciast-tm002",
    title: "TM002 Basic Training Methodology for Instructors",
    issuer: "Centre for Instructor and Advanced Skill Training (CIAST)",
    date: { year: 2026, month: 7, day: 13 },
    dateEnd: { year: 2026, month: 7, day: 17 },
    kind: "course",
  },
  {
    id: "jpk-induction",
    title: "Kursus Induksi Personel Pentauliahan PP-PPD-PPB",
    issuer: "Jabatan Pembangunan Kemahiran (organised by Budiman Dinamik Sdn Bhd)",
    date: { year: 2026, month: 7, day: 11 },
    dateEnd: { year: 2026, month: 7, day: 12 },
    kind: "accreditation",
  },
];

import type { Role } from "./types";
import ttcLogo from "../assets/organizations/tech-terrain-college.png";
import allItLogo from "../assets/organizations/all-it-hypermarket.png";
import microbumiLogo from "../assets/organizations/microbumi.png";
import texasInstrumentsLogo from "../assets/organizations/texas-instruments.png";
import edenLogo from "../assets/organizations/eden-hafiz-group.png";

const ttc = { name: "Tech Terrain College", logo: ttcLogo };

export const roles: Role[] = [
  {
    id: "ttc-ft",
    title: "Contract Lecturer",
    org: ttc,
    period: {
      start: { year: 2026, month: 7 },
      end: "present",
      contractEnd: { year: 2027, month: 6, day: 30 },
    },
    kind: "teaching",
    highlights: [
      "Teach Level 3 IT, including computer setup, hardware troubleshooting, and maintenance.",
      "Plan hands-on sessions and prepare student worksheets for practical work on shared lab PCs.",
      "Prepare quizzes, coursework, theory exams, and practical assessments for Level 3 IT and Level 4 Cybersecurity. Mark student work.",
      "Track lab equipment and faults, and document hardware and software needs for practical classes.",
      "Prepare and test reference virtual machines and compare vendor proposals for a planned 25-seat CyberLab.",
    ],
  },
  {
    id: "microbumi",
    title: "Technical Specialist",
    org: { name: "Microbumi Systems & Services", logo: microbumiLogo },
    client: {
      name: "Texas Instruments",
      logo: texasInstrumentsLogo,
      location: "Melaka",
      service: "Level 1 IT support",
    },
    period: { start: { year: 2025, month: 6 }, end: { year: 2025, month: 10 } },
    kind: "it",
    highlights: [
      "Managed IT systems in a production environment.",
      "Maintained servers and equipment used by OEE systems.",
      "Configured networks and applied security procedures.",
      "Troubleshot issues and provided remote support.",
    ],
  },
  {
    id: "satusky",
    title: "DevOps / Web Support",
    org: { name: "SatuSky" },
    period: { start: { year: 2024, month: 10 }, end: { year: 2024, month: 12 } },
    kind: "it",
    highlights: [
      "Helped with system setup and troubleshooting, gaining hands-on practice with Docker and Linux.",
    ],
  },
  {
    id: "ttc-pt",
    title: "Part-Time Lecturer",
    org: ttc,
    period: { start: { year: 2024, month: 1 }, end: { year: 2025, month: 12 } },
    kind: "teaching",
    highlights: [
      "Taught lectures and tutorials on a part-time schedule.",
      "Guided students through coursework and helped with academic events.",
    ],
  },
  {
    id: "allit",
    title: "Technical Customer Service",
    org: { name: "ALL IT Hypermarket", logo: allItLogo },
    period: { start: { year: 2023, month: 1 }, end: { year: 2024, month: 9 } },
    kind: "it",
    highlights: [
      "Helped customers troubleshoot hardware and software issues.",
      "Handled installations, equipment testing, and warranty cases.",
    ],
  },
  {
    id: "eden",
    title: "Computer Technician",
    org: { name: "Eden Hafiz Group", logo: edenLogo },
    period: { start: { year: 2022 }, end: { year: 2023 } },
    kind: "it",
    highlights: [
      "Diagnosed and repaired PCs and carried out routine maintenance.",
      "Helped users set up equipment and resolve software issues.",
    ],
  },
  {
    id: "kakmira",
    title: "Computer Technician",
    org: { name: "Kak Mira Komputer" },
    period: { start: { year: 2021 }, end: { year: 2022 } },
    kind: "it",
    highlights: [
      "Handled basic repairs, installations, and walk-in technical support.",
    ],
  },
];

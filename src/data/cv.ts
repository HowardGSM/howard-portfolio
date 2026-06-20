export const profile = {
  name: "Howard Mugassa",
  role: "Software Developer",
  tagline: "Automation & Systems Integration",
  location: "Msasani, Dar es Salaam, Tanzania",
  email: "howardmugassa@gmail.com",
  phone: "+255 786 746 446",
  summary:
    "Software Developer and Computer Science graduate (2024, Upper Second Honors). I build Python automation, Django backends, and React/Next.js frontends — turning manual reporting into automated, API-driven workflows. Background in telecom systems gives me a grounded view of the infrastructure software runs on.",
};

export const stats = [
  { label: "Assets tracked", value: "700+", detail: "SADC region" },
  { label: "Network uptime", value: "99.9%", detail: "RAN diagnostics" },
  { label: "Degree", value: "Upper 2nd", detail: "Hons, 2024" },
];

export const experience = [
  {
    company: "GSM Group",
    role: "Software Developer (Graduate Trainee)",
    location: "Dar es Salaam, Tanzania",
    period: "Oct 2025 — Present",
    points: [
      "Engineered a Python-based reporting prototype using the Wialon API, cutting data export and processing time from hours to seconds.",
      "Collaborated on a company-wide Tipsoff system, including identifying, troubleshooting, and resolving software bugs.",
      "Integrated Wialon and Smartsheet APIs into a unified dashboard for real-time monitoring of 700+ logistics assets across the SADC region.",
      "Eliminated duplicate reporting workflows with custom Python scripts, improving department efficiency.",
      "Delivered day-to-day IT support: Active Directory accounts, email provisioning, biometric attendance systems, and network troubleshooting.",
    ],
  },
  {
    company: "Huawei-YAS (Internship)",
    role: "Systems & Network Engineer (Telecom)",
    location: "Dar es Salaam, Tanzania",
    period: "Mar 2025 — Oct 2025",
    points: [
      "Conducted high-level troubleshooting and diagnostics for 2G/3G/4G RAN technologies using iMaster MAE and ENM.",
      "Used MobaXterm and Winfiol to run technical commands and health-check audits, helping sustain 99.9% network uptime.",
      "Performed Root Cause Analysis for site-level issues, classifying L1/L2/L3 faults to streamline field-team coordination.",
    ],
  },
];

export const education = [
  {
    school: "University of Dar es Salaam",
    credential: "B.Sc. in Computer Science",
    detail: "Upper Second Honors",
    period: "2021 — 2024",
    location: "Dar es Salaam, Tanzania",
  },
  {
    school: "Usagara Secondary School",
    credential: "Advanced Level (ACSEE) — Physics, Chemistry, Mathematics",
    detail: "Division 1",
    period: "Jul 2019 — Jul 2021",
    location: "Tanga, Tanzania",
  },
  {
    school: "Lomwe Secondary School",
    credential: "Ordinary Level (CSEE)",
    detail: "Division 1 — Awarded Best Academic Student",
    period: "2015 — Dec 2018",
    location: "Kilimanjaro, Tanzania",
  },
];

export const skills = [
  {
    group: "Software Development",
    items: ["Next.js", "React", "Django", "FastAPI", "ASP.NET"],
  },
  {
    group: "Databases",
    items: ["PostgreSQL", "MySQL", "Data cleaning & analysis in Excel"],
  },
  {
    group: "System Integration",
    items: ["API development & integration", "Wialon", "Smartsheet", "Python automation"],
  },
  {
    group: "Telecom & Networking",
    items: ["iMaster MAE (Huawei)", "ENM (Ericsson)", "Network infrastructure design"],
  },
];

export const languages = [
  { name: "English", level: "Advanced" },
  { name: "Kiswahili", level: "Native" },
];

export const projects = [
  {
    slug: "wialon-smartsheet-integration",
    title: "Wialon ↔ Smartsheet API Integration",
    description:
      "Automated operational reporting between two systems — Wialon for live asset monitoring and Smartsheet for reporting — cutting a multi-hour manual process down to seconds.",
    longDescription:
      "GSM Group tracks 700+ logistics assets across the SADC region using Wialon's GPS monitoring platform, but turning that raw tracking data into stakeholder-ready reports was a manual, hours-long process repeated regularly. I built a Python/Django service that pulls live data from the Wialon API, transforms and deduplicates it, and pushes structured reports straight into Smartsheet on a schedule — giving the team a real-time, unified dashboard instead of a manual export-and-format routine.",
    stack: ["Python", "Django", "Wialon API", "Smartsheet API"],
    impact: ["Hours of manual work reduced to seconds", "700+ assets monitored in real time", "Duplicate reporting workflows eliminated"],
  },
  {
    slug: "tipsoff-system",
    title: "Tipsoff System",
    description:
      "Internal reporting/alerting system built and maintained for company-wide use, including ongoing bug identification and resolution.",
    longDescription:
      "Collaborated as part of the development team building and maintaining GSM Group's internal Tipsoff system, used company-wide. My focus was on identifying, troubleshooting, and resolving software bugs as the system matured in production use.",
    stack: ["Python", "Django"],
    impact: ["Used company-wide at GSM Group", "Ongoing bug triage and fixes in production"],
  },
];

export const references = [
  {
    name: "Eng. Agnes Mgeni",
    role: "NOC Supervisor, Huawei",
    location: "Dar es Salaam, Tanzania",
  },
  {
    name: "Mr. Mbonea Mziray",
    role: "Quantity Surveyor",
    location: "Tanga, Tanzania",
  },
  {
    name: "Mr. Richard Kimani",
    role: "Tracking Manager, GSM Group",
    location: "Kilimanjaro, Tanzania",
  },
];

export interface SkillGroup {
  title: string;
  note: string;
  items: { label: string; featured?: boolean }[];
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  slug?: string;
  title: string;
  folderSubtitle: string;
  categoryLabel: string;
  actionLabel: string;
  previewImage?: string;
  previewAlt?: string;
  snippetLabel: string;
  snippetLine: string;
  year: string;
  status: string;
  summary: string;
  challenge: string;
  approach: string;
  impact: string;
  metrics: ProjectMetric[];
  stack: string[];
  links: { label: string; href: string; primary?: boolean }[];
  gallery: { src: string; alt: string; caption: string }[];
  youtubeEmbedId?: string;
  videoPoster?: string;
  videoLink?: string;
}

export interface ResearchItem {
  id: string;
  kind: "paper" | "patent" | "library" | "review" | "recognition";
  badge: string;
  title: string;
  venue: string;
  date: string;
  summary: string;
  metrics: string[];
  links: { label: string; href: string }[];
  thumbnails?: { src: string; alt: string; caption: string }[];
}

export interface ExperienceStop {
  role: string;
  org: string;
  logo: string;
  logoAlt: string;
  location: string;
  period: string;
  badge?: string;
  current?: boolean;
  summary: string;
  extraPoint?: string;
  highlights: string[];
}

export interface MomentItem {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  src: string;
  alt: string;
  caption: string;
  span: "hero" | "tall" | "wide" | "normal";
  type: "photo" | "youtube" | "linkedin-video";
  youtubeId?: string;
  externalHref?: string;
}

export const PROFILE = {
  firstName: "Gurarpit",
  fullName: "Gurarpit Singh",
  roleLine1: "APPLIED AI",
  roleLine2: "ENGINEER",
  footerRole: "Applied AI & ML Systems Researcher.",
  location: "New Delhi, India",
  email: "gurarpit.sml@gmail.com",
  phone: "+91 9805074750",
  domain: "gurarpit.in",
  portrait: "/media/gurarpit-portrait.webp",
  resumeUrl:
    "https://drive.google.com/file/d/1zPoU_TYWAA84uZKhkZo91gT70_AnCwlB/view?usp=sharing",
  linkedinUrl: "https://www.linkedin.com/in/gurarpitsinghh/",
  githubUrl: "https://github.com/gurarpitzz",
  scholarUrl: "https://scholar.google.com/citations?user=VDbqG9cAAAAJ&hl=en",
  bocciaUrl: "https://bocciaindia.com/",
  taglines: [
    "APPLIED AI & MODEL EVALS",
    "LLM COMPRESSION & CALIBRATION",
    "SCIENTIFIC COMPUTING & LEAN 4",
    "ASSISTIVE & CYBER SYSTEMS",
  ],
};

export const HERO_CODE_SNIPPET = `const gurarpit = {
  name: "Gurarpit Singh",
  role: "Applied AI & ML Systems Researcher",
  location: "New Delhi, India",
  education: {
    degree: "BCA — VIPS, GGSIPU",
    expected: "July 2027",
    cgpa: 9.24
  },
  experience: [
    {
      role: "Research & Data Science Associate",
      org: "Indian Council of Medical Research (ICMR)",
      focus: "WHO rATA National Survey Pipelines",
      period: "Jun 2026 – Present"
    },
    {
      role: "Adobe Student Insider (Top 100 / 19,000+)",
      org: "Adobe",
      highlight: "1 of 4 Ignite Talk Speakers",
      period: "Oct 2026 – Present"
    },
    {
      role: "Technical Project Collaboration",
      org: "State Cyber Crime Division, Punjab Police",
      system: "HEX 2.0 + Citation-Backed FIR Copilot",
      period: "May – Aug 2026"
    },
    {
      role: "Lead Systems & Web Developer",
      org: "Boccia Sports Federation of India",
      scale: "National Portal + 26 State Associations"
    }
  ],
  research: {
    patent: "Indian App. 202611147658 (Dec 2026)",
    papers: [
      "Protein Dynamics (bioRxiv / Springer JMM)",
      "Quantum Error Correction (Elsevier FFA)",
      "AME(15,8) & AME(17,8) (IOP JPhysA)",
      "ARES Calibrated Verifier (Springer)"
    ],
    library: "dGENERIC (JAX, drift < 1e-13)",
    peerReview: "IEEE Access (5+ manuscripts)"
  },
  systems: [
    "Project LEAN — Knapsack LLM Compression",
    "ARES — 0.9010 Macro-F1 / 0.0312 ECE",
    "AETHER — 1st Prize Secure Bharat (₹75k)",
    "VibroBraille — sub-100ms Tactile Braille"
  ],
  verify: (claim) => ({ calibrated: true, lean4: "zero sorry" })
};`;

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Applied AI, Evals & Research",
    note: "Model calibration, selective abstention, compression, and reproducible evaluation harnesses.",
    items: [
      { label: "PyTorch", featured: true },
      { label: "Model Calibration" },
      { label: "Evaluation Harnesses", featured: true },
      { label: "Transformers" },
      { label: "RAG" },
      { label: "LangGraph" },
      { label: "RL / Deception Policies" },
      { label: "JAX", featured: true },
      { label: "Sparse Estimators" },
      { label: "Constrained Optimization" },
    ],
  },
  {
    title: "Languages & Data Systems",
    note: "Production Python pipelines, SQL/graph/vector storage, and full-stack delivery.",
    items: [
      { label: "Python", featured: true },
      { label: "SQL" },
      { label: "PostgreSQL", featured: true },
      { label: "pandas" },
      { label: "NumPy" },
      { label: "Neo4j", featured: true },
      { label: "Qdrant" },
      { label: "TypeScript" },
      { label: "JavaScript" },
      { label: "Next.js & React" },
    ],
  },
  {
    title: "Verification & Engineering",
    note: "Formal proofs, real-time APIs, automated testing, and reproducible deployments.",
    items: [
      { label: "Lean 4", featured: true },
      { label: "FastAPI", featured: true },
      { label: "pytest" },
      { label: "Docker" },
      { label: "Redis" },
      { label: "WebSockets", featured: true },
      { label: "REST APIs" },
      { label: "C++17 / C++20" },
      { label: "Git & GitHub" },
      { label: "SHA-256 Audit Trails" },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "vibrobraille",
    slug: "vibrobraille",
    title: "VibroBraille Hybrid",
    folderSubtitle: "Assistive Tech",
    categoryLabel: "1st Prize Navathon · EMPOWER IIT Delhi · ICMR HQ",
    actionLabel: "Open folder",
    previewImage: "/media/vibro-school-pilot.webp",
    previewAlt: "Gurarpit guiding a visually impaired student testing VibroBraille",
    snippetLabel: "LIVE SCHOOL PILOT",
    snippetLine: "Sub-100 ms WebSocket · learned in 15–20 min",
    year: "2026",
    status: "1st Prize · Invited Showcase",
    summary:
      "Low-latency smartphone assistive interface converting text, math equations, and camera scenes into sequential tactile Braille vibrations with under 100 ms WebSocket latency.",
    challenge:
      "Refreshable Braille displays routinely cost $2,000+, pricing out the vast majority of visually impaired learners across India while offering limited support for real-time equations and camera input.",
    approach:
      "Designed a temporal signal synthesis framework and Braille-first reading engine turning text, STEM equations, and live camera captions into distinguishable vibrotactile pulse sequences over sub-100 ms WebSockets on standard smartphones.",
    impact:
      "Won 1st Position at GGSIPU Navantra Ideathon (IEEE). In a live pilot at Rashtriya Virjanand Andh Kanya Vidyalaya, Class 12 visually impaired students learned the interface in 15–20 minutes and went on to teach Class 8 peers. Presented at the 9th EMPOWER Conference (IIT Delhi), ICMR HQ Assistive Tech Showcase, IHFC × Google for Developers, and as a finalist at Purple Fest Delhi 2026.",
    metrics: [
      { label: "Latency", value: "<100 ms" },
      { label: "Learning Time", value: "15–20 min" },
      { label: "Recognition", value: "1st Prize" },
      { label: "Venue", value: "IIT Delhi / ICMR" },
    ],
    stack: ["Python", "WebSockets", "Signal Synthesis", "Assistive UX", "FastAPI"],
    links: [
      {
        label: "GitHub Repo",
        href: "https://github.com/gurarpitzz/Vibrobraille-hybrid",
        primary: true,
      },
      {
        label: "IIT Delhi Pitch",
        href: "https://youtube.com/shorts/MyKCHYmTrJI",
      },
      { label: "Full Case Study", href: "/projects/vibrobraille" },
    ],
    gallery: [
      {
        src: "/media/vibro-school-pilot.webp",
        alt: "VibroBraille school pilot session",
        caption: "Live pilot at Rashtriya Virjanand Andh Kanya Vidyalaya, Delhi.",
      },
      {
        src: "/media/icmr-demo-adg.webp",
        alt: "Live VibroBraille demo at ICMR HQ",
        caption: "Demonstrating VibroBraille to Dr. Sanghamitra Pati (ADG, ICMR) & Dr. Ravinder Singh.",
      },
      {
        src: "/media/empower-poster.webp",
        alt: "EMPOWER 2026 IIT Delhi poster presentation",
        caption: "Poster presentation at 9th EMPOWER Conference, IIT Delhi.",
      },
      {
        src: "/media/vibro-navathon-gold.webp",
        alt: "Navathon 1st Prize gold medals",
        caption: "1st Position gold medals at GGSIPU Navantra Ideathon (IEEE).",
      },
    ],
    youtubeEmbedId: "MyKCHYmTrJI",
    videoPoster: "/media/purplefest-poster.webp",
    videoLink:
      "https://www.linkedin.com/feed/update/urn:li:activity:7536083808375255040/",
  },
  {
    id: "project-lean",
    title: "Project LEAN",
    folderSubtitle: "LLM Compression",
    categoryLabel: "Knapsack Compression · Claude Eval Harness",
    actionLabel: "Open folder",
    snippetLabel: "GQA-KAC · RTX 4060",
    snippetLine: "+4.2 pp routing · Qwen2.5-7B in 3.84 GiB",
    year: "2026",
    status: "Open Source · Benchmark Suite",
    summary:
      "Budget-constrained LLM compression combining knapsack-style precision allocation with an 18 KB BM25 lookup store, paired with a reproducible Claude evaluation harness.",
    challenge:
      "Uniform quantization degrades critical reasoning and retrieval-routing heads when squeezing multi-billion-parameter LLMs onto consumer 8 GiB laptop GPUs.",
    approach:
      "Formulated GQA-KAC: a knapsack-style mixed-precision allocator protecting sensitive reasoning layers while compressing bulk weights, augmented with an ultra-compact 18 KB BM25 routing store. Extended the reproducible evaluation harness to benchmark Claude on multi-turn tool use, code repair, and long-context retrieval.",
    impact:
      "Delivered +4.2 percentage points in retrieval routing accuracy over uniform baselines at equal storage budgets on Qwen2.5-3B across 5 random seeds (Cliff's δ = 1.0). Separately ran Qwen2.5-7B cleanly in just 3.84 GiB GPU memory on an RTX 4060.",
    metrics: [
      { label: "Routing Gain", value: "+4.2 pp" },
      { label: "Effect Size", value: "δ = 1.0" },
      { label: "7B VRAM", value: "3.84 GiB" },
      { label: "BM25 Store", value: "18 KB" },
    ],
    stack: ["Python", "PyTorch", "Optimization", "BM25", "Claude Evals"],
    links: [
      { label: "GitHub Profile", href: "https://github.com/gurarpitzz", primary: true },
    ],
    gallery: [],
  },
  {
    id: "ares",
    slug: "ares_poc",
    title: "ARES",
    folderSubtitle: "AI Verification",
    categoryLabel: "Springer Cognitive Computation · Under Review",
    actionLabel: "Open folder",
    previewImage: "/projects/ares_poc.webp",
    previewAlt: "ARES calibrated multimodal verifier",
    snippetLabel: "13 DATASETS · p < 0.001",
    snippetLine: "0.9010 Macro-F1 · 0.0312 ECE · 110 tests",
    year: "2025–2026",
    status: "Under Review · Springer",
    summary:
      "Lead-authored multimodal fact-checking and hallucination verifier with calibrated uncertainty and cost-sensitive selective abstention.",
    challenge:
      "Generative models and naive verifiers often answer with high confidence even when evidence is weak, contradictory, or missing across modalities.",
    approach:
      "Built a calibrated verification pipeline estimating epistemic uncertainty to trigger selective abstention when evidence quality falls below cost-optimal thresholds, verified with 110 automated pytest tests and integrated with Claude for evaluation benchmarks.",
    impact:
      "Achieved 0.9010 Macro-F1 and 0.0312 ECE across 13 public datasets (p < 0.001) at 14.8–27.2 ms latency and 3,560 req/s batched throughput on a single RTX 4060. Preprint on Research Square; under review at Cognitive Computation (Springer).",
    metrics: [
      { label: "Macro-F1", value: "0.9010" },
      { label: "ECE", value: "0.0312" },
      { label: "Throughput", value: "3,560 req/s" },
      { label: "Latency", value: "14.8–27.2 ms" },
    ],
    stack: ["Python", "PyTorch", "Model Calibration", "pytest", "FastAPI"],
    links: [
      {
        label: "GitHub Repo",
        href: "https://github.com/gurarpitzz/ARES_POC",
        primary: true,
      },
      {
        label: "Research Square",
        href: "https://www.researchsquare.com/article/rs-6973364/v1",
      },
      { label: "Full Case Study", href: "/projects/ares_poc" },
    ],
    gallery: [
      {
        src: "/projects/ares_poc.webp",
        alt: "ARES system overview",
        caption: "ARES calibrated verification and selective abstention pipeline.",
      },
    ],
  },
  {
    id: "aether",
    slug: "aether",
    title: "AETHER",
    folderSubtitle: "Cyber Deception",
    categoryLabel: "1st Prize ₹75,000 · Secure Bharat Hackathon 2026",
    actionLabel: "Open folder",
    previewImage: "/media/secure-bharat-award.webp",
    previewAlt: "Winning 1st Prize at Secure Bharat Hackathon 2026 for AETHER",
    snippetLabel: "1ST PRIZE · INR 75,000",
    snippetLine: "ISB × Punjab Police Cyber Crime × CyberPeace",
    year: "2026",
    status: "1st Prize · TechRxiv Preprint",
    summary:
      "Adaptive RL/LLM cyber-deception honeypot that profiles live attackers and dynamically adjusts decoy responses to sustain engagement and gather threat intelligence.",
    challenge:
      "Static honeypots are quickly fingerprinted and abandoned by automated and human attackers before meaningful tactics or indicators can be captured.",
    approach:
      "Engineered a reactive decoy security server pairing reinforcement learning policies with LLM-driven persona generation to model intruder behavior and adapt responses in real time while maintaining tamper-evident telemetry.",
    impact:
      "Awarded 1st Prize (INR 75,000) at Secure Bharat Hackathon 2026 hosted by ISB Mohali, Punjab Police Cyber Crime Division, and CyberPeace. Published preprint on TechRxiv.",
    metrics: [
      { label: "Award", value: "1st Prize" },
      { label: "Cash Grant", value: "₹75,000" },
      { label: "Preprint", value: "TechRxiv" },
      { label: "Policy", value: "RL + LLM" },
    ],
    stack: ["Python", "RL", "LLM Agents", "Cybersecurity", "FastAPI"],
    links: [
      {
        label: "GitHub Repo",
        href: "https://github.com/gurarpitzz/AETHER-Smart-Honeypot",
        primary: true,
      },
      {
        label: "TechRxiv Preprint",
        href: "https://www.techrxiv.org/users/938624/articles/1308701-aether-autonomous-evolving-tamper-proof-honeypot-ecosystem-with-reactive-intelligence",
      },
      { label: "Full Case Study", href: "/projects/aether" },
    ],
    gallery: [
      {
        src: "/media/secure-bharat-award.webp",
        alt: "Team AETHER receiving 1st prize on stage",
        caption: "1st Prize on stage with ISB Mohali & Punjab Police Cyber Crime leadership.",
      },
      {
        src: "/media/secure-bharat-cert.webp",
        alt: "Secure Bharat 1st prize certificate",
        caption: "Official Certificate of Achievement signed by Spl. DGP Cyber Crime Punjab.",
      },
    ],
  },
  {
    id: "hex-argus",
    title: "HEX 2.0 & ARGUS",
    folderSubtitle: "Law Enforcement AI",
    categoryLabel: "Punjab Police Cyber Crime · Chandigarh Police Top 15",
    actionLabel: "Open folder",
    previewImage: "/media/chandigarh-pitch.webp",
    previewAlt: "Live pitch on stage at Chandigarh Police National Hackathon 2026",
    snippetLabel: "583 TEAMS · TOP 15",
    snippetLine: "PostgreSQL + Neo4j + Qdrant · SHA-256 FIRs",
    year: "2026",
    status: "Field Collaboration · ₹20k Grant",
    summary:
      "Unified cybercrime evidence intelligence (HEX 2.0) built with Punjab Police investigators, alongside ARGUS at Chandigarh Police National Hackathon.",
    challenge:
      "Cybercrime investigations scatter critical evidence across call logs, PDFs, screenshots, voice notes, and crypto wallets—making link analysis and audit-ready FIR drafting painfully slow.",
    approach:
      "Scoped HEX 2.0 directly with investigators at State Cyber Crime Division (SAS Nagar), unifying structured records (PostgreSQL, Neo4j) and unstructured embeddings (Qdrant) via Python/FastAPI. Added an AI assistant combining speech-to-text, OCR, and crypto tracing to draft citation-backed FIR packages with reproducible SHA-256 audit trails.",
    impact:
      "Delivered a testable investigative copilot architecture for Punjab Police. Separately placed Top 15 of 583 national teams (INR 20,000 grant) at the Chandigarh Police National Hackathon 2026 for ARGUS.",
    metrics: [
      { label: "National Rank", value: "Top 15/583" },
      { label: "Grant", value: "₹20,000" },
      { label: "Data Stores", value: "SQL/Neo4j/Qdrant" },
      { label: "Audit Trail", value: "SHA-256" },
    ],
    stack: ["Python", "FastAPI", "PostgreSQL", "Neo4j", "Qdrant", "OCR / STT"],
    links: [
      { label: "LinkedIn Post", href: "https://www.linkedin.com/in/gurarpitsinghh/", primary: true },
    ],
    gallery: [
      {
        src: "/media/chandigarh-pitch.webp",
        alt: "Live pitch at Chandigarh Police National Hackathon",
        caption: "Pitching live in front of the real-time telemetry dashboard at UIET Panjab University.",
      },
      {
        src: "/media/chandigarh-podium.webp",
        alt: "Chandigarh Police National Hackathon podium",
        caption: "Chandigarh Police × PEC × UIET National Hackathon 2026.",
      },
    ],
  },
  {
    id: "boccia-srme",
    slug: "srme",
    title: "Boccia India & SRME",
    folderSubtitle: "Production Web & NLP",
    categoryLabel: "26 State Associations · 500+ Faculty Semantic Index",
    actionLabel: "Open folder",
    previewImage: "/projects/srme.webp",
    previewAlt: "Semantic Research Matchmaking Engine knowledge graph",
    snippetLabel: "NATIONAL PORTAL",
    snippetLine: "bocciaindia.com + 26 state sites + SRME",
    year: "2024–Present",
    status: "Live Production Systems",
    summary:
      "End-to-end delivery of the national web portal for the Boccia Sports Federation of India, scaled to 26 state associations, plus the SRME semantic search engine and client growth builds.",
    challenge:
      "National para-sports federations needed reliable, accessible digital registration and outreach infrastructure, while academic researchers lacked a fast way to match across hundreds of faculty publications.",
    approach:
      "Owned end-to-end architecture and deployment of bocciaindia.com, state federation portals, and Punjab Para Sports Association workflows. Built SRME using Playwright scrapers and transformer embeddings indexing 500+ faculty profiles. Also shipped a direct-booking site for Brightland Hotel and growth campaigns for Sage & Soul (459K+ impressions, 8.54% CTR).",
    impact:
      "Powers official national para-sports workflows across India alongside production full-stack client systems.",
    metrics: [
      { label: "State Portals", value: "26 States" },
      { label: "SRME Index", value: "500+ Profiles" },
      { label: "Campaign Reach", value: "459K+ Impr." },
      { label: "Ad CTR", value: "8.54%" },
    ],
    stack: ["Next.js", "TypeScript", "Playwright", "NLP Embeddings", "PostgreSQL"],
    links: [
      { label: "Boccia Portal", href: "https://bocciaindia.com/", primary: true },
      {
        label: "SRME GitHub",
        href: "https://github.com/gurarpitzz/semantic-research-matchmaking-engine",
      },
      { label: "SRME Case Study", href: "/projects/srme" },
    ],
    gallery: [
      {
        src: "/projects/srme.webp",
        alt: "SRME semantic search interface",
        caption: "Semantic Research Matchmaking Engine indexing 500+ faculty profiles.",
      },
    ],
  },
];

export const RESEARCH_ITEMS: ResearchItem[] = [
  {
    id: "patent",
    kind: "patent",
    badge: "Patent Pending · Dec 2026",
    title: "Adaptive Autonomous Scientific Discovery Systems and Methods",
    venue: "Indian Patent Application No. 202611147658",
    date: "Filed Dec 2026",
    summary:
      "Co-developed autonomous scientific discovery engine with Mehardeep Singh. Directly powered the combinatorial searches behind our record-breaking quantum error correction and multi-party entanglement manuscripts.",
    metrics: ["Indian Patent App. 202611147658", "Co-inventor: Mehardeep Singh"],
    links: [{ label: "IP India Registry", href: "https://iprsearch.ipindia.gov.in/" }],
  },
  {
    id: "protein-dynamics",
    kind: "paper",
    badge: "Revised & Resubmitted · Springer Nature",
    title: "Scalable Contact-Gated Stochastic Operators for Macromolecular Protein Dynamics",
    venue: "Journal of Molecular Modeling (Springer Nature) · bioRxiv Preprint",
    date: "Nov 2026",
    summary:
      "Co-authored benchmark study across 890,000 frames (15 systems, 13 proteins). Self-developed sparse contact-graph estimator reduced storage 53.8× and peak memory 11× (5.47 vs 60.47 MiB), outperforming 5 baselines across 20/20 time blocks.",
    metrics: ["890K frames", "53.8× smaller storage", "11× lower peak RAM", "20/20 blocks"],
    links: [
      {
        label: "bioRxiv Preprint",
        href: "https://www.biorxiv.org/content/10.64898/2026.11.01.763458v1",
      },
      { label: "GitHub", href: "https://github.com/gurarpitzz" },
    ],
  },
  {
    id: "qec",
    kind: "paper",
    badge: "Under Review · Elsevier",
    title: "Quantum Error Correction — Large-Scale Search (7 New Record Codes)",
    venue: "Finite Fields and Their Applications (Elsevier, FFA-26-917)",
    date: "2026",
    summary:
      "Co-authored 7 new quantum codes breaking long-standing Grassl codetables.de records using our patent-pending engine. Exhaustively verified across 20.2B discrete states in C++20 and standalone Lean 4.16.0 proofs with zero unproven steps.",
    metrics: ["7 record Grassl codes", "20.2B states checked", "Lean 4.16.0 verified"],
    links: [{ label: "GitHub", href: "https://github.com/gurarpitzz" }],
  },
  {
    id: "ame",
    kind: "paper",
    badge: "Under Review · IOP",
    title: "Multi-Party Quantum Entanglement — AME(15,8) & AME(17,8)",
    venue: "Journal of Physics A (IOP, JPhysA-127221)",
    date: "2026",
    summary:
      "Co-authored two maximally entangled states solving open Huber–Wyderka benchmarks (crossing n = 2q), classifying all 2.4M candidates with Python/C++17 verifiers and Lean 4.16.0 proofs. Revised after pre-submission review from Prof. Felix Huber (table co-maintainer).",
    metrics: ["AME(15,8) & AME(17,8)", "2.4M candidates", "Reviewed by Prof. F. Huber"],
    links: [{ label: "GitHub", href: "https://github.com/gurarpitzz" }],
  },
  {
    id: "dgeneric",
    kind: "library",
    badge: "Open-Source Library · JAX",
    title: "dGENERIC — Structure-Preserving Multiphysics Library",
    venue: "Zenodo · GitHub",
    date: "2026",
    summary:
      "Co-authored open-source JAX library enforcing energy and entropy conservation (< 10⁻¹³) by construction to eliminate long-horizon numerical solver drift.",
    metrics: ["Energy drift < 10⁻¹³", "JAX / Python"],
    links: [{ label: "GitHub", href: "https://github.com/gurarpitzz" }],
  },
  {
    id: "ieee-review",
    kind: "review",
    badge: "Peer Reviewer · Apr 2026 – Present",
    title: "IEEE Access — Manuscript Peer Review",
    venue: "IEEE Access (5+ manuscripts reviewed)",
    date: "2026",
    summary:
      "Evaluated methodology, experimental rigor, and reproducibility on manuscripts covering LLM-assisted source code accessibility, generative audio-to-video models, and smartphone vibrotactile stimulation.",
    metrics: ["5+ manuscripts reviewed", "Methodology & Reproducibility"],
    links: [],
    thumbnails: [
      {
        src: "/media/ieee-reviewer.webp",
        alt: "IEEE Access Certificate of Reviewer Recognition",
        caption: "IEEE Access — Certificate of Reviewer Recognition (Gurarpit Singh).",
      },
    ],
  },
  {
    id: "conferences",
    kind: "recognition",
    badge: "Presentations & Certificates",
    title: "9th EMPOWER (IIT Delhi) · ICMR HQ · Secure Bharat 1st Prize",
    venue: "National Research & Assistive Tech Venues",
    date: "Apr – Dec 2026",
    summary:
      "Research poster on temporal signal synthesis for tactile Braille at EMPOWER 2026 (IIT Delhi, signed by Prof. M. Balakrishnan); 1st Prize Certificate (₹75,000) at Secure Bharat Hackathon 2026 (ISB × Punjab Police Cyber Crime); invited demo at ICMR HQ Assistive Tech Showcase 2026; Finalist at Purple Fest Delhi 2026 (NAB).",
    metrics: ["IIT Delhi Poster", "Secure Bharat 1st Prize", "ICMR HQ Invited", "Purple Fest Finalist"],
    links: [],
    thumbnails: [
      {
        src: "/media/empower-cert.webp",
        alt: "EMPOWER 2026 IIT Delhi Certificate of Recognition",
        caption: "9th EMPOWER Conference, IIT Delhi — Certificate of Recognition.",
      },
      {
        src: "/media/secure-bharat-cert.webp",
        alt: "Secure Bharat Hackathon 2026 First Prize Certificate",
        caption: "Secure Bharat Hackathon 2026 — 1st Prize Certificate (ISB × Punjab Police).",
      },
      {
        src: "/media/empower-poster.webp",
        alt: "Presenting research poster at EMPOWER 2026 IIT Delhi",
        caption: "Live poster presentation at NCAHT, IIT Delhi.",
      },
    ],
  },
];

export const EXPERIENCE_STOPS: ExperienceStop[] = [
  {
    role: "Research & Data Science Associate",
    org: "Indian Council of Medical Research (ICMR)",
    logo: "/logos/icmr.svg",
    logoAlt: "ICMR official logo",
    location: "New Delhi",
    period: "Jun 2026 – Present",
    badge: "Current role",
    current: true,
    summary:
      "Built Python (pandas, NumPy) dedup & anomaly pipelines replacing R/Excel for India's national WHO rATA survey.",
    highlights: [
      "Led state-level data-quality audits & hypothesis validation against WHO standards.",
      "Delivered technical briefings directly to senior ICMR leadership.",
    ],
  },
  {
    role: "Adobe Student Insider",
    org: "Adobe",
    logo: "/logos/adobe.svg",
    logoAlt: "Adobe logo",
    location: "India · Hybrid",
    period: "Oct 2026 – Present",
    badge: "Top 100 / 19k+",
    current: true,
    summary:
      "1 of 4 selected nationwide to deliver an Ignite Talk at Adobe's inaugural Student Insider Summit.",
    extraPoint:
      "Partner with Adobe product teams via ongoing 1-on-1 AI product feedback sessions and Student Spaces prompt/UX audits—surfacing engineering issues, edge-case bugs, and user workflows into actionable product roadmap recommendations.",
    highlights: [
      "Partner with Adobe product teams via ongoing 1-on-1 AI product feedback sessions and Student Spaces prompt/UX audits—surfacing engineering issues, edge-case bugs, and user workflows into actionable product roadmap recommendations.",
    ],
  },
  {
    role: "Technical Project Collaboration",
    org: "State Cyber Crime Division, Punjab Police",
    logo: "/logos/punjab-police.webp",
    logoAlt: "Punjab Police official emblem",
    location: "SAS Nagar (Hybrid)",
    period: "May – Aug 2026",
    summary:
      "Scoped HEX 2.0 with investigators—unifying PostgreSQL, Neo4j, and Qdrant in Python/FastAPI.",
    highlights: [
      "Built STT, OCR & crypto-tracing AI copilot drafting citation-backed FIR reports with SHA-256 trails.",
    ],
  },
  {
    role: "Lead Systems & Web Developer",
    org: "Boccia Sports Federation of India",
    logo: "/logos/bsfi.webp",
    logoAlt: "Boccia Sports Federation of India logo",
    location: "Independent · Remote",
    period: "Jan 2024 – Present",
    badge: "Ongoing",
    summary:
      "Owned end-to-end delivery of bocciaindia.com and scaled platforms across 26 state associations.",
    highlights: [
      "Also delivered Punjab Para Sports Association workflows, Brightland Hotel booking site & Sage & Soul growth.",
    ],
  },
  {
    role: "Bachelor of Computer Applications (BCA)",
    org: "VIPS-TC, GGSIPU",
    logo: "/logos/vips.webp",
    logoAlt: "VIPS-TC logo",
    location: "New Delhi",
    period: "2024 – Jul 2027",
    summary:
      "CGPA 9.24 / 10. Focus: Algorithms, DBMS (SQL), Statistics, Python, and Systems Design.",
    highlights: [
      "Foundations: DAV Public School (12th) · St. Edward's School, Shimla (10th).",
    ],
  },
];

export const MOMENTS_GALLERY: MomentItem[] = [
  {
    id: "adobe-ignite",
    title: "Adobe Ignite Talk Stage",
    subtitle: "1 of 4 speakers from 19,000+ applicants",
    date: "Oct 2026",
    src: "/media/adobe-ignite-stage.webp",
    alt: "Gurarpit Singh delivering an Ignite Talk on stage at Adobe Summit",
    caption:
      "Delivering an Ignite Talk at Adobe's inaugural Student Insider Summit in Noida (top 0.5% nationwide).",
    span: "hero",
    type: "photo",
  },
  {
    id: "ihfc-video",
    title: "VibroBraille Pitch — IIT Delhi",
    subtitle: "IHFC × Google for Developers (Play video)",
    date: "2026",
    src: "/media/purplefest-poster.webp",
    alt: "VibroBraille pitch video thumbnail",
    caption:
      "Turning audio and text into tactile Braille — watch the YouTube Shorts pitch from IIT Delhi IHFC × Google for Developers.",
    span: "tall",
    type: "youtube",
    youtubeId: "MyKCHYmTrJI",
  },
  {
    id: "icmr-demo",
    title: "ICMR HQ Assistive Tech Showcase",
    subtitle: "Invited live demo to ADG Dr. Sanghamitra Pati",
    date: "Sep 2026",
    src: "/media/icmr-demo-adg.webp",
    alt: "Demonstrating VibroBraille to ICMR leadership",
    caption:
      "Demonstrating VibroBraille live to Dr. Sanghamitra Pati (Additional Director General, ICMR) and Dr. Ravinder Singh at ICMR HQ, New Delhi.",
    span: "wide",
    type: "photo",
  },
  {
    id: "adobe-wall",
    title: "Adobe Student Insider Summit",
    subtitle: "Noida · Product & Community",
    date: "Oct 2026",
    src: "/media/adobe-red-wall.webp",
    alt: "Gurarpit Singh in front of the iconic Adobe red wall",
    caption: "Selected among 100 of 19,000+ applicants nationwide as an Adobe Student Insider.",
    span: "normal",
    type: "photo",
  },
  {
    id: "empower-poster",
    title: "9th EMPOWER Conference",
    subtitle: "Research Poster · IIT Delhi",
    date: "Oct 2026",
    src: "/media/empower-poster.webp",
    alt: "Presenting research poster at EMPOWER 2026 IIT Delhi",
    caption:
      "Presenting 'Temporal Signal Synthesis for Tactile Braille' at EMPOWER 2026, NCAHT, IIT Delhi.",
    span: "normal",
    type: "photo",
  },
  {
    id: "secure-bharat",
    title: "Secure Bharat Hackathon 2026",
    subtitle: "1st Prize · ₹75,000 · Team AETHER",
    date: "Apr 2026",
    src: "/media/secure-bharat-award.webp",
    alt: "Winning 1st Prize at Secure Bharat Hackathon 2026",
    caption:
      "1st Prize with ISB Mohali, Punjab Police Cyber Crime Division, and CyberPeace for AETHER adaptive cyber-deception.",
    span: "wide",
    type: "photo",
  },
  {
    id: "chandigarh-pitch",
    title: "Chandigarh Police Hackathon",
    subtitle: "Top 15 / 583 Teams · ₹20,000 Grant",
    date: "Sep 2026",
    src: "/media/chandigarh-pitch.webp",
    alt: "Live pitch at Chandigarh Police National Hackathon",
    caption:
      "Pitching ARGUS live in front of our real-time telemetry and deception dashboard at UIET Panjab University.",
    span: "normal",
    type: "photo",
  },
  {
    id: "school-pilot",
    title: "VibroBraille School Pilot",
    subtitle: "Rashtriya Virjanand Andh Kanya Vidyalaya",
    date: "May 2026",
    src: "/media/vibro-school-pilot.webp",
    alt: "Student testing VibroBraille during Delhi school pilot",
    caption:
      "Class 12 visually impaired students learned VibroBraille in 15–20 minutes and went on to teach Class 8 peers.",
    span: "normal",
    type: "photo",
  },
  {
    id: "navathon-gold",
    title: "GGSIPU Navantra Ideathon",
    subtitle: "1st Position Gold Medals · IEEE",
    date: "May 2026",
    src: "/media/vibro-navathon-gold.webp",
    alt: "1st place gold medals at GGSIPU Navantra Ideathon",
    caption: "Awarded 1st Position at GGSIPU Navantra Ideathon (in association with IEEE).",
    span: "normal",
    type: "photo",
  },
  {
    id: "purplefest-stage",
    title: "Purple Fest Delhi 2026",
    subtitle: "I-Stem AI Social Impact Finalist",
    date: "Dec 2026",
    src: "/media/purplefest-stage.webp",
    alt: "I-Stem Purple Fest Delhi 2026 finalists stage",
    caption:
      "Finalist (top 8 alongside IIT/NIT startups) at I-Stem × NAB Delhi, Vishwa Yuvak Kendra. Click to watch the pitch post on LinkedIn.",
    span: "normal",
    type: "linkedin-video",
    externalHref:
      "https://www.linkedin.com/feed/update/urn:li:activity:7536083808375255040/",
  },
  {
    id: "adobe-1on1",
    title: "Adobe Student Spaces 1-on-1",
    subtitle: "AI Product Feedback Session",
    date: "Dec 2026",
    src: "/media/adobe-product-1on1.webp",
    alt: "1-on-1 AI product feedback with Adobe AI PM",
    caption:
      "Surfacing prompt, UX, and edge-case feedback directly to Adobe's AI product team.",
    span: "normal",
    type: "photo",
  },
];

export const AI_KNOWLEDGE: { keywords: string[]; answer: string }[] = [
  {
    keywords: ["icmr", "who", "rata", "survey", "work", "current", "job", "role"],
    answer:
      "Gurarpit is a Research & Data Science Associate at the Indian Council of Medical Research (ICMR) (Jun 2026 – Present). He built Python (pandas, NumPy) deduplication and anomaly pipelines replacing R/Excel sheets for India's national WHO rATA assistive technology survey, and leads state-level audits and briefings for senior ICMR leaders.",
  },
  {
    keywords: ["adobe", "insider", "ignite", "talk", "summit", "spaces"],
    answer:
      "He is an Adobe Student Insider (Oct 2026 – Present), selected among 100 of 19,000+ applicants nationwide (top 0.5%) and 1 of 4 chosen to deliver an Ignite Talk at Adobe's inaugural Student Insider Summit in Noida. He runs ongoing 1-on-1 AI product feedback and Student Spaces prompt/UX audits with Adobe product teams.",
  },
  {
    keywords: ["patent", "quantum", "ame", "lean 4", "protein", "biorxiv", "paper", "research", "publication", "dgeneric", "ieee"],
    answer:
      "Gurarpit has Indian Patent Application 202611147658 pending (Dec 2026) with Mehardeep Singh, plus 4 major research tracks: (1) Protein dynamics (bioRxiv, revised & resubmitted to Springer JMM — 53.8× storage cut, 11× RAM cut); (2) Quantum Error Correction (Elsevier FFA — 7 record Grassl codes, 20.2B states + Lean 4.16.0); (3) AME(15,8) & AME(17,8) entanglement (IOP JPhysA — 2.4M candidates + Lean 4.16.0); (4) dGENERIC JAX library (< 10⁻¹³ drift). He has also peer-reviewed 5+ manuscripts for IEEE Access.",
  },
  {
    keywords: ["ares", "lean", "compression", "qwen", "claude", "eval", "calibration"],
    answer:
      "Project LEAN implements knapsack-style precision allocation + an 18 KB BM25 store (+4.2 pp routing gain on Qwen2.5-3B, Cliff's δ = 1.0, and Qwen2.5-7B in 3.84 GiB VRAM) plus a reproducible Claude eval harness. ARES is his lead-authored calibrated multimodal verifier (0.9010 Macro-F1, 0.0312 ECE, 13 datasets, 3,560 req/s batched, 110 pytest tests; under review at Springer Cognitive Computation).",
  },
  {
    keywords: ["vibrobraille", "braille", "school", "empower", "purple fest", "navathon", "assistive"],
    answer:
      "VibroBraille Hybrid converts text, math, and camera input into smartphone Braille vibrations at <100 ms WebSocket latency. It won 1st Prize at GGSIPU Navantra Ideathon (IEEE), was learned in 15–20 minutes by Class 12 students at Rashtriya Virjanand Andh Kanya Vidyalaya, and was showcased at EMPOWER 2026 (IIT Delhi), ICMR HQ, IHFC × Google for Developers, and Purple Fest Delhi 2026.",
  },
  {
    keywords: ["police", "hex", "argus", "aether", "hackathon", "cyber", "secure bharat", "chandigarh"],
    answer:
      "He collaborated with the State Cyber Crime Division, Punjab Police on HEX 2.0 (PostgreSQL + Neo4j + Qdrant + SHA-256 citation-backed FIR copilot). He won 1st Prize (₹75,000) at Secure Bharat Hackathon 2026 for AETHER (adaptive RL/LLM honeypot) and placed Top 15/583 (₹20,000 grant) at the Chandigarh Police National Hackathon for ARGUS.",
  },
  {
    keywords: ["education", "college", "vips", "cgpa", "gpa", "graduate", "graduation", "bca", "school"],
    answer:
      "Gurarpit is pursuing his Bachelor of Computer Applications (BCA) at VIPS-TC, GGSIPU, New Delhi, graduating July 2027 with a CGPA of 9.24 / 10. He previously attended DAV Public School (12th) and St. Edward's School, Shimla (10th).",
  },
  {
    keywords: ["contact", "email", "phone", "hire", "reach", "resume", "linkedin", "github"],
    answer:
      "You can reach Gurarpit at gurarpit.sml@gmail.com or +91 9805074750 (New Delhi, India). His profiles are linkedin.com/in/gurarpitsinghh, github.com/gurarpitzz, and gurarpit.in/resume.",
  },
  {
    keywords: ["boccia", "freelance", "web", "brightland", "sage"],
    answer:
      "Since Jan 2024, Gurarpit has owned end-to-end delivery of the official Boccia Sports Federation of India portal (bocciaindia.com), scaled across 26 state associations and the Punjab Para Sports Association. Independently, he also built Brightland Hotel's direct-booking site and ran Meta Ads for Sage & Soul (459K+ impressions, 8.54% CTR).",
  },
];

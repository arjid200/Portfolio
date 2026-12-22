/**
 * ============================================================================
 * ARJID BIJU (arjid200) — CENTRALIZED PORTFOLIO CONTENT
 * ============================================================================
 * Edit this file to update bio details, projects, certifications, edits,
 * and technical stack. All components pull directly from these exports.
 */

export const PROFILE = {
  wordmark: 'ARJID_//',
  name: 'Arjid Biju',
  handle: 'arjid200',
  role: '3rd-Year BCA Student & Visual Builder',
  headline: 'Engineering kinetic interfaces & visual narratives.',
  bio: '3rd-year BCA student at Swamy Saswathikananda College, Poothotta (MG University), and freelance video editor & builder based in Kochi, India. Focused on high-motion web applications, data-driven tooling, and cinema-grade post-production.',
  location: 'KOCHI, IN',
  timezone: 'Asia/Kolkata',
  statusText: 'SYSTEM ONLINE // AVAILABLE FOR COLLAB',
  email: 'arjid2006@gmail.com',
  resumeUrl: '/Arjid_Biju_Resume.pdf',
  socials: {
    github: 'https://github.com/arjid200',
    instagram: 'https://instagram.com/arjid__',
    linkedin: 'https://www.linkedin.com/in/arjidbiju/',
    youtube: 'https://www.youtube.com/@Arjid_',
  },
};

export const MARQUEE_STACK = [
  'REACT',
  'PYTHON',
  'SQL',
  'ANIME.JS',
  'FRAMER MOTION',
  'DAVINCI RESOLVE',
  'VITE',
  'TAILWIND',
];

/**
 * PROJECTS
 * Add new projects by appending an object to this array.
 * `featured: true` spans wider in the asymmetric Bento grid on desktop.
 * Drop a screenshot URL into `imageUrl` when ready.
 */
export const PROJECTS = [
  {
    id: 'virunnu',
    index: '01',
    title: 'Virunnu',
    category: 'WORKFORCE PLATFORM',
    year: '2026',
    tagline: 'On-demand catering workforce coordination & shift payout engine.',
    summary:
      'On-demand catering workforce web platform linking agencies and event crew for shift booking, venue check-in, and payout tracking. Built to streamline real-time staffing logistics for high-volume hospitality events.',
    stack: ['React', 'Anime.js', 'Python', 'SQLite'],
    repoUrl: 'https://github.com/arjid200/virunnu',
    liveUrl: null, // Optional: add live deployment URL
    imageUrl: null, // Optional: drop project preview image URL here
    featured: true,
    metrics: [
      { label: 'MODULE', value: 'SHIFT + PAYOUT' },
      { label: 'BACKEND', value: 'PYTHON / SQLITE' },
      { label: 'STATUS', value: 'ACTIVE BUILD' },
    ],
  },
  {
    id: 'terrasleuth',
    index: '02',
    title: 'TerraSleuth',
    category: 'CLIMATE TELEMETRY',
    year: '2026',
    tagline: '30-year NASA POWER & MERRA-2 climate trend analysis.',
    summary:
      'Interactive climate trend analysis web app powered by 30-year NASA POWER & MERRA-2 datasets for Kochi, the Amazon, and the Arctic. Engineered for the 2026 NASA International Space Apps Challenge to surface regional anomalies clearly.',
    stack: ['React', 'Data Viz', 'NASA API'],
    repoUrl: 'https://github.com/arjid200/TerraSleuth',
    liveUrl: null, // Optional: add live deployment URL
    imageUrl: null, // Optional: drop project preview image URL here
    featured: false,
    metrics: [
      { label: 'DATASET', value: '30-YR MERRA-2' },
      { label: 'REGIONS', value: 'KOCHI / AMAZON / ARCTIC' },
      { label: 'EVENT', value: 'SPACE APPS 2026' },
    ],
  },
  {
    id: 'f1-pulse',
    index: '03',
    title: 'F1-Pulse',
    category: 'TELEMETRY COMPANION',
    year: '2026',
    tagline: 'Formula 1 race schedule countdown & Android companion.',
    summary:
      'Formula 1 race schedule countdown dashboard and mobile companion app with IST timezone support, packaged for Android via Capacitor. Designed for zero-friction session tracking across Grand Prix weekends.',
    stack: ['React', 'Capacitor', 'JS'],
    repoUrl: 'https://github.com/arjid200/F1-Pulse',
    liveUrl: null, // Packaged as an Android APK (no web live URL)
    imageUrl: null, // Optional: drop project preview image URL here
    featured: false,
    metrics: [
      { label: 'TIMEZONE', value: 'IST NATIVE' },
      { label: 'TARGET', value: 'WEB + ANDROID' },
      { label: 'RUNTIME', value: 'CAPACITOR' },
    ],
  },
  {
    id: 'nyxplayer',
    index: '04',
    title: 'NYXplayer',
    category: 'ANDROID TV // MEDIA',
    year: '2026',
    tagline: 'Telegram-backed media player for Google TV & Android TV.',
    summary:
      'A Telegram-backed media player for Google TV & Android TV built with Jetpack Compose, Media3 (ExoPlayer + FFmpeg), and TDLib. Engineered for lean-back TV navigation and native media playback.',
    stack: ['Kotlin', 'Jetpack Compose', 'Media3', 'TDLib'],
    repoUrl: 'https://github.com/arjid200/NYXplayer',
    liveUrl: null,
    imageUrl: null,
    featured: true,
    metrics: [
      { label: 'PLATFORM', value: 'GOOGLE / ANDROID TV' },
      { label: 'ENGINE', value: 'MEDIA3 + FFMPEG' },
      { label: 'BACKEND', value: 'TDLIB (TELEGRAM)' },
    ],
  },
];

/**
 * EXPERIENCE / INTERNSHIPS
 */
export const EXPERIENCE = [
  {
    id: 'wahy-lab-solutions',
    index: 'EXP // 01',
    role: 'Python Full-Stack Developer Intern',
    company: 'Wahy Lab Solutions',
    location: 'Padamugal, Kakkanad, Kochi',
    period: '01/04/2026 — 13/05/2026',
    duration: '240 HOURS',
    summary:
      'Completed a 240-hour Python Full-Stack internship at Wahy Lab Solutions (ISO 9001:2015 certified) in fulfillment of BCA 5th Semester curriculum requirements.',
    tags: ['Python', 'Full-Stack', '240 Hours', 'Kochi'],
    imageUrl: '/certs/wahy-internship-2026.jpg',
  },
];

/**
 * CERTIFICATIONS
 * Render as technical credential tickets.
 * Drop a certificate image URL into `imageUrl` and a verification link into `verifyUrl`.
 */
export const CERTIFICATIONS = [
  {
    id: 'cyber-first-responder',
    code: 'CERT // 01',
    category: 'CYBERSECURITY',
    title: 'Cyber First Responder',
    issuer: 'Kerala Police // Cyber Division',
    date: 'NOV 2026',
    credentialId: 'KP-CFR-2026',
    status: 'VERIFIED',
    description:
      'Completed the Kerala Police Cyber First Responder awareness programme and cyber safety pledge covering incident triage and foundational cyber defense.',
    imageUrl: '/certs/cyber-first-responder.jpg',
    verifyUrl: '#',
  },
  {
    id: 'nasa-space-apps-2026',
    code: 'CERT // 02',
    category: 'HACKATHON',
    title: 'NASA International Space Apps Challenge (2026)',
    issuer: 'NASA Space Apps — Kochi Local Event',
    date: '14–15 NOV 2026',
    credentialId: 'LUNA-LEAD-2026',
    status: 'GALACTIC PROBLEM SOLVER',
    description:
      'Participant and Team "Luna." Lead at the Kochi Local Event (Nov 2026), architecting TerraSleuth using 30-year NASA Earth observation datasets.',
    imageUrl: '/certs/nasa-2026.png',
    verifyUrl: '#',
  },
  {
    id: 'solution-challenge-2026',
    code: 'CERT // 03',
    category: 'HACKATHON',
    title: 'Solution Challenge 2026: Build with AI',
    issuer: 'Google for Developers // Hack2skill',
    date: '22 JUL 2026',
    credentialId: '2026H2S07SCBWAI-PS15445',
    status: 'PROTOTYPE SUBMITTED',
    description:
      'Awarded for successful prototype submission in Solution Challenge 2026: Build with AI, solving real-world problems with Gemini AI.',
    imageUrl: '/certs/solution-challenge-2026.jpg',
    verifyUrl: '#',
  },
  {
    id: 'google-cloud-gen-ai-academy-2026',
    code: 'CERT // 04',
    category: 'HACKATHON',
    title: 'Google Cloud Gen AI Academy APAC 2026 — Cohort 1',
    issuer: 'Google Cloud // Hack2skill',
    date: '19 MAY 2026',
    credentialId: '2026H2S05GCGENAIAPACC1-P00741',
    status: 'HACKATHON PARTICIPANT',
    description:
      'Participated in the Google Cloud Gen AI Academy APAC 2026 Cohort 1 Hackathon, building real-world AI solutions on Google Cloud.',
    imageUrl: '/certs/genai-academy-2026.jpg',
    verifyUrl: '#',
  },
  {
    id: 'nasa-space-apps-2024',
    code: 'CERT // 05',
    category: 'HACKATHON',
    title: 'NASA International Space Apps Challenge (2024)',
    issuer: 'NASA Space Apps Challenge',
    date: '05–06 OCT 2024',
    credentialId: 'GALACTIC-SOLVER-2024',
    status: 'GALACTIC PROBLEM SOLVER',
    description:
      'Developed an innovative project addressing the UN Sustainable Development Goals (SDGs) using space technologies.',
    imageUrl: '/certs/nasa-2024.jpg',
    verifyUrl: '#',
  },
  {
    id: 'offenso-nmap-2025',
    code: 'CERT // 06',
    category: 'CYBERSECURITY',
    title: 'Nmap Deep-Dive: Master Network Scanning Like a Pro',
    issuer: 'Offenso Hackers Academy Pvt Ltd.',
    date: '12 DEC 2025',
    credentialId: 'OFFENSO-NMAP-2025',
    status: 'VERIFIED',
    description:
      'Completed intensive cybersecurity webinar focused on network discovery, port scanning, and reconnaissance with Nmap.',
    imageUrl: '/certs/offenso-nmap-2025.jpg',
    verifyUrl: '#',
  },
  {
    id: 'warnetics-cyber-carnival-2025',
    code: 'CERT // 07',
    category: 'CYBERSECURITY',
    title: '3-Day Cyber Carnival Webinar',
    issuer: 'Warnetics Pvt. Ltd. // Hackrealm Academy',
    date: '14–28 DEC 2025',
    credentialId: 'HWC25120067',
    status: 'VERIFIED',
    description:
      'Completed 3-day cybersecurity sessions covering Wi-Fi hacking, APK backdoor injection, phishing simulation, and dark web exploration.',
    imageUrl: '/certs/hackrealm-cyber-carnival-2025.png',
    verifyUrl: '#',
  },
  {
    id: 'quizoff-2026',
    code: 'CERT // 08',
    category: 'AI & TECH',
    title: "QuizOff 2026: India's Biggest AI Quiz",
    issuer: 'CampusCrew // Unstop',
    date: '19 JUL 2026',
    credentialId: 'UNSTOP-QUIZOFF-2026',
    status: '525K+ PARTICIPANTS',
    description:
      'Competed in QuizOff 2026 hosted on Unstop alongside 5,25,000+ students from 48,500+ institutions globally.',
    imageUrl: '/certs/campuscrew-quizoff-2026.png',
    verifyUrl: '#',
  },
  {
    id: 'asap-kerala-wysd-2025',
    code: 'CERT // 09',
    category: 'AI & TECH',
    title: 'AI & Digital Skills — World Youth Skills Day 2025',
    issuer: 'ASAP Kerala // CIRCLE Campaign',
    date: '2025',
    credentialId: 'ASAP-WYSD-2025',
    status: 'PARTICIPANT',
    description:
      'Attended the peer-learning session on AI and Digital Skills organized by ASAP Kerala at Swamy Saswathikananda College.',
    imageUrl: '/certs/asap-wysd-2025.jpg',
    verifyUrl: '#',
  },
  {
    id: 'techyspot-ai-masterclass-2024',
    code: 'CERT // 10',
    category: 'AI & TECH',
    title: '2-Day Online Masterclass on AI Tools',
    issuer: 'TechySpot',
    date: '26–27 OCT 2024',
    credentialId: 'TECHYSPOT-AI-2024',
    status: 'PARTICIPANT',
    description:
      'Completed 2-day online masterclass on AI-powered learning workflows and productivity tools.',
    imageUrl: '/certs/techyspot-ai-2024.png',
    verifyUrl: '#',
  },
  /*
  // TEMPLATE — Uncomment and fill in to add another certification:
  {
    id: 'new-cert-slug',
    code: 'CERT // 11',
    category: 'AI & TECH',
    title: 'Certification Title',
    issuer: 'Issuing Organization',
    date: 'MMM YYYY',
    credentialId: 'CRED-ID-000',
    status: 'VERIFIED',
    description: 'Short 1-2 sentence summary of what this credential validates.',
    imageUrl: null,
    verifyUrl: 'https://example.com/verify',
  },
  */
];

/**
 * GOOGLE CLOUD SKILL & COMPLETION BADGES (skills.google)
 */
export const CLOUD_BADGES = [
  {
    id: 'gc-adk-agents',
    title: 'Engineer AI Agents with Agent Development Kit (ADK)',
    tier: 'SKILL BADGE · INTERMEDIATE',
    date: 'APR 2026',
    imageUrl: '/certs/gc-adk-skill-badge.png',
    verifyUrl: 'https://www.skills.google/public_profiles/8f15ed50-fc60-4ea6-aa2a-32cf70bec226/badges/23760508',
  },
  {
    id: 'gc-arcade-base-camp',
    title: 'Arcade Base Camp April 2026',
    tier: 'GOOGLE SKILLS ARCADE',
    date: 'APR 2026',
    verifyUrl: 'https://www.skills.google/public_profiles/8f15ed50-fc60-4ea6-aa2a-32cf70bec226/badges/23869475',
  },
  {
    id: 'gc-intro-ai-agents',
    title: 'Introduction to AI Agents',
    tier: 'COMPLETION BADGE',
    date: '2026',
    verifyUrl: 'https://www.skills.google/public_profiles/8f15ed50-fc60-4ea6-aa2a-32cf70bec226/badges/28954593',
  },
  {
    id: 'gc-gemini-dsar',
    title: 'Use Gemini for Legal Data and DSAR Responses',
    tier: 'COMPLETION BADGE',
    date: 'NOV 2026',
    verifyUrl: 'https://www.skills.google/public_profiles/8f15ed50-fc60-4ea6-aa2a-32cf70bec226/badges/29682366',
  },
  {
    id: 'gc-gemini-horizon',
    title: 'Use Gemini for Legal Regulatory Horizon Scanning',
    tier: 'COMPLETION BADGE',
    date: 'NOV 2026',
    verifyUrl: 'https://www.skills.google/public_profiles/8f15ed50-fc60-4ea6-aa2a-32cf70bec226/badges/29682353',
  },
  {
    id: 'gc-gemini-nda',
    title: 'Draft NDA Documents with Gemini',
    tier: 'COMPLETION BADGE',
    date: 'NOV 2026',
    verifyUrl: 'https://www.skills.google/public_profiles/8f15ed50-fc60-4ea6-aa2a-32cf70bec226/badges/29682454',
  },
  {
    id: 'gc-gemini-redact',
    title: 'Use Gemini to Redact Legal Documents',
    tier: 'COMPLETION BADGE',
    date: 'NOV 2026',
    verifyUrl: 'https://www.skills.google/public_profiles/8f15ed50-fc60-4ea6-aa2a-32cf70bec226/badges/29682433',
  },
  {
    id: 'gc-gemini-contract',
    title: 'Contract Review and Playbook Creation with Gemini',
    tier: 'COMPLETION BADGE',
    date: 'NOV 2026',
    verifyUrl: 'https://www.skills.google/public_profiles/8f15ed50-fc60-4ea6-aa2a-32cf70bec226/badges/29682390',
  },
];

/**
 * CREATIVE / VIDEO EDITING SHOWCASE
 */
export const CREATIVE_EDITS = [
  {
    id: 'casa-2023',
    index: 'EDIT // 01',
    title: 'CASA: A Sweet Heaven (2023)',
    role: 'Editor & Colorist',
    tool: 'DaVinci Resolve',
    summary:
      'Short film edited and color-graded in DaVinci Resolve (cataloged on YouTube, IMDb & Letterboxd). Crafted pacing, narrative rhythm, and final color grade.',
    tags: ['Short Film', 'Color Grading', 'YouTube', 'IMDb', 'Letterboxd'],
    linkUrl: 'https://youtu.be/5E8lsQvd3WM',
    links: [
      { label: 'Watch on YouTube', url: 'https://youtu.be/5E8lsQvd3WM' },
      { label: 'IMDb', url: 'https://www.imdb.com/title/tt26887543/' },
      { label: 'Letterboxd', url: 'https://letterboxd.com/film/casa-a-sweet-heaven/' },
    ],
    thumbnailUrl: null, // Optional: add film still URL here
  },
  {
    id: 'youtube-edits',
    index: 'EDIT // 02',
    title: 'Visual Edits & Motion Reels',
    role: 'Freelance Video Editor',
    tool: 'DaVinci Resolve // Fusion',
    summary:
      'Ongoing cuts, rhythm-driven edits, color grades, and visual experiments published on YouTube (@Arjid_). Available for commercial, narrative, and creator post-production.',
    tags: ['Post-Production', 'Color Grade', 'Sound Design', 'YouTube'],
    linkUrl: 'https://www.youtube.com/@Arjid_',
    thumbnailUrl: null,
  },
];

/**
 * TECHNICAL ARSENAL / SKILLS GRID
 */
export const ARSENAL = [
  {
    group: 'FRONTEND & MOTION',
    items: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Anime.js', 'Lenis'],
  },
  {
    group: 'BACKEND & DATA',
    items: ['Python', 'SQL / SQLite', 'REST / NASA APIs', 'Capacitor (Android)'],
  },
  {
    group: 'POST-PRODUCTION',
    items: ['DaVinci Resolve', 'Color Grading', 'Narrative Editing', 'Sound Sync'],
  },
];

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
    liveUrl: null, // Optional: add live deployment URL
    imageUrl: null, // Optional: drop project preview image URL here
    featured: false,
    metrics: [
      { label: 'TIMEZONE', value: 'IST NATIVE' },
      { label: 'TARGET', value: 'WEB + ANDROID' },
      { label: 'RUNTIME', value: 'CAPACITOR' },
    ],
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
    title: 'Cyber First Responder',
    issuer: 'Zoho Learn',
    date: 'NOV 2026',
    credentialId: 'ZL-CFR-2026',
    status: 'VERIFIED',
    description:
      'Verified online training modules covering incident triage, threat identification, and foundational cyber defense protocols.',
    imageUrl: null, // Drop certificate scan/image URL here
    verifyUrl: '#', // Replace '#' with official verification URL
  },
  {
    id: 'nasa-space-apps-2026',
    code: 'CERT // 02',
    title: 'NASA International Space Apps Challenge (2026)',
    issuer: 'NASA Space Apps — Kochi Local Event',
    date: 'NOV 2026',
    credentialId: 'LUNA-LEAD-2026',
    status: 'TEAM LEAD // "LUNA."',
    description:
      'Participant and Team "Luna." Lead at the Kochi Local Event (Nov 2026), architecting TerraSleuth using 30-year NASA Earth observation datasets.',
    imageUrl: null, // Drop certificate scan/image URL here
    verifyUrl: '#', // Replace '#' with official verification URL
  },
  /*
  // TEMPLATE — Uncomment and fill in to add another certification:
  {
    id: 'new-cert-slug',
    code: 'CERT // 03',
    title: 'Certification Title',
    issuer: 'Issuing Organization',
    date: 'MMM YYYY',
    credentialId: 'CRED-ID-000',
    status: 'VERIFIED',
    description: 'Short 1-2 sentence summary of what this credential validates.',
    imageUrl: null, // Optional certificate preview image URL
    verifyUrl: 'https://example.com/verify',
  },
  */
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
      'Short film edited and color-graded in DaVinci Resolve (cataloged on YouTube & TMDb). Crafted pacing, narrative rhythm, and final color grade.',
    tags: ['Short Film', 'Color Grading', 'YouTube', 'TMDb'],
    linkUrl: 'https://www.youtube.com/@Arjid_', // Link to YouTube channel / film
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

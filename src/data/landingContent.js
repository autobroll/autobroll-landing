export const APP_URL = "https://app.autobroll.io";

// Homepage "How it works" screenshots (English UI). Other pages keep videoCamSteps images.
export const HOME_PROCESS_IMAGES = [
  "https://pub-29017a168d3a4edc87594d9ff9c1f185.r2.dev/Images-Pages/Landing%20Page/PunchText/Screenshot%202026-12-08%20022608.png",
  "https://pub-29017a168d3a4edc87594d9ff9c1f185.r2.dev/Images-Pages/Landing%20Page/Broll%20et%20Export%20Page/Screenshot%202026-12-08%20023031.png",
  "https://pub-29017a168d3a4edc87594d9ff9c1f185.r2.dev/Images-Pages/Landing%20Page/Broll%20et%20Export%20Page/Screenshot%202026-12-08%20023548.png",
];

// Motion Studio teaser (coming soon) — screenshots hosted on R2.
export const MOTION_STUDIO_PREVIEWS = {
  director:
    "https://pub-29017a168d3a4edc87594d9ff9c1f185.r2.dev/Images-Pages/Landing%20Page/Faceless/Capture%20PRICE%20VALUE.png",
  timeline:
    "https://pub-29017a168d3a4edc87594d9ff9c1f185.r2.dev/Images-Pages/Landing%20Page/Faceless/Capture%20WINE%20PROJECT.png",
};

// Homepage hero: real screen capture of the Punch Text workspace (1080p60, ~1 MB, no audio).
// Tip: serve it from a custom R2 domain (e.g. media.autobroll.io) in production —
// r2.dev URLs are rate-limited and skip the Cloudflare cache.
export const HERO_VIDEO_URL =
  "https://pub-29017a168d3a4edc87594d9ff9c1f185.r2.dev/Images-Pages/Landing%20Page/Galerie%20Avant%20et%20Apres/Video%20Dynamic%20Text%20Immo%2060%20Fps.mp4";
export const HERO_POSTER_URL = "/hero-punch-text.webp";

export const navLinks = [
  { label: "Showcase", href: "#showcase" },
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
];

// Replace these placeholders with verified product and customer data.
export const proofMetrics = [
  { value: "XXK+", label: "videos created" },
  { value: "XXh", label: "saved per project" },
  { value: "XX+", label: "active creators" },
];

export const trustPlaceholders = ["Logo 01", "Logo 02", "Logo 03", "Logo 04"];

// Mock content: replace names, roles and quotes with real customer proof.
export const testimonials = [
  {
    quote:
      "Add a short customer quote here that explains the time saved and the visible improvement in their content.",
    name: "Creator name",
    role: "Role or @handle",
    result: "Result placeholder",
  },
  {
    quote:
      "Use this space for a concrete before-and-after story: workflow, turnaround time, or publishing consistency.",
    name: "Customer name",
    role: "Company or channel",
    result: "Metric placeholder",
  },
  {
    quote:
      "A third testimonial can focus on quality, ease of use, or how Autobroll replaced several separate tools.",
    name: "Editor name",
    role: "Editor or agency",
    result: "Outcome placeholder",
  },
];

export const pricingPlans = [
  {
    name: "Free",
    description: "Your first step into the studio.",
    price: "$0",
    suffix: "/ month",
    features: [
      "Try the studio on your own video",
      "Preview captions, B-roll and motion",
      "Upgrade anytime to export",
    ],
    cta: "Start free",
  },
  {
    name: "Starter",
    description: "For your everyday creative flow.",
    price: "$19",
    suffix: "/ month",
    features: [
      "Full access to Autobroll",
      "100 min of video / month",
      "Unlimited exports",
    ],
    cta: "Choose Starter",
    badge: "Recommended",
    featured: true,
  },
  {
    name: "Pro",
    description: "More room for bigger ambitions.",
    price: "$49",
    suffix: "/ month",
    features: [
      "Ideal for higher volumes",
      "300 min of video / month",
      "Unlimited exports",
    ],
    cta: "Choose Pro",
  },
];

// The Enterprise preview is only offered on the main landing page.
export const enterprisePlan = {
  description: "Built for teams at scale.",
  price: "Let's Talk",
  suffix: "Tailored pricing for your team",
  features: [
    "Custom AI Director",
    "Centralized Brand Kit",
    "Private Asset Library",
    "Team Workspaces",
    "Video Review & Approvals",
    "AI Review Agent",
    "And more...",
  ],
  cta: "Request Early Access",
};

export const faqs = [
  {
    question: "What can I create with Autobroll?",
    answer:
      "Autobroll is designed for polished talking-head edits and faceless videos, including captions, B-roll, generated visuals and motion-driven sequences.",
  },
  {
    question: "Do I keep control over the final edit?",
    answer:
      "Yes. Automation helps build the first version faster, while the workspace lets you review and refine the creative decisions before export.",
  },
  {
    question: "Do I need motion design experience?",
    answer:
      "No. Autobroll is built to make premium visual editing approachable without requiring advanced motion design skills.",
  },
  {
    question: "Can I create videos without filming myself?",
    answer:
      "Yes. Faceless mode helps turn voice-led or concept-led ideas into structured visual sequences without appearing on camera.",
  },
  {
    question: "Is there a free trial?",
    answer:
      "Yes. Autobroll includes a free trial mode that lets you explore the studio and test the editing workflow. Exporting is disabled in free trial mode.",
  },
];

export const sidebarItems = [
  { label: "Explore", href: "#showcase", shortLabel: "Ex" },
  { label: "Workflow", href: "#workflow", shortLabel: "Wf" },
  { label: "Results", href: "#results", shortLabel: "Rs" },
  { label: "Settings", href: "#settings", shortLabel: "St" },
  { label: "Help", href: "#help", shortLabel: "Hp" },
];

export const navStatusText = "Premium AI editing";

export const heroMetrics = [
  { value: "9", label: "Video slots" },
  { value: "AI", label: "Captions • B-roll • Motion" },
  { value: "Fast", label: "Premium workflow" },
];

export const socialProof = [
  "Talking-head upgrades",
  "Faceless storytelling",
  "Premium captions",
];

export const featurePills = [
  "Showcase-first",
  "Minimal copy",
  "Glass navigation",
];

export const galleryCards = [
  {
    id: "gallery-01",
    label: "AI Director",
    title: "AI Director result",
    ratio: "portrait",
    beforePosterUrl: "/showcase/gallery-01-before.webp",
    afterPosterUrl: "/showcase/gallery-01-after.webp",
    beforeVideoUrl: "https://pub-29017a168d3a4edc87594d9ff9c1f185.r2.dev/Images-Pages/Landing%20Page/Galerie%20Avant%20et%20Apres/avant.mp4",
    afterVideoUrl: "https://pub-29017a168d3a4edc87594d9ff9c1f185.r2.dev/Images-Pages/Landing%20Page/Galerie%20Avant%20et%20Apres/apres.mp4",
  },
  {
    id: "gallery-02",
    label: "B-roll",
    title: "Talking head b-roll result",
    ratio: "portrait",
    beforePosterUrl: "/showcase/gallery-02-before.webp",
    afterPosterUrl: "/showcase/gallery-02-after.webp",
    beforeVideoUrl: "https://pub-29017a168d3a4edc87594d9ff9c1f185.r2.dev/Images-Pages/Landing%20Page/Galerie%20Avant%20et%20Apres/Cam%202.mp4",
    afterVideoUrl: "https://pub-29017a168d3a4edc87594d9ff9c1f185.r2.dev/Images-Pages/Landing%20Page/Galerie%20Avant%20et%20Apres/Video%202.mp4",
  },
  {
    id: "gallery-03",
    label: "Motion",
    title: "Motion design result",
    ratio: "landscape",
    beforePosterUrl: "/showcase/gallery-03-before.webp",
    afterPosterUrl: "/showcase/gallery-03-after.webp",
    beforeVideoUrl: "https://pub-29017a168d3a4edc87594d9ff9c1f185.r2.dev/Images-Pages/Landing%20Page/Galerie%20Avant%20et%20Apres/Cam%207.mp4",
    afterVideoUrl: "https://pub-29017a168d3a4edc87594d9ff9c1f185.r2.dev/Images-Pages/Landing%20Page/Galerie%20Avant%20et%20Apres/Video%207.mp4",
  },
  {
    id: "gallery-04",
    label: "Faceless",
    title: "Faceless storytelling result",
    ratio: "portrait",
    beforePosterUrl: "/showcase/gallery-04-before.webp",
    afterPosterUrl: "/showcase/gallery-04-after.webp",
    beforeVideoUrl: "https://pub-29017a168d3a4edc87594d9ff9c1f185.r2.dev/Images-Pages/Landing%20Page/Galerie%20Avant%20et%20Apres/Cam%203.mp4",
    afterVideoUrl: "https://pub-29017a168d3a4edc87594d9ff9c1f185.r2.dev/Images-Pages/Landing%20Page/Galerie%20Avant%20et%20Apres/Video%203.mp4",
  },
  {
    id: "gallery-05",
    label: "Commercial",
    title: "Commercial style result",
    ratio: "portrait",
    beforePosterUrl: "/showcase/gallery-05-before.webp",
    afterPosterUrl: "/showcase/gallery-05-after.webp",
    beforeVideoUrl: "https://pub-29017a168d3a4edc87594d9ff9c1f185.r2.dev/Images-Pages/Landing%20Page/Galerie%20Avant%20et%20Apres/Cam%204.mp4",
    afterVideoUrl: "https://pub-29017a168d3a4edc87594d9ff9c1f185.r2.dev/Images-Pages/Landing%20Page/Galerie%20Avant%20et%20Apres/Video%204.mp4",
  },
  {
    id: "gallery-06",
    label: "Short Form",
    title: "Short form result",
    ratio: "portrait",
    beforePosterUrl: "/showcase/gallery-06-before.webp",
    afterPosterUrl: "/showcase/gallery-06-after.webp",
    beforeVideoUrl: "https://pub-29017a168d3a4edc87594d9ff9c1f185.r2.dev/Images-Pages/Landing%20Page/Galerie%20Avant%20et%20Apres/Cam%205.mp4",
    afterVideoUrl: "https://pub-29017a168d3a4edc87594d9ff9c1f185.r2.dev/Images-Pages/Landing%20Page/Galerie%20Avant%20et%20Apres/Video%205.mp4",
  },
  {
    id: "gallery-08",
    label: "Podcast",
    title: "Podcast clip result",
    ratio: "portrait",
    beforePosterUrl: "/showcase/gallery-08-before.webp",
    afterPosterUrl: "/showcase/gallery-08-after.webp",
    beforeVideoUrl: "https://pub-29017a168d3a4edc87594d9ff9c1f185.r2.dev/Images-Pages/Landing%20Page/Galerie%20Avant%20et%20Apres/Cam%206.mp4",
    afterVideoUrl: "https://pub-29017a168d3a4edc87594d9ff9c1f185.r2.dev/Images-Pages/Landing%20Page/Galerie%20Avant%20et%20Apres/Video%206.mp4",
  },
  {
    id: "gallery-07",
    label: "Faceless",
    title: "Faceless preview result",
    ratio: "landscape",
    beforeImageUrl: "https://pub-29017a168d3a4edc87594d9ff9c1f185.r2.dev/Images-Pages/Landing%20Page/Galerie%20Avant%20et%20Apres/faceless%201.jpg",
    afterImageUrl: "https://pub-29017a168d3a4edc87594d9ff9c1f185.r2.dev/Images-Pages/Landing%20Page/Galerie%20Avant%20et%20Apres/faceless%20%202.jpg",
    beforeCompareLabel: "Faceless",
    afterCompareLabel: "Faceless",
  },
];

export const demoHighlights = [
  {
    eyebrow: "CAPTIONS",
    title: "Premium subtitles, instantly.",
    text: "Clean, readable captions made for modern content.",
  },
  {
    eyebrow: "VISUALS",
    title: "B-roll and motion, faster.",
    text: "Find, generate or animate automatically.",
  },
  {
    eyebrow: "FACELESS",
    title: "Create without filming.",
    text: "Turn audio into full video content.",
  },
];

export const howItWorksIntro = {
  eyebrow: "How it works",
  title: "See the Autobroll workflow in motion.",
  text: "Start with the VideoCam pipeline, then explore how the Faceless studio turns voice-driven ideas into premium visual sequences.",
};

export const videoCamSteps = [
  {
    id: "videocam-step-1",
    step: "01",
    eyebrow: "VideoCam pipeline",
    title: "Build clean captions first.",
    imageUrl:
      "https://pub-29017a168d3a4edc87594d9ff9c1f185.r2.dev/Images-Pages/Landing%20Page/How%20it%20works/Videocam/Etape%201.jpg",
    text:
      "Start with your existing video and shape the subtitle foundation before anything else. Autobroll helps you organize blocks, timing and visual style so the edit feels clear, readable and premium from the very first step.",
  },
  {
    id: "videocam-step-2",
    step: "02",
    eyebrow: "VideoCam pipeline",
    title: "Add b-roll, visuals and motion faster.",
    imageUrl:
      "https://pub-29017a168d3a4edc87594d9ff9c1f185.r2.dev/Images-Pages/Landing%20Page/How%20it%20works/Videocam/Etape%202.jpg",
    text:
      "Once the structure is ready, Autobroll helps fill the timeline with matching visuals. Search b-roll, generate new assets and automate motion-driven moments without getting stuck in slow manual design work.",
  },
  {
    id: "videocam-step-3",
    step: "03",
    eyebrow: "VideoCam pipeline",
    title: "Review, polish and export.",
    imageUrl:
      "https://pub-29017a168d3a4edc87594d9ff9c1f185.r2.dev/Images-Pages/Landing%20Page/How%20it%20works/Videocam/Etape%203.jpg",
    text:
      "Finish with a clearer view of the final composition, then export with more confidence. Autobroll is built to make the last stage feel faster too, so creators can move from raw material to polished delivery without breaking momentum.",
  },
];

export const facelessIntro = {
  eyebrow: "Faceless workflow",
  title: "A second creation mode built for creators who do not want to film.",
  text: "Faceless mode focuses on building video structure, visuals and rhythm from voice-led or concept-led workflows, with the studio keeping the process organized and easier to scale.",
};

export const facelessPanels = [
  {
    id: "faceless-panel-1",
    eyebrow: "Faceless studio",
    title: "Shape the story inside the studio.",
    imageUrl:
      "https://pub-29017a168d3a4edc87594d9ff9c1f185.r2.dev/Images-Pages/Landing%20Page/How%20it%20works/Faceless/faceless%201.jpg",
    text:
      "Use the Faceless studio to build structure, guide the pacing and prepare each block with more control. The interface is designed to keep complex ideas manageable while still feeling visual and fast.",
  },
  {
    id: "faceless-panel-2",
    eyebrow: "Faceless studio",
    title: "Turn audio and ideas into visual sequences.",
    imageUrl:
      "https://pub-29017a168d3a4edc87594d9ff9c1f185.r2.dev/Images-Pages/Landing%20Page/How%20it%20works/Faceless/faceless2.jpg",
    text:
      "From generated visuals to automated motion support, Faceless mode is built to help creators produce stronger video output without stepping in front of the camera or spending hours building every motion layer manually.",
  },
];

// Homepage showcase rail (December 2026 selection). Other pages keep using galleryCards.
const DEC_GALLERY_BASE =
  "https://pub-29017a168d3a4edc87594d9ff9c1f185.r2.dev/Images-Pages/Landing%20Page/Galerie%20Avant%20et%20Apres/Decembre/";

export const homeGalleryCards = [
  {
    id: "home-ai-director-reference",
    label: "AI Director",
    title: "AI Director result",
    ratio: "portrait",
    beforePosterUrl: "/showcase/home-ai-director-reference-before.webp",
    afterPosterUrl: "/showcase/home-ai-director-reference-after.webp",
    beforeVideoUrl: `${DEC_GALLERY_BASE}Reference%20Video%20Avant.mp4`,
    afterVideoUrl: `${DEC_GALLERY_BASE}Reference%20Video%20Apres.mp4`,
  },
  {
    id: "home-punch-dynamic-inverse",
    label: "Punch Text",
    title: "Dynamic Text Inverse punch style",
    ratio: "portrait",
    beforePosterUrl: "/showcase/home-punch-dynamic-inverse-before.webp",
    afterPosterUrl: "/showcase/home-punch-dynamic-inverse-after.webp",
    beforeVideoUrl: `${DEC_GALLERY_BASE}35%20Avant.mp4`,
    afterVideoUrl: `${DEC_GALLERY_BASE}35%20Apres.mp4`,
  },
  galleryCards.find((card) => card.id === "gallery-01"),
  {
    id: "home-punch-bevel-glow",
    label: "Punch Text",
    title: "Bevel Glow punch style",
    ratio: "portrait",
    beforePosterUrl: "/showcase/home-punch-bevel-glow-before.webp",
    afterPosterUrl: "/showcase/home-punch-bevel-glow-after.webp",
    beforeVideoUrl: `${DEC_GALLERY_BASE}12%20Avant.mp4`,
    afterVideoUrl: `${DEC_GALLERY_BASE}12%20Apres.mp4`,
  },
  {
    id: "home-punch-liquid-glow",
    label: "Punch Text",
    title: "Liquid Glow punch style",
    ratio: "portrait",
    beforePosterUrl: "/showcase/home-punch-liquid-glow-before.webp",
    afterPosterUrl: "/showcase/home-punch-liquid-glow-after.webp",
    beforeVideoUrl: `${DEC_GALLERY_BASE}31%20Avant.mp4`,
    afterVideoUrl: `${DEC_GALLERY_BASE}31%20Apres.mp4`,
  },
].filter(Boolean);

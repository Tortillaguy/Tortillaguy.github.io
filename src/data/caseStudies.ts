export interface CaseStudy {
  slug: string;
  /** Uppercase display title rendered by the layout (Anton). */
  title: string;
  /** Optional mono sub-line under the title. */
  subtitle?: string;
  /** Short name for prev/next navigation. */
  shortTitle: string;
  role: string;
  timeline: string;
  stack: string[];
  /** Optional hero image filename in src/assets. */
  heroImage?: string;
  heroCaption?: string;
  /** Optional YouTube video ID embedded as the hero, in place of heroImage. */
  heroVideo?: string;
  /** Optional KEY OUTCOMES panel rows. */
  outcomes?: string[];
  /** Optional mono stack line under the outcomes rows. */
  outcomeStack?: string;
  /** Optional GLB models rendered in the interactive 3D viewer in place of the hero image. */
  models?: { name: string; src: string }[];
  /** Optional page-specific meta description (defaults to the site description). */
  description?: string;
  /** Optional page-specific social preview image path. */
  ogImage?: string;
}

// Ordered reverse-chronologically (newest first). Index 0 renders as "01".
const caseStudies: CaseStudy[] = [
  {
    slug: "othelia",
    title: "TAKING A STORY PLATFORM TO GA",
    subtitle: "OTHELIA — VIDEO INGESTION + LAUNCH",
    shortTitle: "OTHELIA",
    role: "STAFF FULL-STACK ENGINEER (CONTRACT)",
    timeline: "SEPTEMBER 2026 — NOVEMBER 2026",
    stack: ["TANSTACK", "NODE.JS", "GEMINI"],
    heroVideo: "0biriFuH0Z8",
    heroCaption: "OTHELIA AT TECHCRUNCH DISRUPT 2025",
    outcomes: [
      "Took over the existing video ingestion pipeline with little onboarding, removed its redundant stages, and made it faster and more accurate for the October 2026 GA launch",
      "Built the TanStack server and web app, plus worker-processed jobs that turn footage into Gemini Vision frame descriptions for retrieval",
      "Designed the upload flow: live pipeline-phase status, then a review page where users choose what the pipeline extracted",
      "Set up rubric-based evals for pipeline accuracy and latency, tracked in Langfuse",
      "Built the onboarding flow for new users and moved about 200 sign-ups onto Team plans at launch",
      "Cut page load, navigation and API response times by about 75%",
      "Halved CI deploy time with caching, parallel jobs and tiered unit tests",
    ],
    outcomeStack: "TANSTACK · NODE.JS · GEMINI VISION · LANGFUSE · WORKER QUEUES · RAG",
  },
  {
    slug: "twelvelabs",
    title: "TEACHING AN AGENT TO CUT VIDEO",
    subtitle: "TWELVE LABS — RODEO",
    shortTitle: "TWELVE LABS",
    role: "STAFF FULL-STACK ENGINEER",
    timeline: "APRIL 2026 — AUGUST 2026",
    stack: ["REACT", "NEXTJS", "GRAPHQL", "FFMPEG"],
    heroVideo: "AynkwDn2sXg",
    heroCaption: "THIS IS RODEO — TWELVELABS LAUNCH VIDEO",
    outcomes: [
      "De facto tech lead for Rodeo's architecture: design docs for the editor, agent-tool interface and export pipeline, plus the specs and standards the team built from",
      "Built Rodeo's editor UI from scratch: 30+ components (playhead, clip segments, labels, clip panels) in React, Next.js, Tailwind and Storybook",
      "Built the agent's OTIO timeline tools (cut, trim, move, split), the GraphQL integrations and server-side ffmpeg export",
      "Built evals for the editor and chatbot in Inspect AI and Langfuse; the editing pass rate rose from about 60% to about 90%",
      "Designed the integration interface for the Jockey team's features and mentored an intern; 200+ sign-ups after launch",
    ],
    outcomeStack: "REACT · NEXT.JS · TAILWIND · STORYBOOK · OTIO · GRAPHQL · FFMPEG · INSPECT AI · LANGFUSE",
  },
  {
    slug: "first-resonance",
    title: "BUILDING THE CONTEXT LAYER FOR A FACTORY OS",
    subtitle: "FIRST RESONANCE — FIRST AI ENGINEERING HIRE",
    shortTitle: "FIRST RESONANCE",
    role: "STAFF SOFTWARE ENGINEER",
    timeline: "DECEMBER 2025 — APRIL 2026",
    stack: ["MCP", "PYTHON", "LANGCHAIN"],
    heroVideo: "PlHbB8KE9y0",
    heroCaption: "INTRODUCING ION INTELLIGENCE",
    outcomes: [
      "Joined as the company's first AI engineer",
      "Built an MCP server over ION's parts, inventory, work orders and supply-chain data, used directly by clients",
      "Used it to find bottlenecks: workstations with spare capacity, slow process steps, and gaps in process documentation",
      "Migrated ION's GraphQL operations to MCP one-to-one, then consolidated the resulting 30+ tools",
      "Built a Python/LangChain agent that reads and updates the user's UI state live, secured by a guardrails LLM, JWT propagation to every tool call and PostgreSQL row-level security, and checked with Inspect AI evals",
    ],
    outcomeStack: "PYTHON · LANGCHAIN · MCP · GRAPHQL · POSTGRESQL · INSPECT AI · CLAUDE CODE",
  },
  {
    slug: "claude-code-rollout",
    description: "How I rolled out Claude Code to an engineering team as its first AI engineer: shared skills, rules and automated tooling, hands-on onboarding for 12 engineers, and the written standards the team worked from.",
    ogImage: "/assets/og-dev.png",
    title: "ROLLING OUT CLAUDE CODE TO AN ENGINEERING TEAM",
    subtitle: "FIRST RESONANCE / AI-ASSISTED ENGINEERING ENABLEMENT",
    shortTitle: "CLAUDE CODE ROLLOUT",
    role: "STAFF SOFTWARE ENGINEER",
    timeline: "DECEMBER 2025 — APRIL 2026",
    stack: ["CLAUDE CODE", "SKILLS", "RULES"],
    heroVideo: "AJpK3YTTKZ4",
    heroCaption: "INTRODUCING CLAUDE CODE",
    outcomes: [
      "Built the internal Claude Code setup: skills for PR review, UI review, context management and CLAUDE.md upkeep, plus migration and CI rules",
      "Onboarded 12 engineers team by team, roughly 60% of an engineering org of about 20 (estimate)",
      "Wrote the internal docs and guides the team worked from, and set the standards for AI-assisted engineering",
      "Pull-request volume rose about tenfold after the rollout (GitHub stats), over a period when the org was also shrinking",
    ],
    outcomeStack: "CLAUDE CODE · SKILLS · RULES · AUTOMATED TOOLING · ENABLEMENT",
  },
  {
    slug: "pba",
    title: "POLKADOT BLOCKCHAIN ACADEMY IN BALI",
    shortTitle: "POLKADOT ACADEMY",
    role: "D'APPS DEVELOPMENT — GRADUATE",
    timeline: "AUGUST 2025 — SEPTEMBER 2025",
    stack: ["POLKADOT", "TYPESCRIPT", "RPC"],
    heroImage: "pba-bali-cohort.jpg",
    heroCaption: "PBA BALI 2025 COHORT — POLKADOT BLOCKCHAIN ACADEMY",
    outcomes: [
      "Graduated from the dApps track at the Polkadot Blockchain Academy's seventh edition, Bali 2025",
      "Built a staking dashboard directly on Polkadot's RPC endpoints",
      "Solved the graded transaction-tracker challenge (settlement tracking, block unpinning) without AI tools",
    ],
    outcomeStack: "POLKADOT · TYPESCRIPT · POLKADOT RPC",
  },
  {
    slug: "infinite-reality",
    title: "INSTANCING AND UI 2.0 FOR IR STUDIO",
    subtitle: "INFINITE REALITY (NOW NAPSTER CORPORATION) — IR STUDIO",
    shortTitle: "NAPSTER",
    role: "SENIOR FULL-STACK ENGINEER",
    timeline: "MARCH 2025 — JULY 2025",
    stack: ["THREE.JS", "REACT", "TYPESCRIPT"],
    heroVideo: "HN5HJmUdb6A",
    heroCaption: "INFINITE REALITY × GOOGLE CLOUD — APRIL 2025",
    outcomes: [
      "Built engine instancing with custom Three.js shaders: 10,000+ 3D objects at 60 FPS on mobile, with lower GPU load and faster scene loads",
      "Supported virtual concerts and e-commerce spaces with 50+ concurrent users and multi-user text and video chat at 60 FPS",
      "Built the glass-morphic UI 2.0 for iR Studio and a 40+ component React/Storybook library that cut development time about 50% across 3 teams",
      "One of a team of at most six engine engineers",
    ],
    outcomeStack: "THREE.JS · WEBGL · REACT · TYPESCRIPT",
  },
  {
    slug: "lkg",
    title: "BUILDING THE WORLD'S FIRST HOLOGRAM CMS",
    subtitle: "LOOKING GLASS FACTORY — BLOCKS.GLASS",
    shortTitle: "LOOKING GLASS FACTORY",
    role: "SENIOR FULL-STACK ENGINEER",
    timeline: "MAY 2023 — MARCH 2025",
    stack: ["REACT", "WEBGL", "POSTGRES"],
    heroVideo: "EaBnFMCgxjw",
    heroCaption: "IMAGE TO HOLOGRAM ON BLOCKS — LOOKING GLASS, AUGUST 2023",
    outcomes: [
      "Built blocks.glass, the hologram sharing site, with a team of two and a half engineers; 100,000+ assets deployed",
      "Cut page loads about 70% (5 to 6 seconds down to under 2) through Postgres query, index and schema work",
      "Built the WebGL light-field renderer that plays holograms in the browser, and a Storybook library that cut UI regressions about 40%",
      "Launched the company's first subscription product on Stripe, Webflow and Shopify, with 100+ paying subscribers at launch",
      "Built a ComfyUI + FastAPI text-to-hologram pipeline on Modal, months ahead of schedule",
      "Built the Liteforms chatbot service (Python, LangChain, GPT-4, retrieval) that Accenture deployed at Marriott locations",
    ],
    outcomeStack: "REACT · NEXT.JS · GRAPHQL · TRPC · POSTGRESQL · WEBGL · PYTHON · MODAL",
  },
  {
    slug: "parcel",
    title: "A MARKETPLACE FOR VIRTUAL LAND",
    subtitle: "PARCEL — PARCEL.SO",
    shortTitle: "PARCEL",
    role: "FULL-STACK ENGINEER",
    timeline: "MARCH 2022 — JANUARY 2023",
    stack: ["REACT", "WEB3", "ETHERS.JS"],
    heroImage: "parcel-home-2022.png",
    heroCaption: "PARCEL.SO HOMEPAGE, NOVEMBER 2022 (WAYBACK MACHINE)",
    outcomes: [
      "Built the design system for parcel.so, an NFT marketplace for virtual land serving 1,000+ daily active users, unifying three codebases",
      "Built wallet connections (MetaMask, Coinbase Wallet, Magic; 10,000+ connections) and the transaction UX with ethers.js and web3.js",
      "Cut CI build and deploy time from 45 minutes to 15 with GitHub Actions",
      "One of a team of fewer than five engineers",
    ],
    outcomeStack: "REACT · TYPESCRIPT · STORYBOOK · ETHERS.JS · WEB3.JS · GITHUB ACTIONS",
  },
  {
    slug: "pokemoon",
    title: "BUILDING 3D NFTS IN THE WILD WEST OF WEB3",
    subtitle: "POKEMOON",
    shortTitle: "POKEMOON",
    role: "LEAD DEVELOPER — 3D NFT PROJECT",
    timeline: "2021 — 2022",
    stack: ["REACT THREE FIBER", "WEB3", "BLENDER"],
    models: [
      { name: "Clobberilla", src: "/models/pokemoon/clobberilla.glb" },
      { name: "Ricky", src: "/models/pokemoon/ricky.glb" },
      { name: "Chimpact", src: "/models/pokemoon/chimpact.glb" },
    ],
    outcomes: [
      "Lead developer on a team of 3 engineers for a 3D NFT trading-card project on Binance Smart Chain",
      "Built everything outside the Solidity contracts: the pack and collection site, wallet and purchase flow, and exchange front end",
      "Built the React Three Fiber card viewer: animated GLB cards with bloom post-processing, ported live onto this page",
    ],
    outcomeStack: "REACT · THREE.JS · REACT THREE FIBER · WEB3 · BLENDER",
  },
  {
    slug: "vertebrae",
    title: "SCALING 3D COMMERCE: FROM VERTEBRAE TO SNAP INC.",
    shortTitle: "VERTEBRAE → SNAP",
    role: "FULL-STACK DEVELOPER",
    timeline: "AUGUST 2020 — MARCH 2022",
    stack: ["PYTHON", "BLENDER", "WEBGL"],
    heroVideo: "hpn2RiNkLWI",
    heroCaption: "WHAT'S HERE AND NOW WITH AR SHOPPING — SNAPCHAT FOR BUSINESS",
    outcomes: [
      "Built the 3D pipeline in Python, FastAPI and AWS: config-driven Blender output to GLB, USDZ/Quick Look and other formats",
      "Processed 50,000+ assets with 95% automation and tripled company throughput",
      "Automated vendor onboarding, cutting manual work 95% for 20+ brand partners across 100+ retail vendors",
      "Built the Postgres backend and API for asset tracking and permissions, and an Electron review tool that saved artists about 15 hours a week",
      "Adapted the pipeline for Snapchat AR after the acquisition",
    ],
    outcomeStack: "PYTHON · FASTAPI · BLENDER · AWS · POSTGRES · ELECTRON · THREE.JS",
  },
  {
    slug: "genies",
    title: "AVATARS AND THE PIPELINE BEHIND THEM",
    subtitle: "GENIES",
    shortTitle: "GENIES",
    role: "SENIOR UNITY DEVELOPER",
    timeline: "MARCH 2020 — AUGUST 2020",
    stack: ["UNITY", "PYTHON", "MOBILE"],
    heroImage: "genies-hero.webp",
    heroVideo: "7ChLkirS0h0",
    heroCaption: "GENIES AI SMART AVATARS — GENIES, APRIL 2025",
    outcomes: [
      "Built Python microservices for the 3D asset pipeline, cutting artist integration time from weeks to under 30 minutes",
      "Enabled in-app DLC with Unity Asset Bundles",
      "Designed the core architecture of a new mobile app: data flow, API fetching, caching and client-side state",
      "Led technical planning for 3D avatar customization, an in-app cosmetics shop and cross-platform SMS sharing",
    ],
    outcomeStack: "UNITY · C# · PYTHON · ASSET BUNDLES · MOBILE",
  },
  {
    slug: "coachella",
    title: "AR AT FESTIVAL SCALE",
    subtitle: "PORTALSXR — COACHELLA & MUSIC MIDTOWN",
    shortTitle: "COACHELLA AR",
    role: "LEAD SOFTWARE ENGINEER",
    timeline: "2019",
    stack: ["UNITY", "AR", "REACT NATIVE"],
    heroImage: "coachella-hero.webp",
    outcomes: [
      "Led a cross-functional team of 6 shipping 6 mobile AR applications to the app store for high-traffic live events",
      "Built the core 3D graphics and AR interactivity across Unity and C#, with React Native, Java, and Swift on the app side",
      "Ran on-site production support at Coachella and Music Midtown, holding 100% uptime for localized, time-coded AR experiences",
      "Led development of Coachella 2019's Sahara tent AR, the festival's first AR stage: a spaceship and astronauts flying over the crowd",
      "Kept every phone on the same timeline for a live Chainsmokers set with WebSocket events from a central server",
    ],
    outcomeStack: "UNITY · C# · REACT NATIVE · JAVA · SWIFT · MOBILE AR",
  },
  {
    slug: "mpc",
    title: "SPOTIFY FOR MAGIC LEAP",
    subtitle: "MPC (MOVING PICTURE COMPANY)",
    shortTitle: "MPC × MAGIC LEAP",
    role: "VR ENGINEER",
    timeline: "FEBRUARY 2018 — FEBRUARY 2019",
    stack: ["UNITY", "C#", "MAGIC LEAP"],
    heroImage: "magicleap-band.webp",
    heroVideo: "Q89wSw-JUyM",
    heroCaption: "SPOTIFY ON MAGIC LEAP",
    outcomes: [
      "Built the Unity app and all of its UI for Spotify on Magic Leap, extending the Lumin SDK in C++ to stream Spotify audio",
      "Created custom shaders and music visualizations for the in-room interface",
      "Built a mobile and tablet AR app for National Geographic: a dinosaur placed on real surfaces as an interactive anatomy guide with audio cues and timelines",
      "Led a group of 3 developers on a team of fewer than 10, working directly with Magic Leap's internal team",
      "Wrote Python automation moving assets between Maya, Nuke and in-house renderers, cutting manual file handling 50%",
    ],
    outcomeStack: "UNITY · C# · C++ · MAGIC LEAP LUMIN SDK · HLSL · MOBILE AR",
  },
  {
    slug: "intel",
    title: "BRINGING VR TO LIVE SPORTS: INTEL TRUE VR",
    shortTitle: "INTEL TRUE VR",
    role: "FULL-STACK ENGINEER",
    timeline: "2017 — 2018",
    stack: ["UNITY", "FFMPEG", "VR"],
    heroVideo: "-nWddbP-hgo",
    heroCaption: "INTEL TRUE VR BRINGS YOU TO PYEONGCHANG — INTEL",
    outcomes: [
      "Developed the Intel True VR app in Unity and C# for Android, iOS and Windows",
      "Built the Python, FFmpeg and AWS pipeline that published 500+ stereoscopic, adaptive-bitrate VR videos to the app, Facebook 360 and YouTube VR, cutting editor turnaround 95%",
      "Led a team of four on the CMS for 300+ pieces of VR media, and designed the schema and REST API behind personalized feeds",
      "Worked directly on NBC's live VR coverage of the 2018 PyeongChang Winter Olympics, the first VR coverage of a Winter Games",
    ],
    outcomeStack: "UNITY · C# · PYTHON · FFMPEG · AWS · PHP · ANGULAR",
  },
  {
    slug: "float-hybrid",
    title: "MAGIC MIRRORS FOR BRANDS",
    subtitle: "FLOAT HYBRID — BUD LIGHT & SEE'S CANDIES",
    shortTitle: "FLOAT HYBRID",
    role: "CREATIVE TECHNOLOGIST",
    timeline: "2016 — 2017",
    stack: ["UNITY", "KINECT", "C#"],
    heroVideo: "ILkK4lMU1dc",
    heroCaption: "BUD LIGHT VIRTUAL FITTING ROOM — FLOAT HYBRID",
    outcomes: [
      "Built Kinect-driven magic mirror apps in Unity for retail and brand activations",
      "Bud Light: a seven-by-seven-foot virtual fitting room at Party Conventions in Los Angeles, Atlanta and New York, with photo sharing",
      "See's Candies: a holiday mirror at SFO Terminal 3 that turned travelers into snowmen that copied their moves",
    ],
    outcomeStack: "UNITY · C# · KINECT",
  },
];

export default caseStudies;

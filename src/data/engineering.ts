export interface EngRow {
  company: string;
  role: string;
  years: string;
  tags: string[];
  href?: string;
  /** Case-study media in src/assets, rendered as the row's background band. */
  image?: string;
}

const engineering: EngRow[] = [
  { company: "OTHELIA", role: "STAFF FULL-STACK ENGINEER (CONTRACT) — VIDEO INGESTION + RETRIEVAL, GA LAUNCH", years: "2026", tags: ["TANSTACK", "NODE.JS", "GEMINI"], href: "/work/othelia", image: "othelia-band.webp" },
  { company: "TWELVE LABS", role: "STAFF FULL-STACK ENGINEER — AGENTIC VIDEO EDITOR (RODEO)", years: "2026", tags: ["REACT", "GRAPHQL", "FFMPEG"], href: "/work/twelvelabs", image: "twelvelabs-band.webp" },
  { company: "FIRST RESONANCE", role: "STAFF AI ENGINEER — FIRST AI HIRE, MCP + AGENT TOOLING", years: "2025 — 2026", tags: ["MCP", "PYTHON", "LANGCHAIN"], href: "/work/first-resonance", image: "first-resonance-band.webp" },
  { company: "NAPSTER", role: "SENIOR FULL-STACK ENGINEER", years: "2025", tags: ["REACT", "NEXTJS", "AWS"], href: "/work/infinite-reality", image: "napster-band.webp" },
  { company: "LOOKING GLASS FACTORY", role: "SENIOR FULL-STACK — BLOCKS.GLASS, 100K+ HOLOGRAMS; AI FOR ACCENTURE + MARRIOTT", years: "2023 — 2025", tags: ["REACT", "WEBGL", "POSTGRES"], href: "/work/lkg", image: "lkg-band.webp" },
  { company: "VERTEBRAE → SNAPCHAT", role: "SENIOR FULL-STACK DEVELOPER — ACQUIRED 2021", years: "2020 — 2022", tags: ["PYTHON", "BLENDER", "WEBGL"], href: "/work/vertebrae", image: "snap-band.webp" },
  { company: "GENIES", role: "SENIOR UNITY DEVELOPER — AVATAR APP + 3D ASSET PIPELINE", years: "2020", tags: ["UNITY", "PYTHON", "MOBILE"], href: "/work/genies", image: "genies-band.webp" },
  { company: "COACHELLA AR", role: "LEAD SOFTWARE ENGINEER — PORTALSXR, TEAM OF 6; COACHELLA + MUSIC MIDTOWN", years: "2019", tags: ["UNITY", "AR", "MOBILE"], href: "/work/coachella", image: "coachella-band.webp" },
  { company: "MPC × MAGIC LEAP", role: "VR ENGINEER — SPOTIFY FOR MAGIC LEAP; AR/VR FOR NATIONAL GEOGRAPHIC", years: "2018 — 2019", tags: ["C++", "MAGIC LEAP SDK"], href: "/work/mpc", image: "magicleap-band.webp" },
  { company: "INTEL TRUE VR", role: "FULL-STACK ENGINEER — VR SPORTS, ADOPTED FOR NBC'S 2018 OLYMPICS", years: "2017 — 2018", tags: ["UNITY", "FFMPEG", "VR"], href: "/work/intel", image: "intel-band.webp" },
  { company: "FLOAT HYBRID", role: "CREATIVE TECHNOLOGIST — KINECT MAGIC MIRRORS FOR BUD LIGHT + SEE'S CANDIES", years: "2016 — 2017", tags: ["UNITY", "KINECT", "C#"], href: "/work/float-hybrid", image: "float-band.webp" },
];

export default engineering;

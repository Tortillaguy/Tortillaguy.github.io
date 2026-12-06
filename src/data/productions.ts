import type { Project } from "../types";

const productions: Project[] = [
  {
    name: "Proper NYE — The Wall",
    title: "PROPER NYE — THE WALL, PETCO PARK",
    filename: "proper_wall_2026_flores.jpg",
    link: "https://www.laweekly.com/photos-and-recap-proper-2026-does-new-years-right/",
    role: "VJ",
    year: "2024 — 2026",
    featured: true,
    images: ["proper_wall_2026_flores.jpg", "proper_wall_2026_crossley.jpg", "proper_wall_2025_massane.jpg"],
    credits: "Photos: Miguel Flores / FNGRS CRSSD · Jesse Crossley / ListenSD · Six Degrees Creative",
  },
  {
    name: "Proper NYE 2025",
    filename: "proper_2025.webp",
    link: "https://www.instagram.com/p/DFBVHfZTqrD",
    role: "VJ — Resolume / Disguise · Hosted by CRSSD · Also NYE ’24",
    tags: ["Resolume", "Disguise"],
    imageStyle: { objectPosition: "50% 70%" },
    year: "2025",
    images: ["proper_2025_b.jpg", "proper_2025.webp", "proper_2025_c.jpg"],
  },
  {
    name: "Love Oasis",
    filename: "love_oasis.webp",
    link: "https://www.instagram.com/p/DKZ4zDmxgoC",
    role: "Producer",
    imageStyle: { objectPosition: "50% 50%" },
  },
  {
    filename: "crssd.webp",
    link: "https://www.instagram.com/p/C2thFlaLviE/",
    name: "Proper NYE 2024",
    role: "VJ",
    tags: ["Resolume", "Disguise"],
  },
  {
    name: "Disguise Training",
    filename: "disguise.webp",
    role: "VP Accelerator Program",
    link: "https://www.instagram.com/p/CpwFlCIpFxs",
    tags: ["Disguise", "Unreal Engine"],
    year: "2023",
  },
  {
    name: "Seismic Events",
    filename: "seismic.webp",
    role: "VJ",
    link: "https://www.instagram.com/reel/CsvsjQZMKIQ/",
    tags: ["Resolume"],
    imageStyle: {
      objectPosition: "50% 50%",
    },
    year: "2023",
  },
  {
    name: "SD Renegade",
    filename: "renegade.webp",
    role: "Lighting Tech",
    link: "https://www.instagram.com/p/CpwDLGDpstc",
    tags: ["ShowXpress"],
    year: "2023",
  },
];

export default productions;

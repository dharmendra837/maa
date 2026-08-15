export type Project = {
  slug: string;
  title: string;
  location: string;
  block: string;
  district: string;
  client: string;
  clientShort: string;
  status: "Ongoing" | "Completed";
  progress: number;
  cover: string;
  gallery: string[];
  scope: string[];
};

export const PROJECTS: Project[] = [
  {
    slug: "jawaharpur-plus-two",
    title: "Upgraded Plus Two High School, Jawaharpur",
    location: "Jawaharpur",
    block: "Lauriya",
    district: "West Champaran",
    client: "Bihar State Educational Infrastructure Development Corporation (BSEIDC), Patna",
    clientShort: "BSEIDC, Patna",
    status: "Ongoing",
    progress: 68,
    cover: "/images/projects/jawaharpur-exterior.jpg",
    gallery: [
      "/images/projects/jawaharpur-exterior.jpg",
      "/images/gallery/classroom-repaint.jpg",
      "/images/gallery/corridor-finished.jpg",
      "/images/gallery/painting-work.jpg",
    ],
    scope: ["Building Repair", "Renovation", "Civil Maintenance", "Painting", "Structural Repair"],
  },
  {
    slug: "raghubir-high-school",
    title: "Raghubir High School, Jamunia",
    location: "Jamunia",
    block: "Gaunaha",
    district: "West Champaran",
    client: "Bihar State Educational Infrastructure Development Corporation (BSEIDC), Patna",
    clientShort: "BSEIDC, Patna",
    status: "Ongoing",
    progress: 54,
    cover: "/images/projects/raghubir-exterior.png",
    gallery: [
      "/images/projects/raghubir-exterior.png",
      "/images/gallery/corridor-upper.jpg",
      "/images/gallery/classroom-fresh.jpg",
      "/images/projects/science-lab.jpg",
    ],
    scope: ["School Repair", "Painting", "Renovation", "Infrastructure Improvement", "Civil Maintenance"],
  },
];

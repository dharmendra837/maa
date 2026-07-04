export type GalleryCategory =
  | "Construction" | "Painting" | "Repair" | "Renovation" | "Tiles";

export type GalleryItem = {
  src: string;
  w: number;
  h: number;
  category: GalleryCategory;
  caption: string;
};

export const GALLERY: GalleryItem[] = [
  { src: "/images/gallery/painting-work.jpg", w: 1080, h: 1875, category: "Painting", caption: "Painting & white-washing in progress" },
  { src: "/images/projects/jawaharpur-exterior.jpg", w: 1920, h: 873, category: "Renovation", caption: "Model +2 School, Jawaharpur — exterior" },
  { src: "/images/gallery/classroom-fresh.jpg", w: 1200, h: 1246, category: "Renovation", caption: "Classroom after fresh finishing" },
  { src: "/images/gallery/veranda-build.jpg", w: 1200, h: 1215, category: "Construction", caption: "New veranda / assembly area under construction" },
  { src: "/images/gallery/corridor-finished.jpg", w: 1600, h: 900, category: "Renovation", caption: "Corridor after renovation" },
  { src: "/images/projects/science-lab.jpg", w: 1600, h: 900, category: "Construction", caption: "Science laboratory block" },
  { src: "/images/gallery/corridor-upper.jpg", w: 1280, h: 963, category: "Repair", caption: "Upper-floor corridor finished" },
  { src: "/images/gallery/classroom-repaint.jpg", w: 1280, h: 960, category: "Painting", caption: "Classroom repainted and repaired" },
  { src: "/images/gallery/office-block.jpg", w: 963, h: 1280, category: "Repair", caption: "Administrative office block" },
  { src: "/images/gallery/classroom-inuse.jpg", w: 1280, h: 963, category: "Tiles", caption: "Tiled classroom back in use" },
  { src: "/images/projects/sitaram-exterior.jpg", w: 1280, h: 963, category: "Renovation", caption: "Sitaram +2 High School exterior" },
];

export const GALLERY_CATEGORIES: ("All" | GalleryCategory)[] = [
  "All", "Construction", "Painting", "Repair", "Renovation", "Tiles",
];

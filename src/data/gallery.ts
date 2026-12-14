import { photo, scenes } from "./images.ts";

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: "Interior" | "Pastries" | "Coffee" | "Plates" | "Drinks";
}

export const galleryImages: GalleryImage[] = [
  { id: "g1", src: scenes.hero, alt: "Warm café interior with wooden tables", category: "Interior" },
  { id: "g2", src: scenes.interior, alt: "Café seating under warm lighting", category: "Interior" },
  { id: "g3", src: scenes.welcome, alt: "Quiet café corner with coffee cups", category: "Interior" },
  { id: "g4", src: scenes.warmRoom, alt: "Vintage café room with hanging lights", category: "Interior" },
  { id: "g5", src: scenes.dining, alt: "Dining table set for a café meal", category: "Interior" },
  { id: "g6", src: scenes.gathering, alt: "Guests gathered in a café", category: "Interior" },
  { id: "g7", src: scenes.evening, alt: "Evening café dining room", category: "Interior" },
  { id: "g8", src: scenes.window, alt: "Café window seat in daylight", category: "Interior" },
  { id: "g9", src: scenes.pastryCase, alt: "Pastry counter with baked goods", category: "Pastries" },
  { id: "g10", src: photo("photo-1555507036-ab1f4038808a", 1200), alt: "Fresh French croissants", category: "Pastries" },
  { id: "g11", src: photo("photo-1519915028121-7d3463d20b13", 1200), alt: "French lemon tart", category: "Pastries" },
  { id: "g12", src: photo("photo-1571877227200-a0d98ea607e9", 1200), alt: "Tiramisu dessert", category: "Pastries" },
  { id: "g13", src: photo("photo-1533134486753-c833f0ed4866", 1200), alt: "Cheesecake slice", category: "Pastries" },
  { id: "g14", src: photo("photo-1562376552-0d160a2f238d", 1200), alt: "Belgian waffles", category: "Pastries" },
  { id: "g15", src: scenes.coffee, alt: "Coffee being prepared", category: "Coffee" },
  { id: "g16", src: scenes.pour, alt: "Coffee poured into a cup", category: "Coffee" },
  { id: "g17", src: photo("photo-1572442388796-11668a67e53d", 1200), alt: "Cappuccino with foam", category: "Coffee" },
  { id: "g18", src: photo("photo-1510591509098-f4fdc6d0ff04", 1200), alt: "Espresso in a small cup", category: "Coffee" },
  { id: "g19", src: photo("photo-1574071318508-1cdbab80d002", 1200), alt: "Margherita pizza", category: "Plates" },
  { id: "g20", src: photo("photo-1565299585323-38d6b0865b47", 1200), alt: "Mexican street tacos", category: "Plates" },
  { id: "g21", src: photo("photo-1496116218417-1a781b1c416c", 1200), alt: "Japanese gyoza dumplings", category: "Plates" },
  { id: "g22", src: photo("photo-1568901346375-23c9450c58cd", 1200), alt: "Classic burger", category: "Plates" },
  { id: "g23", src: photo("photo-1600271886742-f049cd451bba", 1200), alt: "Fresh orange juice", category: "Drinks" },
  { id: "g24", src: photo("photo-1572490122747-3968b75cc699", 1200), alt: "Milkshake in a tall glass", category: "Drinks" },
  { id: "g25", src: photo("photo-1551538827-9c037cb4f32a", 1200), alt: "Mint mocktail", category: "Drinks" },
  { id: "g26", src: photo("photo-1515823064-d6e0c04616a7", 1200), alt: "Matcha latte", category: "Drinks" },
];

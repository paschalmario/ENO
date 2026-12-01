import { z } from "zod";

export const bookingUrl = "https://forms.gle/UdXf8BEghH9a5B7H7";
export const instagramUrl = "https://www.instagram.com/enoartclass/";
export const enoInstagramUrl = "https://www.instagram.com/enoharo/";

export const nav = [
  { name: "Classes", to: "/classes" },
  { name: "Workshops", to: "/workshops" },
  { name: "Gallery", to: "/gallery" },
  { name: "About", to: "/about" },
  { name: "Collaborate", to: "/collaborate" },
] as const;
export type NavPath = (typeof nav)[number]["to"];

export const syllabus = [
  { title: "Storytelling", description: "Give your ideas a world to live in." },
  { title: "Character Design", description: "Meet the characters only you can create." },
  { title: "Panelling", description: "Find the rhythm of your manga page." },
  { title: "Line Art", description: "Make every line feel confident." },
  { title: "Perspective", description: "Bring depth to your drawings." },
  { title: "Writing", description: "Turn a spark into a story." },
  { title: "Printing", description: "Take your manga from screen to paper." },
  { title: "Portfolio", description: "Build a collection that feels like you." },
];

export const workshops = [
  {
    title: "Character Design",
    category: "Society",
    description: "Designing an original character. Pencil, paper and a little imagination.",
  },
  {
    title: "Character Expressions",
    category: "Society",
    description: "Big emotions, tiny details. A beginner-friendly drawing workshop.",
  },
  {
    title: "Manga Workshop",
    category: "Online",
    description: "Characters, expressions, poses and line art. Draw along on Discord.",
  },
  {
    title: "Manga Sip & Sketch",
    category: "Social",
    description: "A relaxed social drawing session with a manga twist.",
  },
];
export type Workshop = (typeof workshops)[number];
export const workshopFilters = ["All", "Society", "Online", "Social"];
export const workshopFormat = (w: Workshop) =>
  w.category === "Online"
    ? "Online on Discord"
    : w.category === "Social"
      ? "Social sketch night"
      : "In-person group workshop";

export const artworks = [
  { title: "Illustration 01", category: "Eno’s work", medium: "[Medium placeholder]" },
  { title: "Illustration 02", category: "Eno’s work", medium: "[Medium placeholder]" },
  { title: "Illustration 03", category: "Eno’s work", medium: "[Medium placeholder]" },
  {
    title: "Five-minute drawing 01",
    category: "Student work",
    medium: "[Student name placeholder]",
  },
  {
    title: "Five-minute drawing 02",
    category: "Student work",
    medium: "[Student name placeholder]",
  },
  { title: "Workshop in London", category: "Class moments", medium: "[Venue placeholder]" },
];
export const artworkFilters = ["All", "Eno’s work", "Student work", "Class moments"];

export const classTypes = ["1-to-1", "Group"] as const;
export const classLocations = ["Online", "In person"] as const;
export const classCards = [
  {
    title: "Find your first line.",
    tag: "First steps",
    description:
      "For curious beginners and anyone returning to drawing. Start with the foundations and grow at your own pace.",
    topics: [
      "Character design & expressions",
      "Drawing foundations & line art",
      "Friendly, practical guidance",
    ],
  },
  {
    title: "Create your own world.",
    tag: "Your next chapter",
    description:
      "For artists ready to develop an original character, tell a story and build a manga portfolio.",
    topics: ["Storytelling & panelling", "Perspective & writing", "Printing & portfolio"],
  },
];

export const drawingStages = [
  {
    name: "Construction",
    text: "Start with simple shapes. Find the structure before the details.",
  },
  { name: "Sketch", text: "Explore the character. Let your pencil do the thinking." },
  { name: "Line Art", text: "Refine your sketch. Bring it to life with confident lines." },
  { name: "Finished", text: "Add the finishing touches. Your idea is now a world of its own." },
];

export const faqs = [
  [
    "Do I need any experience?",
    "Not at all. Beginner-friendly sessions start with the basics, and you can build your confidence one drawing at a time.",
  ],
  [
    "Online or in person?",
    "Both! Join online, or draw together in person in London. Choose the format that works for you when you enquire.",
  ],
  [
    "1-to-1 or group?",
    "Choose a personal 1-to-1 class or learn alongside others in a small group.",
  ],
  [
    "What do I need to bring?",
    "Traditional sessions use pencils and fineliners. Digital drawing is welcome too, including an iPad. Check the materials with Eno when you book.",
  ],
  [
    "Can my society host a workshop?",
    "Absolutely. Eno works with university anime and manga societies across London. Send a collaboration enquiry to start the conversation.",
  ],
] as const;

export const enquirySchema = z.object({
  name: z.string().trim().min(1, "Please enter your name.").max(100),
  organisation: z.string().trim().min(1, "Please enter your organisation.").max(160),
  email: z.string().trim().email("Please enter a valid email address.").max(255),
  idea: z.string().trim().min(1, "Tell us a little about your idea.").max(2000),
  website: z.string().max(0),
});

export function pageHead(title: string, description: string) {
  return {
    meta: [
      { title: `${title} | ENO ART CLASS` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | ENO ART CLASS` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}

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
  {
    title: "Knight and Horse",
    category: "Eno’s work",
    medium: "Ink on paper",
    src: "/images/artwork/knight-and-horse.webp",
  },
  {
    title: "Stained Glass Lady",
    category: "Eno’s work",
    medium: "Ink and colour pencil",
    src: "/images/artwork/stained-glass-lady.webp",
  },
  {
    title: "Tea Party",
    category: "Eno’s work",
    medium: "Ink and colour pencil",
    src: "/images/artwork/tea-party.webp",
  },
  {
    title: "Action Panels",
    category: "Student work",
    medium: "Student drawing, pencil",
    src: "/images/student-work/sketch-manga-action.webp",
  },
  {
    title: "Spider-Man Panels",
    category: "Student work",
    medium: "Student drawing, pencil",
    src: "/images/student-work/sketch-spiderman-panels.webp",
  },
  {
    title: "Character Portrait",
    category: "Student work",
    medium: "Student drawing, pencil",
    src: "/images/student-work/sketch-boy-with-glasses.webp",
  },
  {
    title: "Head Angles Study",
    category: "Student work",
    medium: "Class exercise, pencil",
    src: "/images/student-work/practice-head-angles.webp",
  },
  {
    title: "Faces Sketchbook",
    category: "Student work",
    medium: "Class exercise, pencil",
    src: "/images/student-work/practice-faces-sketchbook.webp",
  },
  {
    title: "The Whole Table",
    category: "Class moments",
    medium: "A workshop’s drawings, laid out",
    src: "/images/student-work/work-spread-on-table.webp",
  },
  {
    title: "Sheets and Sketchbooks",
    category: "Class moments",
    medium: "End of a workshop",
    src: "/images/student-work/work-sheets-on-table.webp",
  },
  {
    title: "Mid-Session",
    category: "Class moments",
    medium: "Sketchbooks in progress",
    src: "/images/class-photos/sketchbooks-close-up.webp",
  },
  {
    title: "Pencils Down",
    category: "Class moments",
    medium: "A table between exercises",
    src: "/images/class-photos/drawings-on-the-table.webp",
  },
  {
    title: "Five Minutes In",
    category: "Class moments",
    medium: "Drawing together",
    src: "/images/class-photos/hands-drawing.webp",
  },
  {
    title: "Expressions on Screen",
    category: "Class moments",
    medium: "A live teaching demo",
    src: "/images/class-photos/expression-sheet-on-screen.webp",
  },
  {
    title: "Under the Camera",
    category: "Class moments",
    medium: "Eno drawing live",
    src: "/images/class-photos/drawing-under-the-camera.webp",
  },
  {
    title: "Head Proportions",
    category: "Class moments",
    medium: "A teaching demo",
    src: "/images/class-photos/teaching-head-proportions.webp",
  },
  {
    title: "Rough Sketch, Big Screen",
    category: "Class moments",
    medium: "Drawing on a tablet, projected",
    src: "/images/class-photos/tablet-demo-on-screen.webp",
  },
];
export const artworkFilters = ["All", "Eno’s work", "Student work", "Class moments"];

/* The three 6-month courses, transcribed from Eno’s course outline posters.
   Kept as text rather than pictures of text so it reads on a phone and in search. */
export const courseCertificate = "After completion, you’ll be rewarded with a certificate!";

export const courses = [
  {
    slug: "basic-manga-anime",
    title: "Basic Manga & Anime Illustration Course",
    level: "Beginner-friendly",
    length: "6 months",
    summary:
      "Start at the beginning. Six months from your first facial features to a finished short manga.",
    poster: "/images/courses/basic-manga-anime-outline.webp",
    outline: [
      {
        month: 1,
        theme: "Fundamental",
        topics: ["Facial features", "Heads / different angles", "Hair", "Expression"],
      },
      {
        month: 2,
        theme: "Figure",
        topics: ["Anatomy", "Poses / figure", "Action / dynamic poses", "Exam"],
      },
      {
        month: 3,
        theme: "Illustration 1",
        topics: [
          "Introduction to illustration",
          "Lineart techniques",
          "Perspective",
          "Concept art",
        ],
      },
      {
        month: 4,
        theme: "Illustration 2",
        topics: ["Chibi", "Clothing / materials", "Composition studies", "Fanart (exam)"],
      },
      {
        month: 5,
        theme: "Manga 1",
        topics: [
          "Introduction to manga",
          "Character design",
          "Environmental / background studies",
          "Art-style research",
        ],
      },
      {
        month: 6,
        theme: "Manga 2",
        topics: [
          "Storytelling / panelling",
          "Inking techniques",
          "Effects and texture",
          "Exam (1–3 page manga)",
        ],
      },
    ],
  },
  {
    slug: "manga-masterclass",
    title: "Eno’s Manga Masterclass",
    level: "Intermediate–advanced",
    length: "6 months",
    summary:
      "For artists who can already draw. Six months from research and world building to a printed, finished project.",
    poster: "/images/courses/manga-masterclass-outline.webp",
    outline: [
      {
        month: 1,
        theme: "Introduction",
        topics: [
          "Manga breakdown / techniques",
          "Understanding cultures",
          "Adapting to art styles",
          "Manga illustration",
        ],
      },
      {
        month: 2,
        theme: "Inspiration",
        topics: [
          "Genre research",
          "Movie / shows breakdown",
          "Aesthetic research",
          "Exam (presentation)",
        ],
      },
      {
        month: 3,
        theme: "Brainstorming",
        topics: [
          "Storytelling & writing",
          "Moodboard and inspiration",
          "Visual research",
          "Character design",
        ],
      },
      {
        month: 4,
        theme: "Creating",
        topics: ["Sketching and brainstorming", "Cover art", "Fanart", "Project review"],
      },
      {
        month: 5,
        theme: "Environment",
        topics: [
          "World building",
          "Perspective studies",
          "Composition & panelling",
          "Project review",
        ],
      },
      {
        month: 6,
        theme: "Finishing",
        topics: ["Merchandising", "Printing", "Final polish", "Course review"],
      },
    ],
  },
  {
    slug: "illustration-masterclass",
    title: "Eno’s Illustration Masterclass",
    level: "Intermediate–advanced",
    length: "6 months",
    summary:
      "Colour, light and finish. Six months of rendering, composition and building a style that is yours.",
    poster: "/images/courses/illustration-masterclass-outline.webp",
    outline: [
      {
        month: 1,
        theme: "Introduction",
        topics: [
          "Understanding the software",
          "Colour theory",
          "Painting materials and texture",
          "Portrait",
        ],
      },
      {
        month: 2,
        theme: "Inspiration",
        topics: [
          "Rendering techniques",
          "Aesthetic research",
          "Black and white study",
          "Mood and shadow",
        ],
      },
      {
        month: 3,
        theme: "Brainstorming",
        topics: [
          "Environment and background",
          "Moodboard and inspiration",
          "Texture and gradient map",
          "Landscape",
        ],
      },
      {
        month: 4,
        theme: "Creating",
        topics: ["Themes", "Colour theory 2", "Visual research", "Composition"],
      },
      {
        month: 5,
        theme: "Environment",
        topics: ["Principles of design", "Art-style rendering", "Composition 2", "Project"],
      },
      {
        month: 6,
        theme: "Finishing",
        topics: ["Novelty goods", "Filters and finishing", "Fanart", "Course review"],
      },
    ],
  },
];
export type Course = (typeof courses)[number];

/* Prices from the pricing poster. */
export const pricing = {
  note: "4 weekly classes a month. All classes are 90 minutes.",
  includes: [
    "Beginner-friendly",
    "Manga & anime illustration",
    "Online recorded lessons",
    "Personalised feedback",
  ],
  plans: [
    {
      type: "Group class",
      blurb: "Learn alongside a small group.",
      rates: [
        { location: "Online", monthly: "£75", session: "£18.75" },
        { location: "In person", monthly: "£80", session: "£20" },
      ],
    },
    {
      type: "1-to-1 class",
      blurb: "The whole session, built around you.",
      featured: true,
      rates: [
        { location: "Online", monthly: "£90", session: "£22.50" },
        { location: "In person", monthly: "£100", session: "£25" },
      ],
    },
  ],
};

/* The five-minute exercise cards: a drawing on the front, the room it was drawn
   in on the back. No student faces — those are still awaiting permission. */
export const studentShowcase = [
  {
    drawing: "/images/student-work/sketch-manga-action.webp",
    moment: "/images/class-photos/hands-drawing.webp",
    caption: "Action panels",
  },
  {
    drawing: "/images/student-work/sketch-boy-with-glasses.webp",
    moment: "/images/class-photos/sketchbooks-close-up.webp",
    caption: "Character portrait",
  },
  {
    drawing: "/images/student-work/practice-head-angles.webp",
    moment: "/images/class-photos/drawings-on-the-table.webp",
    caption: "Head angles",
  },
  {
    drawing: "/images/student-work/sketch-spiderman-panels.webp",
    moment: "/images/student-work/work-spread-on-table.webp",
    caption: "Spider-Man panels",
  },
];

/* The scrolling strip under the hero: real posters, handouts and artwork. */
export const posterStrip = [
  {
    src: "/images/events/kcl-character-design-workshop.webp",
    label: "Character Design Workshop poster",
  },
  { src: "/images/artwork/stained-glass-lady.webp", label: "Stained Glass Lady" },
  { src: "/images/events/short-class-exercise.webp", label: "Short class exercise handout" },
  { src: "/images/student-work/sketch-manga-action.webp", label: "Student action panels" },
  { src: "/images/artwork/knight-and-horse.webp", label: "Knight and Horse" },
  { src: "/images/student-work/practice-faces-sketchbook.webp", label: "Faces practice sheet" },
  {
    src: "/images/class-photos/expression-sheet-on-screen.webp",
    label: "Expression sheet on the big screen",
  },
];

/* Class photographs cleared for the site: drawings, hands and screens only.
   Anything showing a student’s face is held back until Eno confirms permission. */
export const classMoments = [
  {
    src: "/images/class-photos/drawing-under-the-camera.webp",
    label: "Eno drawing live under the document camera",
  },
  { src: "/images/class-photos/hands-drawing.webp", label: "Drawing together in a workshop" },
  {
    src: "/images/class-photos/teaching-head-proportions.webp",
    label: "Teaching head proportions on the big screen",
  },
];

/* The class-card toggles speak in "1-to-1"/"Group" and "Online"/"In person";
   the pricing poster speaks in "1-to-1 class"/"Group class". Bridge the two. */
export const rateFor = (type: string, location: string) =>
  pricing.plans
    .find((plan) => plan.type.startsWith(type))
    ?.rates.find((r) => r.location === location);

export const pastEvents = [
  {
    title: "Character Design Workshop",
    partner: "KCL Anime & Manga Society",
    venue: "K1N427, KCL Strand Campus",
    date: "26 Nov",
    time: "6–8pm",
    price: "Free",
    description:
      "A free, beginner-friendly character design workshop, run with the KCL Anime & Manga Society.",
    poster: "/images/events/kcl-character-design-workshop.webp",
  },
];
export type PastEvent = (typeof pastEvents)[number];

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

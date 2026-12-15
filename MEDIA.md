# Media slots

Written for: whoever is collecting the artwork and photos (Eno, or you on his behalf).

Every image slot on the site currently shows a labelled grey placeholder. Drop a file
into `public/media/` with the name below and the placeholder becomes the real image —
no layout changes, no code changes beyond pointing the slot at the file.

Formats: `.jpg` for photos, `.png` for artwork with transparency, `.svg` for the logo.
Aim for roughly 1600px on the long edge; anything larger is wasted bytes.

## Priority 1 — the ones people see first

| File | What it is | Shape |
|---|---|---|
| `logo.svg` | The real logo, replacing the `[LOGO PLACEHOLDER]` text in the header | any |
| `hero-01.jpg` | Headline illustration, hero panel "01 / ENO'S WORLD" | landscape |
| `hero-02.jpg` | Second hero panel, "02 / A LITTLE IMAGINATION" | landscape |
| `mascot.png` | The mascot. Reused in the hero, the collaborate page and the 404 page | square-ish |
| `portrait.jpg` | Eno's portrait. Used on the home page and the about page | portrait |

## Priority 2 — class and workshop proof

| File | What it is | Shape |
|---|---|---|
| `teaching.jpg` | Eno teaching a class — the about page's main photo | landscape |
| `class-01.jpg` … `class-03.jpg` | Three photos from classes or workshops in progress | landscape |
| `poster-character-design.jpg` | Workshop poster: Character Design | portrait |
| `poster-character-expressions.jpg` | Workshop poster: Character Expressions | portrait |
| `poster-manga-workshop.jpg` | Workshop poster: Manga Workshop | portrait |
| `poster-sip-and-sketch.jpg` | Workshop poster: Manga Sip & Sketch | portrait |

## Priority 3 — the gallery and the syllabus

Gallery (6): `art-01.jpg`, `art-02.jpg`, `art-03.jpg` (Eno's own work),
`student-05min-01.jpg`, `student-05min-02.jpg` (five-minute drawings),
`workshop-london.jpg` (a class moment).

Student flip cards (4 pairs — the drawing on the front, the student on the back):
`student-01.jpg` … `student-04.jpg` and `student-photo-01.jpg` … `student-photo-04.jpg`.

Syllabus (8, one per panel): `syl-storytelling.jpg`, `syl-character-design.jpg`,
`syl-panelling.jpg`, `syl-line-art.jpg`, `syl-perspective.jpg`, `syl-writing.jpg`,
`syl-printing.jpg`, `syl-portfolio.jpg`.

## Priority 4 — the drawing-process section

Four stages of one drawing, same subject throughout, so the section can show a real
piece being built up instead of the placeholder sphere study:
`process-01-construction.jpg`, `process-02-sketch.jpg`, `process-03-line-art.jpg`,
`process-04-finished.jpg`.

## Notes

- A slot with no file keeps its labelled placeholder, so partial delivery is fine —
  send what exists and the rest stays as it is.
- Faces: if a crop cuts someone off, the slot takes a `focus` value
  (e.g. `focus="50% 25%"`) to pull the crop upward.
- Anything with a student's face in it needs their permission, and a parent's if they
  are under 18.

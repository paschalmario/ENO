# Media status

Written for: whoever is managing Eno Art Class's content (you, and Eno).

Source: the claude.ai artifact "Eno Art Class – website assets" (109 images, 8 Dec 2026).
Everything shipped lives in `public/images/`, converted to WebP. Originals stay in the artifact.

## In and live (27 images, 3.3MB of JPEG became 2.0MB of WebP)

| Folder | Files | Where it shows |
|---|---|---|
| `brand/` | 2 | Mascot avatar: nav logo, hero panel 03, About portrait slot. Cut-out sticker: 404 and Collaborate |
| `artwork/` | 3 | All three of Eno's illustrations: gallery, and hero panels 01 and 02 |
| `student-work/` | 7 | Gallery (student work and class moments), the five-minute flip cards |
| `class-photos/` | 9 | Gallery, About, the flip cards, the home poster strip |
| `courses/` | 4 | Converted and available; the course pages use the transcribed **text**, not these posters |
| `events/` | 2 | KCL poster on /workshops; the 5-minute handout in the home poster strip |

## Held back, waiting on Eno

**The WhatsApp number (+44 7887 002 044) and the QR card.** Neither is on the site.
`brand/whatsapp-business-qr.jpg` was not converted or copied. `courses/join-us-poster.jpg` was
also left out, because the number is printed on the poster itself — shipping it would publish
the number as a picture.

**11 of the 20 "highlight" class photos**, the ones that clearly show students' faces:
`01, 07, 17, 23, 39, 46, 47, 48, 49, 63, 64, 86`. The last five are group shots of students
holding up their drawings — the warmest pictures in the whole set, and worth coming back for
once the students have said yes.

Photo `59` is in use with its top 17% cropped away, where a bystander's face clipped the edge.

Resolved: photos `27, 32, 68, 74, 76` show Eno teaching with a Queen Mary or LSE lectern in
frame. Confirmed as fine to show, so all five are now live and `76` is no longer cropped.

## Still missing

- **A real photograph of Eno.** The About page and the home "Hey, I'm Eno" section currently
  use the mascot avatar, labelled as the mascot rather than passed off as a portrait.
- **Eight syllabus panels** (Storytelling, Character Design, Panelling, Line Art, Perspective,
  Writing, Printing, Portfolio) are still labelled placeholders — there is no per-topic artwork
  in the asset set.
- **Per-workshop posters** for the three non-KCL workshops.
- **An email address** for the footer, still `[Email placeholder]`.

## Notes

- Any slot with no file keeps its labelled placeholder, so partial delivery is always safe.
- `Placeholder` takes `src` and an optional `focus` (a CSS `object-position`, e.g. `"50% 25%"`)
  to pull a crop towards faces.
- Re-running the conversion: the script is not in the repo; it reads the artifact files and
  writes `public/images/`. Ask and it can be committed as a `scripts/` entry.
- Student faces need the student's permission, and a parent's if they are under 18.

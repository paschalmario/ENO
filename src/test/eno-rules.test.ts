import { describe, expect, it } from "vitest";
import { bookingUrl, enquirySchema, syllabus } from "@/lib/eno-data";
describe("ENO class rules", () => {
  it("books using the supplied Google Form", () => {
    expect(bookingUrl).toBe("https://forms.gle/UdXf8BEghH9a5B7H7");
  });
  it("includes all eight requested syllabus topics", () => {
    expect(syllabus.map((s) => s.title)).toEqual([
      "Storytelling",
      "Character Design",
      "Panelling",
      "Line Art",
      "Perspective",
      "Writing",
      "Printing",
      "Portfolio",
    ]);
  });
  it("requires name, organisation, email and idea for an enquiry", () => {
    const valid = {
      name: "Test visitor",
      organisation: "Test society",
      email: "test@example.com",
      idea: "A character design workshop",
      website: "",
    };
    expect(enquirySchema.safeParse(valid).success).toBe(true);
    for (const key of ["name", "organisation", "email", "idea"]) {
      expect(enquirySchema.safeParse({ ...valid, [key]: "" }).success).toBe(false);
    }
    expect(enquirySchema.safeParse({ ...valid, email: "invalid" }).success).toBe(false);
  });
});

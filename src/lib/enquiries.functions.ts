import { createServerFn } from "@tanstack/react-start";
import { enquirySchema } from "./eno-data";

// Validates the collaboration form again on the server, then stores it in a
// private table that only the service role can read.
export const submitEnquiry = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => enquirySchema.parse(data))
  .handler(async ({ data }) => {
    const { getSupabaseAdmin } = await import("./supabase.server");
    const { website: _honeypot, ...entry } = data;
    const { error } = await getSupabaseAdmin().from("collaboration_enquiries").insert(entry);
    if (error) {
      console.error("[enquiries]", error.message);
      throw new Error("Your enquiry could not be saved. Please try again or DM Eno on Instagram.");
    }
    return { success: true };
  });

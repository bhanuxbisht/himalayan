/**
 * DATA VALIDATION SCRIPT
 * Run: npx tsx src/lib/validate-data.ts
 *
 * Validates all data files against their Zod schemas.
 * Must pass with zero errors before any phase ships.
 */

import { PackageSchema, ExperienceSchema, RemoteWorkPlanSchema, TestimonialSchema } from "./schemas";
import { packages } from "@/data/packages";
import { experiences } from "@/data/experiences";
import { remoteWorkPlans } from "@/data/remote-work-plans";
import { testimonials } from "@/data/testimonials";

let hasErrors = false;

function validate<T>(
  label: string,
  items: T[],
  schema: { safeParse: (data: T) => { success: boolean; error?: { message: string } } }
) {
  console.log(`\n✅ Validating ${label} (${items.length} items)...`);
  items.forEach((item, i) => {
    const result = schema.safeParse(item);
    if (!result.success) {
      console.error(`  ❌ Item ${i} failed:`, result.error?.message);
      hasErrors = true;
    }
  });
  if (!hasErrors) {
    console.log(`  ✓ All ${label} valid.`);
  }
}

validate("Packages", packages, PackageSchema);
validate("Experiences", experiences, ExperienceSchema);
validate("Remote Work Plans", remoteWorkPlans, RemoteWorkPlanSchema);
validate("Testimonials", testimonials, TestimonialSchema);

console.log("\n" + "─".repeat(50));
if (hasErrors) {
  console.error("❌ Validation FAILED — fix errors before proceeding.");
  process.exit(1);
} else {
  console.log("✅ All data valid — Phase 1 data layer is clean.");
}

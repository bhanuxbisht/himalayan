import { getPackageBySlug } from "@/data/packages";
import { notFound } from "next/navigation";

interface Props {
  params: Promise<{ slug: string }>;
}

// Route placeholder — built in Phase 4
export default async function PackageDetailPage({ params }: Props) {
  const { slug } = await params;
  const pkg = getPackageBySlug(slug);

  if (!pkg) notFound();

  return (
    <main>
      <h1>{pkg.name}</h1>
      <p>Package detail page — built in Phase 4.</p>
    </main>
  );
}

// Generate static params for all 10 packages
export async function generateStaticParams() {
  const { packages } = await import("@/data/packages");
  return packages.map((p) => ({ slug: p.slug }));
}

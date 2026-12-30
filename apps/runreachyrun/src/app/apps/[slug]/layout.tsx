import { getAllAppSlugs, getAppBySlug } from "@/content/apps/data";
import { pageMeta } from "@/lib/page-meta";

// Every slug is known at build time; anything else is a real 404, not a 200.
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllAppSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const app = getAppBySlug(slug);
  return app ? pageMeta(`/apps/${slug}`, app.title, app.description) : {};
}

export default function AppDetailLayout({ children }: { children: React.ReactNode }) {
  return children;
}

import { getAllAppSlugs } from "@/content/apps/data";

// Every slug is known at build time; anything else is a real 404, not a 200.
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllAppSlugs().map((slug) => ({ slug }));
}

export default function AppDetailLayout({ children }: { children: React.ReactNode }) {
  return children;
}

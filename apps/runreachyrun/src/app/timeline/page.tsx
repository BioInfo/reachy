import { pageMeta } from "@/lib/page-meta";
import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import { TimelineContent } from "./timeline-content";
import { getAllTimelineNodes } from "@/lib/content";

// Revalidate every 5 minutes
export const revalidate = 300;

export const metadata = pageMeta("/timeline", "Timeline", "What I built for Reachy Mini and when, newest first.");

export default async function TimelinePage() {
  const nodes = await getAllTimelineNodes();

  // Extract unique tags
  const tagSet = new Set<string>();
  nodes.forEach((node) => node.tags.forEach((tag) => tagSet.add(tag)));
  const availableTags = Array.from(tagSet).sort();

  return (
    <>
      <Nav />

      <main className="min-h-screen pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-6">
          <TimelineContent nodes={nodes} availableTags={availableTags} />
        </div>
      </main>

      <Footer />
    </>
  );
}

import { pageMeta } from "@/lib/page-meta";
import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import { AboutContent } from "./about-content";

export const metadata = pageMeta(
  "/about",
  "About",
  "Who Justin Johnson is, and why he's building with a Reachy Mini Lite robot and Claude Code."
);

export default function AboutPage() {
  return (
    <>
      <Nav />
      <main className="min-h-screen pt-24 pb-16">
        <div className="max-w-3xl mx-auto px-6">
          <AboutContent />
        </div>
      </main>
      <Footer />
    </>
  );
}

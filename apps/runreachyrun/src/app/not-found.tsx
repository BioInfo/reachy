import Link from "next/link";
import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";

export const metadata = { title: "Page not found | runreachyrun" };

export default function NotFound() {
  return (
    <>
      <Nav />
      <main className="min-h-[70vh] pt-24 pb-16 flex flex-col items-center justify-center px-6 text-center">
        <h1 className="text-3xl font-mono font-bold text-[var(--text-primary)] mb-6">
          There&apos;s no page here
        </h1>
        <Link
          href="/"
          className="inline-flex items-center px-5 py-2.5 bg-[var(--accent-cyan)] text-[var(--bg-primary)] font-mono text-sm rounded-lg hover:opacity-90 transition-opacity"
        >
          Go to the home page
        </Link>
      </main>
      <Footer />
    </>
  );
}

import { pageMeta } from "@/lib/page-meta";

export const metadata = pageMeta("/getting-started", "Getting Started", "Set up a Reachy Mini, make it move, and install an app.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

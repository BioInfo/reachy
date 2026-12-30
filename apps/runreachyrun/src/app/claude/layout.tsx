import { pageMeta } from "@/lib/page-meta";

export const metadata = pageMeta("/claude", "Working with Claude Code", "Prompts and results from building Reachy Mini apps with Claude Code.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

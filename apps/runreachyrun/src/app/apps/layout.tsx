import { pageMeta } from "@/lib/page-meta";

export const metadata = pageMeta("/apps", "Apps", "Three apps for the Reachy Mini robot that you can install: Focus Guardian, DJ Reactor and Hey, Reachy.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

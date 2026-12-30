import { pageMeta } from "@/lib/page-meta";
import { notFound } from "next/navigation";
import Link from "next/link";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import { SignalBadge } from "@/components/ui/signal-badge";
import { Card } from "@/components/ui/card";
import { RelatedContent } from "@/components/ui/related-content";
import {
  getAllJournalEntries,
  getJournalEntryBySlug,
  getAllTimelineNodes,
} from "@/lib/content";
import { formatDate } from "@/lib/date";

// Revalidate every 5 minutes
export const revalidate = 300;

// Every slug is known at build time; anything else is a real 404, not a 200.
export const dynamicParams = false;

type BadgeVariant = "cyan" | "amber" | "success" | "failure" | "default";

const moodConfig: Record<string, { variant: BadgeVariant; label: string }> = {
  win: { variant: "success", label: "win" },
  struggle: { variant: "failure", label: "struggle" },
  neutral: { variant: "default", label: "neutral" },
  excited: { variant: "cyan", label: "excited" },
};

// Generate static paths for all journal entries
export async function generateStaticParams() {
  const entries = await getAllJournalEntries();
  return entries.map((entry) => ({ slug: entry.slug }));
}

// Generate metadata for each entry
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = await getJournalEntryBySlug(slug);

  if (!entry) {
    return { title: "Entry not found | runreachyrun" };
  }

  return pageMeta(`/journal/${slug}`, entry.title, entry.summary);
}

export default async function JournalEntryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = await getJournalEntryBySlug(slug);

  if (!entry) {
    notFound();
  }

  const mood = entry.mood ? moodConfig[entry.mood] : null;

  // Get linked timeline nodes
  const allTimelineNodes = await getAllTimelineNodes();
  const linkedNodes = entry.linkedTimeline
    ? allTimelineNodes.filter((node) => entry.linkedTimeline?.includes(node.id))
    : [];

  // Get prev/next entries
  const allEntries = await getAllJournalEntries();
  const currentIndex = allEntries.findIndex((e) => e.slug === slug);
  const prevEntry =
    currentIndex < allEntries.length - 1 ? allEntries[currentIndex + 1] : null;
  const nextEntry = currentIndex > 0 ? allEntries[currentIndex - 1] : null;

  const formattedDate = formatDate(entry.date, {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <>
      <Nav />

      <main className="min-h-screen pt-24 pb-16">
        <article className="max-w-3xl mx-auto px-6">
          {/* Back link */}
          <Link
            href="/journal"
            className="inline-flex items-center gap-2 text-[var(--text-muted)] hover:text-[var(--accent-cyan)] font-mono text-sm mb-8 transition-colors"
          >
            <span>&larr;</span> Back to Journal
          </Link>

          {/* Header */}
          <header className="mb-12" data-copy-ok>
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="font-mono text-sm text-[var(--text-muted)]">
                {formattedDate}
              </span>
              {mood && (
                <SignalBadge variant={mood.variant}>{mood.label}</SignalBadge>
              )}
              {entry.readingTime && (
                <span className="font-mono text-xs text-[var(--text-muted)]">
                  {entry.readingTime} min read
                </span>
              )}
            </div>

            <h1 className="text-3xl md:text-4xl font-mono font-bold text-[var(--text-primary)] mb-4 leading-tight">
              {entry.title}
            </h1>

            <p className="text-xl text-[var(--text-secondary)] leading-relaxed">
              {entry.summary}
            </p>

            {entry.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-6">
                {entry.tags.map((tag) => (
                  <Link
                    key={tag}
                    href={`/journal?tag=${tag}`}
                    className="font-mono text-xs text-[var(--text-muted)] hover:text-[var(--accent-cyan)] transition-colors"
                  >
                    #{tag}
                  </Link>
                ))}
              </div>
            )}
          </header>

          {/* Content - uses React elements, safe rendering */}
          <div className="prose-custom" data-copy-ok>
            <MarkdownRenderer content={entry.content} />
          </div>

          {linkedNodes.length > 0 && (
            <aside className="mt-12 pt-8 border-t border-[var(--border-subtle)]">
              <h2 className="font-mono text-sm text-[var(--text-muted)] mb-4">
                Related Timeline
              </h2>
              <div className="space-y-3">
                {linkedNodes.map((node) => (
                  <Link key={node.id} href={`/timeline#${node.id}`}>
                    <Card variant="interactive" className="p-4">
                      <div className="flex items-center gap-3">
                        <SignalBadge
                          variant={
                            node.type === "milestone"
                              ? "cyan"
                              : node.type === "breakthrough"
                                ? "success"
                                : node.type === "failure"
                                  ? "failure"
                                  : "default"
                          }
                        >
                          {node.type}
                        </SignalBadge>
                        <span className="text-[var(--text-primary)]">
                          {node.title}
                        </span>
                      </div>
                    </Card>
                  </Link>
                ))}
              </div>
            </aside>
          )}

          {entry.linkedCommits && entry.linkedCommits.length > 0 && (
            <aside className="mt-8">
              <h2 className="font-mono text-sm text-[var(--text-muted)] mb-3">
                Related Commits
              </h2>
              <div className="flex flex-wrap gap-2">
                {entry.linkedCommits.map((sha) => (
                  <a
                    key={sha}
                    href={`https://github.com/BioInfo/reachy/commit/${sha}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-xs text-[var(--accent-cyan)] hover:underline px-2 py-1 rounded bg-[var(--bg-tertiary)] border border-[var(--border-subtle)]"
                  >
                    {sha.slice(0, 7)}
                  </a>
                ))}
              </div>
            </aside>
          )}

          <nav className="mt-16 pt-8 border-t border-[var(--border-subtle)]">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {prevEntry ? (
                <Link
                  href={`/journal/${prevEntry.slug}`}
                  className="group p-4 rounded-lg border border-[var(--border-subtle)] hover:border-[var(--accent-cyan)] transition-colors"
                >
                  <span className="font-mono text-xs text-[var(--text-muted)] block mb-1">
                    &larr; Previous
                  </span>
                  <span className="text-[var(--text-primary)] group-hover:text-[var(--accent-cyan)] transition-colors">
                    {prevEntry.title}
                  </span>
                </Link>
              ) : (
                <div />
              )}
              {nextEntry && (
                <Link
                  href={`/journal/${nextEntry.slug}`}
                  className="group p-4 rounded-lg border border-[var(--border-subtle)] hover:border-[var(--accent-cyan)] transition-colors text-right"
                >
                  <span className="font-mono text-xs text-[var(--text-muted)] block mb-1">
                    Next &rarr;
                  </span>
                  <span className="text-[var(--text-primary)] group-hover:text-[var(--accent-cyan)] transition-colors">
                    {nextEntry.title}
                  </span>
                </Link>
              )}
            </div>
          </nav>

          {/* AI-powered Related Content */}
          <RelatedContent
            currentId={`journal-${slug}`}
            limit={3}
            className="mt-12 pt-8 border-t border-[var(--border-subtle)]"
          />
        </article>
      </main>

      <Footer />
    </>
  );
}

const markdownComponents: Components = {
  h2: ({ children }) => (
    <h2 className="text-xl font-mono font-bold text-[var(--text-primary)] mt-8 mb-4">{children}</h2>
  ),
  h3: ({ children }) => (
    <h3 className="text-lg font-mono font-semibold text-[var(--text-primary)] mt-6 mb-3">{children}</h3>
  ),
  p: ({ children }) => (
    <p className="text-[var(--text-secondary)] leading-relaxed my-4">{children}</p>
  ),
  strong: ({ children }) => (
    <strong className="font-semibold text-[var(--text-primary)]">{children}</strong>
  ),
  a: ({ href, children }) => (
    <a href={href} className="text-[var(--accent-cyan)] underline underline-offset-2 hover:no-underline break-words">{children}</a>
  ),
  ul: ({ children }) => (
    <ul className="my-4 space-y-2 list-disc pl-5 text-[var(--text-secondary)]">{children}</ul>
  ),
  ol: ({ children, start }) => (
    <ol start={start} className="my-4 space-y-2 list-decimal pl-5 text-[var(--text-secondary)]">{children}</ol>
  ),
  blockquote: ({ children }) => (
    <blockquote className="border-l-2 border-[var(--accent-cyan)] pl-4 my-6 text-[var(--text-secondary)] italic">
      {children}
    </blockquote>
  ),
  hr: () => <hr className="my-8 border-[var(--border-subtle)]" />,
  code: ({ children }) => (
    <code className="font-mono text-sm bg-[var(--bg-tertiary)] px-1.5 py-0.5 rounded text-[var(--accent-cyan)] break-words">
      {children}
    </code>
  ),
  pre: ({ children }) => (
    <pre tabIndex={0} className="bg-[var(--bg-tertiary)] border border-[var(--border-subtle)] rounded-lg p-4 overflow-x-auto my-6 font-mono text-sm text-[var(--text-primary)] [&>code]:p-0 [&>code]:text-[var(--text-primary)] [&>code]:break-normal">
      {children}
    </pre>
  ),
  table: ({ children }) => (
    <div className="my-6 overflow-x-auto rounded-lg border border-[var(--border-default)]">
      <table className="w-full text-sm border-collapse text-[var(--text-secondary)]">{children}</table>
    </div>
  ),
  th: ({ children }) => (
    <th className="bg-[var(--bg-tertiary)] px-3 py-2 text-left font-semibold text-[var(--text-primary)]">{children}</th>
  ),
  td: ({ children }) => (
    <td className="px-3 py-2 align-top border-t border-[var(--border-subtle)]">{children}</td>
  ),
};

function MarkdownRenderer({ content }: { content: string }) {
  return (
    <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
      {content}
    </ReactMarkdown>
  );
}

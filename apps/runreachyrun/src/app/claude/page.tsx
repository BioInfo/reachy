"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import { SignalBadge } from "@/components/ui/signal-badge";
import { Card } from "@/components/ui/card";
import { SignalLine } from "@/components/ui/signal-line";
import { Icon } from "@/components/ui/icon";
import { formatDate } from "@/lib/date";
import { getClaudeSessionsSorted, type ClaudeSession as GeneratedSession } from "@/content/claude/data";

interface CodeSnippet {
  language: string;
  code: string;
  description?: string;
}

interface ClaudeSession {
  id: string;
  date: string;
  goal: string;
  outcome: "success" | "partial" | "pivot" | "blocked" | "in-progress";
  summary: string;
  prompts?: {
    prompt: string;
    insight: string;
    code?: CodeSnippet;
  }[];
  codeSnippets?: CodeSnippet[];
  learnings?: string[];
  linkedFeature?: string;
  fromDevlog?: boolean;
}

// Rich hand-curated sessions with detailed prompts and insights
const curatedSessions: ClaudeSession[] = [
  {
    id: "echo-mvp",
    date: "2025-12-22",
    goal: "Build a companion app that remembers users across sessions",
    outcome: "success",
    summary:
      "The first version of Reachy Echo. It remembers you between sessions, can switch between language models, and starts conversations by itself. It has since become Hey, Reachy.",
    prompts: [
      {
        prompt: "Most robot assistants forget you exist between sessions. Build something that remembers.",
        insight: "Claude designed three SQLite tables: user_facts for what it knows about you, conversation_sessions for summaries, and daily_log for greetings. It picks out the facts from normal conversation.",
        code: {
          language: "python",
          code: `# Memory architecture
class MemoryManager:
    def extract_facts(self, message: str) -> list[str]:
        """LLM extracts facts like 'user's name is Justin'"""

    def get_context(self) -> str:
        """Build context from facts + recent history"""
        facts = self.storage.get_facts()
        recent = self.storage.get_recent_messages(10)
        return f"Known facts:\\n{facts}\\n\\nRecent:\\n{recent}"`,
          description: "The memory manager"
        }
      },
      {
        prompt: "Make it proactive — greet me in the morning, remind me to take breaks.",
        insight: "Claude built triggers based on time, duration and patterns, with a cooldown so the robot doesn't start talking too often.",
      },
    ],
    learnings: [
      "It feels different when the robot knows your name",
      "A robot that starts conversations gets annoying fast, so limit how often it does",
      "With a LiteLLM proxy you can switch between 18+ models in the middle of a conversation",
    ],
    linkedFeature: "Reachy Echo",
  },
  {
    id: "rag-system",
    date: "2025-12-22",
    goal: "Add AI chat to the site with zero runtime cost",
    outcome: "success",
    summary:
      "The chat on this site. The embeddings are made ahead of time, the search runs in your browser, and a free-tier LLM writes the answer.",
    prompts: [
      {
        prompt: "I want users to chat with AI about the project, but I don't want ongoing costs.",
        insight: "Claude suggested making the embeddings locally with Nomic, storing them as JSON, and running cosine similarity in the browser. Only the last LLM call goes to the server.",
        code: {
          language: "typescript",
          code: `// Client-side vector search
export function cosineSimilarity(a: number[], b: number[]) {
  const dot = a.reduce((sum, ai, i) => sum + ai * b[i], 0);
  const magA = Math.sqrt(a.reduce((sum, ai) => sum + ai * ai, 0));
  const magB = Math.sqrt(b.reduce((sum, bi) => sum + bi * bi, 0));
  return dot / (magA * magB);
}

// Find relevant docs without any API calls
const results = documents
  .map(doc => ({ doc, score: cosineSimilarity(queryEmb, doc.embedding) }))
  .sort((a, b) => b.score - a.score)
  .slice(0, 5);`,
          description: "Vector search in the browser"
        }
      },
    ],
    learnings: [
      "Embeddings made ahead of time cost nothing per question",
      "Nomic's 768-dimension embeddings gave better results than smaller models",
      "A free LLM tier is enough for a low-traffic site. Gemini Flash Lite handled it",
    ],
    linkedFeature: "RAG System",
  },
  {
    id: "app-store-community",
    date: "2025-12-22",
    goal: "Get apps into official Pollen store and handle first community feedback",
    outcome: "success",
    summary:
      "Both apps got into the official app store. A few hours later somebody sent the first outside PR and fixed a bug I'd missed.",
    prompts: [
      {
        prompt: "The validation check is failing. What's the naming convention?",
        insight: "Claude found the rule: the class has to be called ReachyMini{AppName}. It also caught the old class name in the __main__ block.",
        code: {
          language: "python",
          code: `# Before (failed validation)
class DJReactorApp(ReachyMiniApp):
    ...
if __name__ == "__main__":
    DJReactorApp().wrapped_run()

# After (passed)
class ReachyMiniDjReactor(ReachyMiniApp):
    ...
if __name__ == "__main__":
    ReachyMiniDjReactor().wrapped_run()`,
          description: "Naming convention fix for app store"
        }
      },
    ],
    learnings: [
      "Run the app store's validator early, because it checks names",
      "Somebody fixed a bug I'd missed a few hours after the apps went public",
      "Other people hit bugs you never will on your own machine",
    ],
    linkedFeature: "App Store",
  },
  {
    id: "hardware-debugging",
    date: "2025-12-20",
    goal: "Get physical Reachy Mini running from scratch",
    outcome: "success",
    summary:
      "It took 45 minutes to get from 'help me get it running' to a talking robot. We fixed the daemon mode, a locked serial port and the API key storage.",
    prompts: [
      {
        prompt: "I built my Reachy light. Can you help me get it running?",
        insight: "A broad request let Claude work through it in order: USB first, then the daemon, then the fixes.",
        code: {
          language: "bash",
          code: `# Claude's diagnostic sequence
ls /dev/tty.usb* /dev/cu.usb*
# Found: /dev/cu.usbmodem5AF71342721

ps aux | grep "reachy_mini.daemon"
# Found running with --sim flag - that's the problem!`,
          description: "What Claude checked first"
        }
      },
      {
        prompt: "The conversation app won't accept my API key even though curl validates it.",
        insight: "Claude read the source and found that apps installed in simulation mode don't carry over. The key was fine, and the app needed reinstalling.",
      },
    ],
    codeSnippets: [
      {
        language: "python",
        code: `# First movement - proof of life
with ReachyMini(media_backend='no_media') as mini:
    mini.goto_target(antennas=[0.6, -0.6], duration=0.5)
    time.sleep(0.6)
    mini.goto_target(antennas=[-0.6, 0.6], duration=0.5)`,
        description: "The first time it moved"
      }
    ],
    learnings: [
      "Reinstall your apps when you move from simulation to the real robot",
      "Claude can read the SDK's source to find out why something fails",
      "It helps a lot when the AI runs the commands and tells you what it's looking for",
    ],
    linkedFeature: "Physical Robot",
  },
  {
    id: "huggingface-ecosystem",
    date: "2025-12-21",
    goal: "Publish Focus Guardian to HuggingFace Spaces",
    outcome: "success",
    summary:
      "Pollen Robotics wants apps that plug into its dashboard, so I rewrote mine as a ReachyMiniApp. People download these apps from a HuggingFace Space and run them on their own machine.",
    prompts: [
      {
        prompt: "How do I get Focus Guardian into the Pollen Robotics app store?",
        insight: "My app was built the wrong way for the store. Claude explained that a ReachyMiniApp is handed a robot that's already connected, and has to stop when stop_event is set.",
        code: {
          language: "python",
          code: `# Before: standalone app
def main():
    robot = get_robot()  # We manage connection
    demo = create_gradio_app()
    demo.launch()  # We control lifecycle

# After: dashboard plugin
class FocusGuardian(ReachyMiniApp):
    def run(self, reachy_mini, stop_event):
        # Robot already connected by daemon
        while not stop_event.is_set():
            # Do stuff with reachy_mini`,
          description: "From standalone app to dashboard plugin"
        }
      },
      {
        prompt: "Deploy failed with 'No module named reachy_mini' — the SDK isn't on HuggingFace servers.",
        insight: "Spaces for Reachy apps are a static page and a place to pip install from. Claude changed sdk: gradio to sdk: static.",
      },
    ],
    learnings: [
      "Check how the app store wants apps built before you start",
      "A dashboard plugin and a standalone app are built differently from the start",
      "You can use a HuggingFace Space to hand out a package without running anything on it",
    ],
    linkedFeature: "HuggingFace Integration",
  },
  {
    id: "dj-reactor-audio",
    date: "2025-12-20",
    goal: "Build real-time audio-reactive robot movements",
    outcome: "success",
    summary:
      "DJ Reactor, with 7 genre presets. Claude designed the audio pipeline, with the FFT, the beat detection and the movement in parallel threads.",
    prompts: [
      {
        prompt: "How do I process audio in real-time without blocking the robot control loop?",
        insight: "Claude suggested a buffered FFT with separate threads for capture, analysis and robot commands, which stops the jitter.",
        code: {
          language: "python",
          code: `# Audio pipeline architecture
class AudioAnalyzer:
    def __init__(self):
        self.buffer = np.zeros(BUFFER_SIZE)
        self.beat_detected = threading.Event()

    def analyze_loop(self):
        while self.running:
            chunk = self.stream.read(CHUNK)
            self.buffer = np.roll(self.buffer, -CHUNK)
            self.buffer[-CHUNK:] = chunk

            # FFT analysis
            fft = np.abs(np.fft.rfft(self.buffer))
            bass = np.mean(fft[BASS_RANGE])

            if bass > self.threshold:
                self.beat_detected.set()`,
          description: "The audio analyzer"
        }
      },
      {
        prompt: "Make the movements feel natural, not jerky.",
        insight: "Claude smoothed the moves, started them slightly before the beat, and added some randomness. Each genre has its own style.",
      },
    ],
    learnings: [
      "The audio buffer takes some tuning. A small one misses beats and a large one adds lag",
      "The same beat detection feels different with another genre's moves",
      "Waggling the antennas is expressive and barely wears the motors",
    ],
    linkedFeature: "DJ Reactor",
  },
  {
    id: "design-system",
    date: "2025-12-21",
    goal: "Give runreachyrun.com its own look",
    outcome: "success",
    summary:
      "A dark theme with cyan and amber accents and animated signal lines.",
    prompts: [
      {
        prompt: "This site should look like nothing else. No templates, no generic patterns.",
        insight: "Ruling out templates got better ideas out of Claude. The signal theme came from talking about how robots communicate.",
      },
      {
        prompt: "Dark-first. Motion with purpose. Show the work.",
        insight: "I used those three rules for every component. Animation is only there to show you information.",
      },
    ],
    learnings: [
      "Agree on a few design rules before building components",
      "Specific names like SignalBadge and SignalLine keep the design consistent",
    ],
    linkedFeature: "Design System",
  },
  {
    id: "timeline-architecture",
    date: "2025-12-21",
    goal: "Build the timeline",
    outcome: "success",
    summary:
      "Timeline entries open to show photos, commits and prompts, and you can filter them by type and tag. The links to and from the journal came up while we were building it.",
    prompts: [
      {
        prompt: "Each node should be able to show: journal excerpt, commit links, media, and Claude conversation snippets",
        insight: "We wrote the TimelineNode interface first, and the rest of the code followed from it.",
      },
    ],
    learnings: [
      "Keep long entries closed until somebody opens them",
      "Filter in the browser when the list is short, because it's instant",
      "Link the timeline and the journal both ways",
    ],
    linkedFeature: "Timeline",
  },
  {
    id: "github-integration",
    date: "2025-12-21",
    goal: "Show live GitHub activity",
    outcome: "success",
    summary:
      "Recent commits and repo stats, updated every 5 minutes, with saved data for when GitHub's API is down.",
    prompts: [
      {
        prompt: "GitHub API works without auth at 60 req/hr. Add fallback data for when it's unavailable.",
        insight: "The saved data fills in when the API doesn't answer.",
      },
    ],
    learnings: [
      "Next.js API routes with revalidation work well for caching somebody else's API",
      "Give the fallback data the same structure as the live data",
      "Tell people when the data is cached",
    ],
    linkedFeature: "GitHub Activity",
  },
  {
    id: "this-page",
    date: "2025-12-21",
    goal: "Make a page about Claude Code's part",
    outcome: "success",
    summary:
      "You're looking at it.",
    learnings: [
      "Keep the prompts and show them",
      "Notes on prompts are useful in the next session",
    ],
    linkedFeature: "Claude Page",
  },
];

// Merge curated sessions with auto-generated ones
// Curated sessions take precedence (have richer content with prompts/insights)
const generatedSessions = getClaudeSessionsSorted();
const curatedIds = new Set(curatedSessions.map((s) => s.id));

// Get generated sessions that aren't already curated
const additionalSessions: ClaudeSession[] = generatedSessions
  .filter((s) => !curatedIds.has(s.id))
  .map((s) => ({
    ...s,
    fromDevlog: true,
    outcome: s.outcome as ClaudeSession["outcome"],
  }));

// Combine and sort by date (newest first)
const sessions: ClaudeSession[] = [...curatedSessions, ...additionalSessions].sort(
  (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
);

const tips = [
  {
    title: "Be specific about constraints",
    description:
      "Instead of 'make it look good', say 'dark theme, no generic patterns, motion only when purposeful'.",
    icon: "Target",
  },
  {
    title: "Define data structures first",
    description:
      "Write the TypeScript interfaces first. Claude writes better code when it knows what the data looks like.",
    icon: "Ruler",
  },
  {
    title: "Ask about errors",
    description:
      "Claude will build fallbacks, error states and edge cases if you ask for them.",
    icon: "Shield",
  },
  {
    title: "Expect a few rounds",
    description:
      "The first attempt usually needs work. Read it and ask for changes.",
    icon: "RefreshCcw",
  },
  {
    title: "Pick specific names",
    description:
      "A name like SignalBadge tells Claude more than Badge does, and it reuses the component.",
    icon: "Tag",
  },
  {
    title: "Give Claude credit",
    description:
      "Say which parts Claude built, and keep the prompts.",
    icon: "Eye",
  },
];

const stats = {
  sessions: sessions.length,
  features: new Set(sessions.map((s) => s.linkedFeature).filter(Boolean)).size,
  learnings: sessions.reduce((acc, s) => acc + (s.learnings?.length || 0), 0),
};

function CodeBlock({ snippet }: { snippet: CodeSnippet }) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(snippet.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="mt-3 rounded-lg overflow-hidden border border-[var(--border-subtle)]">
      <div className="flex items-center justify-between px-3 py-1.5 bg-[var(--bg-tertiary)] border-b border-[var(--border-subtle)]">
        <div className="flex items-center gap-2">
          <span className="font-mono text-xs text-[var(--accent-cyan)]">
            {snippet.language}
          </span>
          {snippet.description && (
            <span className="text-xs text-[var(--text-muted)]">
              {snippet.description}
            </span>
          )}
        </div>
        <button
          onClick={copyToClipboard}
          className="text-xs font-mono text-[var(--text-muted)] hover:text-[var(--accent-cyan)] transition-colors"
        >
          {copied ? "copied!" : "copy"}
        </button>
      </div>
      <pre tabIndex={0} className="p-3 bg-[var(--bg-secondary)] overflow-x-auto">
        <code className="font-mono text-xs text-[var(--text-secondary)] whitespace-pre">
          {snippet.code}
        </code>
      </pre>
    </div>
  );
}

function SessionCard({ session }: { session: ClaudeSession }) {
  const [isExpanded, setIsExpanded] = useState(false);

  const outcomeVariant =
    session.outcome === "success"
      ? "success"
      : session.outcome === "partial" || session.outcome === "in-progress"
        ? "amber"
        : session.outcome === "blocked"
          ? "default"
          : "default";

  return (
    <Card variant="interactive" className="overflow-hidden">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full text-left p-5"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <SignalBadge variant={outcomeVariant}>
                {session.outcome}
              </SignalBadge>
              <span className="font-mono text-xs text-[var(--text-muted)]">
                {formatDate(session.date, { month: "short", day: "numeric" })}
              </span>
            </div>
            <h3 className="font-medium text-[var(--text-primary)] mb-1">
              {session.goal}
            </h3>
            <p
              className="text-sm text-[var(--text-secondary)]"
              data-copy-ok={session.fromDevlog || undefined}
            >
              {session.summary}
            </p>
          </div>
          <span
            className={`text-[var(--text-muted)] transition-transform ${isExpanded ? "rotate-180" : ""}`}
          >
            ▼
          </span>
        </div>
      </button>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="border-t border-[var(--border-subtle)]"
          >
            <div className="p-5 space-y-4">
              {session.prompts && session.prompts.length > 0 && (
                <div>
                  <p className="text-xs font-mono text-[var(--text-muted)] mb-3">
                    prompts
                  </p>
                  <div className="space-y-4">
                    {session.prompts.map((p, i) => (
                      <div
                        key={i}
                        className="p-3 rounded-lg bg-[var(--bg-tertiary)] border-l-2 border-[var(--accent-amber)]"
                      >
                        <p className="text-sm text-[var(--text-primary)] italic mb-2" data-copy-ok>
                          "{p.prompt}"
                        </p>
                        <p className="text-xs text-[var(--text-secondary)]">
                          {p.insight}
                        </p>
                        {p.code && <CodeBlock snippet={p.code} />}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {session.codeSnippets && session.codeSnippets.length > 0 && (
                <div>
                  <p className="text-xs font-mono text-[var(--text-muted)] mb-3">
                    code from this session
                  </p>
                  <div className="space-y-3">
                    {session.codeSnippets.map((snippet, i) => (
                      <CodeBlock key={i} snippet={snippet} />
                    ))}
                  </div>
                </div>
              )}

              {session.learnings && session.learnings.length > 0 && (
                <div>
                  <p className="text-xs font-mono text-[var(--text-muted)] mb-2">
                    what I learned

                  </p>
                  <ul className="space-y-1">
                    {session.learnings.map((learning, i) => (
                      <li
                        key={i}
                        className="text-sm text-[var(--text-secondary)] flex items-start gap-2"
                      >
                        <span className="text-[var(--accent-cyan)]">→</span>
                        {learning}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {session.linkedFeature && (
                <div className="pt-2">
                  <span className="text-xs font-mono text-[var(--text-muted)]">
                    resulted in:{" "}
                  </span>
                  <span className="text-xs font-mono text-[var(--accent-cyan)]">
                    {session.linkedFeature}
                  </span>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Card>
  );
}

export default function ClaudePage() {
  return (
    <>
      <Nav />

      <main className="min-h-screen pt-24 pb-16">
        <div className="max-w-5xl mx-auto px-6">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-12"
          >
            <div className="flex items-center gap-3 mb-4">
              <h1 className="text-3xl font-mono font-bold text-[var(--text-primary)]">
                Built with Claude Code
              </h1>
              
            </div>
            <p className="text-lg text-[var(--text-secondary)] max-w-2xl">
              I build the robot apps and this website with Claude Code. Each session has my prompts and what Claude built.
            </p>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12"
          >
            <Card className="p-4 text-center">
              <p className="text-2xl font-mono font-bold text-[var(--accent-cyan)]">
                {stats.sessions}
              </p>
              <p className="text-xs text-[var(--text-muted)]">sessions</p>
            </Card>
            <Card className="p-4 text-center">
              <p className="text-2xl font-mono font-bold text-[var(--accent-amber)]">
                {stats.features}
              </p>
              <p className="text-xs text-[var(--text-muted)]">features built</p>
            </Card>
            <Card className="p-4 text-center">
              <p className="text-2xl font-mono font-bold text-[var(--semantic-success)]">
                {stats.learnings}
              </p>
              <p className="text-xs text-[var(--text-muted)]">lessons</p>
            </Card>
          </motion.div>

          {/* Sessions */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="mb-16"
          >
            <h2 className="text-xl font-mono font-medium text-[var(--text-primary)] mb-6">
              Sessions
            </h2>
            <div className="space-y-4">
              {sessions.map((session, index) => (
                <motion.div
                  key={session.id}
                  id={session.id}
                  className="scroll-mt-24"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.4 + index * 0.05 }}
                >
                  <SessionCard session={session} />
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Tips */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.5 }}
            className="mb-16"
          >
            <div className="flex items-center gap-3 mb-6">
              <h2 className="text-xl font-mono font-medium text-[var(--text-primary)]">
                Tips
              </h2>
              
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {tips.map((tip, index) => (
                <motion.div
                  key={tip.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.6 + index * 0.05 }}
                >
                  <Card className="p-5 h-full">
                    <div className="mb-3 text-[var(--accent-cyan)]">
                      <Icon name={tip.icon} size={24} strokeWidth={1.5} />
                    </div>
                    <h3 className="font-medium text-[var(--text-primary)] mb-2">
                      {tip.title}
                    </h3>
                    <p className="text-sm text-[var(--text-secondary)]">
                      {tip.description}
                    </p>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* CTA */}
          <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.8 }}
            className="text-center py-12 border-t border-[var(--border-subtle)]"
          >
            <SignalLine animate className="opacity-30 mb-8" />
            <p className="text-[var(--text-secondary)] mb-4">
              Try it yourself.
            </p>
            <a
              href="https://www.anthropic.com/claude-code"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[var(--accent-amber)] text-[var(--bg-primary)] font-mono text-sm rounded-lg hover:opacity-90 transition-opacity"
            >
              Get Claude Code &rarr;
            </a>
          </motion.section>

          {/* Back link */}
          <div className="text-center mt-8">
            <Link
              href="/"
              className="text-[var(--text-muted)] hover:text-[var(--accent-cyan)] font-mono text-sm transition-colors"
            >
              &larr; back to home
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

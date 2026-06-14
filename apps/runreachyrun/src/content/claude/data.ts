// Auto-generated from sessions — Last synced: 2026-06-14T02:26:15.019Z
// Run: npm run sync-devlog

export interface ClaudeSession {
  id: string;
  date: string;
  goal: string;
  outcome: "success" | "blocked" | "in-progress";
  summary: string;
  prompts?: { prompt: string; insight: string; code?: { language: string; code: string; description: string } }[];
  codeSnippets?: { language: string; code: string; description?: string }[];
  learnings?: string[];
  linkedFeature?: string;
}

export const claudeSessions: ClaudeSession[] = [
  {
    id: "hey-reachy",
    date: "2026-06-13",
    goal: "Echo Grows Up and Becomes Hey, Reachy",
    outcome: "in-progress",
    summary: "Echo started as a companion-platform idea with a lot of surface area: memory, proactive behaviors, a model picker. Picking it back up, I wanted the opposite. One thing, done well: talk to the robot and the robot talks back, out loud. So I rebuilt it as a voice app and renamed it to what you actually say to it, Hey, Reachy. The loop is wake word, then listen, transcribe, think, speak, with a calm head-nod while it speaks. It keeps listening for a few seconds after a reply so a back-and-forth needs no fresh wake. Published as a clean Hugging Face Space and built on the same shared layer as Focus Guardian and DJ Reactor.",
    learnings: ["Renamed the app end to end - Package `echo` became `hey_reachy`, class `ReachyMiniHeyReachy`, entry point and installed-app name updated, env vars moved to `HEY_REACHY_*` with the old `ECHO_*` kept as legacy aliases so existing config keeps working. 46 tests green after the rename.", "Quarantined the v1 build - The old companion platform (gradio UI, SQLite memory, proactive engine) moved into `legacy_v1/`, kept for salvage but out of the shipped package, so the public app is pure v2.", "Wrote the v2 packaging - New pyproject and requirements for the voice runtime, a README with the Hugging Face Space header, and a Signal-aesthetic landing page whose signature is a listening-pulse waveform over a live transcript card.", "Published to Hugging Face - Built a clean bundle (package plus the shared voice and brain layers), wheel-gated it, scrubbed it, and shipped the Space at RyeCatcher/hey_reachy."],
  },
  {
    id: "back-online",
    date: "2026-06-12",
    goal: "Reachy Comes Back Online",
    outcome: "in-progress",
    summary: "The Reachy Mini sat quiet for about six months while other projects ate the calendar. This session plugged it back in and brought it current. The SDK had moved six minor versions, from 1.2.3 to 1.8.1, and I expected the pain to be there. It mostly was not. One upgrade and the daemon came up clean, all nine motors configured on the first try, and all three apps still built against the new SDK with no code changes.",
    learnings: ["Upgraded the SDK 1.2.3 to 1.8.1 - One `pip install -U` and the daemon came up on the new version, all nine motors found and configured, robot woke up on its own.", "Verified the three shipped apps survive the jump - Focus Guardian, DJ Reactor, and Echo all build against 1.8.1 unchanged; they lean on stable core APIs (`goto_target`, `create_head_pose`) that kept identical signatures across the gap.", "Ran Focus Guardian live on hardware - Started from the dashboard, drove the robot, stopped clean.", "Diagnosed the gstreamer red herring - A wall of `libpython` warnings at startup looked alarming but is cosmetic; one optional binding fails to load and audio, playback, and WebRTC all come up fine."],
  },
  {
    id: "echo-voice-animations",
    date: "2025-12-24",
    goal: "Echo Voice & Animation Overhaul",
    outcome: "success",
    summary: "Added voice output (TTS) and expressive robot animations to Reachy Echo companion app. Built multi-provider architecture supporting Edge TTS (free), OpenAI TTS, and LiteLLM passthrough.",
    linkedFeature: "Reachy Echo",
  },
  {
    id: "website-polish",
    date: "2025-12-24",
    goal: "Website Polish & About Page",
    outcome: "success",
    summary: "Polished runreachyrun.com with visual fixes, new About page, and social sharing.",
    codeSnippets: [
      { language: "bash", code: `npx tsx scripts/extract-content.ts
~/tools/mcp-servers/obsidian-search/venv/bin/python scripts/embed.py
vercel --prod` }
    ],
  },
  {
    id: "app-naming-fix",
    date: "2025-12-23",
    goal: "HuggingFace App Naming Fix",
    outcome: "success",
    summary: "Fixed fundamental naming mismatch preventing desktop app integration. All three community apps (Focus Guardian, DJ Reactor, Echo) now fully integrated with Reachy Mini Control desktop app.",
    learnings: ["Diagnosed root cause - Desktop app file scanner looks for `{app_name}/main.py` but packages were named `reachy_mini_*`", "Renamed all packages", "Created new HuggingFace spaces with underscore naming", "Deleted old spaces with hyphenated names"],
  },
  {
    id: "unified-content-sync",
    date: "2025-12-23",
    goal: "Unified Content Sync for runreachyrun.com",
    outcome: "success",
    summary: "Built unified content sync system for runreachyrun.com that automatically generates all TypeScript data files from devlog markdown sources.",
  },
  {
    id: "runreachyrun-analytics",
    date: "2025-12-22",
    goal: "runreachyrun.com Analytics & Chat Fix",
    outcome: "success",
    summary: "Added Google Analytics with GDPR-compliant cookie consent and fixed chat widget rate limiting issues.",
    learnings: ["Google Analytics with Cookie Consent", "Privacy & Cookies Page", "Chat Widget Rate Limit Fix"],
    linkedFeature: "Website",
  },
  {
    id: "runreachyrun-fixes",
    date: "2025-12-22",
    goal: "runreachyrun.com Bug Fixes and Deployment",
    outcome: "success",
    summary: "Continued from previous session to fix several issues with runreachyrun.com including journal slug mismatches, apps page HuggingFace URLs, and OG image deployment.",
    linkedFeature: "Website",
  },
  {
    id: "codebase-consolidation",
    date: "2025-12-21",
    goal: "Codebase Consolidation",
    outcome: "success",
    summary: "Converted both DJ Reactor and Focus Guardian from prototype structure to production ReachyMiniApp format. Removed all legacy files, consolidated code into self-contained packages.",
    codeSnippets: [
      { language: "toml", code: `[project.entry-points."reachy_mini_apps"]
reachy_mini_dj_reactor = "reachy_mini_dj_reactor.main:DJReactorApp"
reachy_mini_focus_guardian = "reachy_mini_focus_guardian.main:FocusGuardianApp"` }
    ],
  },
  {
    id: "dj-reactor-debugging",
    date: "2025-12-21",
    goal: "DJ Reactor ReachyMiniApp Debugging",
    outcome: "success",
    summary: "Debugged and fixed DJ Reactor app to work properly with the ReachyMiniApp format. The app was starting but immediately exiting due to multiple initialization issues. Also restored the rich UI that was lost during the earlier refactor.",
    linkedFeature: "DJ Reactor",
  },
  {
    id: "dj-reactor",
    date: "2025-12-21",
    goal: "DJ Reactor Development & HF Publishing",
    outcome: "success",
    summary: "Got DJ Reactor running on real Reachy Mini robot with dramatic dance movements, refactored to ReachyMiniApp format, and published to HuggingFace Spaces. Also added animated robot header to Focus Guardian HF page.",
    codeSnippets: [
      { language: "toml", code: `[project.entry-points."reachy_mini_apps"]
reachy_mini_dj_reactor = "reachy_mini_dj_reactor.main:DJReactorApp"` }
    ],
    linkedFeature: "DJ Reactor",
  },
  {
    id: "focus-guardian-finalization",
    date: "2025-12-21",
    goal: "Focus Guardian Finalization",
    outcome: "in-progress",
    summary: "Started finalizing Focus Guardian for use with real Reachy Mini robot. Integrated camera-based attention monitoring into the Gradio app.",
    codeSnippets: [
      { language: "bash", code: `cd ~/apps/reachy/apps/focus-guardian
source ../../venv/bin/activate

# Test animations first
python test_animations.py

# Then run the app
python app.py
# Open http://localhost:7860` }
    ],
    learnings: ["Wired camera feed to attention monitor - Connected Gradio webcam component to `AttentionMonitor.process_single_frame()` for real gaze detection", "Added frame annotation - Camera feed now shows FOCUSED/DISTRACTED status bar overlay with gaze direction", "Added idle breathing animation - Background thread runs subtle antenna breathing during focus sessions", "Verified app launch with real robot - App successfully connects to daemon (\"Robot connected"],
    linkedFeature: "Focus Guardian",
  },
  {
    id: "huggingface-publishing",
    date: "2025-12-21",
    goal: "HuggingFace Publishing & runreachyrun.com Updates",
    outcome: "success",
    summary: "Refactored Focus Guardian to the ReachyMiniApp pattern, published to HuggingFace Spaces, fixed runtime errors, redesigned the landing page, and continued runreachyrun.com development (emoji-to-Lucide migration).",
    linkedFeature: "HuggingFace Integration",
  },
  {
    id: "runreachyrun-deploy",
    date: "2025-12-21",
    goal: "runreachyrun.com Deployment",
    outcome: "success",
    summary: "Deployed runreachyrun.com to production. Completed the content pipeline connecting devlog files to the live site, added mobile responsiveness, RSS feed, and HuggingFace Space embedding.",
    codeSnippets: [
      { language: "text", code: `devlog/milestones/*.md → parseMilestoneFile() → /timeline
devlog/journal/*.md → parseJournalFile() → /journal
devlog/blog/*.md → parseBlogFile() → /blog` }
    ],
    learnings: ["Content Pipeline Complete", "GitHub Submission", "Vercel Deployment", "RSS Feed"],
    linkedFeature: "Website",
  },
  {
    id: "runreachyrun-site",
    date: "2025-12-21",
    goal: "runreachyrun.com Development",
    outcome: "in-progress",
    summary: "Built out core pages and features for runreachyrun.com documentation site. Completed Timeline, Journal, and GitHub integration. Two Phase 1 items remaining.",
    linkedFeature: "Website",
  },
  {
    id: "dj-reactor-development",
    date: "2025-12-20",
    goal: "DJ Reactor Development",
    outcome: "success",
    summary: "Built DJ Reactor, a music visualizer app for Reachy Mini that analyzes audio in real-time and moves the robot expressively to the beat with genre-specific movement styles.",
    learnings: ["Audio Analysis (`audio_analyzer.py`)", "Movement System (`music_animations.py`)", "Genre Presets (`config.py`)", "Web UI (`app.py`)"],
    linkedFeature: "DJ Reactor",
  },
  {
    id: "first-physical-boot",
    date: "2025-12-20",
    goal: "First Physical Robot Boot & Devlog Setup",
    outcome: "success",
    summary: "First boot of the physical Reachy Mini Lite after overnight assembly. Transitioned from simulation to hardware mode with Claude Code assistance. Set up devlog system for \"building in public\" documentation. Got conversation app working with OpenAI integration.",
    codeSnippets: [
      { language: "bash", code: `# Hardware mode (physical robot)
./venv/bin/python -m reachy_mini.daemon.app.main \\
  --headless --fastapi-port 8000

# Simulation mode
./venv/bin/python -m reachy_mini.daemon.app.main \\
  --sim --headless --fastapi-port 8000

# Health check
curl -s -X POST http://127.0.0.1:8000/health-check

# View logs
tail -f /tmp/reachy-daemon.log` },
      { language: "bash", code: `# Store in Keychain
security add-generic-password -a "\$USER" -s "openai-api-key" -w "sk-proj-..." -U

# Retrieve from Keychain
security find-generic-password -s "openai-api-key" -w

# Set for GUI apps
launchctl setenv OPENAI_API_KEY "sk-proj-..."` }
    ],
  },
  {
    id: "runreachyrun-setup",
    date: "2024-12-21",
    goal: "runreachyrun.com Initial Setup",
    outcome: "success",
    summary: "Set up the runreachyrun.com documentation site for the Reachy Mini Lite build journey. Brainstormed design directions, landed on \"Transmission\" aesthetic, initialized Next.js project with full design system.",
    codeSnippets: [
      { language: "text", code: `apps/runreachyrun/
├── src/
│   ├── app/
│   │   ├── globals.css      # Full design system
│   │   ├── layout.tsx       # Fonts, metadata
│   │   └── page.tsx         # Landing page
│   ├── components/
│   │   ├── layout/nav.tsx
│   │   ├── layout/footer.tsx
│   │   └── ui/{signal-badge,signal-line,card}.tsx
│   ├── content/timeline/data.ts
│   └── types/index.ts
├── docs/project-spec.md
└── package.json` }
    ],
    linkedFeature: "Website",
  },
];

export function getClaudeSessionsSorted(): ClaudeSession[] {
  return [...claudeSessions].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

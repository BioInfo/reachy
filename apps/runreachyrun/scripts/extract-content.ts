#!/usr/bin/env npx tsx
/**
 * Extract content from all data sources for embedding generation.
 * Outputs: scripts/content.json
 */

import * as fs from "fs";
import * as path from "path";

interface ContentItem {
  id: string;
  type: "journal" | "blog" | "timeline" | "app" | "claude-session";
  title: string;
  content: string;
  metadata: {
    date?: string;
    tags?: string[];
    slug?: string;
    url?: string;
  };
}

// Import data directly (requires ts-node or tsx)
async function main() {
  const contentDir = path.join(__dirname, "../src/content");
  const documents: ContentItem[] = [];

  // 1. Journal entries
  console.log("Extracting journal entries...");
  const journalModule = await import("../src/content/journal/data");
  for (const entry of journalModule.journalEntries) {
    documents.push({
      id: `journal-${entry.slug}`,
      type: "journal",
      title: entry.title,
      content: truncateContent(entry.content, 2000),
      metadata: {
        date: entry.date,
        tags: entry.tags,
        slug: entry.slug,
        url: `/journal/${entry.slug}`,
      },
    });
  }
  console.log(`  Found ${journalModule.journalEntries.length} journal entries`);

  // 2. Blog posts
  console.log("Extracting blog posts...");
  const blogModule = await import("../src/content/blog/data");
  for (const post of blogModule.blogPosts) {
    documents.push({
      id: `blog-${post.slug}`,
      type: "blog",
      title: post.title,
      content: truncateContent(post.content, 2000),
      metadata: {
        date: post.date,
        tags: post.tags,
        slug: post.slug,
        url: `/blog/${post.slug}`,
      },
    });
  }
  console.log(`  Found ${blogModule.blogPosts.length} blog posts`);

  // 3. Timeline nodes
  console.log("Extracting timeline nodes...");
  const timelineModule = await import("../src/content/timeline/data");
  for (const node of timelineModule.timelineData) {
    const contentParts = [node.summary];
    if (node.content?.journal) contentParts.push(node.content.journal);
    if (node.content?.claudeSnippet) {
      contentParts.push(`Q: ${node.content.claudeSnippet.prompt}`);
      contentParts.push(`A: ${node.content.claudeSnippet.response}`);
    }

    documents.push({
      id: `timeline-${node.id}`,
      type: "timeline",
      title: node.title,
      content: truncateContent(contentParts.join("\n\n"), 1500),
      metadata: {
        date: node.date,
        tags: node.tags,
        url: `/timeline#${node.id}`,
      },
    });
  }
  console.log(`  Found ${timelineModule.timelineData.length} timeline nodes`);

  // 4. App pages
  console.log("Extracting app pages...");
  const appsModule = await import("../src/content/apps/data");
  for (const app of appsModule.appsData) {
    const featureList = app.features.map((f: { title: string }) => f.title).join(", ");
    const howItWorksList = app.howItWorks.map((h: { title: string }) => h.title).join(" → ");
    const contentParts = [
      app.description,
      `Features: ${featureList}`,
      `How it works: ${howItWorksList}`,
    ];
    if (app.techStack) {
      contentParts.push(`Tech stack: ${app.techStack.join(", ")}`);
    }

    documents.push({
      id: `app-${app.slug}`,
      type: "app",
      title: app.title,
      content: truncateContent(contentParts.join("\n\n"), 1500),
      metadata: {
        slug: app.slug,
        url: `/apps/${app.slug}`,
      },
    });
  }
  console.log(`  Found ${appsModule.appsData.length} app pages`);

  // 5. About page
  console.log("Extracting About page...");
  documents.push({
    id: "about-page",
    type: "journal", // treat as content
    title: "About Justin Johnson",
    content: `Justin Johnson built and led an AI Center of Excellence at a Fortune 500 pharmaceutical company, and now leads Applied Data and AI in R&D at an AI-driven biotech.
He writes the Run Data Run newsletter and the AIXplore technical blog.
Deep technical background in genomics, computational biology, data science, and AI/ML.
He builds apps for a Reachy Mini Lite robot, and this website, with Claude Code.
Twitter: @bioinfo, Bluesky: justinhjohnson.com, LinkedIn: justinhaywardjohnson
He writes about AI and data science at rundatarun.io.`,
    metadata: {
      url: "/about",
    },
  });
  console.log("  Added About page");

  // 6. Claude sessions (from the Claude page data)
  console.log("Extracting Claude sessions...");
  // These are hardcoded in the Claude page, let's extract them
  const claudeSessions = [
    {
      id: "hardware-debugging",
      title: "Get physical Reachy Mini running from scratch",
      content:
        "It took 45 minutes to get from 'help me get it running' to a talking robot. Claude found the daemon was still in simulation mode, freed the locked serial port with pkill, tested the antennas, and traced the API key problem through the source code.",
      date: "2025-12-20",
    },
    {
      id: "huggingface-ecosystem",
      title: "Publish Focus Guardian to HuggingFace Spaces",
      content:
        "Pollen Robotics wants apps that plug into its dashboard, so the app was rewritten as a ReachyMiniApp. The app is handed a robot that's already connected, and has to stop when stop_event is set. People download it from a HuggingFace Space.",
      date: "2025-12-21",
    },
    {
      id: "dj-reactor-audio",
      title: "Build real-time audio-reactive robot movements",
      content:
        "DJ Reactor, with 7 genre presets. Claude designed the audio pipeline, with the FFT, the beat detection and the movement in parallel threads. Beat detection takes about 50ms.",
      date: "2025-12-20",
    },
    {
      id: "design-system",
      title: "Give runreachyrun.com its own look",
      content:
        "A dark theme with cyan and amber accents and animated signal lines.",
      date: "2025-12-21",
    },
    {
      id: "timeline-architecture",
      title: "Build the timeline",
      content:
        "Timeline entries open to show photos, commits and prompts, and you can filter them by type and tag. They link to the journal and back.",
      date: "2025-12-21",
    },
    {
      id: "github-integration",
      title: "Show live GitHub activity",
      content:
        "Recent commits and repo stats, updated every 5 minutes, with saved data for when GitHub's API is down.",
      date: "2025-12-21",
    },
    {
      id: "this-page",
      title: "Make a page about Claude Code's part",
      content:
        "The page with the prompts from each session and what Claude Code built.",
      date: "2025-12-21",
    },
  ];

  for (const session of claudeSessions) {
    documents.push({
      id: `claude-${session.id}`,
      type: "claude-session",
      title: session.title,
      content: session.content,
      metadata: {
        date: session.date,
        url: `/claude#${session.id}`,
      },
    });
  }
  console.log(`  Found ${claudeSessions.length} Claude sessions`);

  // Write output
  const outputPath = path.join(__dirname, "content.json");
  const output = {
    documents,
    extractedAt: new Date().toISOString(),
    count: documents.length,
  };

  fs.writeFileSync(outputPath, JSON.stringify(output, null, 2));
  console.log(`\n✓ Extracted ${documents.length} documents to ${outputPath}`);
}

function truncateContent(content: string, maxLength: number): string {
  // Clean up content
  const cleaned = content
    .replace(/```[\s\S]*?```/g, "[code block]") // Replace code blocks
    .replace(/\n{3,}/g, "\n\n") // Normalize newlines
    .trim();

  if (cleaned.length <= maxLength) return cleaned;

  // Truncate at word boundary
  const truncated = cleaned.slice(0, maxLength);
  const lastSpace = truncated.lastIndexOf(" ");
  return truncated.slice(0, lastSpace) + "...";
}

main().catch(console.error);

import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
import { checkRateLimit, visitorId } from "@/lib/rate-limit";

const SYSTEM_PROMPT = `You are a helpful assistant for runreachyrun.com, a website documenting the development of Reachy Mini Lite robot projects.

Context about the project:
- Reachy Mini Lite is a small expressive robot from Pollen Robotics
- The site documents apps like Focus Guardian (productivity body-double), DJ Reactor (audio-reactive movements), and Hey, Reachy (a voice companion you talk to and it talks back)
- The developer is Justin, who builds the apps and this site with help from Claude Code
- The site includes journal entries, blog posts, a timeline, and documentation of Claude Code collaboration

When answering questions:
1. Use the provided context to give accurate, specific answers
2. Reference specific content from the site when relevant (journal entries, apps, timeline events)
3. Be conversational and helpful
4. If you don't know something or it's not in the context, say so honestly
5. Keep answers concise but informative

Remember: This is a documentation site about a robot hobby project, not commercial support.`;

// The site sends at most 4000 characters of context. These caps stop callers
// from using the endpoint to push arbitrary large prompts at our API key.
const MAX_MESSAGE_LENGTH = 2000;
const MAX_CONTEXT_LENGTH = 6000;

export async function POST(req: NextRequest) {
  const wait = checkRateLimit(visitorId(req.headers));
  if (wait > 0) {
    return NextResponse.json(
      { error: "That's a lot of questions. Try again in a few minutes." },
      { status: 429, headers: { "Retry-After": String(wait) } }
    );
  }

  let body: { message?: unknown; context?: unknown } | null;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  try {
    const message = body?.message;
    const context = body?.context;

    if (!message || typeof message !== "string") {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 }
      );
    }

    if (
      message.length > MAX_MESSAGE_LENGTH ||
      (context != null &&
        (typeof context !== "string" || context.length > MAX_CONTEXT_LENGTH))
    ) {
      return NextResponse.json(
        { error: "Message is too long" },
        { status: 400 }
      );
    }

    const apiKey = process.env.OPENROUTER_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "Chat is not configured" },
        { status: 500 }
      );
    }

    const openrouter = new OpenAI({
      baseURL: "https://openrouter.ai/api/v1",
      apiKey,
    });

    const contextSection = context
      ? `\n\nRelevant content from the site:\n${context}`
      : "";

    const response = await openrouter.chat.completions.create({
      // Free OpenRouter model (rate-limited, $0). Answers are grounded by the
      // client-side hybrid search over our prebuilt embeddings, passed as context.
      model: "openai/gpt-oss-120b:free",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        {
          role: "user",
          content: `${contextSection}\n\nQuestion: ${message}`,
        },
      ],
      max_tokens: 1000,
    });

    const answer = response.choices[0]?.message?.content || "I couldn't come up with an answer. Try asking another way.";

    return NextResponse.json({ answer });
  } catch (error) {
    console.error("Chat API error:", error);

    // Handle rate limiting
    if (error instanceof OpenAI.APIError && error.status === 429) {
      return NextResponse.json(
        { error: "Too many questions right now. Try again in a minute." },
        { status: 429 }
      );
    }

    // Details stay in the server log; upstream errors can name accounts and keys.
    return NextResponse.json(
      { error: "Chat is unavailable right now. Please try again later." },
      { status: 500 }
    );
  }
}

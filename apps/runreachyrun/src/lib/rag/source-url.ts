import type { EmbeddingDocument } from "./types";

type LinkableDocument = Pick<EmbeddingDocument, "id" | "type"> & {
  metadata?: { slug?: string };
};

/** Site path for a document in the search index. */
export function getDocumentUrl(doc: LinkableDocument): string {
  // The About page is indexed as a journal document but has its own route.
  if (doc.id === "about-page") return "/about";

  const slug = doc.metadata?.slug || doc.id.replace(`${doc.type}-`, "");
  switch (doc.type) {
    case "journal":
      return `/journal/${slug}`;
    case "blog":
      return `/blog/${slug}`;
    case "timeline":
      return `/timeline#${slug}`;
    case "app":
      return `/apps/${slug}`;
    case "claude-session":
      // Session ids are indexed as "claude-<id>", not "claude-session-<id>".
      return `/claude#${slug.replace(/^claude-/, "")}`;
    default:
      return "/";
  }
}

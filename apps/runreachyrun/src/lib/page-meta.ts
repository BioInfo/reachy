import type { Metadata } from "next";

/** Title, description and canonical address for one page. The share title follows the page's own. */
export function pageMeta(path: string, title: string, description: string): Metadata {
  return {
    title: `${title} | runreachyrun`,
    description,
    alternates: { canonical: path, types: { "application/rss+xml": "/feed.xml" } },
  };
}

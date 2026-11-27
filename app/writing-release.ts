import release from "../data/writing-release.json";

// This flag is replaced at build time. Calendar dates never grant approval.
export const isReviewBuild = process.env.NAFSHORDI_REVIEW_DRAFTS === "1";
export function isWritingVisible(path: string): boolean {
  return isReviewBuild || !release.draft_paths.includes(path) || (release.approved_paths as string[]).includes(path);
}

export function removeUnreleasedLinks(html: string): string {
  return html.replace(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g,
    (anchor, href: string, label: string) => isWritingVisible(href) ? anchor : label);
}

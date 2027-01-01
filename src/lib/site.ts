const stripTrailingSlash = (value: string) => value.replace(/\/+$/, "");

/**
 * Canonical site origin.
 * Priority: explicit NEXT_PUBLIC_SITE_URL > Vercel preview/production URL > brand domain.
 */
export function getSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL;
  if (configured) return stripTrailingSlash(configured.trim());

  const vercel = process.env.VERCEL_URL;
  if (vercel) {
    const clean = stripTrailingSlash(vercel.trim());
    return clean.startsWith("http://") || clean.startsWith("https://") ? clean : `https://${clean}`;
  }

  // When building for GitHub Pages, prefer the repository Pages URL.
  if (process.env.GITHUB_PAGES === "true") {
    const repo = process.env.GITHUB_REPOSITORY; // owner/repo
    const owner = process.env.GITHUB_REPOSITORY_OWNER;
    if (repo && owner) {
      const repoName = repo.split("/")[1] || "";
      if (repoName) return `https://${owner}.github.io/${repoName}`;
    }
    return "https://nadian8n-lgtm.github.io/irtiqaa-platform";
  }

  return "https://irtiqaa.com";
}

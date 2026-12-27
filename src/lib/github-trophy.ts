/** Espejos comunitarios (el servicio principal suele estar inestable). */
export const GITHUB_TROPHY_HOSTS = [
  "https://gh-trophy.cdnsoft.net",
  "https://trophy.ryglcloud.net",
  "https://github-profile-trophy-fork-two.vercel.app",
  "https://github-profile-trophy-liard-delta.vercel.app",
  "https://github-profile-trophy-sigma-one.vercel.app",
  "https://github-profile-trophy.vercel.app",
] as const;

function trophySearchParams(username: string) {
  return new URLSearchParams({
    username,
    theme: "discord",
    "no-frame": "true",
    column: "4",
    "margin-w": "8",
    "margin-h": "8",
  });
}

export function getGitHubTrophyUrl(username: string, hostIndex = 0): string {
  const host = GITHUB_TROPHY_HOSTS[hostIndex] ?? GITHUB_TROPHY_HOSTS[0];
  return `${host}/?${trophySearchParams(username).toString()}`;
}

export function getGitHubTrophyFallbackUrls(username: string): string[] {
  return GITHUB_TROPHY_HOSTS.slice(1).map((_, index) => getGitHubTrophyUrl(username, index + 1));
}

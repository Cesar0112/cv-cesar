export const GITHUB_USER = "Cesar0112";
export const GITHUB_URL = `https://github.com/${GITHUB_USER}`;

const API = "https://api.github.com";
const REVALIDATE = 60; // segundos: el CV y los README se refrescan solos

export type GitHubRepo = {
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  pushed_at: string;
  fork: boolean;
  private: boolean;
  topics?: string[];
};

function headers(): HeadersInit {
  const h: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "cv-nextjs",
  };
  if (process.env.GITHUB_TOKEN) {
    h.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  return h;
}

async function gh<T>(path: string): Promise<T | null> {
  const res = await fetch(`${API}${path}`, {
    headers: headers(),
    next: { revalidate: REVALIDATE },
  });
  if (!res.ok) return null;
  return (await res.json()) as T;
}

export async function getPublicRepos(): Promise<GitHubRepo[]> {
  const repos = await gh<GitHubRepo[]>(
    `/users/${GITHUB_USER}/repos?per_page=100&sort=updated`
  );
  if (!repos) return [];
  return repos.filter((r) => !r.fork && !r.private);
}

export async function getRepo(name: string): Promise<GitHubRepo | null> {
  const repo = await gh<GitHubRepo>(`/repos/${GITHUB_USER}/${name}`);
  if (!repo || repo.private) return null;
  return repo;
}

export async function getReadme(name: string): Promise<string | null> {
  const data = await gh<{ content?: string; encoding?: string }>(
    `/repos/${GITHUB_USER}/${name}/readme`
  );
  if (!data?.content) return null;
  return Buffer.from(data.content, data.encoding === "base64" ? "base64" : "utf8").toString("utf8");
}

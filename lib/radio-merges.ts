const REPO = "PanamaDonne/radio-days";
const MERGE_LIMIT = 2;

export type RadioMerge = {
  number: number;
  title: string;
  mergedOn: string;
  href: string;
};

type GithubCommit = {
  commit?: {
    message?: unknown;
    committer?: { date?: unknown } | null;
  };
};

export async function latestRadioMerges(): Promise<RadioMerge[]> {
  try {
    const response = await fetch(
      `https://api.github.com/repos/${REPO}/commits?sha=main&per_page=30`,
      {
        cache: "no-store",
        headers: {
          Accept: "application/vnd.github+json",
          "User-Agent": "daniel-hansson-site",
          "X-GitHub-Api-Version": "2022-11-28",
        },
      },
    );

    if (!response.ok) return [];

    const payload: unknown = await response.json();
    return mergesFromCommits(payload).slice(0, MERGE_LIMIT);
  } catch {
    return [];
  }
}

export function mergesFromCommits(payload: unknown): RadioMerge[] {
  if (!Array.isArray(payload)) return [];

  const merges: RadioMerge[] = [];

  for (const item of payload) {
    const merge = mergeFromCommit(item);
    if (!merge) continue;
    merges.push(merge);
  }

  return merges;
}

function mergeFromCommit(item: unknown): RadioMerge | null {
  if (!item || typeof item !== "object") return null;

  const message = (item as GithubCommit).commit?.message;
  if (typeof message !== "string") return null;

  const lines = message.split("\n").map((line) => line.trim());
  const subject = lines[0] ?? "";
  const match = /^Merge pull request #(\d+)\b/.exec(subject);
  if (!match) return null;

  const number = Number(match[1]);
  const title =
    lines.find((line, index) => index > 0 && line.length > 0) ?? subject;
  const committedAt = (item as GithubCommit).commit?.committer?.date;

  return {
    number,
    title,
    mergedOn: typeof committedAt === "string" ? formatMergedOn(committedAt) : "",
    href: `https://github.com/${REPO}/pull/${number}`,
  };
}

export function formatMergedOn(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";

  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    timeZone: "Europe/Stockholm",
  }).format(date);
}

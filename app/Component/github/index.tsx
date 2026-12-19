import { cacheLife } from "next/cache";
import { Suspense } from "react";
import type { DayItem } from "./config";
import ActivityClient from "./ActivityClient";
import "./github-activity.css";
import { SkeletonGrid } from "./Skeletons";

const query = `
  query ($username: String!) {
    user(login: $username) {
      contributionsCollection {
        contributionCalendar {
          weeks {
            contributionDays {
              date
              contributionCount
            }
          }
        }
      }
    }
  }
`;

type GitHubActivityResponse = {
  data?: {
    user?: {
      contributionsCollection?: {
        contributionCalendar?: {
          weeks?: {
            contributionDays: {
              date: string;
              contributionCount: number;
            }[];
          }[];
        };
      };
    };
  };
};

async function getGitHubActivity(): Promise<DayItem[]> {
  "use cache";
  cacheLife("minutes");

  const token = process.env.GITHUB_TOKEN;
  if (!token) {
    throw new Error("GITHUB_TOKEN is required to fetch GitHub activity.");
  }

  const response = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      query,
      variables: { username: "wahb-amir" },
    }),
  });

  if (!response.ok) {
    throw new Error(`GitHub API error: ${response.status}`);
  }

  const json = (await response.json()) as GitHubActivityResponse;
  const weeks =
    json.data?.user?.contributionsCollection?.contributionCalendar?.weeks;
  if (!weeks) {
    throw new Error("GitHub API response did not contain contribution data.");
  }

  return weeks.flatMap((week) =>
    week.contributionDays.map(({ date, contributionCount: count }) => ({
      date,
      count,
      level: count === 0 ? 0 : count < 2 ? 1 : count < 5 ? 2 : count < 10 ? 3 : 4,
    })),
  );
}

async function GitHubActivityContent() {
  let data: DayItem[];
  try {
    data = await getGitHubActivity();
  } catch (error) {
    console.error("Failed to fetch GitHub activity:", error);
    data = [];
  }

  return (
    <div className="gh-card">
      <ActivityClient data={data} />
    </div>
  );
}

export default function GitHubActivity() {
  return (
    <Suspense fallback={<GitHubActivityShell />}>
      <GitHubActivityContent />
    </Suspense>
  );
}

export function GitHubActivityShell() {
  return (
    <div className="gh-card">
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          marginBottom: 16,
        }}
      >
        <div className="gh-status-dot" />
        <span className="gh-label">GitHub Contributions</span>
      </div>
      <div className="gh-calendar-area">
        <SkeletonGrid />
      </div>
    </div>
  );
}

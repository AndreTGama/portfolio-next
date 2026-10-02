"use client";

import { GitHubRepository } from "@/types/GithubProps";
import { useCallback, useEffect, useState } from "react";

const REPOSITORY_LIMIT = 6;



function isGitHubRepository(value: unknown): value is GitHubRepository {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const repository = value as Record<string, unknown>;
  return (
    typeof repository.id === "number" &&
    typeof repository.name === "string" &&
    (typeof repository.description === "string" || repository.description === null) &&
    typeof repository.html_url === "string" &&
    (typeof repository.language === "string" || repository.language === null) &&
    typeof repository.stargazers_count === "number"
  );
}

export function useGitHubRepositories(username: string) {
  const [repositories, setRepositories] = useState<GitHubRepository[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [requestKey, setRequestKey] = useState(0);

  const retry = useCallback(() => {
    setRequestKey((current) => current + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    async function loadRepositories() {
      setIsLoading(true);
      setError(null);
      setRepositories([]);

      try {
        const response = await fetch(
          `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=${REPOSITORY_LIMIT}`,
          {
            headers: { Accept: "application/vnd.github+json" },
            signal: controller.signal,
          },
        );

        if (!response.ok) {
          throw new Error(`GitHub API returned ${response.status}`);
        }

        const payload: unknown = await response.json();
        if (!Array.isArray(payload) || !payload.every(isGitHubRepository)) {
          throw new Error("GitHub API returned an unexpected repository list");
        }

        setRepositories(payload);
      } catch (cause) {
        if (controller.signal.aborted) {
          return;
        }

        setError(
          cause instanceof Error
            ? cause.message
            : "An unexpected error occurred while loading repositories",
        );
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    void loadRepositories();
    return () => controller.abort();
  }, [username, requestKey]);

  return { repositories, isLoading, error, retry };
}

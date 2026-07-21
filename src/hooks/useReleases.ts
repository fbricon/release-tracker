import { useCallback, useEffect, useState } from "react";

export interface ReleaseAsset {
  name: string;
  size: number;
  downloads: number;
}

export interface Release {
  version: string;
  date: string;
  prerelease: boolean;
  latest: boolean;
  assets: ReleaseAsset[];
}

type Status = "loading" | "ready" | "error";

export function useReleases(repo: string) {
  const [releases, setReleases] = useState<Release[]>([]);
  const [status, setStatus] = useState<Status>("loading");
  const [errorMsg, setErrorMsg] = useState("");

  const load = useCallback(async (repoSlug: string) => {
    setStatus("loading");
    setErrorMsg("");
    try {
      const res = await fetch(
        `https://api.github.com/repos/${repoSlug}/releases?per_page=30`,
        { headers: { Accept: "application/vnd.github+json" } },
      );
      if (res.status === 404)
        throw new Error(`Repository "${repoSlug}" not found`);
      if (res.status === 403)
        throw new Error("GitHub API rate limit hit — try again shortly");
      if (!res.ok) throw new Error(`GitHub API error (${res.status})`);
      const data = await res.json();
      if (!Array.isArray(data) || data.length === 0) {
        throw new Error(`No published releases found for "${repoSlug}"`);
      }
      const mapped: Release[] = data
        .filter((r: { draft: boolean }) => !r.draft)
        .map((r: Record<string, unknown>) => ({
          version: (r.tag_name as string) || (r.name as string) || "untagged",
          date: (
            (r.published_at as string) ||
            (r.created_at as string) ||
            ""
          ).slice(0, 10),
          prerelease: r.prerelease as boolean,
          latest: false,
          assets: ((r.assets as Record<string, unknown>[]) || []).map(
            (a: Record<string, unknown>) => ({
              name: a.name as string,
              size: a.size as number,
              downloads: a.download_count as number,
            }),
          ),
        }));
      const first = mapped[0];
      if (first) first.latest = true;
      setReleases(mapped);
      setStatus("ready");
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Failed to load releases",
      );
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    load(repo);
  }, [repo, load]);

  return { releases, status, errorMsg, reload: () => load(repo) };
}

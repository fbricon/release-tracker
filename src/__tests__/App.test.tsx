import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import App from "../App";

const mockRelease = {
  tag_name: "v1.0.0",
  name: "v1.0.0",
  draft: false,
  prerelease: false,
  published_at: "2026-01-15T00:00:00Z",
  created_at: "2026-01-15T00:00:00Z",
  assets: [
    { name: "app.tar.gz", size: 1024 * 1024, download_count: 100 },
    { name: "app.zip", size: 2048 * 1024, download_count: 50 },
    { name: "latest.yml", size: 500, download_count: 200 },
  ],
};

beforeEach(() => {
  vi.restoreAllMocks();
});

describe("App", () => {
  it("shows loading state initially", () => {
    vi.spyOn(globalThis, "fetch").mockReturnValue(new Promise(() => {}));
    render(<App />);
    expect(screen.getByText(/fetching releases/)).toBeInTheDocument();
  });

  it("shows releases after successful fetch", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue({
      ok: true,
      status: 200,
      json: () => Promise.resolve([mockRelease]),
    } as Response);

    render(<App />);
    await waitFor(() => {
      expect(screen.getAllByText("v1.0.0").length).toBeGreaterThanOrEqual(1);
    });
  });

  it("excludes untracked file types from download totals", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue({
      ok: true,
      status: 200,
      json: () => Promise.resolve([mockRelease]),
    } as Response);

    render(<App />);
    await waitFor(() => {
      expect(screen.getAllByText("v1.0.0").length).toBeGreaterThanOrEqual(1);
    });
    expect(screen.getAllByText("150").length).toBeGreaterThanOrEqual(1);
    expect(screen.queryByText("350")).not.toBeInTheDocument();
  });

  it("shows error state on fetch failure", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue({
      ok: false,
      status: 404,
      json: () => Promise.resolve({ message: "Not Found" }),
    } as Response);

    render(<App />);
    await waitFor(() => {
      expect(screen.getByText(/not found/i)).toBeInTheDocument();
    });
  });

  it("shows error on rate limit", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue({
      ok: false,
      status: 403,
      json: () => Promise.resolve({}),
    } as Response);

    render(<App />);
    await waitFor(() => {
      expect(screen.getByText(/rate limit/i)).toBeInTheDocument();
    });
  });
});

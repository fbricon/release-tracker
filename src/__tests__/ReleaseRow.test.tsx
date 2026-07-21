import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { ReleaseRow } from "../components/ReleaseRow";

const baseProps = {
  version: "v1.0.0",
  date: "2026-01-15",
  prerelease: false,
  latest: true,
  visibleAssets: [
    { name: "app.tar.gz", size: 1024 * 1024 * 5, downloads: 100 },
    { name: "app.zip", size: 1024 * 1024 * 6, downloads: 50 },
  ],
  hiddenCount: 2,
  totalDownloads: 150,
  isOpen: false,
  onToggle: () => {},
};

describe("ReleaseRow", () => {
  it("renders version and download count", () => {
    render(<ReleaseRow {...baseProps} />);
    expect(screen.getByText("v1.0.0")).toBeInTheDocument();
    expect(screen.getByText("150 dl")).toBeInTheDocument();
  });

  it("shows LATEST badge when latest is true", () => {
    const { container } = render(<ReleaseRow {...baseProps} />);
    expect(container.querySelector(".rm-stamp")).toHaveTextContent("LATEST");
  });

  it("shows PRE-RELEASE badge when prerelease is true", () => {
    render(<ReleaseRow {...baseProps} prerelease={true} latest={false} />);
    expect(screen.getByText("PRE-RELEASE")).toBeInTheDocument();
  });

  it("does not show asset table when closed", () => {
    render(<ReleaseRow {...baseProps} isOpen={false} />);
    expect(screen.queryByText("FILE")).not.toBeInTheDocument();
  });

  it("shows asset table when open", () => {
    render(<ReleaseRow {...baseProps} isOpen={true} />);
    expect(screen.getByText("FILE")).toBeInTheDocument();
    expect(screen.getByText("app.tar.gz")).toBeInTheDocument();
    expect(screen.getByText("app.zip")).toBeInTheDocument();
  });

  it("shows hidden count message when there are hidden assets", () => {
    const { container } = render(<ReleaseRow {...baseProps} isOpen={true} />);
    expect(container.textContent).toContain("2 files hidden by current filter");
  });

  it("shows empty message when no visible assets", () => {
    const { container } = render(
      <ReleaseRow {...baseProps} isOpen={true} visibleAssets={[]} />,
    );
    expect(container.textContent).toContain(
      "No assets match the current filter.",
    );
  });

  it("calls onToggle when row header is clicked", async () => {
    const user = userEvent.setup();
    let toggled = false;
    render(<ReleaseRow {...baseProps} onToggle={() => (toggled = true)} />);
    await user.click(screen.getByText("v1.0.0"));
    expect(toggled).toBe(true);
  });
});

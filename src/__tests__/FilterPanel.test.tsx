import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { FilterPanel } from "../components/FilterPanel";
import { CATEGORIES } from "../theme";

const defaultProps = {
  open: true,
  onToggle: vi.fn(),
  allCategories: CATEGORIES,
  catState: Object.fromEntries(CATEGORIES.map((c) => [c.key, c.defaultOn])),
  onToggleCat: vi.fn(),
  onAddExt: vi.fn(),
  onRemoveExt: vi.fn(),
  newExt: "",
  onNewExtChange: vi.fn(),
  search: "",
  onSearchChange: vi.fn(),
};

describe("FilterPanel", () => {
  it("renders all category chips when open", () => {
    render(<FilterPanel {...defaultProps} />);
    for (const cat of CATEGORIES) {
      expect(screen.getByText(cat.label)).toBeInTheDocument();
    }
  });

  it("calls onToggleCat when a chip is clicked", async () => {
    const user = userEvent.setup();
    const onToggleCat = vi.fn();
    render(<FilterPanel {...defaultProps} onToggleCat={onToggleCat} />);
    await user.click(screen.getByText("tar.gz"));
    expect(onToggleCat).toHaveBeenCalledWith("tar.gz");
  });

  it("renders the search input with placeholder", () => {
    render(<FilterPanel {...defaultProps} />);
    expect(
      screen.getByPlaceholderText("filter by filename…"),
    ).toBeInTheDocument();
  });

  it("calls onSearchChange when typing in search", async () => {
    const user = userEvent.setup();
    const onSearchChange = vi.fn();
    render(<FilterPanel {...defaultProps} onSearchChange={onSearchChange} />);
    const input = screen.getByPlaceholderText("filter by filename…");
    await user.type(input, "v");
    expect(onSearchChange).toHaveBeenCalled();
  });

  it("renders add extension input", () => {
    render(<FilterPanel {...defaultProps} />);
    expect(screen.getByPlaceholderText(".yml")).toBeInTheDocument();
  });

  it("does not render chips when closed", () => {
    render(<FilterPanel {...defaultProps} open={false} />);
    expect(screen.queryByText("tar.gz")).not.toBeInTheDocument();
  });

  it("calls onToggle when header is clicked", async () => {
    const user = userEvent.setup();
    const onToggle = vi.fn();
    render(<FilterPanel {...defaultProps} open={false} onToggle={onToggle} />);
    await user.click(screen.getByText(/CONFIGURE TRACKED FILES/));
    expect(onToggle).toHaveBeenCalled();
  });

  it("shows remove button on custom categories", async () => {
    const user = userEvent.setup();
    const onRemoveExt = vi.fn();
    const customCats = [
      ...CATEGORIES,
      {
        key: "custom:yml",
        label: "yml",
        test: (n: string) => n.endsWith(".yml"),
        defaultOn: true,
        custom: true,
      },
    ];
    render(
      <FilterPanel
        {...defaultProps}
        allCategories={customCats}
        catState={{ ...defaultProps.catState, "custom:yml": true }}
        onRemoveExt={onRemoveExt}
      />,
    );
    const ymlChip = screen.getByText("yml").closest(".rm-chip") as HTMLElement;
    const removeBtn = ymlChip.querySelector("svg") as SVGElement;
    await user.click(removeBtn);
    expect(onRemoveExt).toHaveBeenCalledWith("yml");
  });
});

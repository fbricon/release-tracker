import { describe, it, expect } from "vitest";
import { categorize, fmtBytes, fmtNum, CATEGORIES } from "../theme";

describe("categorize", () => {
  it("matches tar.gz files", () => {
    expect(categorize("app-v1.0.tar.gz")).toBe("tar.gz");
  });

  it("matches zip files", () => {
    expect(categorize("app-v1.0.zip")).toBe("zip");
  });

  it("matches dmg files", () => {
    expect(categorize("app-v1.0.dmg")).toBe("dmg");
  });

  it("matches exe files", () => {
    expect(categorize("app-setup.exe")).toBe("exe");
  });

  it("matches msi files into the exe category", () => {
    expect(categorize("app-setup.msi")).toBe("exe");
  });

  it("matches deb files", () => {
    expect(categorize("app_1.0_amd64.deb")).toBe("deb");
  });

  it("matches rpm files", () => {
    expect(categorize("app-1.0.x86_64.rpm")).toBe("rpm");
  });

  it("matches vsix files", () => {
    expect(categorize("extension-1.0.0.vsix")).toBe("vsix");
  });

  it("matches checksum files", () => {
    expect(categorize("app.sha256")).toBe("checksum");
    expect(categorize("app.sig")).toBe("checksum");
    expect(categorize("checksums.txt")).toBe("checksum");
  });

  it("returns 'other' for unrecognized extensions", () => {
    expect(categorize("app.flatpak")).toBe("other");
    expect(categorize("latest.yml")).toBe("other");
    expect(categorize("README.md")).toBe("other");
  });

  it("uses custom categories when provided", () => {
    const custom = [
      ...CATEGORIES,
      {
        key: "custom:yml",
        label: "yml",
        test: (n: string) => n.endsWith(".yml"),
        defaultOn: true,
      },
    ];
    expect(categorize("latest.yml", custom)).toBe("custom:yml");
  });
});

describe("fmtBytes", () => {
  it("formats zero", () => {
    expect(fmtBytes(0)).toBe("0 B");
  });

  it("formats undefined", () => {
    expect(fmtBytes(undefined)).toBe("0 B");
  });

  it("formats bytes below 1 KB", () => {
    expect(fmtBytes(512)).toBe("512 B");
  });

  it("formats kilobytes", () => {
    expect(fmtBytes(5120)).toBe("5 KB");
  });

  it("formats megabytes", () => {
    expect(fmtBytes(5 * 1024 * 1024)).toBe("5.0 MB");
  });
});

describe("fmtNum", () => {
  it("formats zero", () => {
    expect(fmtNum(0)).toBe("0");
  });

  it("formats undefined", () => {
    expect(fmtNum(undefined)).toBe("0");
  });

  it("formats thousands with commas", () => {
    expect(fmtNum(1234567)).toBe("1,234,567");
  });
});

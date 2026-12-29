import { readFileSync } from "node:fs";
import { join } from "node:path";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SiteFooter } from "@/components/site-footer";

const source = (path: string) => readFileSync(join(process.cwd(), path), "utf8");

describe("Theme polish", () => {
  it("logotype is CA mark + CeoAgent, nav tap targets >=44px, secondary links collapse", () => {
    const header = source("src/components/site-header.tsx");
    expect(header).toContain("ca-mark");
    expect(header).toContain(">CeoAgent</span>");
    expect(header).not.toContain("CeoAgent.si");
    expect(header).toContain("min-h-11");
    expect(header).toContain("hidden min-h-11");
  });

  it("form fields are visible everywhere, not only in the waitlist band", () => {
    const css = source("src/styles.css");
    expect(css).toContain(".glass-input {");
    expect(css).not.toContain(".waitlist-band .glass-input");
    expect(css).toContain("--muted-foreground: oklch(0.83");
  });

  it("blue is the only primary action; gold stays on Coming Soon/sample accents", () => {
    for (const file of [
      "src/routes/index.tsx",
      "src/routes/agent-hub.tsx",
      "src/components/seo-page.tsx",
    ]) {
      expect(source(file)).not.toContain('variant="gold"');
    }
    expect(source("src/routes/index.tsx")).toContain("Coming Soon");
  });

  it("shared footer carries one calm domain notice and balanced columns", () => {
    render(<SiteFooter />);
    expect(screen.getByText(/Domain for sale:/)).toBeInTheDocument();
    expect(screen.getByText("Make an offer")).toBeInTheDocument();
    for (const file of [
      "src/routes/index.tsx",
      "src/routes/agent-hub.tsx",
      "src/routes/try.tsx",
      "src/components/seo-page.tsx",
      "src/routes/guides.index.tsx",
    ]) {
      expect(source(file)).toContain("SiteFooter");
      expect(source(file)).not.toContain("Domain for sale:");
    }
  });

  it("hero content is visible immediately and /try form sits in a card", () => {
    expect(source("src/routes/index.tsx")).toContain("initial: { opacity: 1");
    expect(source("src/routes/try.tsx")).toContain('aria-label="Demo form"');
  });
});

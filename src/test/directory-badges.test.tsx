import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SiteFooter } from "@/components/site-footer";

describe("Directory badges", () => {
  it("footer carries small Uneed and AI Agents Directory badges with backlinks", () => {
    render(<SiteFooter />);
    const uneed = screen.getByAltText("Featured on Uneed");
    expect(uneed).toHaveAttribute("src", "https://www.uneed.best/EMBED2.png");
    expect(uneed.closest("a")).toHaveAttribute("href", "https://www.uneed.best/tool/ceoagent");

    const aad = screen.getByAltText("Featured on AI Agents Directory");
    expect(aad).toHaveAttribute("src", "https://aiagentsdirectory.com/featured-badge.svg");
    expect(aad.closest("a")).toHaveAttribute("href", "https://aiagentsdirectory.com");
  });

  it("SI terminology preserved in footer", () => {
    render(<SiteFooter />);
    expect(screen.getByText(/Your SI chief of staff/)).toBeInTheDocument();
    expect(screen.getByText(/\.si for Super Intelligence/)).toBeInTheDocument();
  });
});

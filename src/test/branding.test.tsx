import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const source = (path: string) => readFileSync(join(process.cwd(), path), "utf8");

describe("Branding: CeoAgent, .si = Super Intelligence", () => {
  it("logotype and titles use CeoAgent, not CeoAgent.si", () => {
    expect(source("src/components/site-header.tsx")).toContain(">CeoAgent</span>");
    expect(source("src/components/site-footer.tsx")).toContain(">CeoAgent</span>");
    expect(source("src/routes/index.tsx")).toContain("CeoAgent — Try the decision memo demo");
    expect(source("src/routes/agent-hub.tsx")).toContain("| CeoAgent\"");
  });

  it("explains .si = Super Intelligence on homepage hero and footer", () => {
    expect(source("src/routes/index.tsx")).toContain(
      "CeoAgent.si — .si for Super Intelligence",
    );
    expect(source("src/components/site-footer.tsx")).toContain(
      "CeoAgent.si — .si for Super Intelligence",
    );
  });

  it("domain-for-sale notice still names the domain asset", () => {
    const footer = source("src/components/site-footer.tsx");
    expect(footer).toContain("Domain for sale:");
    expect(footer).toContain("ceoagent.si is");
    expect(footer).toContain("Offer for ceoagent.si domain");
  });
});

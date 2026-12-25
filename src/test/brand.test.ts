import { describe, expect, it } from "vitest";
import { CONTACT_EMAIL, SITE_URL, WAITLIST_PATH } from "@/lib/brand";

describe("Brand identity", () => {
  it("uses the live CeoAgent.si origin", () => {
    expect(SITE_URL).toBe("https://www.ceoagent.si");
  });
  it("sends early-access CTAs to the waitlist", () => {
    expect(WAITLIST_PATH).toBe("/#waitlist");
  });
  it("keeps a support contact email", () => {
    expect(CONTACT_EMAIL).toBe("houssamlahrazli16@gmail.com");
  });
});

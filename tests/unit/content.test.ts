import { describe, expect, it } from "vitest";
import { profile } from "../../src/data/profile";
import { roles } from "../../src/data/experience";
import { credentials } from "../../src/data/credentials";
import { education } from "../../src/data/education";
import { assetflow } from "../../src/data/assetflow";
import { isValidPeriod } from "../../src/lib/period";

const NRIC = /\b\d{6}-?\d{2}-?\d{4}\b/;
const unique = (ids: string[]) => new Set(ids).size === ids.length;

describe("content", () => {
  it("every role has a valid period", () => {
    for (const role of roles) expect(isValidPeriod(role.period), role.id).toBe(true);
  });

  it("ids are unique within each collection", () => {
    expect(unique(roles.map((r) => r.id))).toBe(true);
    expect(unique(credentials.map((c) => c.id))).toBe(true);
    expect(unique(education.map((e) => e.id))).toBe(true);
  });

  it("every external link is https", () => {
    const hrefs = [...Object.values(profile.links), ...Object.values(assetflow.links)];
    for (const href of hrefs) expect(href.startsWith("https://"), href).toBe(true);
  });

  it("resume downloads under the 2026 name", () => {
    expect(profile.resume.downloadName).toBe("Mohamad-Faris-Danial-Resume-2026.pdf");
  });

  it("contains no national IC number", () => {
    expect(JSON.stringify({ profile, roles, credentials, education, assetflow })).not.toMatch(NRIC);
  });

});

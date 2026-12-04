import { beforeAll, describe, expect, it } from "vitest";
import { createDb, type Db } from "@/lib/db";
import { getAnchorText, setAnchorText } from "@/lib/queries";
import { t } from "@/lib/i18n";
import { ANCHOR_MAX, anchorSchema } from "@/lib/settings-schema";

let db: Db;
beforeAll(async () => { db = await createDb(); });

describe("anchor text", () => {
  it("t() uses custom text verbatim in both languages", () => {
    expect(t("hr", "30.11.2026.").anchor).toBe("Cijena 30.11.2026.");
    expect(t("en", "30 Nov 2026").anchor).toBe("Price 30 Nov 2026");
  });
  it("falls back to the auto date when empty/undefined", () => {
    const d = new Date("2026-11-27T12:00:00Z");
    expect(t("hr", undefined, d).anchor).toBe("Cijena 31.10.2026.");
    expect(t("hr", "  ", d).anchor).toBe("Cijena 31.10.2026.");
    expect(t("en", "", d).anchor).toBe("Price 31 Oct 2026");
  });
  it("persists, upserts and trims", async () => {
    expect(await getAnchorText(db)).toBe("");
    await setAnchorText(db, "  31.10.2026. ");
    expect(await getAnchorText(db)).toBe("31.10.2026.");
    await setAnchorText(db, "30.11.2026.");
    expect(await getAnchorText(db)).toBe("30.11.2026.");
    await setAnchorText(db, "");
    expect(await getAnchorText(db)).toBe("");
  });
  it("validates length and trims", () => {
    expect(anchorSchema.safeParse("x".repeat(ANCHOR_MAX + 1)).success).toBe(false);
    expect(anchorSchema.parse("  ok  ")).toBe("ok");
  });
});

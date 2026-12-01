import { describe, expect, it } from "vitest";
import { openingHours } from "../lib/hours";

describe("Opening hours from the shop's own website", () => {
  it("shows the three weekday, Saturday and Sunday rows exactly as published", () => {
    expect(openingHours.map((h) => h.day)).toEqual(["ma – vr", "za", "zo"]);
    expect(openingHours.map((h) => h.time)).toEqual(["9u – 18u30", "9u – 18u", "gesloten"]);
  });
});

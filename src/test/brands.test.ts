import { describe, expect, it } from "vitest";
import { collectionBrands } from "../lib/brands";

describe("User-supplied monturen assortment", () => {
  it("contains every brand from the supplied page, with no duplicate Gucci or invented brands", () => {
    expect([...collectionBrands].sort()).toEqual([
      "Gucci", "Calvin Klein", "Dior", "Giorgio Armani", "Emporio Armani",
      "Disney", "Harry Potter", "Lacoste", "Holemans", "Oakley", "Ray-Ban",
      "Chopard", "Safilo", "WOOW", "KunoQvist", "Tommy Hilfiger", "J.F. Rey",
      "Johann von Goisern", "Etnia Barcelona", "Matttew", "Bvlgari", "Kinto",
      "Malt", "Police", "Montblanc", "Azzaro", "Carven", "Longchamp", "Bambinocle",
    ].sort());
  });
});
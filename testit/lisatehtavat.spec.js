// Lisätehtävät. Ne eivät ole pakollisia: npm test ei aja niitä. Aja ne komennolla npm run lisatehtavat.
import { test, expect } from "@playwright/test";
import { avaa, tarkista, lisaa, poista, taulukko } from "./apu.js";

test.describe("Lisätehtävä: kavereiden määrä", () => {
  test("#maara näyttää kavereiden määrän ja päivittyy", async ({ page }) => {
    const alku = await avaa(page);
    const maara = page.locator("#maara");
    await expect(maara).toHaveText(String(alku.length));
    await lisaa(page, "Daniel");
    await expect(maara).toHaveText(String(alku.length + 1));
    await poista(page, "Daniel");
    await poista(page, alku[0]);
    await expect(maara).toHaveText(String(alku.length - 1));
  });
});

test.describe("Lisätehtävä: sama nimi vain kerran", () => {
  test("ei lisää nimeä, joka on jo listassa, isoista ja pienistä kirjaimista välittämättä", async ({ page }) => {
    const alku = await avaa(page);
    await lisaa(page, "Daniel", "Daniel", "daniel", alku[0].toUpperCase());
    await tarkista(page, [...alku, "Daniel"]);
  });
});

test.describe("Lisätehtävä: Enter lisää nimen", () => {
  test("Enter-näppäin kentässä lisää nimen", async ({ page }) => {
    const alku = await avaa(page);
    await page.locator("#nimi").fill("Daniel");
    await page.locator("#nimi").press("Enter");
    await tarkista(page, [...alku, "Daniel"]);
  });
});

test.describe("Lisätehtävä: lista säilyy", () => {
  test("lisäykset, poistot ja järjestys säilyvät, kun sivu ladataan uudelleen", async ({ page }) => {
    const alku = await avaa(page);
    await lisaa(page, "Daniel");
    await poista(page, alku[0]);
    const odotetut = [...alku.slice(1), "Daniel"];
    await tarkista(page, odotetut);
    await page.reload();
    await tarkista(page, odotetut, "Tallenna taulukko localStorageen ja lue se sivun latautuessa");
    expect(await taulukko(page)).toEqual(odotetut);
  });
});
